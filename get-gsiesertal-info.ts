import fs from 'fs';

async function main() {
  const url = 'https://www.youtube.com/watch?v=xnXAJmemRpI';
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        'Accept-Language': 'en-US,en;q=0.9'
      }
    });
    const html = await res.text();
    fs.writeFileSync('youtube_gsiesertal.html', html);
    console.log("Saved HTML. Size:", html.length);

    // Look for duration
    const patterns = [
      /"lengthSeconds"\s*:\s*"(\d+)"/i,
      /itemprop="duration"\s+content="PT([^"]*)"/i,
    ];

    patterns.forEach((pattern, i) => {
      const match = html.match(pattern);
      console.log(`Pattern ${i}:`, match ? match[0] : "Not found");
    });

    // Find og:title
    const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
    console.log("Title:", ogTitle ? ogTitle[1] : "Not found");

    // Look for timestamps
    const timestampRegex = /\b\d{1,2}:\d{2}\b/g;
    const timeStrings = html.match(timestampRegex);
    console.log("Total timestamps:", timeStrings ? timeStrings.length : 0);
    if (timeStrings) {
      const unique = Array.from(new Set(timeStrings));
      console.log("Unique timestamps:", unique.sort());
    }

    // Print description
    const descIndex = html.indexOf('"shortDescription"');
    if (descIndex !== -1) {
      console.log("shortDescription slice:", html.slice(descIndex, descIndex + 1000).replace(/\s+/g, ' '));
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
