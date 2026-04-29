# Gap Analysis
## Current State → Target State

---

## What Exists Today

### Current App: "Idea Assessment Cockpit"
The existing codebase is a **startup idea validation tool** with:
- 21-step assessment framework
- Weighted scoring algorithm
- Report generation
- File upload support

### Current Tech Stack (Keep These)
- ✅ Next.js 16.2.2 (App Router)
- ✅ React 19.2.4
- ✅ TypeScript
- ✅ Tailwind CSS v4
- ✅ shadcn/ui components
- ✅ Remotion (for video rendering)
- ✅ OpenAI SDK (for OpenRouter)
- ✅ Zod (validation)
- ✅ Cheerio (web scraping)

### Current API Routes
- `/api/generate` - URL scraping → carousel (outdated schema)

### Current Schemas
- `SlideRoleSchema` - 8 roles (hook → cta) ✅ GOOD
- `SlideSchema` - Basic slide structure ✅ GOOD
- `SlidePlanSchema` - 8-slide validation ✅ GOOD

### Current Brand Constants
- `BRAND_COLORS` - Trust Navy, Cloud 50, etc. ✅ GOOD
- `TYPOGRAPHY` - Inter Display, Inter ✅ GOOD
- `DEFAULTS` - Slide count, CTA, prohibited phrases ✅ GOOD
- `VOICE_RULES` - Brand voice guidelines ✅ GOOD

---

## What Needs to Change

### 1. Input Method (Major Change)

**Current:**
```typescript
// Only accepts URLs
const { url } = body;
const payload = await generateCarouselData(url);
```

**Target:**
```typescript
// Accepts text, URL, or files
const { input, inputType } = body;
// inputType: 'text' | 'url' | 'file'
```

**Work Required:**
- [ ] Modify API route to handle multiple input types
- [ ] Build URL scraping as optional enhancement, not primary flow
- [ ] Create text input UI (main interface)
- [ ] Add file upload processing (PDF, DOCX extraction)

---

### 2. AI Provider (Medium Change)

**Current:**
- Uses OpenRouter with GPT-4o-mini
- Prompts are basic, not fully structured

**Target:**
- Primary: Google Gemini 3.1 Pro (for function calling)
- Fallback: OpenRouter/Claude
- Structured prompts per slide type
- JSON mode enforced

**Work Required:**
- [ ] Add Google AI SDK
- [ ] Create `lib/ai/gemini-client.ts`
- [ ] Rewrite prompts in `lib/ai/prompts.ts` with 8-slide structure
- [ ] Implement slide-by-slide generation (not bulk)
- [ ] Add retry logic and fallback handling

---

### 3. Slide Templates (Medium Change)

**Current:**
```tsx
// Basic dark/light templates
<DarkHookSlide slide={slide} bgImage={bgImage} />
<LightExplainerSlide slide={slide} bgImage={bgImage} />
```

**Target:**
- Strict background assignment by slide number:
  - Slides 1, 7, 8 → Trust Navy (dark)
  - Slides 2-6 → Cloud 50 (light)
- Not determined by model, hard-coded

**Work Required:**
- [ ] Update `DarkHookSlide` with exact brand specs
- [ ] Update `LightExplainerSlide` with exact specs
- [ ] Add 3-step fix special styling (numbered list with green dots)
- [ ] Add verdict special styling (bold, quotable)
- [ ] Add CTA special styling (button-like)

---

### 4. Image Generation (New Feature)

**Current:**
- No image prompt generation
- User must upload images manually

**Target:**
- Auto-generate 8 Nano Banana prompts
- Include brand suffix automatically
- Match visual intent to slide content

**Work Required:**
- [ ] Create `lib/ai/image-prompts.ts`
- [ ] Define visual intents per slide role
- [ ] Add standard suffix: "Authentic Indian professionals..."
- [ ] Build image prompt UI in export panel

---

### 5. Brand Validation (New Feature)

**Current:**
- Basic constants exist
- No automated checking

**Target:**
- Automated brand compliance checker
- Score 0-100
- Pass/fail for each rule

**Work Required:**
- [ ] Build `lib/brand/validators.ts`
- [ ] Implement prohibited phrase detection
- [ ] Add sentence case checker
- [ ] Create 3-step fix validator
- [ ] Build quality dashboard UI

---

### 6. UI Transformation (Major Change)

**Current:**
```
┌─────────────────────────────────────────────────┐
│  Idea Assessment Cockpit                        │
│  ┌────────────┐  ┌──────────────────────────┐  │
│  │ Idea Intake│  │ 21-Step Assessment Map   │  │
│  │            │  │                          │  │
│  │ • Idea     │  │ Step 1, Step 2, etc.     │  │
│  │ • Customer │  │                          │  │
│  │ • Problem  │  │ Score: 78/100            │  │
│  └────────────┘  └──────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

**Target:**
```
┌─────────────────────────────────────────────────────────────────┐
│  SaralPrivacy Carousel Engine                                   │
│  ┌──────────┐  ┌──────────────────┐  ┌─────────────────────┐ │
│  │ INPUT    │  │ PREVIEW          │  │ QUALITY             │ │
│  │          │  │                  │  │                     │ │
│  │ • Text   │  │ [8 slides        │  │ Score: 94/100       │ │
│  │ • URL    │  │  vertical        │  │ ✅ All checks      │ │
│  │ • File   │  │  scrollable]     │  │ ⚠️  1 warning      │ │
│  │          │  │                  │  │                     │ │
│  │[Generate]│  │                  │  │ [Export Options]    │ │
│  └──────────┘  └──────────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

