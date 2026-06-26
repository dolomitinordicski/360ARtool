import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  console.log("Video Title tag:", titleMatch ? titleMatch[1] : "Not found");
}

main();
