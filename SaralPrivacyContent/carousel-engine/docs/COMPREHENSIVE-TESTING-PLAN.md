# Comprehensive Testing Plan
## SaralPrivacy Carousel Engine v1.0

**Objective:** Validate complete user journey from input to Instagram-ready output  
**Tester:** Product Owner (Dilip)  
**Duration:** 30-45 minutes  
**Success Criteria:** All critical paths pass, brand score consistently ≥ 85

---

## Pre-Test Setup

### Step 1: Environment Preparation (2 minutes)

```bash
# 1. Navigate to project
cd "c:\Users\dilip\OneDrive\Desktop\Product Dev\DPDP\Branding\SaralPrivacyContent\carousel-engine"

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local

# 4. Add your OpenRouter API key
# Edit .env.local and add:
# OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

**Verification:** Check no red errors in terminal during install

### Step 2: Start Application (1 minute)

```bash
npm run dev
```

**Expected:** Server starts on http://localhost:3000  
**Verification:** Open browser, navigate to localhost:3000

---

## Test Suite A: Input Methods (5 minutes)

### Test A1: Topic Notes Input

**Steps:**
1. Select "Topic Notes" tab
2. Type: `DPDPA consent compliance issues for Indian D2C brands`
3. Verify character counter turns green at 50+ chars
4. Click "Generate Carousel"

**Expected Results:**
- ✅ Input field accepts text
- ✅ Character counter works
- ✅ Generate button enables at 20+ chars
- ✅ Button pulses/animates when ready

**Pass/Fail:** __________

### Test A2: URL Input

**Steps:**
1. Select "URL" tab
2. Enter: `https://en.wikipedia.org/wiki/Digital_Personal_Data_Protection_Act`
3. Click "Preview" button
4. Wait for scrape

**Expected Results:**
- ✅ URL validation works (green when valid)
- ✅ Scrape button enables for valid URL
- ✅ Preview shows extracted content
- ✅ No error messages

**Pass/Fail:** __________

### Test A3: Both Input (Combined)

**Steps:**
1. Select "Both" tab
2. Enter URL first
3. Add text notes: `Focus on consent checkbox issues for e-commerce`
4. Generate

**Expected Results:**
- ✅ Both fields required before generate
- ✅ URL preview works
- ✅ Text adds context

**Pass/Fail:** __________

---

## Test Suite B: Generation & Loading (3 minutes)

### Test B1: Generation Trigger

**Steps:**
1. Use Test A1 input
2. Click "Generate Carousel"

**Expected Results:**
- ✅ Loading state appears immediately
- ✅ Progress bar shows (0% → 100%)
- ✅ Current step label updates:
  - "Analyzing topic..."
  - "Planning 8-slide structure..."
  - "Writing copy..."
  - "Generating image prompts..."
  - "Validating compliance..."
- ✅ Completes in 30-60 seconds
- ✅ No timeout errors

**Pass/Fail:** __________

### Test B2: Cancel Generation

**Steps:**
1. Start generation
2. Click "Cancel" mid-process

**Expected Results:**
- ✅ Generation stops
- ✅ UI returns to input state
- ✅ No stuck loading states

**Pass/Fail:** __________

---

## Test Suite C: 8-Slide Output Validation (8 minutes)

### Test C1: Structure Verification

**Steps:**
1. Review all 8 slides in preview panel
2. Verify slide order:

| # | Expected Role | Verify |
|---|---------------|--------|
| 1 | Hook | Headline names a mistake |
| 2 | Why It Matters | Business pain (not legal) |
| 3 | What Teams Get Wrong | Myth in quotes + refutation |
| 4 | Correct Principle | Plain operational rule |
| 5 | 3-Step Fix | Exactly 3 numbered steps |
| 6 | Visual Example | Before/after or comparison |
| 7 | Verdict | Bold quotable line |
| 8 | CTA | "Take Free Assessment" |

