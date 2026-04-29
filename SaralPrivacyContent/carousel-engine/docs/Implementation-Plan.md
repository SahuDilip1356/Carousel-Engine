# Implementation Plan
## SaralPrivacy Carousel Engine - Code Architecture

---

## 1. File Structure (Proposed)

```
carousel-engine/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate/
│   │   │   │   └── route.ts          # Main generation endpoint
│   │   │   ├── scrape/
│   │   │   │   └── route.ts          # URL content extraction
│   │   │   ├── validate/
│   │   │   │   └── route.ts          # Brand compliance check
│   │   │   └── export/
│   │   │       └── route.ts          # PNG/PDF/MP4 export
│   │   ├── (dashboard)/
│   │   │   └── page.tsx              # Main application UI
│   │   ├── layout.tsx                # Root layout
│   │   └── globals.css               # Global styles + brand tokens
│   │
│   ├── components/
│   │   ├── ui/                       # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── tabs.tsx
│   │   │   └── progress.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Header.tsx            # App header with logo
│   │   │   ├── Sidebar.tsx           # Input panel wrapper
│   │   │   └── ThreeColumnLayout.tsx # Responsive grid
│   │   │
│   │   ├── input/
│   │   │   ├── TopicInput.tsx        # Main text input
│   │   │   ├── UrlInput.tsx          # URL scraping input
│   │   │   ├── FileUpload.tsx        # File upload zone
│   │   │   └── InputTabs.tsx         # Tab switching
│   │   │
│   │   ├── preview/
│   │   │   ├── CarouselPreview.tsx   # 8-slide vertical list
│   │   │   ├── SlideCard.tsx         # Individual slide
│   │   │   ├── SlideEditor.tsx       # Inline editing
│   │   │   └── EmptyPreview.tsx      # Before first generation
│   │   │
│   │   ├── quality/
│   │   │   ├── QualityScore.tsx      # Circular score gauge
│   │   │   ├── ComplianceCheck.tsx   # Pass/fail check items
│   │   │   └── WarningList.tsx       # Issues to fix
│   │   │
│   │   └── export/
│   │       ├── ExportPanel.tsx       # Export options
│   │       ├── PngExport.tsx         # PNG sequence
│   │       ├── PdfExport.tsx         # PDF generation
│   │       └── PromptExport.tsx      # Image prompts
│   │
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── gemini-client.ts      # Google AI setup
│   │   │   ├── prompts.ts            # All AI prompts
│   │   │   ├── slide-generator.ts    # 8-slide orchestration
│   │   │   └── image-prompts.ts      # Nano Banana prompts
│   │   │
│   │   ├── brand/
│   │   │   ├── colors.ts             # Color constants
│   │   │   ├── typography.ts         # Font constants
│   │   │   ├── voice-rules.ts        # Copy guidelines
│   │   │   └── validators.ts         # Compliance checking
│   │   │
│   │   ├── slides/
│   │   │   ├── types.ts              # Slide type definitions
│   │   │   ├── templates.ts          # Slide structure defaults
│   │   │   └── renderer.tsx            # Remotion components
│   │   │
│   │   ├── utils/
│   │   │   ├── scraper.ts            # URL content extraction
│   │   │   ├── validators.ts         # Input validation
│   │   │   └── export-helpers.ts     # File generation
│   │   │
│   │   └── schemas/
│   │       ├── carousel.ts           # Zod schemas
│   │       └── api.ts                # API types
│   │
│   ├── config/
│   │   ├── ai-models.ts              # Model configuration
│   │   └── brand.ts                  # Brand defaults
│   │
│   └── types/
│       └── index.ts                  # Global TypeScript types
│
├── public/
│   ├── fonts/                        # Inter + Inter Display
│   └── examples/                     # Sample carousels
│
├── docs/                             # Documentation
│   ├── PRD-SaralPrivacy-Carousel-Engine.md
│   ├── SDLC-Plan.md
│   ├── UI-UX-Design.md
│   └── Implementation-Plan.md
│
├── scripts/                          # Utility scripts
│   └── test-generation.ts            # CLI testing
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .env.example                      # Environment template
├── .env.local                        # Local secrets (gitignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 2. Key Code Patterns

### 2.1 The 8-Slide Generator Pattern

```typescript
// lib/ai/slide-generator.ts

