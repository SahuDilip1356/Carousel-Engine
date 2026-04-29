import { NextResponse } from 'next/server';
import { load } from 'cheerio';
import OpenAI from 'openai';
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { SlidePlanSchema, AudioSpecSchema } from '@/lib/schemas';
import { VOICE_RULES } from '@/lib/BrandConstants';

// Base OpenRouter setup (using the exact OpenAI SDK interface)
const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY || 'dummy_key',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000', 
    'X-Title': 'SaralPrivacy Generator',
  }
});

const OrchestratorOutputSchema = z.object({
  slide_plan: SlidePlanSchema,
  audio_spec: AudioSpecSchema,
});

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // 1. Scrape the URL
    const pageResponse = await fetch(url);
    const html = await pageResponse.text();
    const $ = load(html);
    
    // Clean up non-content
    $('script, style, nav, footer, header').remove();
    const rawText = $('body').text().replace(/\s+/g, ' ').trim();
    // Pass up to 8000 characters context window
    const sourceContent = rawText.substring(0, 8000); 

    // 2. Prepare the LLM Master Prompt
    const systemPrompt = `
You are the master orchestrator for the SaralPrivacy "Showstopper" Carousel Engine.
Your job is to read the source content and compile an exact 8-slide script.
Audience: Indian SMB owners, D2C brands, CA Firms.

Voice & Tone Rules:
- ${VOICE_RULES.join('\n- ')}
- Ensure exactly 8 slides covering Hook, Why it matters, What teams get wrong, Correct principle, 3-step fix, visual example, verdict, CTA.
- Do NOT use the exact phrase "legal compliance". Use "privacy readiness" or "trust standard".
- Return ONLY valid JSON matching the schema provided. Check your work carefully.
- Output an audio_spec that Suno AI can use to generate soothing background music for this exact topic (e.g., "ambient, soothing corporate lo-fi, light acoustic guitar, calm").
`;

    // 3. Request Generation from OpenRouter
    // @ts-ignore - zod-to-json-schema type compatibility
    const responseFormatSchema = zodToJsonSchema(OrchestratorOutputSchema, "OrchestratorOutput");
    
    const completion = await openai.chat.completions.create({
      model: 'anthropic/claude-3.5-sonnet', // Extremely reliable for strict JSON structures
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Source URL: ${url}\nSource Text:\n${sourceContent}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.2, // Low temperature ensures it strictly follows the brand rules
    });

    const responseContent = completion.choices[0].message.content;
    
    if (!responseContent) {
      throw new Error("No content returned from LLM");
    }

    // 4. Force JSON Validation through Zod
    const parsedData = OrchestratorOutputSchema.parse(JSON.parse(responseContent));

    return NextResponse.json({
      success: true,
      data: parsedData
    });

  } catch (error) {
    console.error("Orchestrator Error:", error);
    return NextResponse.json({ 
      error: 'Failed to orchestrate content',
      details: error instanceof Error ? error.message : String(error)
    }, { status: 500 });
  }
}
