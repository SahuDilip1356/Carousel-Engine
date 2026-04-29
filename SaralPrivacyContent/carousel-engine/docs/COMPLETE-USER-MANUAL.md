# Complete User Manual
## SaralPrivacy Carousel Engine v1.0

---

## Table of Contents

1. [Getting Started](#getting-started)
2. [Understanding the 8-Slide Formula](#understanding-the-8-slide-formula)
3. [Step-by-Step Usage Guide](#step-by-step-usage-guide)
4. [Advanced Features](#advanced-features)
5. [Troubleshooting](#troubleshooting)
6. [Best Practices](#best-practices)

---

## Getting Started

### What This Application Does

The **SaralPrivacy Carousel Engine** transforms privacy and DPDPA topics into professional, brand-compliant Instagram carousels. It uses AI to:
- Generate exactly 8 slides following a proven narrative formula
- Match visual energy to each slide's purpose
- Enforce brand guidelines automatically
- Create export-ready files

### System Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- OpenRouter API key (for AI generation)

### First-Time Setup

1. **Get API Access**
   - Visit https://openrouter.ai/keys
   - Create account
   - Generate API key (starts with `sk-or-v1-`)

2. **Configure Application**
   ```
   1. Open project folder
   2. Copy .env.example to .env.local
   3. Add your key: OPENROUTER_API_KEY=sk-or-v1-your-key
   ```

3. **Start Application**
   ```bash
   npm install
   npm run dev
   ```
   Navigate to `http://localhost:3000`

---

## Understanding the 8-Slide Formula

Every carousel follows a specific emotional journey designed to maximize engagement and saves.

### The Narrative Arc

```
HOOK → WHY → MYTH → PRINCIPLE → FIX → EXAMPLE → VERDICT → CTA
```

### Slide-by-Slide Breakdown

#### Slide 1: The Hook
**Purpose:** Stop the scroll in 0.5 seconds  
**Energy:** High (dramatic, attention-grabbing)  
**Content:** Name the mistake in plain English  
**Visual:** Dark background (Trust Navy), dramatic imagery  
**Example:** "Your consent checkbox is weaker than you think."

#### Slide 2: Why It Matters
**Purpose:** Create business urgency  
**Energy:** Medium (concern → clarity)  
**Content:** Business consequence, NOT legal definition  
**Visual:** Light background (Cloud 50)  
**Example:** "This is not a legal footnote. It is a trust leak."

#### Slide 3: What Teams Get Wrong
**Purpose:** Kill a lazy assumption  
**Energy:** Medium (myth-busting)  
**Content:** Quote the myth, then refute it sharply  
**Visual:** Light background  
**Example:** ""If the user clicked, we're covered." Not quite."

#### Slide 4: The Correct Principle
**Purpose:** State the rule memorably  
**Energy:** Medium (authoritative clarity)  
**Content:** Plain operational language, active voice  
**Visual:** Light background  
**Example:** "Consent must be clear, specific, informed, and freely given."

#### Slide 5: 3-Step Fix
**Purpose:** Give immediate checklist  
**Energy:** Medium (action-oriented)  
**Content:** Exactly 3 numbered steps with action verbs  
**Visual:** Light background with green checkmarks  
**Example:**
1. Separate consent from T&Cs
2. Say exactly what data is used for
3. Let users say no without punishment

#### Slide 6: Visual Example
**Purpose:** Show, don't just tell  
**Energy:** Medium (pattern break)  
**Content:** Before/after or side-by-side comparison  
**Visual:** Light background, visual dominates  
**Example:** "Before: Pre-ticked box hidden in T&Cs. After: Standalone consent."

#### Slide 7: The Verdict
**Purpose:** Give quotable line  
**Energy:** High (bold declaration)  
**Content:** One memorable sentence, maximum 12 words  
**Visual:** Dark background (Trust Navy), maximum impact  
**Example:** "If consent feels hidden, it is already broken."

#### Slide 8: CTA
**Purpose:** Clear next step  
**Energy:** Calm (inviting)  
**Content:** "Take Free Assessment" + supporting value line  
**Visual:** Dark background (Trust Navy), button space  
**Example:** "Take Free Assessment"

### Why This Works

The formula creates an emotional journey:
1. **Hook** → Grab attention
2. **Why** → Show relevance
3. **Myth** → Challenge assumptions
4. **Principle** → Teach rule
5. **Fix** → Provide solution
6. **Example** → Prove with visual
7. **Verdict** → Memorable takeaway
8. **CTA** → Invite action

**Result:** Higher saves, shares, and internal forwarding.

---

## Step-by-Step Usage Guide

### Step 1: Input Your Topic (30 seconds)

**Choose Your Input Method:**

#### Option A: Topic Notes
Best when you have ideas or briefing notes.

```
Example input:
"DPDPA consent compliance issues for Indian D2C brands.
Most companies bundle consent with terms and conditions.
They use pre-ticked checkboxes.
This creates compliance gaps and trust issues."
```

**Requirements:**
- Minimum 20 characters
- Be specific (mention industry, problem type)
- Include context about target audience

#### Option B: URL
Best when you found a relevant article.

```
Example input:
https://techcrunch.com/2024/dpdpa-compliance-guide
```

**What happens:**
- System scrapes article content
- Extracts key points automatically
- Uses as source material

**Tip:** Some sites block scrapers. If it fails, use Option A.

#### Option C: Both (Recommended)
Best when you have an article AND additional context.

```
URL: https://example.com/article
Notes: "Focus on the 3-step fix for D2C brands specifically. 
Make it actionable for small e-commerce companies."
```

### Step 2: Generate (30-45 seconds)

1. Click **"Generate Carousel"** button
2. Watch progress indicator
3. System performs:
   - Topic analysis
   - 8-slide generation (sequentially, with context)
   - Brand compliance validation
   - Image prompt creation

**What you'll see:**
- Progress bar (0% → 100%)
- Current step label ("Writing copy...")
- Estimated time remaining

### Step 3: Review (2-3 minutes)

**The 3-Column Dashboard:**

| Left Panel | Center Panel | Right Panel |
|------------|--------------|-------------|
| Your input (editable) | 8-slide preview | Brand score (0-100) |
| Generate button | Individual slides | Pass/fail checklist |
| Image library toggle | Edit/regen buttons | Issue warnings |

**Review Checklist:**
- [ ] 8 slides present in correct order
- [ ] Headlines are sentence case (not Title Case)
- [ ] Slide 5 has exactly 3 numbered steps
- [ ] No "legal compliance" phrase anywhere
- [ ] Slide 8 says "Take Free Assessment"
- [ ] Brand score is 85 or higher

**If score is low:**
1. Check red X marks in checklist
2. Click **"Auto-Fix"** button (applies corrections)
3. Or edit individual slides manually

### Step 4: Enhance with Images (Optional, 2-3 minutes)

**Option A: Upload Brand Images**
1. Click **"Add Brand Images"**
2. Drag-and-drop 5-20 images
3. AI analyzes each image's mood and energy
4. Click **"Match to Slides"**
5. System matches images to appropriate slides

**Example matching:**
- High-energy image → Hook (Slide 1)
- Calm image → CTA (Slide 8)
- Professional office → Principle (Slide 4)

**Option B: Use Image Prompts**
1. Skip image upload
2. Go to Export panel
3. Copy KEI AI prompts
4. Generate images separately in KEI AI

### Step 5: Export (30 seconds)

**Choose Format:**

#### PNG Sequence (Most Common)
- 8 individual images (1080×1350)
- Downloaded as ZIP file
- Ready for Instagram upload
- Best quality for carousel posts

#### PDF Document
- Single scrollable document
- Good for review/approval
- Shareable with team

#### Image Prompts (for KEI AI)
- 8 detailed prompts for AI generation
- Copy or download as .txt
- Use in KEI AI to generate custom images

### Step 6: Post to Instagram (2-3 minutes)

**Manual Posting:**
1. Open Instagram app/website
2. Create new post
3. Select "Carousel" format
4. Upload 8 PNG images in order
5. Write caption (or use suggested caption)
6. Add hashtags: #DPDPA #PrivacyCompliance #SaralPrivacy
7. Add background music (optional, pushes to Reels)
8. Post or schedule

**Direct Publishing (if connected):**
1. Click **"Publish to Instagram"** in export panel
2. Review auto-generated caption
3. Click **"Suggest Caption with AI"** if needed
4. Choose: Post Now or Schedule
5. Confirm publish

---

## Advanced Features

### 1. Batch Generation

**For Content Managers:**

Create multiple carousels at once:

```
Topic 1: Consent checkbox issues
Topic 2: Data retention policies  
Topic 3: Vendor assessment mistakes

[Generate All 3] → Queue processing
```

**Result:** 3 complete carousels in ~2 minutes.

### 2. Image Asset Library Management

**Building Your Visual Library:**

1. **Upload 20-30 images in one session**
   - Mix of moods: dramatic, calm, professional
   - Various settings: offices, meetings, documents
   - Consistent style: Indian professionals, modern offices

2. **AI auto-tags by:**
   - Mood (high-energy, medium, calm)
   - Setting (office, meeting, individual)
   - Usage (0 uses = fresh, 3+ uses = frequent)

3. **Smart Matching:**
   - Never uses same image twice in one carousel
   - Prefers unused images
   - Matches energy level to slide purpose

### 3. Custom Brand System

**Upload Your Brand Document:**

Create a document with:
```
BRAND NAME: SaralPrivacy
COLORS:
- Trust Navy: #121A2E
- Cloud 50: #F7F9FC
- Verification Green: #07B981
- Signal Gold: #E8AB42

TYPOGRAPHY:
- Headlines: Inter Display
- Body: Inter
- Case: Sentence case only

VOICE:
- Lead with business consequence
- No "legal compliance" - use "privacy readiness"
- Active voice only
- No fear-mongering without fix

PROHIBITED:
- "Legal compliance"
- "Regulatory nightmare"
- All caps headlines
- Title case

CTA:
- Default: "Take Free Assessment"
```

**Benefit:** All carousels automatically follow your brand.

### 4. Approval Workflow

**For Teams:**

1. Content Manager creates carousel
2. System flags if brand score < 85
3. Auto-sends to approver (Founder/Dilip)
4. Approver reviews in dashboard
5. Approves with one click OR requests changes
6. Content Manager gets notification
7. Publishes approved carousel

### 5. Content Calendar Integration

**Schedule Posts:**

```
┌─────────────────────────────────────┐
│  CONTENT CALENDAR                    │
├─────────────────────────────────────┤
│                                     │
│  Mon: Consent carousel (scheduled)  │
│  Wed: Retention policy (draft)      │
│  Fri: Vendor tips (generating)      │
│                                     │
│  [+ New Scheduled Post]             │
└─────────────────────────────────────┘
```

---

## Troubleshooting

### Problem: "Generation Failed"

**Possible Causes:**
- API key not configured
- Internet connection lost
- API rate limit exceeded
- Input too vague

**Solutions:**
1. Check `.env.local` has OPENROUTER_API_KEY
2. Test connection (try refreshing page)
3. Wait 1 minute, try again
4. Make topic more specific (add industry, problem type)

### Problem: Low Brand Score (< 85)

**Common Issues:**

| Issue | Fix |
|-------|-----|
| "Legal compliance" found | Auto-replaced with "privacy readiness" |
| Title Case headline | Click Edit → Convert to sentence case |
| Missing 3 steps | Edit Slide 5 → Add numbered steps |
| Wrong CTA | Edit Slide 8 → Change to "Take Free Assessment" |

**Quick Fix:** Click **"Auto-Fix All Issues"** button

### Problem: URL Scraping Failed

**Why:** Some websites block scrapers

**Solutions:**
1. Use "Topic Notes" instead
2. Copy-paste article text manually
3. Use "Both" option (URL + text summary)

### Problem: Images Don't Match Well

**Why:** Uploaded images don't have variety

**Solutions:**
1. Upload more images (aim for 20-30)
2. Include mix of moods:
   - 5-6 dramatic/high-energy (for hooks)
   - 10-12 professional/medium (for middle slides)
   - 3-4 calm/warm (for CTA)
3. Re-run matching after uploading

### Problem: Export Files Won't Open

**PNG ZIP:**
- Use file extractor (WinZip, 7-Zip, built-in)
- Files are 1080×1350 PNG images

**PDF:**
- Open with any PDF reader
- Use Chrome browser to view

---

## Best Practices

### For Best Results

#### Input Tips
✓ **DO:**
- Include industry (D2C, B2B, HR, etc.)
- Mention specific problem type (consent, retention, vendor)
- Add target audience context (SMB, enterprise, startups)
- Write 100+ characters for better context

✗ **DON'T:**
- Use generic topics like "privacy issues"
- Use prohibited phrases
- Expect perfect output without review

#### Review Tips
✓ **DO:**
- Check brand score before exporting
- Edit slides that feel generic
- Verify 3-step fix has action verbs
- Ensure verdict is quotable

✗ **DON'T:**
- Skip review (brand score exists for reason)
- Export with score < 85
- Ignore "legal compliance" warnings

#### Image Tips
✓ **DO:**
- Batch upload 20-30 images weekly
- Include variety of moods
- Use authentic Indian professional settings
- Match image energy to slide purpose

✗ **DON'T:**
- Upload stock photos with generic "business people"
- Use same image multiple times
- Ignore AI matching recommendations

#### Publishing Tips
✓ **DO:**
- Post at optimal times (6 PM, 9 AM)
- Add background music (pushes to Reels)
- Use suggested hashtags
- Track saves/shares as success metric

✗ **DON'T:**
- Post without reviewing in Instagram preview
- Forget to add caption
- Post all carousels at once (space them out)

### Weekly Workflow (Content Managers)

**Monday Morning (30 minutes):**
1. Plan 3-5 topics for the week
2. Generate all carousels (batch mode)
3. Review and edit
4. Upload to content calendar

**Wednesday (15 minutes):**
1. Review Monday's carousel performance
2. Adjust upcoming content if needed
3. Generate any additional carousels

**Friday (15 minutes):**
1. Review week's performance
2. Note what worked (high saves/shares)
3. Plan improvements for next week
4. Upload new images to asset library

**Monthly (1 hour):**
1. Export analytics report
2. Review brand consistency across carousels
3. Update brand guidelines if needed
4. Clean up image library (remove unused)

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl + Enter` | Generate carousel |
| `Ctrl + S` | Save current state |
| `Esc` | Cancel edit mode / Close modal |
| `Tab` | Navigate between input fields |
| `Ctrl + E` | Quick export (PNG) |

---

## Support & Resources

### Getting Help

1. **Check Documentation:**
   - `QUICK-START.md` - 5-minute setup
   - `USER-JOURNEY.md` - Complete workflow
   - `APPLICATION-WORKFLOW.md` - Technical details

2. **Check Error Messages:**
   - Browser console (F12 → Console)
   - Terminal running `npm run dev`

3. **Common Fixes:**
   - Regenerate API key if expired
   - Refresh page if stuck
   - Clear browser cache if UI glitches

### Feedback & Improvements

Track these metrics to improve your carousels:

| Metric | Good | Great |
|--------|------|-------|
| Brand Score | 85+ | 95+ |
| Saves per carousel | 20+ | 50+ |
| Shares per carousel | 10+ | 30+ |
| Comments per carousel | 5+ | 15+ |
| Generation-to-post time | 10 min | 5 min |

**Goal:** From topic to Instagram post in under 5 minutes, every time.

---

**Remember:** The carousel engine is a precision tool. The more specific your input, the better your output. The more you use it, the more consistent your brand becomes.

**Now go create scroll-stopping carousels.** 🚀