export async function generateCarousel(input: string): Promise<Carousel> {
  // Layer 1: Parse and understand the topic
  const topicAnalysis = await analyzeTopic(input);
  
  // Layer 2: Generate 8 slides with strict structure
  const slides = await Promise.all([
    generateSlide(1, 'hook', topicAnalysis),
    generateSlide(2, 'why_it_matters', topicAnalysis),
    generateSlide(3, 'what_teams_get_wrong', topicAnalysis),
    generateSlide(4, 'correct_principle', topicAnalysis),
    generateSlide(5, '3_step_fix', topicAnalysis),
    generateSlide(6, 'visual_example', topicAnalysis),
    generateSlide(7, 'verdict', topicAnalysis),
    generateSlide(8, 'cta', topicAnalysis),
  ]);
  
  // Layer 3: Post-process and brand-check
  const validatedSlides = slides.map(applyBrandRules);
  
  // Layer 4: Generate image prompts
  const imagePrompts = await generateImagePrompts(validatedSlides);
  
  return {
    id: generateId(),
    slides: validatedSlides,
    imagePrompts,
    brandScore: calculateBrandScore(validatedSlides),
  };
}

async function generateSlide(
  number: number,
  role: SlideRole,
  context: TopicAnalysis
): Promise<Slide> {
  const prompt = buildSlidePrompt(number, role, context);
  const response = await gemini.generateContent({
    model: 'gemini-3.1-pro',
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    config: {
      responseMimeType: 'application/json',
      temperature: 0.3, // Low for consistency
    },
  });
  
  return parseAndValidateSlide(response, number, role);
}
```

### 2.2 Slide Prompt Template

```typescript
// lib/ai/prompts.ts

export const SLIDE_PROMPTS: Record<SlideRole, string> = {
  hook: `
You are writing Slide 1 (HOOK) of an 8-slide SaralPrivacy carousel.
RULES:
- Name ONE specific mistake or liability in plain English
- Maximum 12 words
- Sentence case only
- No question marks
- Lead with the broken workflow

EXAMPLE GOOD: "Your consent checkbox is weaker than you think."
EXAMPLE BAD: "Are you compliant?" or "LEGAL COMPLIANCE ALERT!!!"

Output JSON: { "headline": "...", "bodyLines": ["..."] }
`,

  '3_step_fix': `
You are writing Slide 5 (3-STEP FIX) of an 8-slide SaralPrivacy carousel.
RULES:
- Exactly 3 numbered steps
- Each step starts with an action verb
- No more than 8 words per step
- Immediate, actionable advice

FORMAT:
1. [Action] [specific detail]
2. [Action] [specific detail]
3. [Action] [specific detail]

EXAMPLE:
1. Separate consent from T&Cs
2. Say exactly what data is used for
3. Let users say no without punishment

Output JSON: { "headline": "How to fix it", "bodyLines": ["1. ...", "2. ...", "3. ..."] }
`,

  // ... other slides follow same pattern
};
```

### 2.3 Brand Validation

```typescript
// lib/brand/validators.ts

const PROHIBITED_PHRASES = [
  'legal compliance',
  'compliance solution',
  'regulatory nightmare',
];

const REQUIRED_PHRASES = {
  cta: 'Take Free Assessment',
};

export function validateBrandCompliance(slides: Slide[]): BrandReport {
  const issues: BrandIssue[] = [];
  
  // Check each slide
  slides.forEach((slide) => {
    // Check prohibited phrases
    PROHIBITED_PHRASES.forEach((phrase) => {
      if (slide.headline.toLowerCase().includes(phrase)) {
        issues.push({
          slide: slide.number,
          type: 'error',
          message: `Prohibited phrase: "${phrase}"`,
          suggestion: 'Replace with "privacy readiness"',
        });
      }
    });
    
    // Check headline case
    if (!isSentenceCase(slide.headline)) {
      issues.push({
        slide: slide.number,
        type: 'warning',
        message: 'Headline should be sentence case',
      });
    }
    
    // Check 3-step format on slide 5
    if (slide.role === '3_step_fix') {
      if (!hasValidThreeSteps(slide.bodyLines)) {
        issues.push({
          slide: 5,
          type: 'error',
          message: 'Slide 5 must have exactly 3 numbered steps',
        });
      }
    }
  });
  
  // Calculate score
  const score = Math.max(0, 100 - issues.length * 5);
  
  return { score, issues, passed: score >= 90 };
}
```

### 2.4 Image Prompt Generation

```typescript
// lib/ai/image-prompts.ts

