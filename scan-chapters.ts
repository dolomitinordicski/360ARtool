import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("=== SCANNING FOR CHAPTER LABELS ===");

  // Chapter labels usually have titles like "0:00" or are contained in macroMarkersRenderer
  const macroMarkersIdx = html.indexOf('macroMarkersRenderer');
  if (macroMarkersIdx !== -1) {
    console.log("Found macroMarkersRenderer!");
    console.log(html.slice(macroMarkersIdx, macroMarkersIdx + 5000));
  } else {
    console.log("macroMarkersRenderer not found");
  }

  // Let's do a case-insensitive search for some landmarks or words like "Heiliggeist", "Santo Spirito", "Kasern"
  const terms = ["Santo Spirito", "Heiliggeist", "Casere", "Sonnenloipe", "Rötspitze", "Pizzo Rosso"];
  terms.forEach(term => {
    const idx = html.toLowerCase().indexOf(term.toLowerCase());
    if (idx !== -1) {
      console.log(`Found '${term}' at ${idx}:`, html.slice(idx - 100, idx + 200));
    } else {
      console.log(`'${term}' NOT found`);
    }
  });
}

main();
