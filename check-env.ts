import dotenv from 'dotenv';
dotenv.config();

console.log("GEMINI_API_KEY present:", !!process.env.GEMINI_API_KEY);
if (process.env.GEMINI_API_KEY) {
  console.log("Length:", process.env.GEMINI_API_KEY.length);
}