const VISUAL_INTENTS: Record<SlideRole, string> = {
  hook: 'professional showing concern while reviewing documents, subtle tension',
  why_it_matters: 'business impact visualization, data flow, customer trust',
  what_teams_get_wrong: 'split scene: confused vs enlightened professionals',
  correct_principle: 'clean organized documentation, clarity, order',
  '3_step_fix': 'checklist being completed, progress indicators, action',
  visual_example: 'before and after comparison, UI mockup side by side',
  verdict: 'confident professional, decisive posture, clarity',
  cta: 'inviting professional gesture, open door, next step',
};

const BRAND_SUFFIX = 'Authentic Indian professionals in modern office settings, natural light, uncluttered composition, 4:5 vertical format, upper half negative space for text overlay, navy overlay compatible';

export function generateImagePrompt(slide: Slide): string {
  const baseIntent = VISUAL_INTENTS[slide.role];
  const contextSpecific = `related to: ${slide.headline}`;
  
  return `${baseIntent}, ${contextSpecific}, ${BRAND_SUFFIX}`;
}
```

### 2.5 Slide Templates (Remotion)

```tsx
// components/slides/DarkHookSlide.tsx

import { AbsoluteFill, Img, interpolate, useCurrentFrame } from 'remotion';
import { BRAND_COLORS, TYPOGRAPHY } from '@/lib/brand/colors';

interface DarkHookSlideProps {
  slide: Slide;
  imageUrl?: string;
}

export function DarkHookSlide({ slide, imageUrl }: DarkHookSlideProps) {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 150], [1, 1.05], { extrapolateRight: 'clamp' });
  
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.trustNavy }}>
      {/* Background image with overlay */}
      {imageUrl && (
        <AbsoluteFill>
          <Img 
            src={imageUrl} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              transform: `scale(${scale})`,
            }} 
          />
          <AbsoluteFill 
            style={{ 
              backgroundColor: BRAND_COLORS.trustNavy, 
              opacity: 0.78, // 70-85% range
            }} 
          />
        </AbsoluteFill>
      )}
      
      {/* Content - Upper half positioning */}
      <div style={{
        position: 'absolute',
        top: '12%',
        left: '80px',
        right: '80px',
        fontFamily: TYPOGRAPHY.headlineFont,
      }}>
        {/* Role badge */}
        <span style={{
          color: BRAND_COLORS.signalGold,
          fontSize: '20px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          marginBottom: '24px',
          display: 'block',
        }}>
          The Mistake
        </span>
        
        {/* Headline */}
        <h1 style={{
          fontSize: '56px',
          fontWeight: 700,
          color: '#FFFFFF',
          lineHeight: 1.15,
          margin: 0,
        }}>
          {slide.headline}
        </h1>
        
        {/* Body */}
        {slide.bodyLines?.map((line, i) => (
          <p key={i} style={{
            fontFamily: TYPOGRAPHY.bodyFont,
            fontSize: '24px',
            color: '#FFFFFF',
            opacity: 0.9,
            lineHeight: 1.5,
            marginTop: '32px',
            marginBottom: 0,
          }}>
            {line}
          </p>
        ))}
      </div>
    </AbsoluteFill>
  );
}
```

---

## 3. API Route Implementations

### 3.1 Main Generation Endpoint

```typescript
// app/api/generate/route.ts

import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateCarousel } from '@/lib/ai/slide-generator';
import { validateBrandCompliance } from '@/lib/brand/validators';

