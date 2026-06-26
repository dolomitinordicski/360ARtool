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
      console.log(`Segment: ${seg.segment_id}`);
      console.log(`  highlight_descrizione_visiva_de: ${seg.highlight_descrizione_visiva_de}`);
      console.log(`  highlight_descrizione_visiva: ${seg.highlight_descrizione_visiva}`);
      console.log(`  Are they equal? ${seg.highlight_descrizione_visiva_de === seg.highlight_descrizione_visiva}`);
    }
  }
}
