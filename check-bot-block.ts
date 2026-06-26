import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  console.log("Googlebot HTML size:", html.length);
  const botMatch = html.match(/LOGIN_REQUIRED/i);
  console.log("Is LOGIN_REQUIRED present in Googlebot HTML?:", !!botMatch);
  
  const errorScreen = html.match(/playerErrorMessageRenderer/);
  console.log("Is playerErrorMessageRenderer present?:", !!errorScreen);

  // Let's print out text around ytInitialPlayerResponse
  const marker = "ytInitialPlayerResponse = ";
  const idx = html.indexOf(marker);
  if (idx !== -1) {
    console.log("Found ytInitialPlayerResponse at:", idx);
    console.log(html.slice(idx, idx + 1000));
  }
}

main();
