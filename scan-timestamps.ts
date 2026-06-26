import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("=== SCANNING FOR TIMESTAMP PATTERNS IN HTML ===");

  // Find occurrences of patterns like "0:15" or "1:30" inside the html text
  const timestampRegex = /"text":"\d+:\d+"/g;
  const matches = html.match(timestampRegex);
  if (matches) {
    console.log("Timestamp matches found:", Array.from(new Set(matches)).slice(0, 50));
  } else {
    console.log("No timestamp text patterns found");
  }

  // Let's also look for any "macroMarkers" or "marker" elements
  const markerIdx = html.indexOf('marker');
  if (markerIdx !== -1) {
    console.log("Found 'marker' word at index:", markerIdx);
    console.log(html.slice(markerIdx - 100, markerIdx + 500));
  }
}

main();
