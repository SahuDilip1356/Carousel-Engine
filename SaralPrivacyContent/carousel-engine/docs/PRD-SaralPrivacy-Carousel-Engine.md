# Product Requirements Document
## SaralPrivacy Carousel Engine v1.0

**Product Vision:** Transform any privacy/DPDPA topic into a professional, brand-compliant 8-slide LinkedIn/Instagram carousel in under 60 seconds.

**Target Users:** SaralPrivacy content team, marketing associates, compliance consultants who need consistent, high-quality thought leadership content.

---

## 1. Problem Statement

### Current Pain Points
- Creating carousels manually takes 2-4 hours per deck
- Inconsistent brand application across different creators
- "Legal compliance" language slipping into copy
- Visuals often look generic or "security-theater"
- No systematic quality control before publishing

### Desired Outcome
- **Input:** Topic notes, web link, or raw briefing
- **Output:** Ready-to-post carousel (8 slides) + optional video render
- **Time:** < 60 seconds from input to preview
- **Quality:** Every deck feels like it came from the same brand system

---

## 2. Success Metrics (KPIs)

| Metric | Baseline | Target (v1) | Target (v2) |
|--------|----------|-------------|-------------|
| Generation time | 2-4 hours | < 60 sec | < 30 sec |
| Brand compliance score | 60% manual | 95% automated | 98% automated |
| Saves per carousel | Baseline | +25% | +50% |
| Internal forwards | Baseline | +40% | +60% |
| "Legal compliance" violations | Common | < 1% | 0% |

---

## 3. Core User Flow

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  INPUT METHODS  │────▶│  BRAIN (AI)      │────▶│  OUTPUT         │
│                 │     │                  │     │                 │
│ • Text notes    │     │ 1. Parse intent  │     │ • 8-slide       │
│ • Web URL       │     │ 2. Research      │     │   carousel      │
│ • Voice memo    │     │ 3. Apply 8-step  │     │ • Image prompts │
│ • PDF doc       │     │    formula       │     │ • Export ready  │
└─────────────────┘     │ 4. Brand gate    │     │                 │
                        └──────────────────┘     └─────────────────┘