**Expected Results:**
- ✅ Exactly 8 slides present
- ✅ Correct order (Hook → CTA)
- ✅ Each slide matches role
- ✅ Headlines are sentence case

**Pass/Fail:** __________

### Test C2: Brand Color Verification

**Steps:**
Check background colors:

| Slide | Expected Background | Verify Color |
|-------|---------------------|--------------|
| 1 | Trust Navy (dark) | 🔵 #121A2E |
| 2 | Cloud 50 (light) | ⚪ #F7F9FC |
| 3 | Cloud 50 | ⚪ |
| 4 | Cloud 50 | ⚪ |
| 5 | Cloud 50 | ⚪ |
| 6 | Cloud 50 | ⚪ |
| 7 | Trust Navy | 🔵 |
| 8 | Trust Navy | 🔵 |

**Expected Results:**
- ✅ Slides 1,7,8 are dark (Trust Navy)
- ✅ Slides 2-6 are light (Cloud 50)
- ✅ No mixed or wrong colors

**Pass/Fail:** __________

### Test C3: Content Quality Checks

**Per-slide verification:**

Slide 1 (Hook):
- [ ] Maximum 12 words
- [ ] Sentence case (not Title Case)
- [ ] No question marks
- [ ] Names specific mistake

Slide 2 (Why):
- [ ] Business consequence
- [ ] No "legal compliance" phrase
- [ ] Not a law citation

Slide 3 (Myth):
- [ ] Myth quoted in "" 
- [ ] Sharp refutation
- [ ] Recognizable assumption

Slide 4 (Principle):
- [ ] Plain English
- [ ] Active voice
- [ ] One clear rule

Slide 5 (3-Step):
- [ ] Exactly 3 numbered items
- [ ] Format: "1. Action... 2. Action... 3. Action..."
- [ ] Max 8 words per step
- [ ] Action verbs (Separate, Say, Let, etc.)

Slide 6 (Example):
- [ ] Before/after or comparison
- [ ] Concrete specifics
- [ ] Visual description

Slide 7 (Verdict):
- [ ] Maximum 12 words
- [ ] Bold, memorable
- [ ] No hedging (no "usually", "maybe")

Slide 8 (CTA):
- [ ] Headline: "Take Free Assessment"
- [ ] Supporting value line
- [ ] One clear action

**Pass/Fail:** __________

---

## Test Suite D: Brand Compliance Dashboard (3 minutes)

### Test D1: Score Display

**Steps:**
1. Look at right panel "Quality Dashboard"
2. Check brand score

**Expected Results:**
- ✅ Score displays (0-100)
- ✅ Circular gauge animates
- ✅ Color coding:
  - 90-100: Green
  - 75-89: Gold/Yellow
  - <75: Red

**Pass/Fail:** __________

### Test D2: Compliance Checklist

**Verify all 6 checks:**

| Check | Expected | Status |
|-------|----------|--------|
| 8-Slide Structure | ✅ PASS | __________ |
| Prohibited Phrases | ✅ PASS | __________ |
| Sentence Case | ✅/⚠️ | __________ |
| 3-Step Format | ✅ PASS | __________ |
| Background Colors | ✅ PASS | __________ |
| CTA Format | ✅ PASS | __________ |

**Pass/Fail:** __________

### Test D3: Issue Display

**Steps:**
1. If issues found, click on warning
2. Review issue details

**Expected Results:**
- ✅ Issues listed with slide number
- ✅ Clear description of problem
- ✅ Suggestion for fix
- ✅ "Auto-Fix" button available

**Pass/Fail:** __________

---

## Test Suite E: Inline Editing (3 minutes)

### Test E1: Edit Headline

**Steps:**
1. Click "Edit" on any slide
2. Modify headline
3. Click "Save"

**Expected Results:**
- ✅ Edit mode activates
- ✅ Input field appears
- ✅ Changes save successfully
- ✅ Score re-calculates automatically

**Pass/Fail:** __________

