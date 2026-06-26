import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  const patterns = [
    /"lengthSeconds":"(\d+)"/,
    /"approxDurationMs":"(\d+)"/,
    /duration\s*:\s*"([^"]*)"/,
    /"videoDuration"\s*:\s*"([^"]*)"/,
    /&quot;length_seconds&quot;:&quot;(\d+)&quot;/,
    /&quot;duration_seconds&quot;:&quot;(\d+)&quot;/
  ];

  patterns.forEach((pattern, i) => {
    const match = html.match(pattern);
    console.log(`Pattern ${i}:`, match ? match[0] : "Not found");
  });

  // Let's print out around any "duration" or "durationSeconds"
  let index = 0;
  while ((index = html.indexOf('Duration', index)) !== -1) {
    console.log(`Duration keyword at ${index}:`, html.slice(index - 50, index + 100).replace(/\s+/g, ' '));
    index += 8;
  }
}

main();
