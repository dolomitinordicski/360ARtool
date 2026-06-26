import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Find any text related to "timeStatusRenderer" or similar
  const regex = /"timeStatusRenderer"\s*:\s*\{([^}]*)\}/gi;
  let match;
  console.log("=== timeStatusRenderer matches ===");
  let count = 0;
  while ((match = regex.exec(html)) !== null) {
    count++;
    console.log(`Match ${count} at ${match.index}: ${match[0]}`);
  }
  
  // Let's look for "length" or similar inside thumbnail overlays
  const overlayRegex = /"thumbnailOverlayTimeStatusRenderer"\s*:\s*\{([^}]*)\}/gi;
  let count2 = 0;
  while ((match = overlayRegex.exec(html)) !== null) {
    count2++;
    console.log(`Thumbnail overlay match ${count2} at ${match.index}: ${html.slice(match.index, match.index + 400).replace(/\s+/g, ' ')}`);
  }
  
  // Search for "text" : "M:SS" or "MM:SS"
  const timeRegex = /"text"\s*:\s*"\d{1,2}:\d{2}"/g;
  let count3 = 0;
  while ((match = timeRegex.exec(html)) !== null) {
    count3++;
    console.log(`Time string match ${count3} at ${match.index}: ${html.slice(match.index - 50, match.index + 100).replace(/\s+/g, ' ')}`);
  }
}

main();
