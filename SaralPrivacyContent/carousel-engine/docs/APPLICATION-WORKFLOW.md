# Application Workflow
## SaralPrivacy Carousel Engine - How It Works

---

## Complete System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                           SARALPRIVACY CAROUSEL ENGINE                                │
│                      "From Topic to Instagram in 5 Minutes"                           │
└─────────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 1: INPUT ACQUISITION                                                         │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  🎯 USER PROVIDES TOPIC                                                        │   │
│  │                                                                               │   │
│  │  Choose Input Method:                                                         │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                          │   │
│  │  │ 📄 NOTES    │  │ 🔗 URL      │  │ 📄+🔗 BOTH  │                          │   │
│  │  │             │  │             │  │             │                          │   │
│  │  │ "DPDPA      │  │ TechCrunch  │  │ URL +       │                          │   │
│  │  │ consent     │  │ article     │  │ context     │                          │   │
│  │  │ issues..."  │  │ link        │  │ notes       │                          │   │
│  │  └─────────────┘  └─────────────┘  └─────────────┘                          │   │
│  │                                                                               │   │
│  │  [⚡ GENERATE CAROUSEL]                                                       │   │
│  │         ↓                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 2: CONTENT PROCESSING                                                        │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  🔍 SCRAPER (if URL provided)                                                  │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ • Fetch webpage                                                           │ │   │
│  │  │ • Extract article content (Cheerio)                                       │ │   │
│  │  │ • Clean text (remove ads, nav, scripts)                                   │ │   │
│  │  │ • Return structured content                                               │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    ↓                                          │   │
│  │  🧠 TOPIC PARSER                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ • Analyze topic for strongest ideas                                       │ │   │
│  │  │ • Identify DPDPA/privacy themes                                           │ │   │
│  │  │ • Extract business context (D2C, B2B, HR, etc.)                           │ │   │
│  │  │ • Determine narrative arc                                                 │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    ↓                                          │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 3: AI ORCHESTRATION (The Brain)                                              │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  🤖 OPENROUTER API → Claude 3.5 Sonnet                                         │   │
│  │                                                                               │   │
│  │  Sequential 8-Slide Generation (with context carryover):                        │   │
│  │                                                                               │   │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐                │   │
│  │  │ SLIDE 1  │───▶│ SLIDE 2  │───▶│ SLIDE 3  │───▶│ SLIDE 4  │                │   │
│  │  │ HOOK     │    │ WHY      │    │ MYTH     │    │ PRINCIPLE│                │   │
│  │  │          │    │          │    │          │    │          │                │   │
│  │  │ High     │    │ Medium   │    │ Medium   │    │ Medium   │                │   │
│  │  │ Energy   │    │ Energy   │    │ Energy   │    │ Energy   │                │   │
│  │  │ (Stop    │    │ (Business│    │ (Myth-   │    │ (Authority│                │   │
│  │  │ scroll)  │    │ pain)    │    │ busting) │    │ clarity) │                │   │
│  │  └──────────┘    └──────────┘    └──────────┘    └──────────┘                │   │
│  │       │                │                │                │                    │   │
│  │       └────────────────┴────────────────┴────────────────┘                    │   │
│  │                              ↓                                                │   │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐                │   │
│  │  │ SLIDE 5  │───▶│ SLIDE 6  │───▶│ SLIDE 7  │───▶│ SLIDE 8  │                │   │
│  │  │ 3-STEP   │    │ VISUAL   │    │ VERDICT  │    │ CTA      │                │   │
│  │  │ FIX      │    │ EXAMPLE  │    │          │    │          │                │   │
│  │  │          │    │          │    │          │    │          │                │   │
│  │  │ Medium   │    │ Medium   │    │ High     │    │ Calm     │                │   │
│  │  │ (Action) │    │ (Pattern │    │ (Bold    │    │ (Invite  │                │   │
│  │  │          │    │ break)   │    │ quote)   │    │ action)  │                │   │
│  │  └──────────┘    └──────────┘    └──────────┘    └──────────┘                │   │
│  │                                                                               │   │
│  │  Each generation includes:                                                    │   │
│  │  • Headline (sentence case, max 12 words)                                     │   │
│  │  • Body lines (max 3, plain English)                                         │   │
│  │  • Visual direction (energy-matched)                                         │   │
│  │  • Text position guidance (upper/lower/center)                               │   │
│  │                                                                               │   │
│  │  Post-Processing:                                                            │   │
│  │  • Replace "legal compliance" → "privacy readiness"                            │   │
│  │  • Convert to sentence case                                                   │   │
│  │  • Validate 3-step format (Slide 5)                                           │   │
│  │  • Apply hard-coded backgrounds                                               │   │
│  │                                                                               │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 4: VISUAL DIRECTION                                                          │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  🎨 IMAGE PROMPT GENERATION                                                    │   │
│  │                                                                               │   │
│  │  For each of 8 slides:                                                         │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ Slide 1 (Hook):                                                         │ │   │
│  │  │ Mood: High energy, dramatic realization                                 │ │   │
│  │  │ Prompt: "Professional showing concern while reviewing documents,          │ │   │
│  │  │         authentic Indian office, dramatic lighting, upper half          │ │   │
│  │  │         negative space for text, navy compatible..."                    │ │   │
│  │  │ Format: 1080×1350 (4:5)                                                 │ │   │
│  │  │ Style: Professional editorial                                          │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ Slide 5 (3-Step):                                                       │ │   │
│  │  │ Mood: Medium energy, action-oriented, checklist completion            │ │   │
│  │  │ Prompt: "Checklist being completed with green checkmarks,               │ │   │
│  │  │         Indian professional with progress indicators,                   │ │   │
│  │  │         bright optimistic lighting, action-oriented..."                   │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ OPTIONAL: IMAGE ASSET MATCHING                                          │ │   │
│  │  │                                                                         │ │   │
│  │  │ User uploads brand images → AI analyzes mood/energy → Matches to slides│ │   │
│  │  │                                                                         │ │   │
│  │  │ Example Match:                                                          │ │   │
│  │  │ • Slide 1 (Hook - High energy) → Image #12 (Dramatic office scene)     │ │   │
│  │  │ • Slide 7 (Verdict - High energy) → Image #5 (Confident portrait)      │ │   │
│  │  │ • Slide 8 (CTA - Calm) → Image #8 (Welcoming gesture)                  │ │   │
│  │  │                                                                         │ │   │
│  │  │ Match confidence: 85%+                                                  │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    ↓                                          │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 5: BRAND VALIDATION                                                          │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  ✅ COMPLIANCE CHECKER                                                         │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ CHECK                    │ STATUS  │ DETAILS                              │ │   │
│  │  ├─────────────────────────┼─────────┼──────────────────────────────────────│ │   │
│  │  │ 8-Slide Structure       │ ✅ PASS │ All slides present, correct order   │ │   │
│  │  │ Prohibited Phrases      │ ✅ PASS │ No "legal compliance" found         │ │   │
│  │  │ Sentence Case           │ ⚠️ WARN │ Slide 3 has Title Case              │ │   │
│  │  │ 3-Step Format           │ ✅ PASS │ Numbered 1. 2. 3. with verbs        │ │   │
│  │  │ Background Colors       │ ✅ PASS │ Slides 1,7,8: Navy; 2-6: Cloud      │ │   │
│  │  │ CTA Format              │ ✅ PASS │ Uses "Take Free Assessment"         │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │                            BRAND SCORE                                   │ │   │
│  │  │                                                                          │ │   │
│  │  │                              94/100                                     │ │   │
│  │  │                            [🟢 EXCELLENT]                               │ │   │
│  │  │                                                                          │ │   │
│  │  │ Issues to review:                                                       │ │   │
│  │  │ • Slide 3: Convert "What Teams Get Wrong" → "What teams get wrong"      │ │   │
│  │  │                                                                          │ │   │
│  │  │ [AUTO-FIX ALL ISSUES]                                                    │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    ↓                                          │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 6: REVIEW & ENHANCE                                                          │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  👁️ 3-COLUMN REVIEW DASHBOARD                                                  │   │
│  │                                                                               │   │
│  │  ┌────────────────┬──────────────────────┬──────────────────────┐            │   │
│  │  │ INPUT PANEL    │   PREVIEW CAROUSEL   │ QUALITY DASHBOARD    │            │   │
│  │  │                │                      │                      │            │   │
│  │  │ Original       │ ┌────────────────┐  │ ┌────────────────┐   │            │   │
│  │  │ topic shown    │ │ 🔵 SLIDE 1     │  │ │   SCORE 94/100 │   │            │   │
│  │  │                │ │                │  │ │    [🟢]        │   │            │   │
│  │  │ [Edit Input]   │ │ Your consent   │  │ └────────────────┘   │            │   │
│  │  │                │ │ checkbox is    │  │                      │            │   │
│  │  │ [Add Images]   │ │ weaker than... │  │ ✅ Structure         │            │   │
│  │  │ (optional)     │ │                │  │ ✅ Phrases           │            │   │
│  │  │                │ │ [Edit] [Regen] │  │ ⚠️ Case              │            │   │
│  │  │                │ └────────────────┘  │ ✅ Steps             │            │   │
│  │  │                │                      │ ✅ Colors            │            │   │
│  │  │                │ ┌────────────────┐  │ ✅ CTA               │            │   │
│  │  │                │ │ ⚪ SLIDE 2     │  │                      │            │   │
│  │  │                │ │                │  │                      │            │   │
│  │  │                │ │ This is not    │  │                      │            │   │
│  │  │                │ │ a legal...     │  │                      │            │   │
│  │  │                │ └────────────────┘  │                      │            │   │
│  │  │                │      ...             │                      │            │   │
│  │  │                │                      │                      │            │   │
│  │  └────────────────┴──────────────────────┴──────────────────────┘            │   │
│  │                                                                               │   │
│  │  INTERACTIONS:                                                                │   │
│  │  • Click any slide → Expand for inline editing                              │   │
│  │  • Edit headline/body → Real-time revalidation                              │   │
│  │  • Re-generate individual slides                                            │   │
│  │  • Auto-fix compliance issues                                               │   │
│  │                                                                               │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 7: EXPORT                                                                      │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  📦 EXPORT OPTIONS (Only if score >= 85)                                       │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ 📱 PNG SEQUENCE                                                          │ │   │
│  │  │    8 individual images (1080×1350)                                       │ │   │
│  │  │    [Download saralprivacy-carousel-123456.zip]                           │ │   │
│  │  │                                                                          │ │   │
│  │  │ 📄 PDF DOCUMENT                                                          │ │   │
│  │  │    Single scrollable document                                              │ │   │
│  │  │    [Download carousel-123456.pdf]                                        │ │   │
│  │  │                                                                          │ │   │
│  │  │ 🎨 IMAGE PROMPTS (for KEI AI)                                            │ │   │
│  │  │    8 ready-to-use prompts                                                 │ │   │
│  │  │    [Copy All] [Download .txt]                                            │ │   │
│  │  │                                                                          │ │   │
│  │  │ 🎬 VIDEO (MP4) - OPTIONAL                                                │ │   │
│  │  │    With background music for Reels                                         │ │   │
│  │  │    [Generate Video] ~3 minutes                                           │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                    ↓                                          │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                    ↓                                                  │
└─────────────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                      │
│  LAYER 8: PUBLISH (Optional Direct Integration)                                     │
│  ┌─────────────────────────────────────────────────────────────────────────────┐   │
│  │  📤 INSTAGRAM PUBLISHING                                                       │   │
│  │                                                                               │   │
│  │  ┌────────────────────────────────────────────────────────────────────────┐ │   │
│  │  │ Account: @saralprivacy ✓ Connected                                        │ │   │
│  │  │                                                                          │ │   │
│  │  │ Caption:                                                                  │ │   │
│  │  │ ┌─────────────────────────────────────────────────────────────────────┐ │ │   │
│  │  │ │ Your consent checkbox might be weaker than you think. 💭             │ │ │   │
│  │  │ │                                                                      │ │ │   │
│  │  │ │ Most D2C brands bundle consent with T&Cs... but that's a trust leak │ │ │   │
│  │  │ │ waiting to happen.                                                   │ │ │   │
│  │  │ │                                                                      │ │ │   │
│  │  │ │ Swipe through for the 3-step fix →                                    │ │ │   │
│  │  │ │                                                                      │ │ │   │
│  │  │ │ #DPDPA #PrivacyCompliance #D2CBrands                                  │ │ │   │
│  │  │ └─────────────────────────────────────────────────────────────────────┘ │ │   │
│  │  │                                                                          │ │   │
│  │  │ [✨ Suggest Caption with AI]                                             │ │   │
│  │  │                                                                          │ │   │
│  │  │ Options:                                                                 │ │   │
│  │  │ ☑️ Add background music (pushes to Reels algorithm)                    │ │   │
│  │  │ ☐ Cross-post to Stories                                                  │ │   │
│  │  │                                                                          │ │   │
│  │  │ Timing:                                                                  │ │   │
│  │  │ ○ Post Now                                                               │ │   │
│  │  │ ○ Schedule for: [Today 6:00 PM ▼]                                        │ │   │
│  │  │                                                                          │ │   │
│  │  │    [📤 PUBLISH CAROUSEL]                                                 │ │   │
│  │  │                                                                          │ │   │
│  │  └────────────────────────────────────────────────────────────────────────┘ │   │
│  │                                                                               │   │
│  │  SUCCESS: ✅ Carousel published!                                              │   │
│  │  [View on Instagram] [Copy Link] [Create Another]                             │   │
│  │                                                                               │   │
│  └─────────────────────────────────────────────────────────────────────────────┘   │
│                                                                                      │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Summary

