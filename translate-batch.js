import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const filePath = path.join(process.cwd(), "src", "App.tsx");
  const content = fs.readFileSync(filePath, "utf-8");

  const startMarker = "const initialTracksData: Track[] = ";
  const endMarker = "// Helper to safely parse";

  const startIndex = content.indexOf(startMarker);
  const endIndex = content.indexOf(endMarker);

  if (startIndex === -1 || endIndex === -1) {
    console.error("Could not find start or end markers in App.tsx!");
    return;
  }

  const arrayStr = content.substring(startIndex + startMarker.length, content.lastIndexOf("];", endIndex) + 2).trim();
  
  let initialTracksData = [];
  try {
    const codeToEval = `(function() { return ${arrayStr}; })()`;
    initialTracksData = eval(codeToEval);
  } catch (err) {
    console.error("Failed to evaluate array substring:", err);
    return;
  }

  // Identify remaining tracks
  const remainingIndices = [];
  const remainingTracks = [];

  for (let i = 0; i < initialTracksData.length; i++) {
    const track = initialTracksData[i];
    const needsTranslation = track.segments.some(seg => {
      return !seg.highlight_descrizione_visiva_de || 
             seg.highlight_descrizione_visiva_de === seg.highlight_descrizione_visiva ||
             seg.highlight_descrizione_visiva_de.trim().startsWith("Partenza e transito") || 
             seg.highlight_descrizione_visiva_de.trim().startsWith("Tratto di pista");
    });

    if (needsTranslation) {
      remainingIndices.push(i);
      remainingTracks.push(track);
    }
  }

  if (remainingTracks.length === 0) {
    console.log("No tracks left to translate!");
    return;
  }

  console.log(`Translating remaining ${remainingTracks.length} tracks in a single batch call:`, remainingTracks.map(t => t.id));

  const prompt = `You are an expert translator and copywriter specializing in alpine tourism, cross-country skiing, and South Tyrolean / Dolomites geography (specifically Dolomiti NordicSki).

You will receive an array of Track objects from a cross-country skiing trail mapping database.
These tracks contain Italian text in their main properties, and have partially populated or incorrect translation properties (_de and _en). Many of the _de and _en translation fields currently contain untranslated Italian text by mistake!

Your task is to return a copy of this array of Track objects with perfect, professional translations for ALL localizable fields:
- Italian translations (fields ending in _it) must contain the original Italian text.
- German translations (fields ending in _de) must contain natural, professional, inviting South Tyrolean German tourist/ski terminology (Dolomiti NordicSki style).
- English translations (fields ending in _en) must contain high-quality, professional English tourist terminology.

Strict Rules for German (_de):
- Do NOT translate proper names: "Dolomiti NordicSki", "Moonlight Classic", "Vaia", "Saslong", "Nordic Pass", "Loipencherrif", "Panoee", "DNS", "GSTC", personal names, or Ladin names like "Gherdëina", "Mont Sëuc", "Picco di Vallandro".
- Use proper skiing terminology: e.g. "Loipe" instead of "Piste", "Präparierung" or "Spur" instead of "Schlagen/Mähen", "Biathlonzentrum" instead of "Biathlon-Zentrum", "Rundkurs" instead of "Anello".
- The style must be high-end, premium, and welcoming for tourists.
- Translate ALL fields ending in _de (do not leave any Italian text inside them!).

Strict Rules for English (_en):
- Translate ALL fields ending in _en into high-quality tourist English.
- Keep proper names same.
- Do not leave any Italian text inside them!

Fields to Translate:
1. Track level: name_de/name_en, subName_de/subName_en, description_de/description_en, pisteText_de/pisteText_en, openingGuarantee_de/openingGuarantee_en, scenicDetails_de/scenicDetails_en.
2. Under segments: label_de/label_en, tag_de/tag_en, highlight_descrizione_visiva_de/highlight_descrizione_visiva_en, perche_tenerlo_de/perche_tenerlo_en, detailedInfo_de/detailedInfo_en (if detailedInfo is present).
3. Under hotspots: name_de/name_en, infoText_de/infoText_en, detailedInfo_de/detailedInfo_en.

DO NOT CHANGE ANY OF THE FOLLOWING FIELDS (leave them exactly as they are):
- id, prefix, name, subName, videoId, durationText, videoTitle, description, pisteText, openingGuarantee, scenicDetails, workNotes, gpxUrls
- For segments: segment_id, start_sec, end_sec, duration_sec, label, tag, highlight_descrizione_visiva, perche_tenerlo, confidenza_1_5, detailedInfo, imageName, videoUrl, imageNames, videoUrls
- For hotspots: id, trigger_sec, panoee_url, name, infoText, detailedInfo, imageName, videoUrl, imageNames, videoUrls

Return ONLY a valid, minified JSON representing the array of translated Track objects matching this schema. Do not include markdown code block syntax (like \`\`\`json) or any explanations or intro text.

Tracks to translate:
${JSON.stringify(remainingTracks)}`;

  // We use gemini-2.5-flash as the primary recommended model
  const modelToUse = "gemini-2.5-flash";
  console.log(`Using model: ${modelToUse}`);

  try {
    const response = await ai.models.generateContent({
      model: modelToUse,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "[]";
    const cleanJson = JSON.parse(text.trim());

    if (Array.isArray(cleanJson) && cleanJson.length === remainingTracks.length) {
      console.log("✓ Batch translation completed successfully.");
      
      // Update our array with translated tracks
      for (let i = 0; i < remainingIndices.length; i++) {
        const originalIndex = remainingIndices[i];
        initialTracksData[originalIndex] = cleanJson[i];
      }

      // Write back to App.tsx
      const formattedTracks = JSON.stringify(initialTracksData, null, 2);
      const newTracksBlock = `const initialTracksData: Track[] = ${formattedTracks};\n\n`;

      const beforeArray = content.substring(0, startIndex);
      const afterArray = content.substring(endIndex);

      fs.writeFileSync(filePath, beforeArray + newTracksBlock + afterArray, "utf-8");
      console.log("SUCCESS: All remaining tracks translated and written to App.tsx!");
    } else {
      throw new Error("Returned array length does not match original remaining tracks length!");
    }
  } catch (err) {
    console.error("Batch translation failed:", err);
  }
}

main().catch(console.error);
