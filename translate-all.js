import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function translateTrack(track, index, total) {
  console.log(`\n=== Translating Track ${index + 1}/${total}: ${track.name} (ID: ${track.id}) ===`);
  
  const prompt = `You are an expert translator and copywriter specializing in alpine tourism, cross-country skiing, and South Tyrolean / Dolomites geography (specifically Dolomiti NordicSki).

You will receive a single Track object from a cross-country skiing trail mapping database.
This track contains Italian text in the main properties, and has partially populated or incorrect translation properties (_de and _en). Many of the _de and _en translation fields currently contain untranslated Italian text by mistake!

Your task is to return a copy of this Track object with perfect, professional translations for ALL localizable fields:
- Italian translations (fields ending in _it) must contain the original Italian text.
- German translations (fields ending in _de) must contain natural, professional, inviting South Tyrolean German tourist/ski terminology.
- English translations (fields ending in _en) must contain high-quality, professional English tourist terminology.

Strict Rules for German (_de):
- Do NOT translate proper names: "Dolomiti NordicSki", "Moonlight Classic", "Vaia", "Saslong", "Nordic Pass", "Loipencherrif", "Panoee", "DNS", "GSTC", personal names (e.g., Barbara Ertl, etc.), or Ladin names like "Gherdëina", "Mont Sëuc", "Picco di Vallandro" (Plätzwiese is fine).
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

Return ONLY a valid, minified JSON representing the single translated Track object matching this schema. Do not include markdown code block syntax (like \`\`\`json) or any explanations or intro text.

Track to translate:
${JSON.stringify(track)}`;

  let retries = 5;
  while (retries > 0) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const text = response.text || "{}";
      const cleanJson = JSON.parse(text.trim());
      
      // Basic validation to ensure it's the track
      if (cleanJson && cleanJson.id === track.id) {
        console.log(`✓ Successfully translated track ${track.id}`);
        return cleanJson;
      } else {
        throw new Error("Returned JSON ID does not match original track ID!");
      }
    } catch (err) {
      console.error(`Error translating ${track.id}:`, err);
      if (err.status === 429 || err.message.includes("quota") || err.message.includes("RESOURCE_EXHAUSTED")) {
        console.log("Quota exceeded. Waiting 35 seconds before retrying...");
        await new Promise(resolve => setTimeout(resolve, 35000));
        retries--;
      } else {
        console.log("Unexpected error, retrying in 5 seconds...");
        await new Promise(resolve => setTimeout(resolve, 5000));
        retries--;
      }
    }
  }
  throw new Error(`Failed to translate track ${track.id} after multiple retries.`);
}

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
    console.log(`Successfully parsed ${initialTracksData.length} tracks.`);
  } catch (err) {
    console.error("Failed to evaluate array substring:", err);
    return;
  }

  // We will run translations one track at a time and write back to App.tsx immediately to save progress!
  for (let i = 0; i < initialTracksData.length; i++) {
    const track = initialTracksData[i];
    
    // Check if it already has translated German/English fields for segments
    // We look at segment highlight_descrizione_visiva_de and check if it's equal to highlight_descrizione_visiva (which is Italian).
    // Also check if they are missing or still in Italian.
    const needsTranslation = track.segments.some(seg => {
      // If the segment's de description is empty, or if it is exactly the same as the Italian description, it needs translation
      return !seg.highlight_descrizione_visiva_de || 
             seg.highlight_descrizione_visiva_de === seg.highlight_descrizione_visiva ||
             seg.highlight_descrizione_visiva_de.trim().startsWith("Partenza e transito") || 
             seg.highlight_descrizione_visiva_de.trim().startsWith("Tratto di pista");
    });

    if (!needsTranslation) {
      console.log(`Skipping track ${track.id} (already translated)`);
      continue;
    }

    const translatedTrack = await translateTrack(track, i, initialTracksData.length);
    
    // Update the track in our local array
    initialTracksData[i] = translatedTrack;

    // Immediately write back to App.tsx to save progress incrementally!
    console.log(`Saving progress to App.tsx for ${track.id}...`);
    const currentFileContent = fs.readFileSync(filePath, "utf-8");
    const freshStartIndex = currentFileContent.indexOf(startMarker);
    const freshEndIndex = currentFileContent.indexOf(endMarker);
    
    if (freshStartIndex !== -1 && freshEndIndex !== -1) {
      const formattedTracks = JSON.stringify(initialTracksData, null, 2);
      const newTracksBlock = `const initialTracksData: Track[] = ${formattedTracks};\n\n`;
      const beforeArray = currentFileContent.substring(0, freshStartIndex);
      const afterArray = currentFileContent.substring(freshEndIndex);
      fs.writeFileSync(filePath, beforeArray + newTracksBlock + afterArray, "utf-8");
      console.log(`✓ App.tsx updated with track ${track.id}`);
    }

    // Sleep 7 seconds between successful translations to be extremely safe under free tier RPM limits
    if (i < initialTracksData.length - 1) {
      console.log("Sleeping 7 seconds to respect rate limits...");
      await new Promise(resolve => setTimeout(resolve, 7000));
    }
  }

  console.log("SUCCESS: All tracks are translated and saved incrementally!");
}

main().catch(console.error);
