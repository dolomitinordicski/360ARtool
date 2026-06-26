import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube_googlebot.html', 'utf-8');
  
  // Search for og:title or title tag
  const titleTag = html.match(/<title>(.*?)<\/title>/i);
  console.log("Title Tag:", titleTag ? titleTag[1] : "Not found");

  const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i) || html.match(/<meta\s+name="title"\s+content="([^"]*)"/i);
  console.log("OG Title:", ogTitle ? ogTitle[1] : "Not found");

  // Let's search for "chapters" or "chapter" in the HTML
  const chapterMatches = html.match(/chapter/gi);
  console.log("Chapter keyword occurrences:", chapterMatches ? chapterMatches.length : 0);

  // Let's search for any timestamps like "0:00", "01:30" or other MM:SS strings in the text
  const timestampRegex = /\b\d{1,2}:\d{2}\b/g;
  const timeStrings = html.match(timestampRegex);
  console.log("Total timestamp-like strings:", timeStrings ? timeStrings.length : 0);
  if (timeStrings) {
    const uniqueTimeStrings = Array.from(new Set(timeStrings)).filter(t => {
      const parts = t.split(':');
      const min = parseInt(parts[0], 10);
      const sec = parseInt(parts[1], 10);
      return min <= 11 && sec < 60; // our video is 11:21
    });
    console.log("Unique valid timestamps under 11m21s:", uniqueTimeStrings.sort());
  }
}

main();