```
USER INPUT
    │
    ├─▶ Text Notes ──▶┐
    ├─▶ URL ──────────▶├─▶ [Topic Parser] ──▶ [AI Orchestration]
    └─▶ Both ─────────▶┘         │                    │
                                 ↓                    ↓
                         [Strongest Ideas]    [OpenRouter API]
                                                    │
                                                    ↓
                    ┌──────────────────────────────────────────────┐
                    │         8-SLIDE GENERATION PIPELINE            │
                    │                                                  │
                    │  Slide 1 ──▶ Slide 2 ──▶ Slide 3 ──▶ Slide 4  │
                    │    (Hook)      (Why)       (Myth)     (Principle)│
                    │       │          │           │           │      │
                    │       └──────────┴───────────┴───────────┘      │
                    │                      ↓                           │
                    │  Slide 5 ──▶ Slide 6 ──▶ Slide 7 ──▶ Slide 8  │
                    │  (3-Step)   (Example)    (Verdict)     (CTA)    │
                    └──────────────────────────────────────────────┘
                                                    │
                                                    ↓
                                            [Post-Processing]
                                                    │
                    ┌───────────────────────────────────────────────┐
                    ├─▶ Replace prohibited phrases                  │
                    ├─▶ Convert to sentence case                      │
                    ├─▶ Apply hard-coded backgrounds                │
                    └─▶ Generate image prompts                        │
                                                                  │
                                                    ↓
                                            [Brand Validation]
                                                    │
                    ┌───────────────────────────────────────────────┐
                    ├─▶ Check structure (8 slides, correct order)     │
                    ├─▶ Check prohibited phrases                      │
                    ├─▶ Check sentence case                         │
                    ├─▶ Check 3-step format                         │
                    ├─▶ Check background colors                     │
                    └─▶ Check CTA format                            │
                                                                  │
                                                    ↓
                                              SCORE: 94/100
                                                    │
                                  ┌─────────────────┼─────────────────┐
                                  │                 │                 │
                                  ▼                 ▼                 ▼
                            [If < 85]         [If >= 85]      [Image Assets]
                                  │                 │                 │
                                  ▼                 ▼                 ▼
                           Show warnings      Show export      Match to slides
                           Require fixes       options          by energy
                                  │                 │                 │
                                  └─────────────────┴─────────────────┘
                                                    │
                                                    ↓
                                            [Review Dashboard]
                                                    │
                    ┌───────────────────────────────────────────────┐
                    │              3-COLUMN INTERFACE                  │
                    │                                                   │
                    │  ┌──────────┐  ┌──────────────┐  ┌────────────┐│
                    │  │  Input   │  │   Preview    │  │  Quality   ││
                    │  │  (Edit)  │  │   (8 slides) │  │  (Score)   ││
                    │  └──────────┘  └──────────────┘  └────────────┘│
                    └───────────────────────────────────────────────┘
                                                    │
                                                    ↼ USER EDITS
                                                    │
                                                    ↓
                                            [Re-validate]
                                                    │
                                                    ↓
                                            [Export Options]
                                                    │
                    ┌───────────────────────────────────────────────┐
                    ├─▶ PNG Sequence (8 images)                     │
                    ├─▶ PDF Document                                  │
                    ├─▶ Image Prompts (for KEI AI)                  │
                    └─▶ Video MP4 (with music)                      │
                    ├─▶ Direct Instagram Publish                    │
                    └───────────────────────────────────────────────┘
```

