import * as cheerio from 'cheerio';
import OpenAI from 'openai';
import { zodResponseFormat } from 'openai/helpers/zod';
import { CarouselSchema, CarouselOutput } from './schema';
import { getRandomTrackByMood } from '@/config/audio';

// Helper to get OpenAI client so it loads env variables at runtime
function getOpenAIClient() {
  return new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
      'HTTP-Referer': 'http://localhost:3000', // Required by OpenRouter
      'X-Title': 'SaralPrivacy Carousel Engine', // Required by OpenRouter
    },
  });
}


export async function scrapeUrl(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch URL: ${response.statusText}`);
  }
  const html = await response.text();
  const $ = cheerio.load(html);

  // Strip scripts and styles
  $('script, style, noscript, iframe, img, svg').remove();

  // Extract text from the main article body if possible, fallback to body
  const articleNode = $('article').length ? $('article') : $('body');
  
  // Clean text by replacing multiple whitespace/newlines
  const textContent = articleNode.text().replace(/\s+/g, ' ').trim();
  
  return textContent;
}

export async function generateCarouselData(url: string) {
  // 1. Scrape the URL content
  const contentText = await scrapeUrl(url);

  console.log(`Extracted ~${contentText.length} characters from URL. Generating slides...`);

  // 2. Call LLM (OpenRouter) to generate the schema
  const openai = getOpenAIClient();
  const completion = await openai.chat.completions.create({
    model: 'openai/gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: `You are a master B2B copywriter representing SaralPrivacy. Your job is to convert long-form daily briefings into highly engaging, suspenseful, and valuable 8-slide carousel content.
Rules:
1. Always output exactly 8 slides in the specific required order structure.
2. Headlines must be extremely short and punchy.
3. The body should be highly informative but completely free of legal jargon. Simplify 'DPDPA' concepts to basic business risk/reward.
4. Set a singular mood for the entire piece.
5. Provide detailed, literal visual prompts for an AI video generator. Describe what is seen with cinematic framing.

Return ONLY a raw valid JSON object matching this exact TypeScript structure:
{
  "mood": "corporate" | "tech" | "motivational" | "happy" | "energetic" | "sentimental" | "general",
  "slides": [
    {
       "slide_number": 1,
       "type": "title" | "problem" | "threat" | "example" | "solution_step_1" | "solution_step_2" | "quote" | "cta",
       "headline": "string",
       "body": "string",
       "visual_prompt": "string"
    }
  ] // Ensure exactly 8 slides
}`
      },
      {
        role: 'user',
        content: `Please process the following article into an 8-slide carousel.\n\nARTICLE SOURCE URL: ${url}\n\nARTICLE CONTENT:\n${contentText.slice(0, 8000)}` 
      }
    ],
    // Strongly enforce JSON response
    response_format: { type: "json_object" },
    temperature: 0.7,
  });

  // 3. Extract the LLM structure
  const content = completion.choices[0].message.content;
  if (!content) {
      throw new Error("Failed to get LLM response content");
  }
  const result: CarouselOutput = JSON.parse(content);

  // 4. Attach Audio Track matching the mood
  const audioTrack = getRandomTrackByMood(result.mood);

  // Return the complete State Machine payload
  return {
    id: `carousel_${Date.now()}`,
    source_url: url,
    audio: {
      mood: result.mood,
      track_id: audioTrack.id,
      track_filename: audioTrack.filename
    },
    slides: result.slides
  };
}
