# User Journey & Application Workflow
## SaralPrivacy Carousel Engine - Complete Experience

---

## Executive Summary

This document maps the complete user journey from **idea** to **Instagram post**, showing every touchpoint, decision, and micro-interaction in the carousel creation process.

**Target User:** SaralPrivacy content manager (marketing associate, social media manager, or Dilip himself)  
**Goal:** Turn privacy/DPDPA topics into brand-compliant, engagement-optimized Instagram carousels  
**Success Metric:** Complete workflow in under 5 minutes, ready to post

---

## User Personas

### Primary: Content Manager "Priya"
- **Role:** Marketing Associate at SaralPrivacy
- **Goal:** Create 3-5 carousels per week consistently
- **Pain Points:**
  - Can't remember brand guidelines
  - Struggles with Canva consistency
  - Unsure what makes carousels save-worthy
- **Tech Comfort:** Medium (uses tools daily, not technical)
- **Motivation:** Wants carousels that get forwarded internally

### Secondary: Founder "Dilip"
- **Role:** Founder reviewing/approving content
- **Goal:** Ensure brand consistency across all channels
- **Pain Points:**
  - Reviews carousels that don't match brand
  - Wants to approve before posting
- **Tech Comfort:** High
- **Motivation:** Brand authority and saves

---

