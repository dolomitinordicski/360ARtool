async function main() {
  const videoUrl = 'https://www.youtube.com/watch?v=K1zvKMSDBqw';
  const url = `https://noembed.com/embed?url=${encodeURIComponent(videoUrl)}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log("=== Noembed Response ===");
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error calling noembed:", error);
  }
}

main();
