/**
 * POST /api/scrape
 * URL content extraction endpoint
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { scrapeUrl, isValidUrl } from '@/lib/utils/scraper';

const RequestSchema = z.object({
  url: z.string(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = RequestSchema.parse(body);
    
    // Validate URL format
    if (!isValidUrl(url)) {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }
    
    // Scrape content
    const scraped = await scrapeUrl(url);
    
    return NextResponse.json({
      success: true,
      data: scraped,
    });
    
  } catch (error) {
    console.error('Scrape API error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request', details: error.issues },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Failed to scrape URL' },
      { status: 500 }
    );
  }
}
