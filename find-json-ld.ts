import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  
  // Find <script type="application/ld+json">
  const ldJsonRegex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  console.log("=== JSON-LD matches ===");
  let count = 0;
  while ((match = ldJsonRegex.exec(html)) !== null) {
    count++;
    console.log(`Match ${count}:`);
    console.log(match[1].trim());
  }

  // Let's also search for ISO 8601 duration format, e.g., "PT2M30S"
  const ptRegex = /"duration"\s*:\s*"PT[^"]*"/gi;
  let ptMatch;
  while ((ptMatch = ptRegex.exec(html)) !== null) {
    console.log("Found duration tag:", ptMatch[0]);
  }
}

main();
