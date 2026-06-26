import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("Size:", html.length);
  
  // Find all keys that might contain descriptions
  const matches = html.match(/"description":\{"simpleText":"[^"]*"/gi);
  if (matches) {
    console.log("Description SimpleTexts:", matches);
  } else {
    console.log("No description simpleText found");
  }

  // Let's search for "Kasern"
  let idx = 0;
  while ((idx = html.indexOf('Kasern', idx)) !== -1) {
    console.log(`Kasern at ${idx}:`, html.slice(idx - 50, idx + 100));
    idx += 6;
    if (idx > 100000) break; // limit output
  }
}

main();
