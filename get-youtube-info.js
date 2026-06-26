const fs = require('fs');

async function main() {
  const url = 'https://www.youtube.com/watch?v=K1zvKMSDBqw';
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept-Language': 'it,en-US;q=0.9,en;q=0.8'
      }
    });
    const html = await res.text();
    fs.writeFileSync('youtube.html', html);
    console.log("Saved HTML. Size:", html.length);

    // Let's search for keywords in HTML
    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    console.log("Title:", titleMatch ? titleMatch[1] : "Not found");

    // Let's find "ytInitialPlayerResponse" or "shortDescription"
    const playerResponseMatch = html.match(/ytInitialPlayerResponse\s*=\s*({.*?});/);
    if (playerResponseMatch) {
      console.log("Found ytInitialPlayerResponse");
      const data = JSON.parse(playerResponseMatch[1]);
      const videoDetails = data.videoDetails || {};
      console.log("Video Title:", videoDetails.title);
      console.log("Length Seconds:", videoDetails.lengthSeconds);
      console.log("Short Description:", videoDetails.shortDescription);
      
      // Let's check for subtitles/captions
      const captions = data.captions || {};
      console.log("Captions available:", !!captions.playerCaptionsTracklistRenderer);
      if (captions.playerCaptionsTracklistRenderer) {
        console.log("Captions Tracks:", JSON.stringify(captions.playerCaptionsTracklistRenderer.captionTracks, null, 2));
      }
    } else {
      console.log("ytInitialPlayerResponse not found in html");
    }
  } catch (error) {
    console.error("Error fetching YouTube:", error);
  }
}

main();