---

## API Call Sequence

```
1. POST /api/generate
   Input: { inputType, textInput?, urlInput? }
   ↓
2. (Internal) URL Scraping (if URL provided)
   Cheerio extraction
   ↓
3. (Internal) 8 API calls to OpenRouter
   Sequential with context carryover
   Model: anthropic/claude-3.5-sonnet
   Temperature: 0.3 (low for consistency)
   ↓
4. (Internal) Post-processing
   Phrase replacement, case fixing
   ↓
5. (Internal) Image prompt generation
   KEI AI ready prompts with energy matching
   ↓
6. POST /api/validate
   Check all brand rules
   Calculate score
   Return: { score, passed, issues, checks }
   ↓
7. POST /api/export/png or /api/export/pdf
   Generate downloadable files
   ↓
8. (Optional) POST /api/publish
   Instagram Graph API
```

---

## Key Innovations from Video Integration

### 1. Narrative Energy Matching
```typescript
// Each slide has defined energy level
const ENERGY = {
  hook:     { level: 'high',   mood: 'scroll-stopping tension' },
  why:      { level: 'medium', mood: 'concern to clarity' },
  myth:     { level: 'medium', mood: 'myth-busting insight' },
  principle:{ level: 'medium', mood: 'authoritative clarity' },
  fix:      { level: 'medium', mood: 'action-oriented' },
  example:  { level: 'medium', mood: 'pattern break' },
  verdict:  { level: 'high',   mood: 'bold declaration' },
  cta:      { level: 'calm',   mood: 'inviting forward' }
};
```

