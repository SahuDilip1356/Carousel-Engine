# Final Implementation Specification
## SaralPrivacy Carousel Engine
**Decisions Locked:** 2026-04-29

---

## Executive Summary

| Decision | Locked Choice |
|----------|---------------|
| **Input Methods** | Both: Topic notes + URL scraping |
| **AI Provider** | OpenRouter (primary) |
| **Image Generation** | KEI AI |
| **Export Formats** | PNG + PDF |
| **Migration Strategy** | Clean slate (remove old code) |
| **Timeline** | 6-8 weeks MVP |

---

## 1. Input Architecture

### Dual Input System
```typescript
interface CarouselRequest {
  inputType: 'text' | 'url' | 'both';
  textInput?: string;      // User's notes/briefing
  urlInput?: string;       // Source URL to scrape
  context?: string;        // Optional additional context
}
```

### Flow Logic
```
IF textInput only → Use text as primary source
IF urlInput only → Scrape URL, use as source
IF both provided → Scrape URL + append textInput as context
```

### UI Implementation
```
┌─────────────────────────────────────┐
│  INPUT METHOD                       │
│  [Topic Notes] [URL] [Both]        │
├─────────────────────────────────────┤
│                                     │
│  When "Topic Notes" selected:      │
│  ┌─────────────────────────────┐   │
│  │ What are we covering?         │   │
│  │                             │   │
│  │ [Large text area]           │   │
│  │                             │   │
│  └─────────────────────────────┘   │
│                                     │
│  When "URL" selected:              │
│  ┌─────────────────────────────┐   │
│  │ Source URL                  │   │
│  │ https://...                 │   │
│  │                             │   │
│  │ [Scrape & Preview Content]  │   │
│  │                             │   │
│  │ [Extracted text preview]    │   │
│  └─────────────────────────────┘   │
│                                     │
│  When "Both" selected:              │
│  [URL input on top]                 │
│  [Text area below for notes]        │
│  "Add context not in the article"   │
│                                     │
└─────────────────────────────────────┘
```

---

## 2. AI Provider: OpenRouter

### Configuration
```typescript
// lib/ai/openrouter-client.ts
import OpenAI from 'openai';

export function getOpenRouterClient() {
  return new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      'X-Title': 'SaralPrivacy Carousel Engine',
    },
  });
}

// Model selection by task
export const MODELS = {
  planning: 'anthropic/claude-3.5-sonnet',      // Reliable JSON structure
  copy: 'anthropic/claude-3.5-sonnet',          // Brand voice consistency
  fallback: 'openai/gpt-4o-mini',               // Cost-effective backup
};
```

### Why OpenRouter?
- ✅ Access to Claude 3.5 Sonnet (excellent at following structured prompts)
- ✅ Automatic fallback if one provider is down
- ✅ Cost comparison across providers
- ✅ Single API key for multiple models

### Rate Limits & Cost Estimates
| Model | Input/1M tokens | Output/1M tokens | Est. Cost per Carousel |
|-------|-----------------|------------------|------------------------|
| claude-3.5-sonnet | $3 | $15 | ~$0.08-0.12 |
| gpt-4o-mini | $0.15 | $0.60 | ~$0.01-0.02 |

**8-slide generation ≈ 3-4K tokens total**

---

## 3. Image Generation: KEI AI

### Integration Pattern
```typescript
// lib/ai/kei-image-prompts.ts

interface KEIImageRequest {
  prompt: string;
  aspect_ratio: '4:5';           // Instagram carousel format
  style: 'professional' | 'editorial';
  brand_suffix: string;
}

const BRAND_SUFFIX = 
  'Authentic Indian professionals in modern office settings, natural light, ' +
  'uncluttered composition, premium editorial style, sharp focus, ' +
  'professional color grading, navy blue color harmony';

export async function generateSlideImage(
  slide: Slide, 
  slideNumber: number
): Promise<string> {
  const visualIntent = getVisualIntent(slide.role);
  const prompt = `${visualIntent} for: ${slide.headline}. ${BRAND_SUFFIX}`;
  
  // KEI AI API call
  const response = await fetch('https://api.kei.ai/v1/generate', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.KEI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      aspect_ratio: '4:5',
      style: 'professional',
      negative_prompt: 'cartoon, 3D render, heavy gradients, text, watermark, ' +
                       'cluttered background, western faces, non-professional',
    }),
  });
  
  const data = await response.json();
  return data.image_url; // URL to generated image
}
```

### Visual Intent Mapping
| Slide | Role | Visual Direction |
|-------|------|------------------|
| 1 | Hook | Problem-focused, concern, tension |
| 2 | Why it matters | Impact visualization, trust theme |
| 3 | What teams get wrong | Confusion vs. clarity contrast |
| 4 | Correct principle | Organized, clean, authoritative |
| 5 | 3-step fix | Checklist, progress, action |
| 6 | Visual example | Before/after, comparison |
| 7 | Verdict | Confidence, authority, clarity |
| 8 | CTA | Invitation, next step, open door |

