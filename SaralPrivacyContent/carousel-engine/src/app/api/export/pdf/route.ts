/**
 * POST /api/export/pdf
 * Export carousel as single PDF document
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
    
    // For MVP, we'll generate a simple HTML-based PDF
    // In production, this would use Puppeteer or similar
    
    const html = generateCarouselHTML(slides);
    
    // For now, return the HTML as a downloadable file
    // In production: use Puppeteer to render HTML to PDF
    const htmlBlob = new Blob([html], { type: 'text/html' });
    
    return new NextResponse(htmlBlob, {
      headers: {
        'Content-Type': 'text/html',
        'Content-Disposition': `attachment; filename="carousel-preview-${Date.now()}.html"`,
      },
    });
    
  } catch (error) {
    console.error('PDF export error:', error);
    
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

function generateCarouselHTML(slides: any[]): string {
  const BRAND_COLORS = {
    trustNavy: '#121A2E',
    cloud50: '#F7F9FC',
    verificationGreen: '#07B981',
    signalGold: '#E8AB42',
    slate700: '#334155',
    white: '#FFFFFF',
  };

  const slidesHTML = slides.map((slide) => {
    const isDark = slide.backgroundStyle === 'trust_navy';
    const bgColor = isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.cloud50;
    const textColor = isDark ? BRAND_COLORS.white : BRAND_COLORS.slate700;
    
    const bodyLinesHTML = slide.bodyLines.map((line: string) => {
      if (line.match(/^\d\./)) {
        const num = line.charAt(0);
        const text = line.slice(2).trim();
        return `
          <div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 8px;">
            <div style="width: 24px; height: 24px; border-radius: 50%; background: ${isDark ? BRAND_COLORS.signalGold : BRAND_COLORS.verificationGreen}; color: ${isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.white}; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; flex-shrink: 0;">${num}</div>
            <span style="font-size: 16px; line-height: 1.5;">${text}</span>
          </div>
        `;
      }
      return `<p style="font-size: 16px; line-height: 1.5; margin-bottom: 8px;">${line}</p>`;
    }).join('');
    
    return `
      <div style="page-break-after: always; width: 1080px; height: 1350px; background: ${bgColor}; color: ${textColor}; padding: 80px; box-sizing: border-box; display: flex; flex-direction: column; position: relative;">
        <div style="position: absolute; top: 40px; left: 80px; display: flex; align-items: center; gap: 12px;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: ${isDark ? BRAND_COLORS.signalGold : BRAND_COLORS.verificationGreen}; color: ${isDark ? BRAND_COLORS.trustNavy : BRAND_COLORS.white}; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;">${slide.slideNumber}</div>
          <span style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; font-weight: 500; opacity: 0.7;">${slide.role.replace(/_/g, ' ')}</span>
        </div>
        
        <div style="margin-top: 120px;">
          <h2 style="font-size: 48px; font-weight: 700; line-height: 1.2; margin-bottom: 40px; font-family: 'Inter Display', system-ui, sans-serif;">${slide.headline}</h2>
          <div style="${isDark ? 'opacity: 0.9;' : ''}">${bodyLinesHTML}</div>
        </div>
      </div>
    `;
  }).join('');

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>SaralPrivacy Carousel</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { margin: 0; font-family: 'Inter', system-ui, sans-serif; }
    @media print {
      div { page-break-after: always; }
    }
  </style>
</head>
<body>
  ${slidesHTML}
</body>
</html>
  `;
}
