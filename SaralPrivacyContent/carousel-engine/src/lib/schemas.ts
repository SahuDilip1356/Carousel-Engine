import { z } from 'zod';

export const SlideRoleSchema = z.enum([
  'hook',
  'why_it_matters',
  'what_teams_get_wrong',
  'correct_principle',
  '3_step_fix',
  'visual_example',
  'verdict',
  'cta'
]);

export const SlideSchema = z.object({
  slide_number: z.number().int().min(1).max(8),
  role: SlideRoleSchema,
  headline: z.string().describe("Sentence case, punchy, active voice"),
  body_lines: z.array(z.string()).describe("No legalese. Keep short and operational."),
  visual_intent: z.string().describe("Directions for the visual renderer or Higgsfield API context."),
  background_style: z.enum(['trust_navy', 'cloud_50', 'white']),
  needs_image: z.boolean(),
});

export const SlidePlanSchema = z.object({
  deck_title: z.string(),
  slides: z.array(SlideSchema).length(8, "The SaralPrivacy format requires exactly 8 slides"),
});

export const AudioSpecSchema = z.object({
  prompt: z.string().describe("A prompt for Suno AI to generate background music. e.g. soothing, corporate lofi, calm, professional, no lyrics"),
  mood: z.string(),
});
