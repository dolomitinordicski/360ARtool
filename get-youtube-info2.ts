import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Find <meta name="title" content="..."> or similar
  const metaTitle = html.match(/<meta\s+name="title"\s+content="([^"]*)"/i) || html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i);
  console.log("Meta Title:", metaTitle ? metaTitle[1] : "Not found");

  const metaDesc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i);
  console.log("Meta Description:", metaDesc ? metaDesc[1] : "Not found");

  // Let's search for "ytInitialPlayerResponse" and see what's in there
  const index = html.indexOf('ytInitialPlayerResponse');
  if (index !== -1) {
    console.log("Found ytInitialPlayerResponse at index:", index);
    const slice = html.slice(index, index + 2000);
    console.log("ytInitialPlayerResponse slice:\n", slice);
  } else {
    console.log("ytInitialPlayerResponse not found as raw string");
  }

  // Let's search for "videoDetails"
  const detailsIndex = html.indexOf('"videoDetails"');
  if (detailsIndex !== -1) {
    console.log("Found videoDetails at index:", detailsIndex);
    console.log("videoDetails slice:\n", html.slice(detailsIndex, detailsIndex + 1000));
  }
}

main();
