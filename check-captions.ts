import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("=== CHECKING FOR TRANSCRIPT/CAPTIONS ===");

  const captionIdx = html.indexOf('captionTracks');
  if (captionIdx !== -1) {
    console.log("Found captionTracks!");
    console.log(html.slice(captionIdx - 100, captionIdx + 1000));
  } else {
    console.log("captionTracks not found");
  }
}

main();
