import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_gsiesertal.html', 'utf-8');
  
  // Search for chapters or markers
  const markers = ['chapter', 'chapterRenderer', 'timeStatusRenderer', 'thumbnailOverlayTimeStatusRenderer', 'playerOverlayVideoDetailsRenderer'];
  
  markers.forEach(marker => {
    const idx = html.indexOf(marker);
    if (idx !== -1) {
      console.log(`Found marker ${marker} at index ${idx}`);
      console.log(html.slice(idx - 100, idx + 500).replace(/\s+/g, ' '));
    } else {
      console.log(`Marker ${marker} not found`);
    }
  });

  // Let's find any text with timestamps in thumbnailOverlayTimeStatusRenderer
  const overlayRegex = /"thumbnailOverlayTimeStatusRenderer"\s*:\s*\{([^}]*)\}/gi;
  let match;
  let count2 = 0;
  while ((match = overlayRegex.exec(html)) !== null) {
    count2++;
    console.log(`\nOverlay ${count2} at ${match.index}:`);
    console.log(html.slice(match.index, match.index + 500).replace(/\s+/g, ' '));
    if (count2 >= 15) break;
  }
}

main();
