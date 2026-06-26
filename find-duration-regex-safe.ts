import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Find all substrings containing "lengthSeconds" or "length_seconds"
  const regexes = [
    /lengthSeconds/gi,
    /length_seconds/gi,
    /approxDurationMs/gi,
    /videoDetails/gi
  ];

  regexes.forEach(regex => {
    let match;
    console.log(`\n=== Matches for ${regex} ===`);
    let count = 0;
    while ((match = regex.exec(html)) !== null) {
      count++;
      const index = match.index;
      console.log(`Match ${count} at ${index}: ...${html.slice(index - 100, index + 200).replace(/\s+/g, ' ')}...`);
      if (count >= 5) break;
    }
    if (count === 0) console.log("None");
  });
}

main();
