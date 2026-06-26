import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Let's write a search function that outputs line matching a term
  const lines = html.split('\n');
  console.log("Total lines:", lines.length);

  // Let's look for "Gailrunde" or "Leitertalrunde" in the file
  const matches: string[] = [];
  lines.forEach((line, index) => {
    if (line.includes('Gailrunde') || line.includes('Leitertalrunde') || line.includes('Biathlonzentrum')) {
      matches.push(`Line ${index}: ` + line.slice(0, 300));
    }
  });

  console.log("Matches found:", matches.length);
  matches.slice(0, 20).forEach(m => console.log(m));
}

main();
