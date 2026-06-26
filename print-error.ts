import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  const marker = "playerErrorMessageRenderer";
  const idx = html.indexOf(marker);
  if (idx !== -1) {
    console.log(html.slice(idx - 100, idx + 1000));
  }
}

main();
