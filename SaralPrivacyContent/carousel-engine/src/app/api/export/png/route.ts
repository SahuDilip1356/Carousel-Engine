/**
 * POST /api/export/png
 * Export carousel as PNG sequence (ZIP)
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';

const RequestSchema = z.object({
  slides: z.array(z.object({
    slideNumber: z.number(),
    role: z.enum(['hook', 'why_it_matters', 'what_teams_get_wrong', 'correct_principle', '3_step_fix', 'visual_example', 'verdict', 'cta']),
    headline: z.string(),
    bodyLines: z.array(z.string()),
    backgroundStyle: z.enum(['trust_navy', 'cloud_50']),
    visualIntent: z.string(),
  })),
  images: z.array(z.string()).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slides } = RequestSchema.parse(body);
    
    // For MVP, we'll return a mock ZIP with the slide data
    // In production, this would use Remotion or Puppeteer to render actual images
    
    // Create a simple text representation of slides for now
    const slideData = slides.map((slide, index) => ({
      slideNumber: slide.slideNumber,
      role: slide.role,
      headline: slide.headline,
      bodyLines: slide.bodyLines,
      background: slide.backgroundStyle,
      imageIndex: index,
    }));
    
    // For now, return JSON with instructions
    // In production: use JSZip to create actual ZIP with rendered PNGs
    return NextResponse.json({
      success: true,
      message: 'PNG export ready (placeholder)',
      data: {
        slides: slideData,
        note: 'In production: Returns ZIP with 8 rendered PNG slides (1080x1350)',
      },
    });
    
  } catch (error) {
    console.error('PNG export error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid slide data', details: error.issues },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Export failed' },
      { status: 500 }
    );
  }
}