```

---

## 4. The 8-Slide Narrative (Non-Negotiable)

Every carousel MUST follow this exact emotional arc:

| Slide | Purpose | Copy Requirements | Visual Rules |
|-------|---------|-------------------|------------|
| **1 — Hook** | Name the mistake | Short, punchy, plain English | Trust Navy background, headline upper half |
| **2 — Why it matters** | Business pain (not legal) | Consequence language | Cloud 50 background |
| **3 — What teams get wrong** | Myth-bust one shortcut | One sharp myth per slide | Cloud 50 background |
| **4 — The correct principle** | Plain operational rule | Active voice, no jargon | Cloud 50 background |
| **5 — 3-step fix** | Immediate checklist | Numbered, action-verb led | Cloud 50 background |
| **6 — Visual example** | Before/after or annotated | Pattern break for saves | Split screen or framed image |
| **7 — Verdict** | Memorable quotable line | Bold, single sentence | Trust Navy background |
| **8 — CTA** | One clean action | "Take Free Assessment" | Trust Navy background |

**Emotional Arc Formula:**
```
Hook pain → Raise cost → Kill myth → Teach rule → Give fix → Show proof → Land line → Ask action
```

---

## 5. Brand Guardrails (Hard Rules)

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Trust Navy | #121A2E | Slides 1, 7, 8; overlays at 70-85% |
| Verification Green | #07B981 | Accents, progress indicators |
| Assurance Teal | #35B6AE | Borders, highlights |
| Signal Gold | #E8AB42 | Badges, emphasis |
| Cloud 50 | #F7F9FC | Slides 2-6 backgrounds |

### Typography
- **Headlines:** Inter Display, sentence case
- **Body:** Inter
- **Never:** ALL CAPS headlines

### Voice & Tone
✅ **Do:**
- Lead with business consequence
- Active voice
- Plain English
- 3 concrete actions
- Operator-led tone (sharp, calm, expert)

❌ **Don't:**
- "Legal compliance" (use "privacy readiness")
- Fear-mongering without a fix
- Heavy legal jargon
- Generic motivational fluff

### Visual Rules
- Indian professionals in authentic office settings
- Uncluttered compositions
- Natural light
- Navy overlay (70-85%) when text sits on photography
- No heavy gradients, no cartoonish 3D
- Leave negative space (upper half) for text

---

## 6. Functional Requirements

### FR1: Input Methods
- **FR1.1:** Accept plain text topic input (unlimited length)
- **FR1.2:** Accept URL input (auto-scrape and extract)
- **FR1.3:** Support file upload (PDF, DOCX) for context
- **FR1.4:** All inputs must have "topic extraction" to identify the core theme

### FR2: Content Generation
- **FR2.1:** Generate exactly 8 slides
- **FR2.2:** Each slide must map to the narrative structure (Slide 1=Hook, etc.)
- **FR2.3:** Headlines must be ≤ 12 words, sentence case
- **FR2.4:** Body text must be ≤ 3 short lines per slide
- **FR2.5:** Automatically replace "legal compliance" with "privacy readiness"
- **FR2.6:** Slide 5 must contain exactly 3 numbered action steps

### FR3: Image Generation
- **FR3.1:** Auto-generate 8 Nano Banana prompts per carousel
- **FR3.2:** Include standard suffix: "Authentic Indian professionals in modern office settings, natural light, uncluttered, 4:5 vertical format"
- **FR3.3:** Ensure prompts request upper-half negative space for text overlays
- **FR3.4:** Match visual intent to slide content (Slide 1 = mistake imagery, Slide 6 = before/after)

### FR4: Preview & Export
- **FR4.1:** Show all 8 slides in vertical scroll view
- **FR4.2:** Display brand compliance score
- **FR4.3:** Allow inline editing of headlines and body text
- **FR4.4:** Export as PNG sequence (8 files)
- **FR4.5:** Export as PDF (single file)
- **FR4.6:** Optional: Export as MP4 video (with background music)

### FR5: Quality Assurance
- **FR5.1:** Brand compliance checker (prohibited phrases, color validation)
- **FR5.2:** Slide structure validator (all 8 present, correct order)
- **FR5.3:** Quality score (0-100) based on brand adherence

---

## 7. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | Generation < 60 seconds end-to-end |
| **Reliability** | 99% success rate for generation |
| **Scalability** | Support 100+ concurrent users |
| **Security** | API keys in environment variables, no client-side exposure |
| **Accessibility** | WCAG 2.1 AA compliance for UI |

---

## 8. Technical Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE                         │
│  (Next.js App Router + Tailwind + shadcn/ui)               │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                    API LAYER                               │
│  • /api/generate-topic → LLM orchestration                 │
│  • /api/scrape-url → Content extraction                  │
│  • /api/validate-brand → Compliance checker                │
│  • /api/export → PNG/PDF/MP4 generation                  │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                  AI ORCHESTRATION                          │
│  Layer 1: Topic Parser (Gemini 3.1 Pro)                  │
│  Layer 2: Content Planner (8-slide structure)              │
│  Layer 3: Copy Refiner (Brand voice application)           │
│  Layer 4: Visual Director (Image prompts)                  │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                 DETERMINISTIC RENDERER                      │
│  (Remotion/React for slide composition)                    │
│  • Hard-coded brand colors                                 │
│  • Slide-specific templates                                │
│  • Text overlay positioning                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 9. Data Models

### InputRequest
```typescript
{
  inputType: 'text' | 'url' | 'file';
  content: string;
  context?: string;  // optional additional notes
}
```

### CarouselOutput
```typescript
{
  id: string;
  topic: string;
  brandScore: number;
  slides: Slide[];
  imagePrompts: ImagePrompt[];
  exportOptions: {
    png: string[];
    pdf: string;
    mp4?: string;
  }
}
```

### Slide
```typescript
{
  slideNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  role: 'hook' | 'why_it_matters' | 'what_teams_get_wrong' | 
        'correct_principle' | '3_step_fix' | 'visual_example' | 
        'verdict' | 'cta';
  headline: string;
  bodyLines: string[];
  backgroundStyle: 'trust_navy' | 'cloud_50';
  visualIntent: string;
  hasImage: boolean;
}
```

---

## 10. Open Questions

1. Should we support batch generation (multiple topics at once)?
2. Do we need a "carousel history" feature for revisiting past decks?
3. Should we integrate with LinkedIn API for direct posting?
4. What is the approval workflow before content goes live?

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-29  
**Owner:** Product Team
