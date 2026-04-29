/**
 * POST /api/generate
 * Main carousel generation endpoint
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateCarousel } from '@/lib/ai/slide-generator';
import { scrapeUrl } from '@/lib/utils/scraper';
import { CarouselRequest } from '@/lib/slides/types';

const RequestSchema = z.object({
  inputType: z.enum(['text', 'url', 'both']),
  textInput: z.string().optional(),
  urlInput: z.string().optional(),
  context: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request
    const validated = RequestSchema.parse(body);
    
    // Build full topic based on input type
    let topic = '';
    let scrapedContent: string | undefined;
    
    switch (validated.inputType) {
      case 'text':
        if (!validated.textInput || validated.textInput.length < 20) {
          return NextResponse.json(
            { success: false, error: 'Text input must be at least 20 characters' },
            { status: 400 }
          );
        }
        topic = validated.textInput;
        break;
        
      case 'url':
        if (!validated.urlInput) {
          return NextResponse.json(
            { success: false, error: 'URL is required' },
            { status: 400 }
          );
        }
        // Scrape URL content
        const scraped = await scrapeUrl(validated.urlInput);
        topic = scraped.title;
        scrapedContent = scraped.content;
        break;
        
      case 'both':
        if (!validated.textInput || !validated.urlInput) {
          return NextResponse.json(
            { success: false, error: 'Both text and URL are required when using "both" input type' },
            { status: 400 }
          );
        }
        const scrapedBoth = await scrapeUrl(validated.urlInput);
        topic = validated.textInput;
        scrapedContent = scrapedBoth.content;
        break;
    }
    
    // Generate carousel
    const carousel = await generateCarousel(topic, scrapedContent);
    
    return NextResponse.json({
      success: true,
      data: carousel,
    });
    
  } catch (error) {
    console.error('Generation API error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid request format',
          details: error.issues 
        },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Failed to generate carousel' },
      { status: 500 }
    );
  }
}