### KEI AI Brand Integration
- **Style:** Professional editorial
- **Aspect Ratio:** 4:5 (optimal for Instagram/LinkedIn)
- **Color Palette:** Input brand colors (Trust Navy, etc.)
- **Subject:** Indian professionals (specify in every prompt)
- **Composition:** Leave upper 40% for text overlay

---

## 4. Export: PNG + PDF

### PNG Export (8 separate images)
```typescript
// app/api/export/png/route.ts

export async function POST(req: Request) {
  const { slides, images } = await req.json();
  
  // Use Remotion to render each slide as PNG
  const compositions = await Promise.all(
    slides.map((slide, index) => 
      renderStill({
        composition: getSlideComposition(slide.role),
        props: { slide, image: images[index] },
        output: `slide-${index + 1}.png`,
      })
    )
  );
  
  // Zip all 8 images
  const zipBuffer = await createZip(compositions);
  
  return new NextResponse(zipBuffer, {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="carousel.zip"',
    },
  });
}
```

### PDF Export (Single document)
```typescript
// app/api/export/pdf/route.ts
import puppeteer from 'puppeteer-core';

export async function POST(req: Request) {
  const { slides, images } = await req.json();
  
  // Generate HTML for all slides
  const html = generateCarouselHTML(slides, images);
  
  // Render to PDF
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  
  const pdf = await page.pdf({
    width: '1080px',
    height: '1350px', // 4:5 ratio
    printBackground: true,
  });
  
  await browser.close();
  
  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="carousel.pdf"',
    },
  });
}
```

### Image Dimensions
- **Format:** PNG (transparent not needed)
- **Resolution:** 1080 x 1350 (4:5 aspect ratio)
- **Quality:** High (300 DPI for print)

---

## 5. Clean Slate Migration

### Files to DELETE (Old Idea Assessment Code)
```
src/app/page.tsx                    → Replace with carousel UI
src/app/api/generate/route.ts       → Rewrite for new schema
src/lib/extractor.ts                → Keep scrapeUrl, remove generateCarouselData
src/remotion/ShowstopperCarousel.tsx → Keep structure, update props
```

### Files to KEEP (Brand/Reusable)
```
src/lib/BrandConstants.ts           ✅ Colors, typography, voice rules
src/lib/schemas.ts                  ✅ Slide schemas (minor updates)
src/remotion/SlideTemplates.tsx     ✅ Templates (update backgrounds)
```

### New Directory Structure
```
src/
├── app/
│   ├── api/
│   │   ├── generate/route.ts          # Main generation endpoint
│   │   ├── scrape/route.ts            # URL content extraction
│   │   ├── validate/route.ts          # Brand compliance
│   │   └── export/
│   │       ├── png/route.ts           # PNG sequence export
│   │       └── pdf/route.ts           # PDF export
│   ├── page.tsx                       # Main carousel UI
│   ├── layout.tsx                     # Root layout
│   └── globals.css                    # Brand tokens
│
├── components/
│   ├── ui/                            # shadcn components
│   ├── input/
│   │   ├── InputPanel.tsx             # Main input container
│   │   ├── TopicInput.tsx             # Text notes input
│   │   ├── UrlInput.tsx               # URL scraping input
│   │   ├── BothInputs.tsx             # Combined input mode
│   │   └── InputMethodTabs.tsx        # Tab switching
│   ├── preview/
│   │   ├── CarouselPreview.tsx        # 8-slide vertical list
│   │   ├── SlideCard.tsx              # Individual slide display
│   │   ├── SlideEditor.tsx            # Inline editing
│   │   └── ImagePlaceholder.tsx       # Image slot
│   ├── quality/
│   │   ├── QualityDashboard.tsx       # Compliance panel
│   │   ├── ScoreGauge.tsx             # Circular score
│   │   └── ComplianceChecklist.tsx    # Pass/fail list
│   └── export/
│       ├── ExportPanel.tsx            # Export options container
│       ├── PngExportButton.tsx        # PNG zip download
│       └── PdfExportButton.tsx        # PDF download
│
├── lib/
│   ├── ai/
│   │   ├── openrouter-client.ts       # OpenRouter setup
│   │   ├── prompts.ts                 # 8-slide prompts
│   │   ├── slide-generator.ts         # Main orchestration
│   │   └── kei-image-prompts.ts       # Image prompt generation
│   ├── brand/
│   │   ├── constants.ts               # Colors, typography (from BrandConstants)
│   │   ├── validators.ts              # Compliance checking
│   │   └── voice-rules.ts             # Copy guidelines
│   ├── slides/
│   │   ├── types.ts                   # TypeScript definitions
│   │   ├── templates.tsx              # Remotion templates
│   │   └── renderer.tsx               # Rendering logic
│   └── utils/
│       ├── scraper.ts                 # URL scraping
│       ├── validation.ts              # Input validation
│       └── export-helpers.ts          # Export utilities
│
└── types/
    └── index.ts                       # Global types
```

