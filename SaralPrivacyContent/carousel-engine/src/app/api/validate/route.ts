/**
 * POST /api/validate
 * Brand compliance validation endpoint
 */

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { validateBrandCompliance, autoFixSlide } from '@/lib/brand/validators';
import { Slide } from '@/lib/slides/types';

const RequestSchema = z.object({
  slides: z.array(z.object({
    slideNumber: z.number(),
    role: z.enum(['hook', 'why_it_matters', 'what_teams_get_wrong', 'correct_principle', '3_step_fix', 'visual_example', 'verdict', 'cta']),
    headline: z.string(),
    bodyLines: z.array(z.string()),
    backgroundStyle: z.enum(['trust_navy', 'cloud_50']),
    visualIntent: z.string(),
  })),
  autoFix: z.boolean().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slides, autoFix } = RequestSchema.parse(body);
    
    let processedSlides: Slide[] = slides;
    
    // Auto-fix if requested
    if (autoFix) {
      processedSlides = slides.map(autoFixSlide);
    }
    
    // Validate compliance
    const compliance = validateBrandCompliance(processedSlides);
    
    return NextResponse.json({
      success: true,
      data: {
        compliance,
        slides: processedSlides,
        fixed: autoFix,
      },
    });
    
  } catch (error) {
    console.error('Validation API error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid slide data', details: error.issues },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Validation failed' },
      { status: 500 }
    );
  }
}
