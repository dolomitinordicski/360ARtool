import * as fs from "fs";
import * as path from "path";

const filePath = path.join(process.cwd(), "src", "App.tsx");
const content = fs.readFileSync(filePath, "utf-8");

const startMarker = "const initialTracksData: Track[] = ";
const endMarker = "// Helper to safely parse";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error("Could not find start or end markers in App.tsx!");
  process.exit(1);
}

const arrayStr = content.substring(startIndex + startMarker.length, content.lastIndexOf("];", endIndex) + 2).trim();

let initialTracksData = [];
try {
  const codeToEval = `(function() { return ${arrayStr}; })()`;
  initialTracksData = eval(codeToEval);
} catch (err) {
  console.error("Failed to evaluate array substring:", err);
  process.exit(1);
}

console.log(`Total tracks: ${initialTracksData.length}`);
for (const track of initialTracksData) {
  const untranslated = track.segments.filter(seg => {
    return !seg.highlight_descrizione_visiva_de || 
           seg.highlight_descrizione_visiva_de === seg.highlight_descrizione_visiva ||
           seg.highlight_descrizione_visiva_de.trim().startsWith("Partenza e transito") || 
           seg.highlight_descrizione_visiva_de.trim().startsWith("Tratto di pista");
  });
  console.log(`Track: ${track.id} (${track.name}) -> Needs translation: ${untranslated.length > 0 ? "YES (" + untranslated.length + " segments)" : "NO"}`);
}
