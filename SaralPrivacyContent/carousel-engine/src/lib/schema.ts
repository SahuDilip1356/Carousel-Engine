import { z } from "zod";

export const SlideSchema = z.object({
  slide_number: z.number().describe("The sequential number of the slide (1 to 8)."),
  type: z.enum([
    "title",
    "problem",
    "threat",
    "example",
    "solution_step_1",
    "solution_step_2",
    "quote",
    "cta"
  ]).describe("The conceptual category of this slide format."),
  headline: z.string().describe("A punchy, short headline for the slide (max 5-7 words)."),
  body: z.string().describe("The main explanatory text of the slide (max 2 sentences)."),
  visual_prompt: z.string().describe("A highly descriptive prompt for an AI video/image generator to create the background visuals for this specific slide. Describe lighting, subjects, and framing.")
});

export const CarouselSchema = z.object({
  mood: z.enum([
    "corporate",
    "tech",
    "motivational",
    "happy",
    "energetic",
    "sentimental",
    "general"
  ]).describe("The overall mood or tone of the article down to one of these specific keywords."),
  slides: z.array(SlideSchema)
    .length(8)
    .describe("Exactly 8 cohesive slides that tell a full story from hook to call to action.")
});

export type CarouselOutput = z.infer<typeof CarouselSchema>;
