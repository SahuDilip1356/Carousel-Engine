# SaralPrivacy Carousel Engine
## Complete Product Development Package

---

## What This Is

A **professional-grade carousel generation machine** that transforms any privacy/DPDPA topic into a brand-compliant 8-slide LinkedIn/Instagram carousel.

**Input:** Topic notes, URL, or briefing  
**Output:** Ready-to-post carousel (8 slides) + optional video  
**Time:** < 60 seconds from input to preview

---

## What Makes This Different

### Not a Generic AI Tool
- **Hard-coded 8-slide structure** — No freestyle creativity, follows exact narrative arc
- **Brand constitution enforcement** — Colors, typography, voice, and prohibited phrases
- **Deterministic rendering** — Code places every pixel, not AI guessing

### The "Factory Floor" Approach
```
Layer 1: Topic Parser      → Understand the input
Layer 2: Content Planner   → Map to 8-slide structure
Layer 3: Copy Refiner      → Apply SaralPrivacy voice
Layer 4: Visual Director   → Generate image prompts
Layer 5: Deterministic Renderer → Code renders final slides
```

---

## The 8-Slide Narrative (Heart of the System)

Every carousel follows this exact emotional journey:

| Slide | Purpose | Example Headline |
|-------|---------|------------------|
| **1** | Hook the mistake | "Your consent checkbox is weaker than you think." |
| **2** | Why it matters (business pain) | "This is not a legal footnote. It is a trust leak." |
| **3** | Myth-bust shortcuts | "'If the user clicked, we're covered.' Not quite." |
| **4** | The correct principle | "Consent must be clear, specific, informed, and freely given." |
| **5** | 3-step fix | 1. Separate consent from T&Cs<br>2. Say exactly what data is used for<br>3. Let users say no without punishment |
| **6** | Visual example | Before/after UI comparison |
| **7** | Verdict (quotable) | "If consent feels hidden, it is already broken." |
| **8** | CTA | "Take Free Assessment" |

**Emotional Arc:** Pain → Cost → Myth → Rule → Fix → Proof → Punchline → Action

---

## Documentation Package

| Document | Purpose | Read When |
|------------|---------|-----------|
| `PRD-SaralPrivacy-Carousel-Engine.md` | Product requirements, KPIs, features | Starting the project |
| `SDLC-Plan.md` | 8-week development roadmap with sprints | Planning development |
| `UI-UX-Design.md` | Visual specifications, components, interactions | Designing the interface |
| `Implementation-Plan.md` | Code architecture, file structure, patterns | Writing code |
| `PROJECT-GUIDE.md` (this file) | Master overview and quick-start | Now |

---

## Brand Guardrails (Non-Negotiable)

### Colors
- **Trust Navy:** #121A2E (Slides 1, 7, 8 backgrounds)
- **Cloud 50:** #F7F9FC (Slides 2-6 backgrounds)
- **Verification Green:** #07B981 (Accents, progress)
- **Signal Gold:** #E8AB42 (Highlights, badges)

### Typography
- **Headlines:** Inter Display, sentence case (not Title Case)
- **Body:** Inter

### Voice
✅ **Use:** Privacy readiness, trust signal, business consequence  
❌ **Never:** "Legal compliance" (automatically replaced)

### Visuals
- Authentic Indian professionals
- Navy overlay (70-85%) on photos with text
- Upper half negative space for headlines
- No heavy gradients, no cartoonish 3D

---

## Quick Start (Development)

### 1. Prerequisites
- Node.js 18+
- Google AI API key (Gemini)
- Optional: OpenRouter API key (fallback)

### 2. Setup
```bash
# Clone and enter directory
cd carousel-engine

# Install dependencies
npm install

# Add shadcn/ui components
npx shadcn@latest init
npx shadcn add button card input textarea tabs progress

# Configure environment
cp .env.example .env.local
# Edit .env.local with your API keys
```

### 3. Environment Variables
```bash
# .env.local
GOOGLE_AI_API_KEY=your_gemini_key_here
OPENROUTER_API_KEY=your_openrouter_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Development
```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

### 5. Testing Generation (CLI)
```bash
# Test the AI pipeline without UI
npx tsx scripts/test-generation.ts "DPDPA consent checkbox compliance issues for Indian D2C brands"
```

---

## Development Phases

### Phase 1: Foundation (Week 1-2)
- Project setup and architecture
- API routes and schemas
- UI skeleton (3-panel layout)