const RequestSchema = z.object({
  input: z.string().min(50, 'Topic must be at least 50 characters'),
  inputType: z.enum(['text', 'url', 'file']).default('text'),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { input, inputType } = RequestSchema.parse(body);
    
    // Generate carousel
    const carousel = await generateCarousel(input);
    
    // Validate brand compliance
    const compliance = validateBrandCompliance(carousel.slides);
    
    return NextResponse.json({
      success: true,
      data: {
        ...carousel,
        compliance,
      },
    });
    
  } catch (error) {
    console.error('Generation error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: 'Failed to generate carousel' },
      { status: 500 }
    );
  }
}
```

### 3.2 Export Endpoint

```typescript
// app/api/export/route.ts

import { NextResponse } from 'next/server';
import { renderSlidesToPng } from '@/lib/utils/export-helpers';
import { generatePdf } from '@/lib/utils/pdf-generator';

export async function POST(request: Request) {
  const { slides, format } = await request.json();
  
  switch (format) {
    case 'png':
      const pngUrls = await renderSlidesToPng(slides);
      return NextResponse.json({ urls: pngUrls });
      
    case 'pdf':
      const pdfBuffer = await generatePdf(slides);
      return new NextResponse(pdfBuffer, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="carousel.pdf"',
        },
      });
      
    case 'mp4':
      // Trigger Remotion render
      const videoUrl = await renderVideo(slides);
      return NextResponse.json({ url: videoUrl });
      
    default:
      return NextResponse.json({ error: 'Invalid format' }, { status: 400 });
  }
}
```

---

## 4. Environment Configuration

### Required Environment Variables

```bash
# .env.local

# AI Providers
GOOGLE_AI_API_KEY=your_gemini_key_here
OPENROUTER_API_KEY=your_openrouter_key_here  # fallback

# Optional: Image Generation
NANO_BANANA_API_KEY=your_key_here  # v2 feature

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
ENABLE_VIDEO_EXPORT=false  # Set true when Remotion ready

# Analytics (optional)
POSTHOG_KEY=your_key_here
```

---

## 5. Testing Strategy

### Unit Tests
```typescript
// tests/unit/brand-validation.test.ts

describe('Brand Compliance Validator', () => {
  it('should flag "legal compliance" as error', () => {
    const slide = createSlide({ headline: 'Legal compliance required' });
    const result = validateBrandCompliance([slide]);
    expect(result.issues).toContainEqual(
      expect.objectContaining({ type: 'error', message: expect.stringContaining('legal compliance') })
    );
  });
  
  it('should enforce sentence case', () => {
    const slide = createSlide({ headline: 'This Is Title Case' });
    const result = validateBrandCompliance([slide]);
    expect(result.issues).toContainEqual(
      expect.objectContaining({ type: 'warning', message: expect.stringContaining('sentence case') })
    );
  });
});
```

### Integration Tests
```typescript
// tests/integration/generation.test.ts

describe('Carousel Generation', () => {
  it('should generate exactly 8 slides', async () => {
    const result = await generateCarousel('DPDPA consent checkbox issues');
    expect(result.slides).toHaveLength(8);
  });
  
  it('should have correct slide order', async () => {
    const result = await generateCarousel('Sample topic');
    const roles = result.slides.map(s => s.role);
    expect(roles).toEqual([
      'hook', 'why_it_matters', 'what_teams_get_wrong',
      'correct_principle', '3_step_fix', 'visual_example',
      'verdict', 'cta'
    ]);
  });
});
```

---

## 6. First Sprint Tasks (Week 1)

### Day 1-2: Foundation
- [ ] Clean up existing code (archive Idea Assessment)
- [ ] Set up new file structure
- [ ] Install shadcn/ui components
- [ ] Configure Tailwind with brand colors
- [ ] Create base layout components

### Day 3-4: Core Types & API
- [ ] Define Zod schemas
- [ ] Create API route stubs
- [ ] Implement basic validation
- [ ] Set up Gemini client

### Day 5: UI Skeleton
- [ ] Build input panel
- [ ] Build preview panel (empty state)
- [ ] Build quality dashboard (skeleton)
- [ ] Build export panel
- [ ] Wire up responsive layout

---

## 7. Quick Start Command Reference

```bash
# Setup
npm install
npx shadcn@latest init
npx shadcn add button card input textarea tabs progress

# Development
npm run dev

# Testing generation (CLI)
npx tsx scripts/test-generation.ts "Your topic here"

# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-29
