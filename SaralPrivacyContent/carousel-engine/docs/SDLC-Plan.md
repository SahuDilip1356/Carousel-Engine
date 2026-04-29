# Software Development Lifecycle Plan
## SaralPrivacy Carousel Engine

**Timeline:** 6-8 weeks (MVP)  
**Team Size:** 1-2 developers (full-stack)  
**Methodology:** Agile with 1-week sprints

---

## Phase 1: Foundation (Week 1-2)

### Sprint 1: Project Setup & Architecture
**Goals:** Establish codebase structure, CI/CD, and core dependencies

**Tasks:**
- [ ] Clean up existing "Idea Assessment" code (remove or archive)
- [ ] Set up project structure:
  ```
  src/
  ├── app/                    # Next.js App Router
  │   ├── api/               # API routes
  │   ├── (pages)/           # UI pages
  │   └── layout.tsx
  ├── components/            # React components
  │   ├── ui/               # shadcn/ui components
  │   ├── slides/           # Slide templates
  │   └── forms/            # Input forms
  ├── lib/                   # Utilities
  │   ├── ai/               # AI orchestration
  │   ├── brand/            # Brand constants
  │   └── validation/       # Schema validation
  ├── config/              # Configuration
  └── types/               # TypeScript types
  ```
- [ ] Install dependencies:
  - shadcn/ui (components)
  - Zod (validation)
  - Remotion (video rendering)
  - Cheerio (web scraping)
  - Google AI SDK (Gemini)
- [ ] Set up environment variables template
- [ ] Configure ESLint + Prettier
- [ ] Deploy initial skeleton to Vercel

**Deliverable:** Running skeleton app with navigation

---

### Sprint 2: Core Data Models & API Routes
**Goals:** Define schemas and build basic API infrastructure

**Tasks:**
- [ ] Define TypeScript schemas (Zod):
  - `CarouselRequestSchema`
  - `SlideSchema`
  - `ImagePromptSchema`
  - `BrandValidationSchema`
- [ ] Create API route stubs:
  - `POST /api/generate` - Generate carousel from topic
  - `POST /api/scrape` - Extract content from URL
  - `POST /api/validate` - Check brand compliance
  - `POST /api/export` - Export carousel
- [ ] Implement basic request/response validation
- [ ] Set up error handling middleware
- [ ] Create test fixtures (sample carousels)

**Deliverable:** API routes responding with mock data

---

## Phase 2: AI Integration (Week 3-4)

### Sprint 3: Topic-to-Content Pipeline
**Goals:** Build the AI orchestration for 8-slide generation

**Tasks:**
- [ ] Set up Gemini 3.1 Pro integration
- [ ] Create "Brand Constitution" JSON (hard-coded rules)
- [ ] Build prompt engineering system:
  - System prompt with 8-slide structure
  - Few-shot examples
  - Output format specification
- [ ] Implement 8-slide validator:
  - Check all slides present
  - Verify correct order
  - Validate content lengths
- [ ] Build "content planner" layer:
  - Parse input (topic/URL)
  - Research and expand
  - Map to 8-slide structure
- [ ] Add post-processing:
  - Replace "legal compliance" with "privacy readiness"
  - Convert headlines to sentence case
  - Validate 3-step fix format

**Deliverable:** Working text-to-carousel generation (no UI)

---

### Sprint 4: Image Generation Pipeline
**Goals:** Create Nano Banana image prompt generation

**Tasks:**
- [ ] Define visual intent categories:
  - Hook: Problem/mistake imagery
  - Why it matters: Business impact
  - Myth-busting: Confused vs. enlightened
  - Principle: Clean documentation
  - 3-step fix: Checklist/checkmarks
  - Visual example: Before/after
  - Verdict: Confident professional
  - CTA: Action-oriented
- [ ] Build prompt template system:
  - Base prompt per slide type
  - Brand suffix (Indian professionals, etc.)
  - Composition rules (upper-half negative space)
- [ ] Generate 8 prompts per carousel
- [ ] Add prompt variation system (avoid repetition)
- [ ] Create image preview placeholders

**Deliverable:** Image prompts generated alongside text content

---

## Phase 3: UI/UX Development (Week 5-6)

### Sprint 5: User Interface Components
**Goals:** Build all UI screens and interactions

**Tasks:**
- [ ] Create design system:
  - Color tokens (Trust Navy, Cloud 50, etc.)
  - Typography (Inter Display, Inter)
  - Spacing scale
  - Component variants
