/**
 * KEI AI Image Prompt Generation
 * Creates professional image prompts for each slide
 */

import { Slide, ImagePrompt, SlideRole } from '@/lib/slides/types';
import { IMAGE_CONFIG, VISUAL_INTENTS } from '@/lib/brand/constants';

export function generateImagePrompts(slides: Slide[]): ImagePrompt[] {
  return slides.map((slide) => {
    const baseIntent = getBaseIntent(slide.role);
    const contextSpecific = buildContextSpecific(slide);
    
    // Compose full prompt with brand suffix
    const prompt = `${baseIntent}, ${contextSpecific}. ${IMAGE_CONFIG.brandSuffix}`;
    
    return {
      slideNumber: slide.slideNumber,
      prompt,
      negativePrompt: IMAGE_CONFIG.negativePrompt,
      slideRole: slide.role,
    };
  });
}

function getBaseIntent(role: SlideRole): string {
  // Detailed visual directions for each slide type
  const intents: Record<SlideRole, string> = {
    hook: 
      'Professional Indian business person showing concern while reviewing documents or screen, ' +
      'subtle tension in expression, modern office with natural lighting, ' +
      'uncluttered desk, sharp focus on face, navy and teal color harmony',
    
    why_it_matters: 
      'Abstract visualization of trust and data flow, ' +
      'Indian professional connecting with customer through digital interface, ' +
      'warm professional lighting, clean modern aesthetic, ' +
      'sense of connection and reliability',
    
    what_teams_get_wrong: 
      'Split visual contrast: confused professional vs confident professional, ' +
      'same person showing transformation from uncertainty to clarity, ' +
      'Indian office setting, natural window light, ' +
      'subtle before/after composition without text',
    
    correct_principle: 
      'Organized documentation on clean desk, ' +
      'Indian professional reviewing clear paperwork or screen, ' +
      'sense of order and authority, minimal composition, ' +
      'professional color grading, navy blue accents',
    
    '3_step_fix': 
      'Progressive action imagery: checklist completion, ' +
      'Indian professional actively working through steps, ' +
      'green verification accent, sense of accomplishment, ' +
      'modern workspace, purposeful motion',
    
    visual_example: 
      'Side-by-side comparison composition, ' +
      'split screen visual of before and after states, ' +
      'Indian professional showing two different approaches, ' +
      'clear visual contrast, editorial photography style',
    
    verdict: 
      'Confident Indian professional with decisive posture, ' +
      'strong confident expression, clarity and authority, ' +
      'modern office backdrop, professional lighting, ' +
      'upper body portrait, navy overlay compatible lighting',
    
    cta: 
      'Inviting professional gesture, Indian business person ' +
      'suggesting forward movement or next step, ' +
      'open body language, welcoming expression, ' +
      'modern office corridor or doorway, sense of progression',
  };
  
  return intents[role];
}

function buildContextSpecific(slide: Slide): string {
  // Extract keywords from headline for context
  const headline = slide.headline.toLowerCase();
  
  // Map content themes to visual elements
  if (headline.includes('consent') || headline.includes('checkbox')) {
    return 'focus on digital forms and user interface elements';
  }
  
  if (headline.includes('data') || headline.includes('retention')) {
    return 'data visualization elements, organized information flow';
  }
  
  if (headline.includes('form') || headline.includes('document')) {
    return 'clean documentation and paperwork context';
  }
  
  if (headline.includes('customer') || headline.includes('trust')) {
    return 'customer relationship imagery, trust-building context';
  }
  
  if (headline.includes('security') || headline.includes('protect')) {
    return 'security and protection imagery without theatrical elements';
  }
  
  if (headline.includes('audit') || headline.includes('assessment')) {
    return 'professional review and evaluation context';
  }
  
  // Default context
  return 'professional business context relevant to Indian privacy practices';
}

// Optional: Generate KEI AI API request payload
export interface KEIAIRequest {
  prompt: string;
  negative_prompt: string;
  aspect_ratio: string;
  style: string;
  seed?: number;
}

export function buildKEIRequest(imagePrompt: ImagePrompt): KEIAIRequest {
  return {
    prompt: imagePrompt.prompt,
    negative_prompt: imagePrompt.negativePrompt,
    aspect_ratio: IMAGE_CONFIG.aspectRatio,
    style: IMAGE_CONFIG.style,
  };
}

// Format prompts for display in UI
export function formatPromptsForDisplay(imagePrompts: ImagePrompt[]): string {
  return imagePrompts
    .map((prompt) => 
      `--- SLIDE ${prompt.slideNumber} (${prompt.slideRole}) ---\n${prompt.prompt}\n`
    )
    .join('\n');
}

// Export prompts as JSON for API use
export function exportPromptsAsJSON(imagePrompts: ImagePrompt[]): string {
  return JSON.stringify(
    imagePrompts.map((p) => ({
      slide: p.slideNumber,
      role: p.slideRole,
      prompt: p.prompt,
      negative_prompt: p.negativePrompt,
      aspect_ratio: IMAGE_CONFIG.aspectRatio,
      style: IMAGE_CONFIG.style,
    })),
    null,
    2
  );
}