### 2. Image Asset Matching
```typescript
// Upload 20-30 brand images
// AI analyzes mood/energy
// Matches to slides automatically
const match = {
  slide: 'hook',
  image: asset #12,
  confidence: 87%,
  reason: 'dramatic lighting matches high-energy hook'
};
```

### 3. Visual Positioning
```typescript
// Text positioning based on slide role
const POSITION = {
  hook:    'lower 60% (upper 40% visual)',
  why:     'upper 50% (business impact below)',
  example: 'minimal text (visual dominates)',
  verdict: 'centered bold maximum impact',
  cta:     'upper area (space for button)'
};
```

---

## User Decision Points

```
START
  │
  ├─▶ Choose Input Method ──┬─▶ Topic Notes
  │                         ├─▶ URL
  │                         └─▶ Both
  │
  ├─▶ Click Generate ──▶ Wait 30-45s
  │
  ├─▶ Review Carousel ──┬─▶ Score < 85? ──▶ Edit / Auto-fix
  │                    │                    ↓
  │                    │              Re-validate
  │                    │
  │                    └─▶ Score >= 85? ──▶ Proceed
  │
  ├─▶ (Optional) Upload Images ──▶ AI Matches to Slides
  │
  ├─▶ Choose Export ──┬─▶ PNG
  │                   ├─▶ PDF
  │                   ├─▶ Image Prompts
  │                   └─▶ Instagram Direct
  │
  └─▶ Publish / Download ──▶ END
```

---

## Success Metrics at Each Stage

| Stage | Metric | Target |
|-------|--------|--------|
| Input | Time to valid input | < 30s |
| Generation | API response time | < 60s |
| Validation | Brand score | >= 85 |
| Review | Edits per carousel | < 3 |
| Image Match | Confidence score | >= 80% |
| Export | Download success | 100% |
| Publish | Post completion | 80% of exports |

---

## The Complete Experience

**Priya (Content Manager) at 9:00 AM:**
1. Opens carousel.saralprivacy.com
2. Sees clean dashboard with 3 input tabs
3. Pastes briefing notes about DPDPA consent
4. Clicks "Generate" → watches progress bar
5. 40 seconds later: 8 slides appear
6. Reviews brand score: 94/100 ✓
7. Clicks "Add Brand Images" → uploads 5 images
8. AI matches images to slides (87% confidence)
9. Downloads PNG sequence
10. Opens Instagram, posts carousel
11. Done by 9:05 AM

**Result:** Professional, brand-compliant carousel with custom visuals, ready in 5 minutes.

---

**This is the complete "Swiss Watch" carousel machine.**
