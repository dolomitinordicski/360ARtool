import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("=== PARSING FULL DESCRIPTION ===");

  const shortDescIdx = html.indexOf('"shortDescription"');
  if (shortDescIdx !== -1) {
    const endIdx = html.indexOf('","isCrawlable"', shortDescIdx);
    const desc = html.slice(shortDescIdx + 19, endIdx);
    console.log(desc.replace(/\\n/g, '\n').replace(/\\"/g, '"'));
  } else {
    console.log("shortDescription not found");
  }
}

main();
