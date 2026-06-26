import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  const keywords = ['Gailrunde', 'Leitertalrunde', 'Biathlon', 'Biathlonzentrum', 'snowfarming', 'stoccaggio', 'innevamento', 'confine', 'valle', 'transfrontaliero'];
  
  keywords.forEach(keyword => {
    let index = 0;
    console.log(`\n=== Keyword: ${keyword} ===`);
    let count = 0;
    while ((index = html.indexOf(keyword, index)) !== -1) {
      count++;
      const start = Math.max(0, index - 100);
      const end = Math.min(html.length, index + keyword.length + 150);
      console.log(`[Occurrence ${count} at ${index}]: ...${html.slice(start, end).replace(/\s+/g, ' ')}...`);
      index += keyword.length;
      if (count >= 5) {
        console.log("... truncated (too many occurrences) ...");
        break;
      }
    }
    if (count === 0) {
      console.log("Not found");
    }
  });
}

main();
