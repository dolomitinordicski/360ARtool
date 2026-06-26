import * as fs from "fs";
import * as path from "path";

const filePath = path.join(process.cwd(), "src", "App.tsx");
const content = fs.readFileSync(filePath, "utf-8");

const startMarker = "const initialTracksData: Track[] = ";
const endMarker = "// Helper to safely parse";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

const arrayStr = content.substring(startIndex + startMarker.length, content.lastIndexOf("];", endIndex) + 2).trim();

let initialTracksData = [];
try {
  const codeToEval = `(function() { return ${arrayStr}; })()`;
  initialTracksData = eval(codeToEval);
} catch (err) {
  console.error(err);
}

for (const track of initialTracksData) {
  if (track.id === "ahrntal-rein") {
    for (const seg of track.segments) {
      const cond1 = !seg.highlight_descrizione_visiva_de;
      const cond2 = seg.highlight_descrizione_visiva_de === seg.highlight_descrizione_visiva;
      const cond3 = seg.highlight_descrizione_visiva_de?.trim().startsWith("Partenza e transito");
      const cond4 = seg.highlight_descrizione_visiva_de?.trim().startsWith("Tratto di pista");
      console.log(`Segment: ${seg.segment_id}`);
      console.log(`  cond1 (empty): ${cond1}`);
      console.log(`  cond2 (equal): ${cond2}`);
      console.log(`  cond3 (starts with Partenza): ${cond3}`);
      console.log(`  cond4 (starts with Tratto): ${cond4}`);
    }
  }
}