### Test E2: Edit Body Lines

**Steps:**
1. Edit Slide 5 (3-Step Fix)
2. Modify one step
3. Save

**Expected Results:**
- ✅ Textarea appears for body
- ✅ Multiple lines editable
- ✅ Numbered format preserved
- ✅ Validation runs after save

**Pass/Fail:** __________

### Test E3: Cancel Edit

**Steps:**
1. Click Edit
2. Make changes
3. Click Cancel

**Expected Results:**
- ✅ Changes discarded
- ✅ Original content restored
- ✅ No save triggered

**Pass/Fail:** __________

---

## Test Suite F: Auto-Fix Feature (2 minutes)

### Test F1: Fix All Issues

**Steps:**
1. Generate carousel with known issues
2. Click "Auto-Fix All Issues"
3. Review changes

**Expected Results:**
- ✅ Button clickable when issues exist
- ✅ Issues automatically resolved
- ✅ Score improves
- ✅ User notified of changes

**Common auto-fixes:**
- "Legal compliance" → "Privacy readiness"
- Title Case → Sentence case
- Missing 3-step format → Add numbering

**Pass/Fail:** __________

---

## Test Suite G: Image Asset Library (5 minutes)

### Test G1: Image Upload

**Steps:**
1. Click "Add Brand Images"
2. Drag & drop 5-10 images
3. Wait for analysis

**Expected Results:**
- ✅ Upload zone accepts files
- ✅ Progress indicator shows
- ✅ Thumbnails appear
- ✅ Mood tags assigned (high-energy/medium/calm)

**Pass/Fail:** __________

### Test G2: AI Matching

**Steps:**
1. After upload, click "Match to Slides"
2. Review matches

**Expected Results:**
- ✅ Each slide gets matched image
- ✅ Confidence score shown (80-100%)
- ✅ Reason provided:
  - "High-energy image matches Hook slide"
  - "Calm image matches CTA slide"
- ✅ No duplicate images in one carousel

**Pass/Fail:** __________

### Test G3: Match Visualization

**Steps:**
1. Review image match grid at bottom

**Expected Results:**
- ✅ 8 matched images displayed
- ✅ Slide numbers clearly marked
- ✅ Confidence badges visible
- ✅ Match reasons shown

**Pass/Fail:** __________

---

## Test Suite H: Export Options (3 minutes)

### Test H1: PNG Export

**Steps:**
1. Click "Download PNG Sequence"
2. Wait for generation
3. Check downloaded file

**Expected Results:**
- ✅ ZIP file downloads
- ✅ Contains 8 PNG images
- ✅ Format: 1080×1350 pixels
- ✅ Named: `saralprivacy-carousel-{timestamp}.zip`

**Pass/Fail:** __________

### Test H2: PDF Export

**Steps:**
1. Click "Download PDF"
2. Open downloaded file

**Expected Results:**
- ✅ PDF file downloads
- ✅ All 8 slides in single document
- ✅ Scrollable view
- ✅ Brand colors preserved

**Pass/Fail:** __________

### Test H3: Image Prompts Export

**Steps:**
1. Click "Copy All" on image prompts
2. Or click "Download .txt"

**Expected Results:**
- ✅ 8 prompts copied to clipboard
- ✅ Or .txt file downloaded
- ✅ KEI AI formatted
- ✅ Includes negative prompts

**Pass/Fail:** __________

---

## Test Suite I: Error Handling (2 minutes)

### Test I1: No API Key

**Steps:**
1. Remove OPENROUTER_API_KEY from .env.local
2. Restart server
3. Try to generate

**Expected Results:**
- ✅ Clear error message: "API key required"
- ✅ Instructions to configure
- ✅ Graceful failure (no crash)

**Pass/Fail:** __________

### Test I2: Invalid URL

**Steps:**
1. Enter invalid URL: `not-a-valid-url`
2. Try to scrape

