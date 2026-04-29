/**
 * SaralPrivacy v3 Brand Constants
 * Hard-coded rules for the carousel engine
 */

export const BRAND_COLORS = {
  // Primary
  trustNavy: '#121A2E',
  cloud50: '#F7F9FC',
  
  // Accents
  verificationGreen: '#07B981',
  assuranceTeal: '#35B6AE',
  signalGold: '#E8AB42',
  
  // Text
  slate700: '#334155',
  slate400: '#94A3B8',
  white: '#FFFFFF',
} as const;

export const TYPOGRAPHY = {
  headlineFont: '"Inter Display", "Inter", system-ui, sans-serif',
  bodyFont: '"Inter", system-ui, sans-serif',
} as const;

export const SLIDE_DEFAULTS = {
  count: 8,
  primaryCTA: 'Take Free Assessment',
} as const;

export const PROHIBITED_PHRASES = [
  'legal compliance',
  'compliance solution',
  'regulatory nightmare',
  'legal footnote', // use "business consequence" instead
  'violation', // too fear-inducing without context
] as const;

export const VOICE_RULES = [
  'Lead with business consequence',
  'Focus on the next action',
  'Use active voice',
  'Provide strong, reusable verdicts',
  'No unexplained jargon',
  'No fear-mongering',
  'No startup-bro hype',
  'Prefer "privacy readiness" over "legal compliance"',
] as const;

export const REPLACEMENTS: Record<string, string> = {
  'legal compliance': 'privacy readiness',
  'compliant': 'privacy-ready',
  'legal requirement': 'business standard',
  'violation': 'gap',
};

// Background assignment by slide number (hard-coded)
export const SLIDE_BACKGROUNDS: Record<number, 'trust_navy' | 'cloud_50'> = {
  1: 'trust_navy',  // Hook
  2: 'cloud_50',    // Why it matters
  3: 'cloud_50',    // What teams get wrong
  4: 'cloud_50',    // Correct principle
  5: 'cloud_50',    // 3-step fix
  6: 'cloud_50',    // Visual example
  7: 'trust_navy',  // Verdict
  8: 'trust_navy',  // CTA
};

// Slide roles in order
export const SLIDE_ROLES = [
  'hook',
  'why_it_matters',
  'what_teams_get_wrong',
  'correct_principle',
  '3_step_fix',
  'visual_example',
  'verdict',
  'cta',
] as const;

// Visual intent guidance for image generation
export const VISUAL_INTENTS: Record<string, string> = {
  hook: 'problem-focused imagery showing concern, tension, or a mistake being made',
  why_it_matters: 'business impact visualization, customer trust, data flow',
  what_teams_get_wrong: 'confusion vs clarity, myth-busting scene',
  correct_principle: 'organized documentation, clarity, authority',
  '3_step_fix': 'checklist completion, progress indicators, action',
  visual_example: 'before and after comparison, side-by-side',
  verdict: 'confident professional, decisive posture, clarity',
  cta: 'inviting gesture, next step, forward movement',
};

// Image generation constants
export const IMAGE_CONFIG = {
  aspectRatio: '4:5',
  style: 'professional editorial',
  brandSuffix: 'Authentic Indian professionals in modern office settings, natural light, uncluttered composition, premium editorial style, sharp focus, professional color grading',
  negativePrompt: 'cartoon, 3D render, heavy gradients, text, watermark, cluttered background, western faces, non-professional, blurry, low quality',
};

// Validation thresholds
export const VALIDATION_THRESHOLDS = {
  minHeadlineLength: 10,
  maxHeadlineLength: 100,
  maxBodyLines: 3,
  maxBodyLineLength: 120,
  minBrandScore: 85,
};