### Phase 2: AI Integration (Week 3-4)
- Gemini 3.1 Pro integration
- 8-slide generation pipeline
- Image prompt generation

### Phase 3: UI/UX (Week 5-6)
- Slide preview components
- Brand compliance dashboard
- Export functionality (PNG, PDF)

### Phase 4: Polish & Launch (Week 7-8)
- End-to-end integration
- Quality assurance
- Performance optimization

---

## Key Files to Understand

### Core AI Logic
```
src/lib/ai/
├── slide-generator.ts    # Main 8-slide orchestration
├── prompts.ts            # AI prompts for each slide type
└── image-prompts.ts      # Nano Banana prompt generation
```

### Brand Enforcement
```
src/lib/brand/
├── colors.ts             # Color constants
├── voice-rules.ts        # Copy guidelines
└── validators.ts         # Compliance checking
```

### Slide Rendering
```
src/components/slides/
├── DarkHookSlide.tsx     # Slides 1, 7, 8 (Trust Navy)
└── LightExplainerSlide.tsx # Slides 2-6 (Cloud 50)
```

### API Routes
```
src/app/api/
├── generate/route.ts     # Main generation endpoint
├── validate/route.ts     # Brand compliance check
└── export/route.ts       # PNG/PDF/MP4 export
```

---

## Sample Output

When you input: **"Consent checkbox compliance for Indian e-commerce"**

The system generates:

**Slide 1 (Hook):**
- Headline: "Your consent checkbox is weaker than you think."
- Background: Trust Navy

**Slide 2 (Why it matters):**
- Headline: "This is not a legal footnote. It is a trust leak."
- Body: "Every unchecked box is a potential customer exit."
- Background: Cloud 50

**Slide 5 (3-step fix):**
- Headline: "How to fix it"
- Body:
  1. Separate consent from T&Cs
  2. Say exactly what data is used for
  3. Let users say no without punishment

**Image Prompts:**
- Slide 1: "Professional reviewing documents with concern, authentic Indian office setting, natural light, uncluttered, 4:5 vertical, upper half negative space..."

---

## Quality Checklist (Before Launch)

- [ ] Generation completes in < 60 seconds
- [ ] Every output has exactly 8 slides
- [ ] Slides follow correct order (Hook → CTA)
- [ ] No "legal compliance" in any output
- [ ] Headlines are sentence case
- [ ] Slide 5 has exactly 3 numbered steps
- [ ] Colors match v3 brand spec
- [ ] Typography uses Inter/Inter Display
- [ ] 20+ test topics produce quality outputs
- [ ] Export works (PNG, PDF)

---

## Next Steps

### If You're a Developer
1. Read `Implementation-Plan.md` for code patterns
2. Start with Phase 1 (Foundation)
3. Use `scripts/test-generation.ts` to validate AI pipeline

### If You're a Product Manager
1. Review `PRD-SaralPrivacy-Carousel-Engine.md`
2. Validate success metrics with stakeholders
3. Prioritize v2 features (batch generation, history, etc.)

### If You're a Designer
1. Study `UI-UX-Design.md` specifications
2. Create Figma mocks based on component specs
3. Validate against brand guidelines

---

## Support & Resources

**Documentation:** See `/docs` folder  
**Brand Guidelines:** SaralPrivacy v3 (refer to source)  
**AI Models:** Gemini 3.1 Pro (primary), GPT-4 (fallback)  
**Rendering:** Remotion for video export

---

**Project Status:** Planning Complete → Ready for Development  
**Version:** 1.0  
**Last Updated:** 2026-04-29

---

## One-Pager Summary

```
┌─────────────────────────────────────────────────────────────┐
│           SARALPRIVACY CAROUSEL ENGINE                      │
│                                                             │
│  Input: Topic notes / URL / Briefing                      │
│                      ↓                                      │
│  AI Brain: 8-slide narrative + brand voice                  │
│                      ↓                                      │
│  Output: 8 professional slides + image prompts            │
│                      ↓                                      │
│  Export: PNG / PDF / MP4 (optional)                       │
│                                                             │
│  ─────────────────────────────────────────────────────     │
│  • Exactly 8 slides per carousel                           │
│  • Trust Navy → Cloud 50 → Trust Navy color flow          │
│  • "Privacy readiness" not "legal compliance"             │
│  • Indian professionals, authentic offices               │
│  • < 60 seconds from topic to preview                    │
└─────────────────────────────────────────────────────────────┘
```

**Ready to build the machine.**
