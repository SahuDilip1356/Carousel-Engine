/**
 * Enhanced 8-Slide Prompt System with Narrative Energy
 * Based on video insights for matching visual energy to slide purpose
 */

import { SlideRole } from '@/lib/slides/types';

// Narrative energy levels for each slide (from video analysis)
export const NARRATIVE_ENERGY: Record<SlideRole, {
  level: 'high' | 'medium' | 'calm';
  mood: string;
  purpose: string;
  visualDirection: string;
  textPosition: string;
  lighting: string;
}> = {
  hook: {
    level: 'high',
    mood: 'attention-grabbing, scroll-stopping tension',
    purpose: 'STOP THE SCROLL - make user pause',
    visualDirection: 'problem-focused, dramatic, "oh no" realization moment',
    textPosition: 'Lower 60% (upper 40% reserved for visual impact)',
    lighting: 'High contrast, dramatic shadows, cinematic',
  },
  why_it_matters: {
    level: 'medium',
    mood: 'concern transforming to clarity',
    purpose: 'Create urgency - this affects your business',
    visualDirection: 'business impact, data visualization, trust erosion',
    textPosition: 'Upper 50% with supporting visual below',
    lighting: 'Professional, balanced, serious but not dark',
  },
  what_teams_get_wrong: {
    level: 'medium',
    mood: 'confusion → insight, myth-busting clarity',
    purpose: 'Kill a lazy assumption they\'ve been holding',
    visualDirection: 'before/after confusion, misconception visualization',
    textPosition: 'Center-weighted for comparison readability',
    lighting: 'Clear, bright, revelation moment',
  },
  correct_principle: {
    level: 'medium',
    mood: 'authoritative clarity, calm confidence',
    purpose: 'State the rule plainly and memorably',
    visualDirection: 'organized, clean, authoritative documentation',
    textPosition: 'Upper half for principle statement',
    lighting: 'Even, professional, trustworthy',
  },
  '3_step_fix': {
    level: 'medium',
    mood: 'action-oriented, progressive momentum',
    purpose: 'Give them the immediate checklist',
    visualDirection: 'progress indicators, checklist completion, forward motion',
    textPosition: 'Full height with clear numbered hierarchy',
    lighting: 'Bright, optimistic, achievement-focused',
  },
  visual_example: {
    level: 'medium',
    mood: 'contrast, comparison, pattern break',
    purpose: 'Show, don\'t just tell - the save-driving slide',
    visualDirection: 'side-by-side split screen, before/after dramatic',
    textPosition: 'Minimal text, let visual dominate',
    lighting: 'Clear contrast between both sides',
  },
  verdict: {
    level: 'high',
    mood: 'confident declaration, bold quotable',
    purpose: 'Give them a line they\'ll quote internally',
    visualDirection: 'confident professional, decisive posture, authority',
    textPosition: 'Centered, bold, maximum impact',
    lighting: 'Dramatic, high contrast, memorable',
  },
  cta: {
    level: 'calm',
    mood: 'inviting, forward movement, open door',
    purpose: 'Clear next step without pressure',
    visualDirection: 'welcoming gesture, next step, progression pathway',
    textPosition: 'Upper area with clear CTA button space below',
    lighting: 'Warm, inviting, hopeful',
  },
};

