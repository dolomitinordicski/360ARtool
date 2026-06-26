import fs from 'fs';

async function main() {
  const url = 'https://www.youtube.com/watch?v=Wsw9SFHYpD0';
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept-Language': 'it,en-US;q=0.9,en;q=0.8'
      }
    });
    const html = await res.text();
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    console.log("Rein Video Title:", titleMatch ? titleMatch[1] : "Not found");
  } catch (err) {
    console.error(err);
  }
}

main();
