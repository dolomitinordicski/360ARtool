import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Let's find any sequence of "lengthSeconds" or similar in a case-insensitive way
  const matches = html.match(/"lengthSeconds"\s*:\s*"(\d+)"/i) || html.match(/"approxDurationMs"\s*:\s*"(\d+)"/i);
  if (matches) {
    console.log("Found match:", matches[0], "value:", matches[1]);
  } else {
    console.log("No simple regex match found.");
  }
  
  // Let's find any 10-15 digit numbers, which could be duration in ms
  const msMatches = html.match(/"\d{10,13}"/g);
  if (msMatches) {
    console.log("Found possible millisecond timestamps:", msMatches.slice(0, 10));
  }

  // Let's search for "duration" in a wider context
  let pos = 0;
  while ((pos = html.indexOf('duration', pos)) !== -1) {
    console.log("Context of 'duration':", html.slice(pos - 30, pos + 100).replace(/\s+/g, ' '));
    pos += 8;
  }
}

main();
