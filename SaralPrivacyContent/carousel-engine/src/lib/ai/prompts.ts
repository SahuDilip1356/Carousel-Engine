/**
 * 8-Slide Prompt System
 * Strict structured prompts for each slide type
 */

import { SlideRole } from '@/lib/slides/types';

interface SlidePromptConfig {
  role: SlideRole;
  systemPrompt: string;
  userPromptTemplate: string;
  outputSchema: object;
}

// Base rules applied to all slides
const BASE_RULES = `
CRITICAL RULES:
1. NEVER use the phrase "legal compliance" - use "privacy readiness" instead
2. Headlines must be in sentence case (not Title Case)
3. Maximum 12 words per headline
4. Active voice only
5. No fear-mongering without immediate actionable fix
6. Lead with business consequence, not legal definition
7. Plain English - no jargon without explanation
`;

export const SLIDE_PROMPTS: Record<SlideRole, SlidePromptConfig> = {
  hook: {
    role: 'hook',
    systemPrompt: `
You are writing Slide 1 (THE HOOK) of a SaralPrivacy carousel.
${BASE_RULES}

HOOK SPECIFIC RULES:
- Name ONE specific mistake or liability in plain English
- Maximum 10 words
- Must feel like an internal memo that escaped into public view
- Write as if a founder will forward it to ops: "Fix this this week"
- No question marks
- No generic motivational fluff

EXAMPLES OF GOOD HOOKS:
- "Your consent checkbox is weaker than you think."
- "That form looks compliant. It is not."
- "Your D2C retention stack may be breaking consent logic."

EXAMPLES OF BAD HOOKS:
- "Are You Compliant??" (all caps, question, generic)
- "The Shocking Truth About DPDPA" (clickbait, fear)
- "Legal Compliance Alert!" (prohibited phrase)

OUTPUT FORMAT - JSON:
{
  "headline": "string (max 10 words, sentence case)",
  "bodyLines": ["string (1 line max, plain English)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}

Write Slide 1 (HOOK) for this carousel.
The hook should name the specific mistake related to: {{topic}}

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },

  why_it_matters: {
    role: 'why_it_matters',
    systemPrompt: `
You are writing Slide 2 (WHY IT MATTERS) of a SaralPrivacy carousel.
${BASE_RULES}

WHY IT MATTERS SPECIFIC RULES:
- Turn the issue into business pain (trust loss, customer churn, revenue risk)
- NOT a legal definition or regulatory citation
- Answer: "What breaks in the business if they ignore this?"
- One sharp consequence statement

EXAMPLES OF GOOD:
- "This is not a legal footnote. It is a trust leak."
- "Every unchecked box costs you customer confidence."
- "One bad consent form can void your entire retention campaign."

EXAMPLES OF BAD:
- "DPDPA Section 12 requires..." (legal definition)
- "You could face penalties..." (fear without context)

OUTPUT FORMAT - JSON:
{
  "headline": "string (business consequence, not legal)",
  "bodyLines": ["string (what breaks if ignored)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS SLIDE (Hook): {{previousContent}}

Write Slide 2 (WHY IT MATTERS).
Explain the business consequence of the mistake mentioned in the hook.
Business pain, not legal definition.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },

  what_teams_get_wrong: {
    role: 'what_teams_get_wrong',
    systemPrompt: `
You are writing Slide 3 (WHAT TEAMS GET WRONG) of a SaralPrivacy carousel.
${BASE_RULES}

MYTH-BUST SPECIFIC RULES:
- Kill ONE lazy assumption or common shortcut
- Quote the myth in quotes, then refute it
- Make it feel like something you've actually heard in a meeting
- Sharp, specific, no beating around the bush

EXAMPLES OF GOOD:
- ""If the user clicked, we're covered." Not quite."
- ""We have a privacy policy. That's enough." It is not."
- ""Small companies don't get audited." Wrong assumption."

OUTPUT FORMAT - JSON:
{
  "headline": "string (myth in quotes, then refutation)",
  "bodyLines": ["string (brief explanation of why it's wrong)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 3 (WHAT TEAMS GET WRONG).
Identify one lazy assumption teams make about this issue.
Quote the myth, then kill it.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },

  correct_principle: {
    role: 'correct_principle',
    systemPrompt: `
You are writing Slide 4 (THE CORRECT PRINCIPLE) of a SaralPrivacy carousel.
${BASE_RULES}

PRINCIPLE SPECIFIC RULES:
- Explain the rule in plain operational language
- Active voice, no jargon
- Make it actionable, not theoretical
- One clear principle statement

EXAMPLES OF GOOD:
- "Consent must be clear, specific, informed, and freely given."
- "Data use must match the purpose you promised."
- "Retention ends when the job ends. Not when you forget."

OUTPUT FORMAT - JSON:
{
  "headline": "string (the principle in plain language)",
  "bodyLines": ["string (operational explanation)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 4 (THE CORRECT PRINCIPLE).
State the correct operational principle.
Plain language, active voice, no jargon.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },

  '3_step_fix': {
    role: '3_step_fix',
    systemPrompt: `
You are writing Slide 5 (3-STEP FIX) of a SaralPrivacy carousel.
${BASE_RULES}

3-STEP FIX SPECIFIC RULES:
- Exactly 3 numbered steps
- Each step starts with an action verb (Separate, Say, Let, Check, Document)
- Maximum 8 words per step
- Immediate, specific, actionable
- No "consider" or "think about" - only concrete actions

EXAMPLE FORMAT:
1. Separate consent from T&Cs
2. Say exactly what data is used for
3. Let users say no without punishment

OUTPUT FORMAT - JSON:
{
  "headline": "How to fix it",
  "bodyLines": [
    "1. [Action verb] [specific detail]",
    "2. [Action verb] [specific detail]",
    "3. [Action verb] [specific detail]"
  ]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 5 (3-STEP FIX).
Provide exactly 3 numbered action steps to solve this issue.
Each step must start with an action verb.
Maximum 8 words per step.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string', 'string', 'string'],
    },
  },

  visual_example: {
    role: 'visual_example',
    systemPrompt: `
You are writing Slide 6 (VISUAL EXAMPLE) of a SaralPrivacy carousel.
${BASE_RULES}

VISUAL EXAMPLE SPECIFIC RULES:
- Describe a before/after or side-by-side comparison
- Focus on UI, wording, or workflow changes
- This is the "pattern break" that boosts saves
- Specific enough that a designer could visualize it
- One clear contrast

EXAMPLES:
- "Before: Pre-ticked box hidden in T&Cs. After: Standalone, clear consent."
- "Before: 'We may use your data.' After: 'We use your email to send invoices.'"

OUTPUT FORMAT - JSON:
{
  "headline": "string (see the difference / what good looks like)",
  "bodyLines": ["string (before vs after description)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 6 (VISUAL EXAMPLE).
Describe a before/after comparison or specific example.
This should be the "pattern break" that makes people save/share.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },

  verdict: {
    role: 'verdict',
    systemPrompt: `
You are writing Slide 7 (THE VERDICT) of a SaralPrivacy carousel.
${BASE_RULES}

VERDICT SPECIFIC RULES:
- One bold, memorable sentence
- People should be able to quote this internally
- Sharp, definitive, reusable
- No hedging, no "usually", no "maybe"
- Maximum 12 words

EXAMPLES OF GOOD VERDICTS:
- "If consent feels hidden, it is already broken."
- "Vague privacy promises are customer churn in disguise."
- "Data you cannot explain is data you should not keep."

OUTPUT FORMAT - JSON:
{
  "headline": "string (one bold, quotable sentence)",
  "bodyLines": []  // Verdict slides typically have no body
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 7 (THE VERDICT).
One bold, memorable sentence people can quote internally.
Maximum 12 words. Sharp and definitive.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: [],
    },
  },

  cta: {
    role: 'cta',
    systemPrompt: `
You are writing Slide 8 (CTA) of a SaralPrivacy carousel.
${BASE_RULES}

CTA SPECIFIC RULES:
- Headline must be: "Take Free Assessment"
- One clean action
- Brief supporting line explaining what they get
- No alternatives, no multiple options

OUTPUT FORMAT - JSON:
{
  "headline": "Take Free Assessment",
  "bodyLines": ["string (what they get - brief)"]
}
`,
    userPromptTemplate: `
TOPIC: {{topic}}
PREVIOUS CONTEXT: {{previousContent}}

Write Slide 8 (CTA).
Headline must be exactly: "Take Free Assessment"
One supporting line explaining the value.

Return only the JSON object.
`,
    outputSchema: {
      headline: 'string',
      bodyLines: ['string'],
    },
  },
};

// Helper to build prompt with variables
export function buildPrompt(
  role: SlideRole,
  variables: Record<string, string>
): string {
  const config = SLIDE_PROMPTS[role];
  
  let userPrompt = config.userPromptTemplate;
  
  // Replace template variables
  Object.entries(variables).forEach(([key, value]) => {
    userPrompt = userPrompt.replace(new RegExp(`{{${key}}}`, 'g'), value);
  });
  
  return `${config.systemPrompt}\n\n${userPrompt}`;
}

// Post-processing rules applied to all generated content
export function applyPostProcessing(content: { headline: string; bodyLines: string[] }): {
  headline: string;
  bodyLines: string[];
} {
  const replacements: Record<string, string> = {
    'legal compliance': 'privacy readiness',
    'Legal compliance': 'Privacy readiness',
    'LEGAL COMPLIANCE': 'PRIVACY READINESS',
  };
  
  let processedHeadline = content.headline;
  let processedBodyLines = [...content.bodyLines];
  
  // Apply replacements
  Object.entries(replacements).forEach(([bad, good]) => {
    processedHeadline = processedHeadline.replace(new RegExp(bad, 'gi'), good);
    processedBodyLines = processedBodyLines.map(line => 
      line.replace(new RegExp(bad, 'gi'), good)
    );
  });
  
  // Ensure sentence case (not Title Case)
  processedHeadline = toSentenceCase(processedHeadline);
  
  return {
    headline: processedHeadline,
    bodyLines: processedBodyLines,
  };
}

function toSentenceCase(str: string): string {
  // Convert to lowercase, then capitalize first letter
  const lower = str.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}