// Enhanced slide prompts with energy guidance
export const ENHANCED_SLIDE_PROMPTS: Record<SlideRole, string> = {
  hook: `
SLIDE 1: THE HOOK - Stop the Scroll
NARRATIVE ENERGY: HIGH - Attention-grabbing, scroll-stopping tension

MISSION: Make someone pause their infinite scroll. This is the 0.5 second test.

RULES:
1. Maximum 8 words (shorter = better)
2. Sentence case (not Title Case, not ALL CAPS)
3. Lead with the SPECIFIC mistake (not generic)
4. No questions (statements hit harder)
5. Create immediate tension or realization

VISUAL GUIDANCE FOR AI:
- Scene: Professional discovering a mistake, "oh no" moment
- Energy: High tension, dramatic realization
- Subject: Authentic Indian professional in modern office
- Lighting: High contrast, cinematic, dramatic shadows
- Composition: Subject lower half, upper 40% clear for headline overlay
- Color harmony: Trust Navy (#121A2E) compatible

TEXT PLACEMENT: Lower 60% of slide (reserve upper 40% for visual impact)

EXAMPLES THAT WORK:
✓ "Your consent checkbox is weaker than you think."
✓ "That form looks compliant. It is not."
✓ "Your D2C retention stack may be breaking consent logic."

EXAMPLES THAT FAIL:
✗ "Are You Compliant??" (questions, all caps)
✗ "The Shocking Truth About DPDPA" (clickbait, generic)
✗ "Legal Compliance Alert!" (prohibited phrase, fear)

OUTPUT FORMAT - JSON:
{
  "headline": "8 words max, sentence case, specific tension",
  "bodyLines": ["1 line max reinforcing the mistake"],
  "energy": "high",
  "visualMood": "dramatic realization moment"
}
`,

  why_it_matters: `
SLIDE 2: WHY IT MATTERS - Business Pain, Not Legal Definition
NARRATIVE ENERGY: MEDIUM - Concern transforming to clarity

MISSION: Turn the issue into business consequence. Not a legal footnote.

RULES:
1. Answer: "What breaks in the business if they ignore this?"
2. Lead with business consequence (trust, revenue, churn)
3. NOT a regulatory citation or law reference
4. One sharp consequence statement
5. Make it feel like forwardable internal memo content

VISUAL GUIDANCE FOR AI:
- Scene: Business impact visualization, customer trust, data flow
- Energy: Professional concern, serious but actionable
- Subject: Connection between business action and customer impact
- Lighting: Balanced, professional, serious but not dark
- Composition: Upper 50% text, supporting visual below
- Color harmony: Cloud 50 (#F7F9FC) background compatible

TEXT PLACEMENT: Upper 50% with supporting visual context below

EXAMPLES THAT WORK:
✓ "This is not a legal footnote. It is a trust leak."
✓ "Every unchecked box costs you customer confidence."
✓ "One bad consent form can void your entire retention campaign."

EXAMPLES THAT FAIL:
✗ "DPDPA Section 12 requires explicit consent..." (legal definition)
✗ "You could face penalties up to 4% of revenue..." (fear without fix)

OUTPUT FORMAT - JSON:
{
  "headline": "Business consequence, not legal",
  "bodyLines": ["What breaks if ignored", "Who suffers"],
  "energy": "medium",
  "visualMood": "trust and business impact"
}
`,

  what_teams_get_wrong: `
SLIDE 3: WHAT TEAMS GET WRONG - Kill One Lazy Assumption
NARRATIVE ENERGY: MEDIUM - Confusion transforming to insight

MISSION: Myth-bust a common shortcut. Quote the myth, then kill it.

RULES:
1. Identify ONE specific lazy assumption (not general)
2. Quote the myth in "" quotes (make it recognizable)
3. Refute immediately and sharply
4. Something they've actually said in meetings
5. No beating around the bush

VISUAL GUIDANCE FOR AI:
- Scene: Confusion vs clarity transformation, misconception revealed
- Energy: Revelation moment, insight breakthrough
- Subject: Same person showing before/after realization
- Lighting: Clear, bright, "lightbulb moment"
- Composition: Center-weighted for comparison readability
- Color harmony: Cloud 50 background with clarity indicators

TEXT PLACEMENT: Center-weighted for readability

EXAMPLES THAT WORK:
✓ ""If the user clicked, we're covered." Not quite."
✓ ""We have a privacy policy. That's enough." It is not."
✓ ""Small companies don't get audited." Wrong assumption."

EXAMPLES THAT FAIL:
✗ "Many companies think they're compliant when they're not" (vague, no quote)
✗ "You need to take privacy seriously" (generic advice)

OUTPUT FORMAT - JSON:
{
  "headline": ""Myth quote" sharp refutation",
  "bodyLines": ["Brief explanation of why it's wrong"],
  "energy": "medium",
  "visualMood": "confusion to clarity transformation"
}
`,

  correct_principle: `
SLIDE 4: THE CORRECT PRINCIPLE - Plain Operational Language
NARRATIVE ENERGY: MEDIUM - Authoritative clarity, calm confidence

MISSION: State the rule so simply they'll remember it.

RULES:
1. Plain operational language (not legal jargon)
2. Active voice only
3. Actionable, not theoretical
4. One clear principle statement
5. Make it feel like internal policy guidance

VISUAL GUIDANCE FOR AI:
- Scene: Organized documentation, clean desk, clarity
- Energy: Authoritative but approachable
- Subject: Professional with clear materials
- Lighting: Even, professional, trustworthy
- Composition: Upper half for principle statement
- Color harmony: Clean, organized aesthetic

TEXT PLACEMENT: Upper half for principle visibility

EXAMPLES THAT WORK:
✓ "Consent must be clear, specific, informed, and freely given."
✓ "Data use must match the purpose you promised."
✓ "Retention ends when the job ends. Not when you forget."

EXAMPLES THAT FAIL:
✗ "The data fiduciary shall ensure..." (legal jargon)
✗ "Compliance requires adherence to..." (bureaucratic)

OUTPUT FORMAT - JSON:
{
  "headline": "The principle in plain language",
  "bodyLines": ["Operational explanation"],
  "energy": "medium",
  "visualMood": "authoritative clarity"
}
`,

  '3_step_fix': `
SLIDE 5: 3-STEP FIX - Immediate Checklist
NARRATIVE ENERGY: MEDIUM - Action-oriented, progressive momentum

MISSION: Give them the exact 3 things to do next. No ambiguity.

RULES:
1. EXACTLY 3 numbered steps
2. Each starts with ACTION VERB (Separate, Say, Let, Check, Document)
3. Maximum 8 words per step
4. Immediate, specific, no "consider" or "think about"
5. Numbered 1. 2. 3. format

VISUAL GUIDANCE FOR AI:
- Scene: Checklist completion, progress indicators, action
- Energy: Achievement-focused, forward momentum
- Subject: Professional actively working through steps
- Lighting: Bright, optimistic, progress-oriented
- Composition: Full height with clear numbered hierarchy
- Color harmony: Verification Green (#07B981) for checkmarks

TEXT PLACEMENT: Full height, numbered list dominant

EXAMPLES THAT WORK:
✓ 1. Separate consent from T&Cs
   2. Say exactly what data is used for
   3. Let users say no without punishment

EXAMPLES THAT FAIL:
✗ 1. Consider reviewing your practices
   2. Think about user consent
   3. Maybe update your policy
   (weak verbs, vague)

OUTPUT FORMAT - JSON:
{
  "headline": "How to fix it",
  "bodyLines": [
    "1. [Action verb] [specific detail]",
    "2. [Action verb] [specific detail]",
    "3. [Action verb] [specific detail]"
  ],
  "energy": "medium",
  "visualMood": "checklist completion and progress"
}
`,

  visual_example: `
SLIDE 6: VISUAL EXAMPLE - Pattern Break That Boosts Saves
NARRATIVE ENERGY: MEDIUM - Contrast, comparison, revelation

MISSION: Show before/after. This is the save-driving slide.

RULES:
1. Describe specific before/after or side-by-side
2. Focus on UI, wording, or workflow changes
3. Make it concrete enough to visualize
4. One clear contrast (not multiple)
5. This slide should be highly shareable

VISUAL GUIDANCE FOR AI:
- Scene: Side-by-side split screen, dramatic before/after
- Energy: Contrast and comparison, "see the difference"
- Subject: Clear visual of two different approaches
- Lighting: Clear contrast between both sides
- Composition: Minimal text, visual dominates (50/50 split)
- Color harmony: Trust Navy vs Cloud 50 contrast

TEXT PLACEMENT: Minimal, let visual dominate

EXAMPLES THAT WORK:
✓ "Before: Pre-ticked box hidden in T&Cs. After: Standalone, clear consent."
✓ "Before: 'We may use your data.' After: 'We use your email for invoices.'"

EXAMPLES THAT FAIL:
✗ "Make your consent better" (vague, no example)
✗ "Follow best practices" (generic)

OUTPUT FORMAT - JSON:
{
  "headline": "See the difference / What good looks like",
  "bodyLines": ["Before vs after description"],
  "energy": "medium",
  "visualMood": "side-by-side comparison"
}
`,

  verdict: `
SLIDE 7: THE VERDICT - Memorable Quotable Line
NARRATIVE ENERGY: HIGH - Confident declaration, bold statement

MISSION: Give them one line they'll quote internally.

RULES:
1. ONE bold, memorable sentence
2. Maximum 12 words
3. No hedging (no "usually", "maybe", "often")
4. Definitive and reusable
5. Sharp enough to forward in Slack

VISUAL GUIDANCE FOR AI:
- Scene: Confident professional, decisive posture, authority
- Energy: Bold declaration, memorable moment
- Subject: Strong, confident stance
- Lighting: Dramatic, high contrast, memorable
- Composition: Centered, bold, maximum impact
- Color harmony: Trust Navy background, Signal Gold accent

TEXT PLACEMENT: Centered, maximum impact

EXAMPLES THAT WORK:
✓ "If consent feels hidden, it is already broken."
✓ "Vague privacy promises are customer churn in disguise."
✓ "Data you cannot explain is data you should not keep."

EXAMPLES THAT FAIL:
✗ "You should probably think about compliance" (weak, hedging)
✗ "Sometimes privacy is important for businesses" (vague)

OUTPUT FORMAT - JSON:
{
  "headline": "One bold quotable sentence",
  "bodyLines": [],
  "energy": "high",
  "visualMood": "confident authority declaration"
}
`,

  cta: `
SLIDE 8: CTA - Clear Next Step
NARRATIVE ENERGY: CALM - Inviting, forward movement

MISSION: One clean action. No alternatives, no confusion.

RULES:
1. Headline MUST BE: "Take Free Assessment"
2. One supporting line explaining value
3. No multiple options
4. Clear and pressure-free
5. Feel like helpful next step, not pushy sales

VISUAL GUIDANCE FOR AI:
- Scene: Welcoming gesture, next step, open door or pathway
- Energy: Inviting, hopeful, forward movement
- Subject: Professional inviting to next step
- Lighting: Warm, inviting, optimistic
- Composition: Upper area with clear CTA space below
- Color harmony: Trust Navy with warm accent

TEXT PLACEMENT: Upper area with CTA space reserved

EXAMPLES THAT WORK:
✓ "Take Free Assessment"
   Supporting: "Get your privacy readiness score in 2 minutes."

EXAMPLES THAT FAIL:
✗ "Contact us or download our guide or book a call" (too many options)
✗ "BUY NOW!!!" (aggressive, not aligned)

OUTPUT FORMAT - JSON:
{
  "headline": "Take Free Assessment",
  "bodyLines": ["Supporting value statement"],
  "energy": "calm",
  "visualMood": "inviting next step"
}
`,
};

