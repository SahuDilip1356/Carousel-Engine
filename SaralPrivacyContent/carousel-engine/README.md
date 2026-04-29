# SaralPrivacy Carousel Engine

> **Turn privacy topics into professional, brand-compliant Instagram carousels in under 5 minutes.**

[![Version](https://img.shields.io/badge/version-1.0-blue.svg)](./)
[![Status](https://img.shields.io/badge/status-ready-brightgreen.svg)](./)
[![License](https://img.shields.io/badge/license-private-orange.svg)](./)

---

## 🎬 What This Does

The **SaralPrivacy Carousel Engine** is a precision content machine that transforms any privacy/DPDPA topic into an 8-slide Instagram carousel following a proven engagement formula.

**Input:** Topic notes, URL, or both  
**Output:** Ready-to-post carousel (8 slides) + image prompts + exports  
**Time:** Under 5 minutes from idea to Instagram

---

## ✨ Key Features

### 🎯 Core Capabilities
- ✅ **Dual Input:** Topic notes, URL scraping, or both combined
- ✅ **8-Slide Formula:** Hook → Why → Myth → Principle → Fix → Example → Verdict → CTA
- ✅ **Brand Enforcement:** Automated validation (score 0-100)
- ✅ **AI Generation:** OpenRouter (Claude 3.5 Sonnet)
- ✅ **Inline Editing:** Real-time slide modifications
- ✅ **Multiple Exports:** PNG sequence, PDF, KEI AI prompts

### 🎨 Advanced Features
- ✅ **Narrative Energy Matching:** High/Medium/Calm per slide purpose
- ✅ **Image Asset Library:** Upload brand images, AI matches to slides
- ✅ **Visual Positioning:** Text placement guidance (upper/lower/center)
- ✅ **Compliance Dashboard:** Pass/fail checklist with auto-fix
- ✅ **Stage Indicators:** Visual progress (Input → Review → Export)

---

## 🚀 Quick Start (5 Minutes)

### 1. Configure
```bash
cd carousel-engine
cp .env.example .env.local
```

Add your OpenRouter API key to `.env.local`:
```
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

Get your key at [openrouter.ai/keys](https://openrouter.ai/keys)

### 2. Install & Run
```bash
npm install
npm run dev
```

### 3. Create Your First Carousel
1. Open [http://localhost:3000](http://localhost:3000)
2. Select **"Topic Notes"** tab
3. Enter: *"DPDPA consent compliance issues for Indian D2C brands"*
4. Click **"Generate Carousel"**
5. Wait 30-45 seconds
6. Review 8 slides and brand score
7. Click **"Download PNG"**
8. Post to Instagram

**Done!** Your first carousel is live.

---

## 📖 Documentation

### For First-Time Users
| Document | Description | Time |
|----------|-------------|------|
| [QUICK-START.md](./QUICK-START.md) | 5-minute setup & usage guide | 5 min |
| [COMPLETE-USER-MANUAL.md](./docs/COMPLETE-USER-MANUAL.md) | Comprehensive user guide | 15 min |

### For Understanding the System
| Document | Description |
|----------|-------------|
| [USER-JOURNEY.md](./docs/USER-JOURNEY.md) | Complete user experience map |
| [APPLICATION-WORKFLOW.md](./docs/APPLICATION-WORKFLOW.md) | Technical architecture & data flow |
| [PROJECT-VISUAL.md](./PROJECT-VISUAL.md) | Visual system overview |

### For Developers
| Document | Description |
|----------|-------------|
| [Implementation-Plan.md](./docs/Implementation-Plan.md) | Code architecture & patterns |
| [FINAL-IMPLEMENTATION-SPEC.md](./docs/FINAL-IMPLEMENTATION-SPEC.md) | Locked technical decisions |
| [SDLC-Plan.md](./docs/SDLC-Plan.md) | Development roadmap |

### Product Documentation
| Document | Description |
|----------|-------------|
| [PRD-SaralPrivacy-Carousel-Engine.md](./docs/PRD-SaralPrivacy-Carousel-Engine.md) | Product requirements |
| [UI-UX-Design.md](./docs/UI-UX-Design.md) | Design specifications |
| [Gap-Analysis.md](./docs/Gap-Analysis.md) | Migration from old code |

---

## 🎨 The 8-Slide Formula

Every carousel follows this exact emotional journey:

| # | Slide | Energy | Background | Purpose |
|---|-------|--------|------------|---------|
| 1 | **Hook** | 🔥 High | Trust Navy | Stop the scroll |
| 2 | **Why It Matters** | 💼 Medium | Cloud 50 | Business pain |
| 3 | **What Teams Get Wrong** | 💡 Medium | Cloud 50 | Myth-bust |
| 4 | **The Principle** | 📋 Medium | Cloud 50 | State the rule |
| 5 | **3-Step Fix** | ⚡ Medium | Cloud 50 | Give checklist |
| 6 | **Visual Example** | 👁 Medium | Cloud 50 | Show proof |
| 7 | **Verdict** | 🎯 High | Trust Navy | Quotable line |
| 8 | **CTA** | ✋ Calm | Trust Navy | Clear action |

**Result:** Higher saves, shares, and internal forwarding.

---

## 🛠 Architecture

```
User Input (Notes/URL)
    ↓
Topic Parser → Extracts strongest ideas
    ↓
OpenRouter AI (Claude 3.5) → 8-slide generation
    ↓
Brand Validator → Score calculation (0-100)
    ↓
3-Column Dashboard → Review & edit
    ↓
Image Asset Matching → Upload + AI matching (optional)
    ↓
Export → PNG / PDF / KEI prompts
    ↓
Instagram Post
```

**Tech Stack:**
- **Frontend:** Next.js 16, React 19, Tailwind CSS, shadcn/ui
- **AI:** OpenRouter (Claude 3.5 Sonnet)
- **Validation:** Zod schemas
- **Export:** Remotion (placeholder), Puppeteer (PDF)

---

## 📸 Screenshots

### Input Screen
```
┌─────────────────────────────────────────────────┐
│  What are we covering?                          │
│  ┌───────────────────────────────────────────┐  │
│  │ DPDPA consent issues for D2C brands...   │  │
│  └───────────────────────────────────────────┘  │
│  [Topic Notes] [URL] [Both]                     │
│              ⚡ GENERATE CAROUSEL               │
└─────────────────────────────────────────────────┘
```

### Review Dashboard
```
┌──────────────┬──────────────────┬──────────────┐
│  INPUT       │  PREVIEW         │  QUALITY     │
│              │                  │              │
│  Topic:      │  SLIDE 1 of 8    │   94/100     │
│  Consent...  │                  │   [🟢]       │
│              │  🔵 Your consent │              │
│              │     checkbox     │  ✅ Structure│
│              │     is...        │  ✅ Phrases  │
│              │                  │  ✅ Steps    │
│              │  [Edit] [Regen]  │  ✅ Colors   │
│              │                  │              │
│              │  ⚪ This is not  │  [Export]    │
│              │     a legal...   │              │
└──────────────┴──────────────────┴──────────────┘
```

---

## 🎯 Use Cases

### Content Manager (Priya)
**Goal:** Create 3-5 carousels per week consistently

```
Monday 9 AM: Plan topics
Monday 9:30 AM: Generate all (batch mode)
Monday 10 AM: Review & schedule
→ Done for the week
```

### Founder (Dilip)
**Goal:** Approve brand-compliant content

```
Content Manager submits → Review dashboard
→ Check brand score (94/100)
→ Approve with one click
→ Auto-publish or queue
```

### Marketing Team
**Goal:** Scale content without losing quality

```
Upload 30 brand images → AI matches to slides
→ Generate 10 carousels
→ All maintain brand consistency
→ 10x productivity gain
```

---

## 📊 Success Metrics

The engine tracks:

| Metric | Target | Why It Matters |
|--------|--------|----------------|
| Generation Time | < 60s | Speed to publish |
| Brand Score | >= 85 | Consistency |
| 3-Step Format | 100% | Actionability |
| Prohibited Phrases | 0 | Brand voice |
| Image Match Confidence | >= 80% | Visual coherence |

---

## 🔒 Brand Guardrails (Hard-Coded)

### Colors
- **Trust Navy:** #121A2E (Slides 1, 7, 8)
- **Cloud 50:** #F7F9FC (Slides 2-6)
- **Verification Green:** #07B981 (Accents)
- **Signal Gold:** #E8AB42 (Highlights)

### Typography
- **Headlines:** Inter Display, sentence case
- **Body:** Inter
- **Never:** ALL CAPS, Title Case

### Voice
- ✅ "Privacy readiness" (not "legal compliance")
- ✅ Active voice
- ✅ Business consequence first
- ✅ 3 concrete actions
- ❌ No fear-mongering without fix

---

## 🚧 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Generation failed" | Check `OPENROUTER_API_KEY` in `.env.local` |
| Low brand score | Click "Auto-Fix" or edit slides individually |
| URL scrape fails | Use "Topic Notes" instead |
| Images don't match well | Upload more variety (20-30 images) |
| Build errors | Run `npm install` again |

---

## 🗺 Roadmap

### Phase 1: Foundation ✅ (Complete)
- Core generation pipeline
- Brand validation
- Export formats
- 3-column dashboard

### Phase 2: Enhancement (Next)
- [ ] Real image rendering (Remotion)
- [ ] KEI AI API integration
- [ ] Instagram direct publishing
- [ ] Batch generation queue
- [ ] User accounts & history

### Phase 3: Scale (Future)
- [ ] Analytics dashboard
- [ ] A/B testing
- [ ] Content calendar
- [ ] Team collaboration

---

## 🤝 Support

1. **Check Documentation:** See [docs/](./docs/) folder
2. **Review Error Messages:** Browser console + terminal
3. **Test with Simple Topic:** "DPDPA consent" as baseline
4. **Verify API Key:** Must be active OpenRouter key

---

## 🙏 Acknowledgments

Built with insights from:
- Video: Claude + Nano Banana carousel workflow
- SaralPrivacy v3 Brand Guidelines
- Instagram engagement research (carousels get 23% more saves)

---

## 📜 License

Private - SaralPrivacy Internal Use

---

## 🎉 Get Started Now

```bash
git clone <repo-url>
cd carousel-engine
cp .env.example .env.local
# Add your OPENROUTER_API_KEY
npm install
npm run dev
```

**Open [http://localhost:3000](http://localhost:3000) and create your first carousel.**

---

<p align="center">
  <strong>Built with precision for Indian businesses</strong> 🇮🇳
</p>

<p align="center">
  Every slide. Every time. Exactly right.
</p>
