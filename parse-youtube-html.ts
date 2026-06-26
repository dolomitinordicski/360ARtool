import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  console.log("HTML Size:", html.length);

  // Search for the word "description"
  const matches = html.match(/"description"\s*:\s*\{"runs":\s*\[\s*\{\s*"text"\s*:\s*"[^"]*"/gi);
  if (matches) {
    console.log("Runs Description matches:", matches);
  } else {
    console.log("No description runs matches found");
  }

  // Let's print out text around "ytInitialPlayerResponse =" or "var ytInitialPlayerResponse ="
  const marker = "ytInitialPlayerResponse = ";
  const idx = html.indexOf(marker);
  if (idx !== -1) {
    console.log("Found ytInitialPlayerResponse at:", idx);
    const chunk = html.slice(idx, idx + 2000);
    console.log(chunk);
    
    // Let's search for "description" inside this chunk
    const descIdx = chunk.indexOf('"description"');
    if (descIdx !== -1) {
      console.log("Found description inside response:", chunk.slice(descIdx, descIdx + 500));
    }
  } else {
    console.log("ytInitialPlayerResponse marker not found");
  }
}

main();
