/**
 * 8-Slide Carousel Generator
 * Main orchestration for the carousel creation pipeline
 */

import { Slide, SlideRole, CarouselResponse, BrandComplianceReport, ImagePrompt } from '@/lib/slides/types';
import { generateJSON } from './openrouter-client';
import { buildPrompt, applyPostProcessing, SLIDE_PROMPTS } from './prompts';
import { validateBrandCompliance } from '@/lib/brand/validators';
import { generateImagePrompts } from './kei-image-prompts';
import { SLIDE_BACKGROUNDS } from '@/lib/brand/constants';

interface SlideGenerationResult {
  slide: Slide;
  rawContent: { headline: string; bodyLines: string[] };
}

export async function generateCarousel(
  topic: string,
  scrapedContent?: string
): Promise<CarouselResponse> {
  const startTime = Date.now();
  const id = `carousel_${Date.now()}`;
  
  // Combine topic with scraped content if available
  const fullContext = scrapedContent 
    ? `${topic}\n\nAdditional context from source:\n${scrapedContent.slice(0, 3000)}`
    : topic;
  
  console.log(`[${id}] Starting carousel generation...`);
  
  // Generate slides sequentially to maintain narrative flow
  const slides: Slide[] = [];
  const previousContents: string[] = [];
  
  const slideRoles: SlideRole[] = [
    'hook',
    'why_it_matters',
    'what_teams_get_wrong',
    'correct_principle',
    '3_step_fix',
    'visual_example',
    'verdict',
    'cta',
  ];
  
  for (let i = 0; i < slideRoles.length; i++) {
    const role = slideRoles[i];
    const slideNumber = i + 1;
    
    console.log(`[${id}] Generating slide ${slideNumber} (${role})...`);
    
    try {
      const previousContent = previousContents.join('\n\n');
      const result = await generateSlide(role, slideNumber, fullContext, previousContent);
      
      slides.push(result.slide);
      previousContents.push(`Slide ${slideNumber} (${role}): ${result.slide.headline}`);
      
    } catch (error) {
      console.error(`[${id}] Failed to generate slide ${slideNumber}:`, error);
      // Use fallback slide
      slides.push(getFallbackSlide(role, slideNumber));
    }
  }
  
  console.log(`[${id}] All slides generated. Validating brand compliance...`);
  
  // Validate brand compliance
  const compliance = validateBrandCompliance(slides);
  
  console.log(`[${id}] Brand score: ${compliance.score}/100`);
  
  // Generate image prompts
  console.log(`[${id}] Generating image prompts...`);
  const imagePrompts = generateImagePrompts(slides);
  
  const duration = Date.now() - startTime;
  console.log(`[${id}] Generation complete in ${duration}ms`);
  
  return {
    id,
    topic: topic.slice(0, 100),
    slides,
    imagePrompts,
    compliance,
    generatedAt: new Date().toISOString(),
  };
}

async function generateSlide(
  role: SlideRole,
  slideNumber: number,
  topic: string,
  previousContent: string
): Promise<SlideGenerationResult> {
  const prompt = buildPrompt(role, {
    topic,
    previousContent: previousContent.slice(0, 1500), // Limit context
  });
  
  try {
    // Generate with OpenRouter
    const rawContent = await generateJSON<{ headline: string; bodyLines: string[] }>(prompt);
    
    // Apply post-processing (replacements, case fixes)
    const processed = applyPostProcessing(rawContent);
    
    // Build slide with hard-coded background
    const slide: Slide = {
      slideNumber,
      role,
      headline: processed.headline,
      bodyLines: processed.bodyLines.slice(0, 3), // Max 3 lines
      backgroundStyle: SLIDE_BACKGROUNDS[slideNumber],
      visualIntent: getVisualIntent(role),
    };
    
    return { slide, rawContent };
    
  } catch (error) {
    console.error(`Error generating slide ${slideNumber}:`, error);
    throw error;
  }
}

function getVisualIntent(role: SlideRole): string {
  const intents: Record<SlideRole, string> = {
    hook: 'problem-focused imagery showing concern, tension, mistake',
    why_it_matters: 'business impact, trust visualization, data flow',
    what_teams_get_wrong: 'confusion vs clarity, myth-busting',
    correct_principle: 'organized documentation, clarity, authority',
    '3_step_fix': 'checklist, progress, action-oriented',
    visual_example: 'before/after comparison, side-by-side',
    verdict: 'confident professional, decisive posture',
    cta: 'inviting gesture, next step, forward movement',
  };
  
  return intents[role];
}

function getFallbackSlide(role: SlideRole, slideNumber: number): Slide {
  const fallbacks: Record<SlideRole, { headline: string; bodyLines: string[] }> = {
    hook: {
      headline: 'Your privacy approach needs a second look.',
      bodyLines: ['Common mistakes hide in plain sight.'],
    },
    why_it_matters: {
      headline: 'This affects your customer trust directly.',
      bodyLines: ['Trust lost is harder to rebuild than data secured.'],
    },
    what_teams_get_wrong: {
      headline: '"We handle it later." That is the mistake.',
      bodyLines: ['Deferring privacy creates bigger gaps.'],
    },
    correct_principle: {
      headline: 'Privacy is a process, not a project.',
      bodyLines: ['Build it into your workflow from day one.'],
    },
    '3_step_fix': {
      headline: 'How to fix it',
      bodyLines: [
        '1. Audit what data you collect',
        '2. Document why you need it',
        '3. Delete what you do not use',
      ],
    },
    visual_example: {
      headline: 'See the difference',
      bodyLines: ['Before: Reactive. After: Built-in.'],
    },
    verdict: {
      headline: 'Privacy ready beats privacy perfect.',
      bodyLines: [],
    },
    cta: {
      headline: 'Take Free Assessment',
      bodyLines: ['Get your privacy readiness score.'],
    },
  };
  
  const fallback = fallbacks[role];
  
  return {
    slideNumber,
    role,
    headline: fallback.headline,
    bodyLines: fallback.bodyLines,
    backgroundStyle: SLIDE_BACKGROUNDS[slideNumber],
    visualIntent: getVisualIntent(role),
  };
}
