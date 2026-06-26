import fs from 'fs';

function main() {
  const html = fs.readFileSync('youtube.html', 'utf-8');
  
  // Look for length_seconds in URL-encoded form
  const decoded = decodeURIComponent(html);
  
  const match1 = decoded.match(/"lengthSeconds"\s*:\s*"(\d+)"/i);
  const match2 = decoded.match(/"length_seconds"\s*:\s*"(\d+)"/i);
  const match3 = decoded.match(/length_seconds=(\d+)/i);
  const match4 = decoded.match(/"approxDurationMs"\s*:\s*"(\d+)"/i);
  
  console.log("Match 1 (lengthSeconds):", match1 ? match1[0] : "Not found");
  console.log("Match 2 (length_seconds):", match2 ? match2[0] : "Not found");
  console.log("Match 3 (length_seconds=):", match3 ? match3[0] : "Not found");
  console.log("Match 4 (approxDurationMs):", match4 ? match4[0] : "Not found");

  // Let's search inside decoded for videoDetails
  const detailsIdx = decoded.indexOf('"videoDetails"');
  if (detailsIdx !== -1) {
    console.log("Found videoDetails in decoded HTML at index:", detailsIdx);
    console.log(decoded.slice(detailsIdx, detailsIdx + 500));
  } else {
    console.log("videoDetails not found in decoded HTML");
  }
}

main();
