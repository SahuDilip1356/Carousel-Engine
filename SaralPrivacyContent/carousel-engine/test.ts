// Load dotenv First!
import { resolve } from 'path';
import { config } from 'dotenv';
config({ path: resolve(__dirname, '.env.local') });

// Then import the extractor
import { generateCarouselData } from './src/lib/extractor';

async function run() {
  const testUrl = "https://saralprivacy.com/briefings/2026-04-07-big-clients-are-asking-this-one-question-now";
  console.log(`Testing extraction on: ${testUrl}...`);
  try {
    const data = await generateCarouselData(testUrl);
    console.log("SUCCESS! Payload Generated:");
    console.log(JSON.stringify(data, null, 2));
  } catch (err: any) {
    if (err.message.includes("401")) {
       console.error("❌ FAILED: API Key is invalid or missing!");
       console.error("Please open '.env.local' and replace 'your_openrouter_api_key_here' with your real key.");
    } else {
       console.error("FAILED:");
       console.error(err.response?.data || err.message || err);
    }
  }
}

run();