- [ ] Build input screen:
  - Topic text area
  - URL input with validation
  - File upload zone
  - "Generate" button with loading state
- [ ] Build preview screen:
  - Vertical carousel of 8 slides
  - Slide thumbnails with numbers
  - Expand/collapse individual slides
  - Edit mode for headlines/body
- [ ] Build quality dashboard:
  - Brand compliance score (0-100)
  - Pass/fail checks list
  - Warnings for issues
- [ ] Build export screen:
  - PNG sequence download
  - PDF download
  - MP4 video export (if enabled)

**Deliverable:** Full UI with mock data flow

---

### Sprint 6: Slide Templates & Rendering
**Goals:** Implement deterministic slide rendering

**Tasks:**
- [ ] Create slide template components:
  - `DarkHookSlide` (Slides 1, 7, 8) - Trust Navy
  - `LightExplainerSlide` (Slides 2-6) - Cloud 50
- [ ] Implement text positioning:
  - Upper half for headlines
  - Lower half for body
  - Safe margins
- [ ] Add visual elements:
  - Accent dots (Verification Green)
  - Numbered lists (3-step fix)
  - Quote styling (verdict)
  - CTA button styling
- [ ] Build image integration:
  - Placeholder areas
  - Overlay handling (70-85% navy)
  - Fallback when no image
- [ ] Implement Remotion integration for video export

**Deliverable:** Pixel-perfect slide rendering

---

## Phase 4: Integration & Polish (Week 7-8)

### Sprint 7: Wire Everything Together
**Goals:** Connect UI to AI pipeline

**Tasks:**
- [ ] Connect input form to `/api/generate`
- [ ] Add real-time generation status
- [ ] Implement streaming responses (if possible)
- [ ] Connect preview to generated data
- [ ] Implement inline editing with persistence
- [ ] Connect export to `/api/export`
- [ ] Add loading states and skeletons
- [ ] Handle error cases gracefully

**Deliverable:** End-to-end working application

---

### Sprint 8: Quality Assurance & Launch Prep
**Goals:** Testing, optimization, and deployment

**Tasks:**
- [ ] Test with 20+ real topics
- [ ] Validate brand compliance on all outputs
- [ ] Performance optimization:
  - Reduce generation time
  - Optimize image handling
  - Add caching where appropriate
- [ ] Error handling:
  - API failures
  - Network issues
  - Invalid inputs
- [ ] Add analytics tracking:
  - Generation count
  - Export types used
  - Brand scores
- [ ] Documentation:
  - User guide
  - Admin guide
  - API documentation
- [ ] Launch checklist:
  - Environment variables configured
  - API keys secured
  - Domain configured
  - SSL enabled

**Deliverable:** Production-ready application

---

## Post-Launch (Ongoing)

### Sprint 9+: Iterations
- [ ] User feedback integration
- [ ] Carousel history feature
- [ ] Batch generation (multiple topics)
- [ ] A/B testing for different prompt variants
- [ ] Integration with LinkedIn API
- [ ] Analytics dashboard

---

## Key Milestones

| Week | Milestone | Demo Script |
|------|-----------|-------------|
| 2 | API Routes | `curl` endpoints return mock carousel |
| 4 | AI Pipeline | CLI command generates 8 slides from topic |
| 6 | Full UI | Walk through input → preview → export |
| 8 | Launch | Live app generating real carousels |

---

## Risk Mitigation

| Risk | Probability | Mitigation |
|------|-------------|------------|
| AI output quality inconsistent | Medium | Few-shot prompting + post-processing |
| Generation time > 60s | Medium | Caching + parallelization |
| Brand violations slip through | Low | Hard-coded validators + manual QA |
| API rate limits | Low | Implement retry logic + queues |
| Scope creep | High | Strict MVP definition + feature backlog |

---

## Resource Requirements

**Development:**
- 1 Full-stack developer (Next.js, TypeScript, AI APIs)
- 1 UI/UX designer (Figma to implementation)

**External Services:**
- Vercel (hosting)
- Google AI Studio (Gemini API)
- Nano Banana 2 (image generation) - optional v2
- OpenRouter (fallback AI provider)

**Estimated Costs (MVP):**
- Development: ~$8,000-12,000
- API usage: ~$100-200/month
- Hosting: ~$20-50/month

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-29
