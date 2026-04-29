# Testing the SaralPrivacy Carousel Engine

## 🚀 Quick Start (2 minutes)

### Option 1: Automated (Windows)

```bash
# Just double-click this file:
QUICK-TEST.bat
```

This will:
1. Install dependencies
2. Check environment
3. Run validation
4. Start the server

### Option 2: Manual

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env.local

# 3. Add your OpenRouter API key
# Edit .env.local:
# OPENROUTER_API_KEY=sk-or-v1-your-key-here

# 4. Run validation
npx tsx scripts/quick-test.ts

# 5. Start server
npm run dev
```

Then open http://localhost:3000

---

## 📋 Complete Testing Guide

### Before You Start

1. **Get OpenRouter API Key**
   - Go to https://openrouter.ai/keys
   - Create free account
   - Generate API key (starts with `sk-or-v1-`)

2. **Set Aside 30-45 Minutes**
   - Full testing takes time
   - Don't rush - check each slide carefully

3. **Have Test Topics Ready**
   - "DPDPA consent compliance for D2C brands"
   - "Data retention policies for HR tech"
   - "Vendor assessment mistakes in procurement"

---

## 🧪 Test Phases

### Phase 1: Basic Functionality (5 min)

**Goal:** App starts and generates a carousel

1. Start app (`npm run dev`)
2. Enter topic: `DPDPA consent issues for Indian e-commerce`
3. Click Generate
4. Wait for 8 slides to appear
5. Check brand score is shown

**Expected:** 8 slides, score 80-95, no errors

### Phase 2: Brand Compliance (10 min)

**Goal:** Verify SaralPrivacy brand guidelines

Check each slide against brand guidelines:

| Check | How to Verify |
|-------|---------------|
| Colors | Slides 1,7,8 = dark blue; 2-6 = light |
| Typography | Headlines are sentence case |
| Voice | No "legal compliance" phrase |
| 3-Step Format | Exactly 3 numbered steps |
| CTA | Says "Take Free Assessment" |

**Use:** `docs/COMPREHENSIVE-TESTING-PLAN.md` for detailed checklist

### Phase 3: Image Features (10 min)

**Goal:** Test image asset library

1. Click "Add Brand Images"
2. Drag 5-10 images into upload zone
3. Click "Match to Slides"
4. Verify AI matches images to appropriate slides

**Expected:** High-energy images → Hook/Verdict, Calm images → CTA

### Phase 4: Export & Download (5 min)

**Goal:** Successfully export files

1. Click "Download PNG Sequence"
2. Verify ZIP contains 8 images
3. Open one image - check 1080×1350 format
4. Click "Download PDF"
5. Verify PDF opens with all 8 slides

### Phase 5: Edge Cases (5 min)

**Goal:** Test error handling

1. Try very short input (< 20 chars) - should show error
2. Try invalid URL - should show validation error
3. Try editing a slide - should save and re-validate

---

## ✅ Success Criteria

### Critical (Must Pass)

- [ ] Application starts without errors
- [ ] All 3 input methods work
- [ ] Generates exactly 8 slides
- [ ] Correct slide order (Hook → CTA)
- [ ] Brand score ≥ 85 consistently
- [ ] No prohibited phrases
- [ ] Export works (PNG, PDF, prompts)

### Important (Should Pass)

- [ ] Image upload and matching works
- [ ] Inline editing works
- [ ] Auto-fix resolves issues
- [ ] Error handling graceful

### Nice-to-Have (Optional)

- [ ] Responsive on mobile
- [ ] Fast generation (< 45 seconds)

---

## 📊 Testing Checklist

Print and fill: `docs/COMPREHENSIVE-TESTING-PLAN.md`

Or use this summary:

```
Test Date: ___________
Tester: ___________

RESULTS:
✅ Input Methods: ___/3 passed
✅ Generation: ___/2 passed  
✅ 8-Slide Output: ___/3 passed
✅ Brand Compliance: ___/3 passed
✅ Editing: ___/3 passed
✅ Image Library: ___/3 passed
✅ Export: ___/3 passed
✅ Error Handling: ___/3 passed

OVERALL: ___/23 tests passed

READY FOR PRODUCTION: ⬜ YES  ⬜ NO (needs fixes)
```

---

## 🐛 Common Issues & Fixes

### Issue: "Cannot find module"
**Fix:**
```bash
rm -rf node_modules
npm install
```

### Issue: "OPENROUTER_API_KEY not found"
**Fix:**
- Check `.env.local` exists
- Verify key format: `sk-or-v1-...`
- Restart server after adding key

### Issue: "Port 3000 already in use"
**Fix:**
```bash
npm run dev -- --port 3001
```

### Issue: Type errors
**Fix:**
- Check specific error message
- May need to adjust types in `src/lib/slides/types.ts`

### Issue: Generation timeout
**Fix:**
- Check internet connection
- Verify API key is valid
- Try again (OpenRouter occasionally slow)

---

## 📝 Issue Reporting

If you find issues, document with:

```
Test: [Name]
Severity: [Critical/High/Medium/Low]
What happened: [Description]
Expected: [What should happen]
Screenshot: [Attach]
Console error: [Copy error text]
```

---

## 🎯 What You're Testing For

**The application should:**
1. ✅ Follow the 8-slide formula exactly
2. ✅ Enforce SaralPrivacy brand guidelines
3. ✅ Generate consistent, high-quality output
4. ✅ Handle errors gracefully
5. ✅ Export usable files

**Every carousel should:**
- Hook the reader (Slide 1)
- Show business impact (Slide 2)
- Kill a myth (Slide 3)
- Teach a principle (Slide 4)
- Give 3 steps (Slide 5)
- Show proof (Slide 6)
- Deliver verdict (Slide 7)
- Invite action (Slide 8)

---

## 🏆 Success Definition

**The application is ready when:**
- You can create a carousel in under 5 minutes
- Brand score is consistently 85+
- All 8 slides follow the formula
- No prohibited phrases slip through
- Export files work correctly
- Image matching makes sense

**Then:** It's ready for production use by the content team.

---

**Start testing:** Run `QUICK-TEST.bat` or `npm run dev`

**Good luck!** 🚀