---

## 6. API Endpoints Specification

### POST /api/generate
**Request:**
```json
{
  "inputType": "text",
  "textInput": "DPDPA consent compliance issues for D2C brands..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "carousel_123456",
    "slides": [
      {
        "slideNumber": 1,
        "role": "hook",
        "headline": "Your consent checkbox is weaker than you think.",
        "bodyLines": ["Most D2C brands..."],
        "backgroundStyle": "trust_navy"
      }
      // ... 7 more slides
    ],
    "imagePrompts": [
      "Professional showing concern...",
      // ... 7 more prompts
    ],
    "compliance": {
      "score": 94,
      "passed": true,
      "issues": []
    }
  }
}
```

### POST /api/scrape
**Request:**
```json
{
  "url": "https://example.com/article"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Article Title",
    "content": "Extracted text content...",
    "url": "https://example.com/article"
  }
}
```

### POST /api/export/png
**Request:**
```json
{
  "slides": [...],
  "images": ["url1", "url2", ...]
}
```

**Response:** ZIP file download

### POST /api/export/pdf
**Request:** Same as PNG

**Response:** PDF file download

---

## 7. Development Phases (Locked)

### Phase 1: Foundation (Week 1)
- [ ] Delete old Idea Assessment code
- [ ] Set up clean Next.js structure
- [ ] Install shadcn/ui components
- [ ] Create API route stubs
- [ ] Set up OpenRouter client
- [ ] Port brand constants

### Phase 2: Core Generation (Week 2)
- [ ] Build 8-slide prompt system
- [ ] Implement slide-by-slide generation
- [ ] Add post-processing (brand rules)
- [ ] Create validation layer
- [ ] Test with 20+ topics

### Phase 3: Input & Preview (Week 3)
- [ ] Build dual input UI (text + URL)
- [ ] Create URL scraping
- [ ] Build vertical slide preview
- [ ] Add inline editing
- [ ] Implement quality dashboard

### Phase 4: Images (Week 4)
- [ ] KEI AI integration
- [ ] Image prompt generation
- [ ] Image slots in preview
- [ ] Manual upload option
- [ ] Image validation

### Phase 5: Export (Week 5)
- [ ] PNG rendering with Remotion
- [ ] PDF generation
- [ ] Export UI components
- [ ] Download handling
- [ ] Progress indicators

### Phase 6: Polish (Week 6)
- [ ] End-to-end testing
- [ ] Performance optimization
- [ ] Error handling
- [ ] Responsive design
- [ ] Documentation

---

## 8. Environment Variables

```bash
# AI Provider (OpenRouter)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxx

# Image Generation (KEI AI)
KEI_API_KEY=kei_xxxxxxxxxxxxxxxx

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_BRAND_NAME=SaralPrivacy

# Feature Flags
ENABLE_IMAGE_GENERATION=true
ENABLE_URL_SCRAPING=true

# Rate Limiting
RATE_LIMIT_PER_MINUTE=10
```

---

## 9. Testing Strategy

### Unit Tests
```typescript
// Test: 8-slide structure
expect(carousel.slides).toHaveLength(8);
expect(carousel.slides[0].role).toBe('hook');
expect(carousel.slides[7].role).toBe('cta');

// Test: Brand compliance
expect(slide.headline).not.toMatch(/legal compliance/i);
expect(isSentenceCase(slide.headline)).toBe(true);

// Test: Background assignment
expect(slide1.backgroundStyle).toBe('trust_navy');
expect(slide2.backgroundStyle).toBe('cloud_50');
```

### Integration Tests
- Full generation pipeline with real API
- URL scraping accuracy
- Export file generation
- Image prompt quality

### Manual QA Checklist
- [ ] 20 different topics tested
- [ ] No "legal compliance" in any output
- [ ] All headlines sentence case
- [ ] Slide 5 always has 3 numbered steps
- [ ] Colors match brand spec
- [ ] Export files open correctly

---

**Specification Locked:** 2026-04-29  
**Ready for Development:** YES

---

## Quick Reference

| Task | File Location |
|------|---------------|
| Add new slide type | `lib/ai/prompts.ts` |
| Change brand colors | `lib/brand/constants.ts` |
| Update validation rules | `lib/brand/validators.ts` |
| Modify slide layout | `components/preview/SlideCard.tsx` |
| Add export format | `app/api/export/[format]/route.ts` |
| Change AI model | `lib/ai/openrouter-client.ts` |
| Update image prompts | `lib/ai/kei-image-prompts.ts` |

**Start building:** See `Implementation-Plan.md` for code patterns