**Expected Results:**
- ✅ Validation error
- ✅ Clear message: "Invalid URL format"
- ✅ Suggest alternative input

**Pass/Fail:** __________

### Test I3: Short Input

**Steps:**
1. Type only 10 characters in topic
2. Try to generate

**Expected Results:**
- ✅ Generate button disabled
- ✅ Message: "Minimum 20 characters required"
- ✅ Character counter red

**Pass/Fail:** __________

---

## Test Suite J: End-to-End User Journey (5 minutes)

### Complete Workflow Test

**Scenario:** Create and export a carousel

**Steps:**
1. **Input** (1 min): Enter topic about "vendor data agreements"
2. **Generate** (1 min): Click generate, wait for completion
3. **Review** (1 min): Check all 8 slides, verify score ≥ 85
4. **Enhance** (1 min): Upload 5 images, match to slides
5. **Export** (1 min): Download PNG sequence

**Success Criteria:**
- ✅ Total time < 5 minutes
- ✅ Brand score ≥ 85
- ✅ All 8 slides present
- ✅ No prohibited phrases
- ✅ Export successful
- ✅ Files open correctly

**Overall Journey Pass/Fail:** __________

---

## Test Suite K: Responsive Design (2 minutes)

### Test K1: Mobile View (if applicable)

**Steps:**
1. Open DevTools
2. Toggle device toolbar
3. Select iPhone 12 Pro
4. Review layout

**Expected Results:**
- ✅ Layout adapts to screen
- ✅ No horizontal scrolling
- ✅ Touch targets sized properly
- ✅ Text readable

**Pass/Fail:** __________

### Test K2: Tablet View

**Steps:**
1. Select iPad Pro
2. Review layout

**Expected Results:**
- ✅ 2-column or stacked layout
- ✅ All features accessible
- ✅ No UI breaking

**Pass/Fail:** __________

---

## Summary Checklist

### Critical Path Tests (Must Pass)

- [ ] Application starts without errors
- [ ] All 3 input methods work
- [ ] Generation completes successfully
- [ ] 8 slides generated in correct order
- [ ] Brand colors correct (1,7,8 = dark; 2-6 = light)
- [ ] Brand score ≥ 85 consistently
- [ ] No "legal compliance" phrase in output
- [ ] Export works (PNG, PDF, prompts)

### Important Tests (Should Pass)

- [ ] Inline editing works
- [ ] Auto-fix resolves issues
- [ ] Image upload and matching works
- [ ] Error handling graceful
- [ ] Responsive layout acceptable

### Nice-to-Have Tests (Pass if Possible)

- [ ] Batch generation (if implemented)
- [ ] Instagram direct publishing (if implemented)
- [ ] Advanced image positioning

---

## Issue Reporting Template

If any test fails, document with:

```
Test: [Test Name]
Severity: [Critical/High/Medium/Low]
Expected: [What should happen]
Actual: [What actually happened]
Steps to Reproduce:
1. 
2. 
3. 
Screenshot: [Attach if possible]
Console Errors: [Copy any errors]
```

---

## Post-Test Actions

### If All Pass ✅
1. Document any minor issues (non-blocking)
2. Proceed to Phase 2 enhancements
3. Schedule user acceptance testing with team

### If Some Fail ⚠️
1. Document all failures
2. Prioritize critical path issues
3. Create fix plan
4. Re-test after fixes

### If Critical Failures ❌
1. Halt deployment
2. Fix core issues first
3. Re-run complete test suite

---

## Sign-Off

**Tester:** _________________________  
**Date:** _________________________  
**Overall Result:** ⬜ PASS / ⬜ FAIL (with notes)  
**Notes:**

_____________________________________  
_____________________________________  

**Ready for Production:** ⬜ YES / ⬜ NO (with conditions)  

---

**Remember:** The goal is consistent, brand-compliant carousels every time. Any deviation from the 8-slide formula or brand guidelines is a test failure. 🎯
