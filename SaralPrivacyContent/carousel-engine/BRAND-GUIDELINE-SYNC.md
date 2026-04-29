# Brand Guideline Synchronization
## SaralPrivacy Carousel Engine

**Note:** The brand guidelines document (`.docx`) could not be read directly. This document lists what has been implemented based on the codebase and typical v3 brand guidelines.

---

## ✅ Currently Implemented (From Codebase)

### Colors
| Name | Hex Code | Usage |
|------|----------|-------|
| Trust Navy | #121A2E | Slides 1, 7, 8 (Hook, Verdict, CTA) |
| Cloud 50 | #F7F9FC | Slides 2-6 (Content slides) |
| Verification Green | #07B981 | Accents, checkmarks, success |
| Signal Gold | #E8AB42 | Highlights, emphasis badges |
| Slate 700 | #334155 | Body text on light backgrounds |

### Typography
- **Headlines:** Inter Display, 700 weight
- **Body:** Inter, 400 weight
- **Case:** Sentence case (not Title Case, not ALL CAPS)

### Voice & Tone Rules
✅ **Enforced in code:**
- "Privacy readiness" (NOT "legal compliance")
- "Business consequence" (NOT "legal requirement")
- "Gap" (NOT "violation")
- Active voice only
- Lead with business impact
- No fear-mongering without fix

### Prohibited Phrases (Auto-Blocked)
```
- "legal compliance" → "privacy readiness"
- "compliant" → "privacy-ready"
- "legal requirement" → "business standard"
- "violation" → "gap"
```

### Structure Rules (Hard-Coded)
- Exactly 8 slides per carousel
- Fixed order: Hook → Why → Myth → Principle → Fix → Example → Verdict → CTA
- Slide 5 must have exactly 3 numbered steps
- Slide 8 must say "Take Free Assessment"

---

## 🔍 Verify Against Your Brand Guidelines

Please check the `.docx` file and confirm these match:

### Color Palette
- [ ] Trust Navy is #121A2E (or provide correct hex)
- [ ] Cloud 50 is #F7F9FC (or provide correct hex)
- [ ] Verification Green is #07B981 (or provide correct hex)
- [ ] Signal Gold is #E8AB42 (or provide correct hex)

### Typography
- [ ] Inter Display for headlines (or specify alternative)
- [ ] Inter for body text (or specify alternative)
- [ ] Sentence case enforced (not Title Case)

### Voice Rules
- [ ] "Privacy readiness" preferred over "legal compliance"
- [ ] No prohibited phrases list matches
- [ ] Business consequence framing preferred

### Slide Structure
- [ ] 8-slide formula matches brand
- [ ] Background colors assignment correct
- [ ] CTA text "Take Free Assessment" correct

### Visual Style
- [ ] Indian professionals imagery
- [ ] Modern office settings
- [ ] Navy overlay on photography
- [ ] Uncluttered compositions

---

## 📝 If Discrepancies Found

If your brand guidelines differ from what's implemented, provide:

### Option 1: List Changes Here

```
COLOR UPDATES:
- Trust Navy: [#new-hex] (was #121A2E)
- Cloud 50: [#new-hex] (was #F7F9FC)
- etc.

TYPOGRAPHY UPDATES:
- Headline font: [New Font] (was Inter Display)
- etc.

VOICE UPDATES:
- Preferred phrase: [New phrase] (was "privacy readiness")
- Prohibited phrases to add: [list]
- etc.

STRUCTURE UPDATES:
- Different CTA text: [New CTA] (was "Take Free Assessment")
- Different slide count: [Number] (was 8)
- etc.
```

### Option 2: Extract from Document

If you can copy-paste from the `.docx`, share:
1. Color hex codes section
2. Typography specifications
3. Voice and tone guidelines
4. Any prohibited phrases list
5. Visual style preferences

---

## ✅ Implementation Checklist

The following brand elements are hard-coded in the application:

### Files Containing Brand Rules:

| File | What It Contains |
|------|------------------|
| `src/lib/brand/constants.ts` | Colors, typography, prohibited phrases |
| `src/lib/brand/validators.ts` | Validation logic for brand compliance |
| `src/lib/ai/prompts.ts` | AI prompts with brand voice rules |
| `src/lib/ai/enhanced-prompts.ts` | Detailed brand voice for each slide |

### What Gets Validated:

- ✅ Color assignment per slide number
- ✅ Sentence case enforcement
- ✅ Prohibited phrase detection
- ✅ 3-step format (Slide 5)
- ✅ CTA format (Slide 8)
- ✅ Typography consistency

---

## 🧪 Testing Brand Compliance

When you test the application, verify:

### Visual Brand
- [ ] Slide 1, 7, 8 have dark background (Trust Navy)
- [ ] Slides 2-6 have light background (Cloud 50)
- [ ] Text uses Inter/Inter Display fonts
- [ ] Headlines are sentence case

### Voice Brand
- [ ] No "legal compliance" phrase appears
- [ ] Active voice used throughout
- [ ] Business consequence framing
- [ ] No fear-mongering without fix

### Content Brand
- [ ] CTA says "Take Free Assessment"
- [ ] Slide 5 has exactly 3 steps
- [ ] Steps start with action verbs
- [ ] Verdict is bold and quotable

---

## 🎯 Success Criteria

The application passes brand testing when:

1. **Colors:** All slides use correct brand palette
2. **Typography:** All text follows font and case rules
3. **Voice:** No prohibited phrases appear
4. **Structure:** 8-slide formula strictly followed
5. **Score:** Brand compliance score ≥ 85

**If score < 85:**
- Auto-fix will correct most issues
- Manual edit for remaining issues
- Re-validate until score ≥ 85

---

## 📋 Brand Verification Form

**Date:** ___________  
**Reviewer:** ___________

### Color Verification
| Element | Expected | Actual | Match? |
|---------|----------|--------|--------|
| Trust Navy | #121A2E | ______ | ⬜ |
| Cloud 50 | #F7F9FC | ______ | ⬜ |
| Verification Green | #07B981 | ______ | ⬜ |
| Signal Gold | #E8AB42 | ______ | ⬜ |

### Typography Verification
| Element | Expected | Actual | Match? |
|---------|----------|--------|--------|
| Headline Font | Inter Display | ______ | ⬜ |
| Body Font | Inter | ______ | ⬜ |
| Case | Sentence case | ______ | ⬜ |

### Voice Verification
| Rule | Expected | Actual | Match? |
|------|----------|--------|--------|
| No "legal compliance" | Not present | ______ | ⬜ |
| Active voice | Used throughout | ______ | ⬜ |
| Business focus | Lead with impact | ______ | ⬜ |

### Overall
⬜ Brand guidelines match implementation  
⬜ Discrepancies noted (see below)  
⬜ Changes needed (list below)

**Discrepancies/Changes Needed:**
_____________________________________  
_____________________________________  
_____________________________________

---

**Note:** The application implements what appears to be standard SaralPrivacy v3 brand guidelines. Please verify against your official document and report any discrepancies before production testing.