**Work Required:**
- [ ] Remove/retire 21-step assessment code
- [ ] Build 3-column dashboard layout
- [ ] Create input panel with tabs (text/URL/file)
- [ ] Build vertical carousel preview
- [ ] Create quality dashboard component
- [ ] Build export panel (PNG, PDF, MP4)

---

### 7. Export Functionality (New Feature)

**Current:**
- No export system

**Target:**
- PNG sequence (8 separate images)
- PDF (single document)
- MP4 video (with background music)
- Image prompts (text export)

**Work Required:**
- [ ] Build `app/api/export/route.ts`
- [ ] Implement PNG rendering (Remotion stills)
- [ ] Implement PDF generation
- [ ] Implement MP4 video rendering
- [ ] Create export UI components

---

## Migration Strategy

### Option A: Gradual Migration (Recommended)
1. Keep existing code in archive folder
2. Build new carousel engine alongside
3. Test new system thoroughly
4. Switch DNS when ready
5. Archive old code

### Option B: Clean Slate
1. Create new branch
2. Delete all existing components
3. Build from scratch using this plan
4. Port only: brand constants, schemas, some utilities

**Recommendation:** Option A for safety, but Option B if timeline allows.

---

## Reusable Code (Copy-Paste Ready)

### From Current Codebase

**Constants (100% reusable):**
```typescript
// lib/brand/BrandConstants.ts - entire file
export const BRAND_COLORS = { ... }
export const TYPOGRAPHY = { ... }
export const DEFAULTS = { ... }
export const VOICE_RULES = [ ... ]
```

**Schemas (90% reusable):**
```typescript
// lib/schemas.ts - with minor updates
export const SlideRoleSchema = z.enum([...]) // keep as-is
export const SlideSchema = z.object({...}) // add visual_intent field
export const SlidePlanSchema = z.object({...}) // keep as-is
```

**Scraper (80% reusable):**
```typescript
// lib/extractor.ts scrapeUrl function
// Keep for URL input option
```

**Remotion Templates (60% reusable):**
```typescript
// remotion/SlideTemplates.tsx
// Need to hard-code backgrounds by slide number
```

---

## New Files to Create

### Critical (Phase 1)
```
lib/ai/
├── gemini-client.ts      (NEW)
├── prompts.ts            (NEW)
├── slide-generator.ts    (NEW)
└── image-prompts.ts      (NEW)

lib/brand/
└── validators.ts         (NEW)

app/api/
├── generate/route.ts     (MODIFY - change input handling)
├── validate/route.ts     (NEW)
└── export/route.ts       (NEW)

components/
├── input/
│   ├── TopicInput.tsx    (NEW)
│   ├── UrlInput.tsx      (NEW)
│   ├── FileUpload.tsx    (NEW)
│   └── InputTabs.tsx     (NEW)
├── preview/
│   ├── CarouselPreview.tsx (NEW)
│   ├── SlideCard.tsx     (NEW)
│   └── EmptyPreview.tsx  (NEW)
├── quality/
│   ├── QualityScore.tsx  (NEW)
│   └── ComplianceCheck.tsx (NEW)
└── export/
    └── ExportPanel.tsx   (NEW)
```

---

## Effort Estimate

| Component | Effort | Notes |
|-----------|--------|-------|
| Input panel (3 tabs) | 1 day | Standard form components |
| Gemini integration | 1 day | API client + prompt engineering |
| 8-slide generator | 2 days | Core AI orchestration |
| Slide templates | 1 day | Remotion updates |
| Preview carousel | 1 day | Vertical scroll layout |
| Quality dashboard | 1 day | Score calculation + UI |
| Export system | 2 days | PNG/PDF/MP4 rendering |
| Brand validators | 0.5 day | Rule checking logic |
| Image prompts | 0.5 day | Prompt template system |
| **Total** | **~8-10 days** | MVP ready |

---

## Risk Areas

1. **AI Output Consistency**
   - Risk: Gemini output varies between runs
   - Mitigation: Low temperature (0.3), few-shot examples, strict schemas

2. **Generation Speed**
   - Risk: 8 separate AI calls may be slow
   - Mitigation: Parallel execution where possible, caching, streaming UI

3. **Brand Violations**
   - Risk: "Legal compliance" slips through
   - Mitigation: Post-processing replacement, validation layer

4. **Image Generation Cost**
   - Risk: 8 images per carousel adds up
   - Mitigation: Optional feature, placeholder images, user upload option

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-29