## Complete User Journey Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 1: DISCOVERY                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  TRIGGER: User needs to create content                                      │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ SCENARIO A: Have a topic in mind                                     │   │
│  │ "I need to explain consent checkbox compliance to D2C brands"         │   │
│  │                                                                     │   │
│  │ SCENARIO B: Found an article                                          │   │
│  │ "This TechCrunch article about DPDPA would make a good carousel"      │   │
│  │                                                                     │   │
│  │ SCENARIO C: Batch content planning                                    │   │
│  │ "It's Monday, I need this week's 3 carousels"                         │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ACTION: User navigates to carousel engine                                  │
│  → Opens browser, goes to carousel.saralprivacy.com                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 2: INPUT                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  SCREEN: Dashboard with 3 input options                                     │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                      │   │
│  │  [TOPIC NOTES]  [URL]  [BOTH]                                         │   │
│  │                                                                      │   │
│  │  ┌──────────────────────────────────────────────────────────────┐    │   │
│  │  │                                                              │    │   │
│  │  │  What are we covering?                                        │    │   │
│  │  │                                                              │    │   │
│  │  │  [Most D2C brands bundle consent with T&Cs...               │    │   │
│  │  │   This creates a trust gap...                                │    │   │
│  │  │   Users think they're compliant but...]                      │    │   │
│  │  │                                                              │    │   │
│  │  │  [📎 Attach file]  [🔗 Paste URL instead]                     │    │   │
│  │  │                                                              │    │   │
│  │  │  ⚡ GENERATE CAROUSEL                                         │    │   │
│  │  │                                                              │    │   │
│  │  └──────────────────────────────────────────────────────────────┘    │   │
│  │                                                                      │   │
│  │  💡 TIP: More context = better carousels                            │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  MICRO-INTERACTIONS:                                                        │
│  • Tab switching animates smoothly (200ms)                                  │
│  • Character count updates live (turns green at 50 chars)                   │
│  • URL input shows "Preview" button when valid URL detected                 │
│  • Generate button pulses when ready                                        │
│                                                                             │
│  VALIDATION:                                                                │
│  • Minimum 20 characters for topic notes                                     │
│  • URL must be valid format                                                 │
│  • Both inputs required when "Both" tab selected                            │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 3: GENERATION                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  SCREEN: Loading/Processing State                                            │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                                                                      │   │
│  │  Generating your carousel...                                          │   │
│  │                                                                      │   │
│  │  ████████████████░░░░  80%                                            │   │
│  │                                                                      │   │
│  │  Current step: Creating image prompts...                              │   │
│  │                                                                      │   │
│  │  Steps:                                                               │   │
│  │  ✓ Analyzing topic (3s)                                               │   │
│  │  ✓ Planning 8-slide structure (8s)                                    │   │
│  │  ✓ Writing copy (15s)                                                 │   │
│  │  ✓ Applying brand voice (5s)                                          │   │
│  │  ✓ Generating image prompts (4s)                                        │   │
│  │  ✓ Validating compliance (2s)                                           │   │
│  │                                                                      │   │
│  │  [Cancel Generation]                                                  │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  BACKEND PROCESS:                                                           │
│  Layer 1: Topic Parser → Extracts strongest ideas                            │
│  Layer 2: Content Planner → Maps to 8-slide narrative                        │
│  Layer 3: Copy Refiner → Applies SaralPrivacy voice                          │
│  Layer 4: Visual Director → Matches narrative energy to images             │
│  Layer 5: Compliance Checker → Validates brand rules                       │
│                                                                             │
│  TIME: 30-45 seconds                                                        │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 4: REVIEW                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  SCREEN: 3-Column Review Dashboard                                          │
│                                                                             │
│  ┌────────────────┬──────────────────┬──────────────────┐                  │
│  │   INPUT        │   PREVIEW        │   QUALITY        │                  │
│  │   (Left)       │   (Center)       │   (Right)        │                  │
│  ├────────────────┼──────────────────┼──────────────────┤                  │
│  │                │                  │  ┌────────────┐  │                  │
│  │  Topic:        │  SLIDE 1 of 8    │  │   94/100   │  │                  │
│  │  Consent...    │                  │  │    [🟢]    │  │                  │
│  │                │  🔵 Your consent │  └────────────┘  │                  │
│  │  [Edit Input]  │     checkbox     │                  │                  │
│  │                │     is weaker... │  ✅ Structure    │                  │
│  │                │                  │  ✅ Phrases      │                  │
│  │                │  [Edit] [↻]      │  ⚠️  Headlines   │                  │
│  │                │                  │                  │                  │
│  │                │  SLIDE 2 of 8    │  [Auto-Fix]      │                  │
│  │                │                  │                  │                  │
│  │                │  ⚪ This is not   │  ──────────────  │                  │
│  │                │     a legal...   │                  │                  │
│  │                │                  │  Export:         │                  │
│  │                │  [Edit] [↻]      │  [📱 PNG]        │                  │
│  │                │                  │  [📄 PDF]        │                  │
│  │                │  ...              │  [🎨 Prompts]    │                  │
│  └────────────────┴──────────────────┴──────────────────┘                  │
│                                                                             │
│  INTERACTIONS:                                                                │
│  • Click any slide to expand and edit inline                                 │
│  • Re-generate individual slides that feel weak                              │
│  • Auto-fix compliance issues with one click                                 │
│  • Score updates in real-time as you edit                                    │
│                                                                             │
│  DECISION POINT:                                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ IF score >= 85: Show "Ready to Export" badge                         │   │
│  │ IF score < 85: Show warnings, require fixes                          │   │
│  │ IF critical issues: Block export until resolved                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 5: ENHANCEMENT                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  OPTIONAL: Add Custom Images (Level 3 from video)                           │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  📸 IMAGE ASSET LIBRARY                                              │   │
│  │                                                                      │   │
│  │  Upload your brand images for AI matching:                            │   │
│  │                                                                      │   │
│  │  [Drop images here or click to upload]                                │   │
│  │                                                                      │   │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐            │   │
│  │  │ Image  │ │ Image  │ │ Image  │ │ Image  │ │ Image  │            │   │
│  │  │   1    │ │   2    │ │   3    │ │   4    │ │   5    │            │   │
│  │  │ 🏢     │ │ 👤     │ │ 📊     │ │ ✅     │ │ 🎯     │            │   │
│  │  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘            │   │
│  │                                                                      │   │
│  │  [Match to Slides] → AI matches image mood to slide energy          │   │
│  │                                                                      │   │
│  │  Matching Results:                                                    │   │
│  │  • Slide 1 (Hook) → Image 5 (High energy, dramatic)                   │   │
│  │  • Slide 4 (Principle) → Image 2 (Clean, authoritative)               │   │
│  │  • Slide 7 (Verdict) → Image 4 (Confident, bold)                       │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  OR: Generate Images with KEI AI                                            │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  ✨ AI IMAGE GENERATION                                               │   │
│  │                                                                      │   │
│  │  Generate custom images for each slide:                               │   │
│  │                                                                      │   │
│  │  Format: 1080 × 1350 (Instagram optimal)                              │   │
│  │  Style: Professional editorial                                         │   │
│  │  Subject: Authentic Indian professionals                               │   │
│  │                                                                      │   │
│  │  [Generate 8 Images] → ~2 minutes, $0.80                               │   │
│  │                                                                      │   │
│  │  Preview:                                                             │   │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐                           │   │
│  │  │ Slide  │ │ Slide  │ │ Slide  │ │ Slide  │                           │   │
│  │  │   1    │ │   2    │ │   3    │ │   4    │                           │   │
│  │  │ ⏳     │ │ ⏳     │ │ ⏳     │ │ ⏳     │                           │   │
│  │  └────────┘ └────────┘ └────────┘ └────────┘                           │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 6: EXPORT                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  SCREEN: Export Options                                                      │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  📦 CHOOSE EXPORT FORMAT                                             │   │
│  │                                                                      │   │
│  │  ┌──────────────────────────────────────────────────────────────┐    │   │
│  │  │ 📱 PNG SEQUENCE                                              │    │   │
│  │  │    8 individual images (1080×1350)                             │    │   │
│  │  │    [Download ZIP]                                            │    │   │
│  │  │                                                              │    │   │
│  │  │ 📄 PDF DOCUMENT                                              │    │   │
│  │  │    Single scrollable file for review                         │    │   │
│  │  │    [Download PDF]                                            │    │   │
│  │  │                                                              │    │   │
│  │  │ 🎨 IMAGE PROMPTS                                               │    │   │
│  │  │    For KEI AI / Nano Banana                                    │    │   │
│  │  │    [Copy] [Download .txt]                                      │    │   │
│  │  │                                                              │    │   │
│  │  │ 🎬 VIDEO (MP4)                                                 │    │   │
│  │  │    With background music for Reels                            │    │   │
│  │  │    [Generate Video] ~3 minutes                                  │    │   │
│  │  └──────────────────────────────────────────────────────────────┘    │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  POST-EXPORT ACTIONS:                                                       │
│  • Save to "My Carousels" (history)                                          │
│  • Add to content calendar                                                   │
│  • Schedule for later                                                          │
│  • Send for approval (if not admin)                                          │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 7: APPROVAL (Optional)                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  IF user is not admin OR approval workflow enabled:                        │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  ⏳ PENDING APPROVAL                                                │   │
│  │                                                                      │   │
│  │  Your carousel has been submitted for review.                         │   │
│  │                                                                      │   │
│  │  Approver: Dilip (Founder)                                           │   │
│  │  Status: Pending                                                      │   │
│  │  Submitted: Today, 10:30 AM                                            │   │
│  │                                                                      │   │
│  │  [View Status] [Edit if needed]                                      │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ADMIN REVIEW SCREEN:                                                       │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  🔍 REVIEW CAROUSEL                                                  │   │
│  │                                                                      │   │
│  │  Created by: Priya                                                   │   │
│  │  Topic: Consent checkbox compliance                                  │   │
│  │  Brand Score: 94/100                                                 │   │
│  │                                                                      │   │
│  │  [Preview All Slides]                                                │   │
│  │                                                                      │   │
│  │  ┌────────────────────────────────────────────────────────────────┐  │   │
│  │  │  APPROVE                                            │  REJECT  │  │   │
│  │  │  ↓ Carousel goes live                               │  ↓ Back to │  │   │
│  │  └────────────────────────────────────────────────────────────────┘  │   │
│  │                                                                      │   │
│  │  Optional feedback:                                                   │   │
│  │  [________________________________________]                           │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 8: PUBLISH                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  SCREEN: Instagram Publishing                                               │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  📤 POST TO INSTAGRAM                                                │   │
│  │                                                                      │   │
│  │  Account: @saralprivacy (Connected)                                  │   │
│  │                                                                      │   │
│  │  Caption:                                                             │   │
│  │  ┌──────────────────────────────────────────────────────────────┐    │   │
│  │  │ Your consent checkbox might be weaker than you think. 💭        │    │   │
│  │  │                                                                │    │   │
│  │  │ Most D2C brands bundle consent with T&Cs... but that's a      │    │   │
│  │  │ trust leak waiting to happen.                                  │    │   │
│  │  │                                                                │    │   │
│  │  │ Swipe through for the 3-step fix →                           │    │   │
│  │  │                                                                │    │   │
│  │  │ #DPDPA #PrivacyCompliance #D2CBrands #DataPrivacy               │    │   │
│  │  │ #SaralPrivacy #ConsentManagement                                │    │   │
│  │  └──────────────────────────────────────────────────────────────┘    │   │
│  │                                                                      │   │
│  │  [Suggest Caption with AI] ← One-click generate                     │   │
│  │                                                                      │   │
│  │  Options:                                                             │   │
│  │  ☑️ Add background music (pushes to Reels algorithm)                   │   │
│  │  ☑️ Enable comments                                                    │   │
│  │  ☐ Cross-post to Stories                                              │   │
│  │                                                                      │   │
│  │  TIMING:                                                              │   │
│  │  ○ Post Now                                                           │   │
│  │  ○ Schedule for: [Today 6:00 PM ▼]                                    │   │
│  │                                                                      │   │
│  │  [📤 PUBLISH CAROUSEL]                                                │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  SUCCESS STATE:                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  ✅ CAROUSEL PUBLISHED!                                              │   │
│  │                                                                      │   │
│  │  Your carousel is now live on Instagram.                              │   │
│  │                                                                      │   │
│  │  [View on Instagram]  [Copy Link]  [Create Another]                  │   │
│  │                                                                      │   │
│  │  Performance prediction: Based on similar carousels                   │   │
│  │  📊 Estimated reach: 2,500-4,000 impressions                          │   │
│  │  💾 Predicted saves: 45-80                                            │   │
│  │  ↗️ Predicted shares: 15-30                                          │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                         STAGE 9: ANALYZE                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  POST-PUBLISH: Content Manager Dashboard                                    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  📈 MY CAROUSELS                                                     │   │
│  │                                                                      │   │
│  │  ┌─────────────────────────────────────────────────────────────┐    │   │
│  │  │ THIS WEEK'S CAROUSELS                                       │    │   │
│  │  │                                                             │    │   │
│  │  │ 1. Consent Checkbox Mistakes    📊 3.2k ↗️   💾 67            │    │   │
│  │  │    [Posted 2 days ago]                                        │    │   │
│  │  │                                                             │    │   │
│  │  │ 2. Data Retention Policy        📊 1.8k ↗️   💾 34            │    │   │
│  │  │    [Posted Yesterday]                                         │    │   │
│  │  │                                                             │    │   │
│  │  │ 3. Vendor Assessment Tips       ⏳ Scheduled (Today 6PM)       │    │   │
│  │  │                                                             │    │   │
│  │  └─────────────────────────────────────────────────────────────┘    │   │
│  │                                                                      │   │
│  │  INSIGHTS:                                                           │   │
│  │  • Carousels with "3-step fix" get 23% more saves                     │   │
│  │  • Posts at 6 PM get 40% more engagement                            │   │
│  │  • Dark slides (1,7,8) get 15% more comments                        │   │
│  │                                                                      │   │
│  │  [View Full Analytics]                                               │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Application Architecture

### Frontend Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                              REACT / NEXT.JS APP                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   InputView   │→│ GenerationView│→│  ReviewView   │→│  ExportView   │     │
│  │              │  │   (Loading)  │  │              │  │              │     │
│  │ • Tabs       │  │ • Progress   │  │ • 3-column   │  │ • Formats    │     │
│  │ • Forms      │  │ • Steps      │  │ • Preview    │  │ • Publish    │     │
│  │ • Validation │  │ • Cancel     │  │ • Edit       │  │ • Schedule   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                                              │
│  Shared Components:                                                          │
│  • Header (logo, user)                                                       │
│  • Navigation (dashboard, create, history)                                 │
│  • Toast notifications                                                       │
│  • Modal dialogs                                                             │
│                                                                              │
└────────────────────────────────────────────────────────────────────────────┘
```

### Backend Flow

```
┌────────────────────────────────────────────────────────────────────────────┐
│                              API ARCHITECTURE                                │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  CLIENT → API Routes → Services → External APIs                             │
│                                                                              │
│  /api/generate → CarouselService → OpenRouter (Claude)                        │
│       ↓              ↓                                                         │
│  /api/scrape   → ScraperService → URL Fetch + Cheerio                        │
│       ↓              ↓                                                         │
│  /api/validate → BrandService → Rules Engine                               │
│       ↓              ↓                                                         │
│  /api/export   → ExportService → Remotion / Puppeteer                      │
│       ↓              ↓                                                         │
│  /api/images   → ImageService → KEI AI / Asset Matcher                     │
│       ↓              ↓                                                         │
│  /api/publish  → PublishService → Instagram API                              │
│                                                                              │
└────────────────────────────────────────────────────────────────────────────┘
```

### Data Flow Diagram

```
┌─────────┐     ┌─────────┐     ┌─────────┐     ┌─────────┐     ┌─────────┐
│  USER   │────▶│ INPUT   │────▶│   AI    │────▶│ REVIEW  │────▶│ EXPORT  │
│         │     │         │     │         │     │         │     │         │
└─────────┘     └────┬────┘     └────┬────┘     └────┬────┘     └────┬────┘
                     │               │               │               │
                     ↓               ↓               ↓               ↓
              ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
              │ • Topic     │ │ • 8 Slides  │ │ • Inline    │ │ • PNG       │
              │ • URL       │ │ • Prompts   │ │   Edit      │ │ • PDF       │
              │ • Context   │ │ • Score     │ │ • Validate  │ │ • Video     │
              └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘
                                                     │
                                                     ↓
                                              ┌─────────────┐
                                              │  PUBLISH    │
                                              │  • Caption  │
                                              │  • Schedule │
                                              │  • Instagram│
                                              └─────────────┘
```

---

## Key User Decisions & Branching

### Decision Tree

```
START
  │
  ├─▶ Has topic? ──Yes──▶ Enter Topic ──▶ Has URL? ──Yes──▶ Both Inputs
  │     │                   │                  │
  │    No                  No                 No
  │     │                   │                  │
  │     ▼                   ▼                  ▼
  │  [Prompt for input]  Topic Only       URL Only
  │
  ├─▶ Click Generate
  │     │
  │     ▼
  ├─▶ Review Carousel
  │     │
  │     ├─▶ Score >= 85? ──Yes──▶ Proceed to Export
  │     │     │
  │     │    No
  │     │     │
  │     │     ▼
  │     ├─▶ Edit Slides? ──Yes──▶ Inline Edit ──▶ Re-validate
  │     │     │
  │     │    No
  │     │     │
  │     │     ▼
  │     ├─▶ Auto-fix? ──Yes──▶ Apply Fixes ──▶ Re-validate
  │           │
  │          No
  │           │
  │           ▼
  │        [Show warnings but allow export]
  │
  ├─▶ Choose Export Format
  │     │
  │     ├─▶ PNG? ──▶ Download ZIP
  │     ├─▶ PDF? ──▶ Download PDF
  │     ├─▶ Video? ──▶ Generate MP4 (~3min)
  │     └─▶ Direct Publish? ──▶ Instagram Flow
  │
  ├─▶ Publish to Instagram
  │     │
  │     ├─▶ Connected? ──No──▶ Connect Account
  │     │     │
  │     │    Yes
  │     │     │
  │     │     ▼
  │     ├─▶ Write Caption ──▶ Suggest with AI ──▶ Edit
  │     │
  │     ├─▶ Add Hashtags ──▶ Suggest #DPDPA #Privacy
  │     │
  │     ├─▶ Add Music? ──Yes──▶ Push to Reels
  │     │     │
  │     │    No
  │     │     │
  │     │     ▼
  │     ├─▶ Schedule or Post Now
  │     │
  │     └─▶ CONFIRM PUBLISH
  │
  └─▶ END (Success)
```

---

## Micro-Interactions & Delighters

### Animation Specs

| Interaction | Animation | Duration | Easing |
|-------------|-----------|----------|--------|
| Tab switch | Fade + slide | 200ms | ease-out |
| Generate button | Pulse glow when ready | 2s infinite | ease-in-out |
| Progress bar | Smooth fill | linear | 30-45s total |
| Slide cards | Stagger fade-in | 100ms each | ease-out |
| Score update | Number count up | 800ms | ease-out |
| Export download | Slide down + checkmark | 300ms | spring |
| Hover on slide | Subtle lift + shadow | 150ms | ease-out |

### Error Handling

| Error | User Message | Recovery Action |
|-------|--------------|-----------------|
| API timeout | "Taking longer than usual..." | Auto-retry 2x |
| Low brand score | "Some brand issues found" | Show fix button |
| URL scrape fail | "Couldn't fetch that URL" | Suggest text input |
| Export fail | "Download didn't start" | Retry button |
| Instagram disconnect | "Connection expired" | Re-auth flow |

---

## Success Metrics by Stage

| Stage | Metric | Target | Measurement |
|-------|--------|--------|-------------|
| Input | Time to valid input | < 30s | Track typing speed |
| Generation | Time to completion | < 60s | API response time |
| Review | Brand score | >= 85 | Auto-calculation |
| Enhancement | Images matched | 8/8 | User uploads |
| Export | Downloads started | 100% | Click tracking |
| Publish | Posts published | 80% of exports | Integration tracking |
| Retention | Return within 7 days | 60% | User analytics |

---

## Technical Implementation Notes

### State Management
```typescript
// Global App State
interface AppState {
  stage: 'input' | 'generating' | 'review' | 'enhance' | 'export' | 'publish';
  input: CarouselRequest;
  carousel?: CarouselResponse;
  edits: SlideEdit[];
  images: ImageAsset[];
  exportFormat: 'png' | 'pdf' | 'video' | 'direct';
  instagramConnected: boolean;
}

// Stage transitions
const stageMachine = {
  input: { next: 'generating', action: generateCarousel },
  generating: { next: 'review', action: completeGeneration },
  review: { next: 'enhance', action: startEnhancement },
  enhance: { next: 'export', action: completeEnhancement },
  export: { next: 'publish', action: completeExport },
  publish: { next: 'complete', action: publishToInstagram },
};
```

### API Integration Points

1. **OpenRouter** (AI Generation)
   - Endpoint: `https://openrouter.ai/api/v1/chat/completions`
   - Model: `anthropic/claude-3.5-sonnet`
   - Timeout: 60s
   - Retry: 2x with exponential backoff

2. **KEI AI** (Image Generation)
   - Endpoint: `https://api.kei.ai/v1/generate`
   - Format: 1080×1350
   - Cost: ~$0.10/image
   - Parallel: Yes (8 concurrent)

3. **Instagram API** (Publishing)
   - Graph API v18.0
   - OAuth 2.0 required
   - Rate limit: 100 calls/hour
   - Webhooks for status updates

---

## User Journey Checklist

Before launch, verify every touchpoint:

- [ ] Empty state is welcoming and guides first action
- [ ] Input validation is clear and immediate
- [ ] Loading state shows progress (not just spinner)
- [ ] Generated carousel feels "magic" but explainable
- [ ] Brand score builds trust (not fear)
- [ ] Editing is frictionless (inline, immediate feedback)
- [ ] Export options are clear and differentiated
- [ ] Instagram publishing feels secure and official
- [ ] Success state celebrates achievement
- [ ] Analytics provide actionable insights

---

**The goal:** From idea to Instagram post in under 5 minutes, with every step feeling intentional, brand-safe, and delightful.
