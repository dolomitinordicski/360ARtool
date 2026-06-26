import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  const microformatIdx = html.indexOf('"microformat"');
  if (microformatIdx !== -1) {
    console.log("Found microformat at index:", microformatIdx);
    const slice = html.slice(microformatIdx, microformatIdx + 3000);
    console.log("Slice of microformat:\n", slice.replace(/\s+/g, ' '));
  } else {
    console.log("microformat not found");
  }
}

main();