// Enhanced image prompt builder with energy matching
export function buildEnhancedImagePrompt(
  slide: { role: SlideRole; headline: string; bodyLines: string[] },
  imageAsset?: { url: string; mood: string; description: string }
): string {
  const energy = NARRATIVE_ENERGY[slide.role];
  
  // If we have a matching image asset, reference it
  const assetReference = imageAsset 
    ? `Reference image mood: ${imageAsset.mood}. Description: ${imageAsset.description}. Match this energy.`
    : '';
  
  return `
CONTEXT: Creating visual for slide: "${slide.headline}"
${assetReference}

NARRATIVE ENERGY: ${energy.level.toUpperCase()} - ${energy.mood}

VISUAL REQUIREMENTS:
- Format: 1080×1350 (4:5 vertical, Instagram optimal)
- Scene: ${energy.visualDirection}
- Lighting: ${energy.lighting}
- Subject: Authentic Indian professional in modern office
- Composition: ${energy.textPosition}
- Style: Professional editorial photography

BRAND ALIGNMENT:
- Color harmony: Navy blue (#121A2E) compatible
- Tone: Professional, trustworthy, not theatrical
- No: text, watermarks, cartoon, 3D render, heavy gradients
- Yes: Natural light, uncluttered, purposeful emotion

OUTPUT: Professional image matching the ${energy.level} energy of this slide.
`.trim();
}

// Create complete carousel brief for AI
export function createCarouselBrief(topic: string, context?: string): string {
  return `
You are the SaralPrivacy Carousel Engine, a precision content system for Indian privacy compliance.

TOPIC: ${topic}
${context ? `\nADDITIONAL CONTEXT: ${context}` : ''}

YOUR MISSION: Create an 8-slide Instagram carousel that follows this exact emotional arc:
Hook → Why it matters → Myth → Principle → Fix → Example → Verdict → CTA

NARRATIVE FLOW:
1. STOP THE SCROLL (high energy hook)
2. CREATE URGENCY (business consequence)
3. MYTH-BUST (kill lazy assumption)
4. TEACH RULE (plain principle)
5. GIVE FIX (3 action steps)
6. SHOW PROOF (visual example)
7. LAND PUNCHLINE (memorable verdict)
8. INVITE ACTION (clear CTA)

CRITICAL RULES:
- NEVER use "legal compliance" (use "privacy readiness")
- Sentence case only (not Title Case)
- Headlines max 12 words (slides 1,7), 8 words preferred
- Active voice only
- No fear-mongering without immediate fix
- 1080×1350 format for all visuals

Generate all 8 slides with narrative energy, visual direction, and text positioning.
`;
}
