import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function main() {
  console.log("Calling Gemini with Search Grounding...");
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Analyze the YouTube video with ID 'tIV4WiX0t2c' or 'DolomitiNordicSki ValleAurina Ahrntal Kasern'. Tell me its title, exact duration, and description or chapters if there are any. Also look for another video for Ahrntal Kasern if 'tIV4WiX0t2c' is not correct. Search Google for details.",
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    console.log("=== GEMINI RESPONSE ===");
    console.log(response.text);
  } catch (error) {
    console.error("Error calling Gemini:", error);
  }
}

main();
