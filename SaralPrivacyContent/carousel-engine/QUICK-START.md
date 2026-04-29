# Quick Start Guide
## SaralPrivacy Carousel Engine

---

## 5-Minute Setup

### Step 1: Get API Key
1. Go to https://openrouter.ai/keys
2. Create an account
3. Generate API key
4. Copy the key (starts with `sk-or-v1-`)

### Step 2: Configure Environment
```bash
# In project root
cp .env.example .env.local

# Edit .env.local
OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

### Step 3: Run the App
```bash
npm install
npm run dev
```

### Step 4: Open Browser
Go to `http://localhost:3000`

---

## How to Use

### Generate Your First Carousel

1. **Select Input Method**
   - **Topic Notes**: Type a description
   - **URL**: Paste an article link
   - **Both**: Use both together

2. **Enter Content**
   - For Topic Notes: Write 50+ characters describing the privacy topic
   - Example: "DPDPA consent issues for D2C brands using bundled checkboxes"

3. **Click "Generate Carousel"**
   - Wait 10-30 seconds
   - 8 slides will appear in the middle panel

4. **Review Quality Score**
   - Right panel shows brand compliance score
   - Check pass/fail for each rule
   - Review any warnings

5. **Edit If Needed**
   - Click "Edit" on any slide
   - Modify headline or body
   - Click "Save"
   - Score updates automatically

6. **Export**
   - Download PNG sequence (8 images)
   - Download PDF document
   - Copy KEI AI image prompts

---

## Example Topics to Try

### Good Topics (Will Generate Well)
```
Consent checkbox compliance for Indian e-commerce
Data retention policy issues for HR SaaS companies  
DPDPA vendor assessment mistakes in procurement
Privacy notice placement on checkout pages
Employee data handling in remote work setups
```

### Topics to Avoid (Too Vague)
```
Privacy (too short)
Data protection (too generic)
Compliance issues (triggers prohibited phrase)
Legal stuff (vague + prohibited)
```

---

## Understanding the 8 Slides

| Slide | What It Does | Example Headline |
|-------|-------------|------------------|
| **1 - Hook** | Names the mistake | "Your consent checkbox is weaker than you think." |
| **2 - Why** | Business pain | "This is not a legal footnote. It is a trust leak." |
| **3 - Myth** | Wrong assumption | "'If they clicked, we're covered.' Not quite." |
| **4 - Principle** | Correct rule | "Consent must be clear, specific, informed, freely given." |
| **5 - Fix** | 3 action steps | "1. Separate from T&Cs 2. Say purpose 3. Allow refusal" |
| **6 - Example** | Before/after | "See the difference" |
| **7 - Verdict** | Quotable line | "If consent feels hidden, it is already broken." |
| **8 - CTA** | Action button | "Take Free Assessment" |

---

## Troubleshooting

### "Generation failed" Error
- Check OpenRouter API key is set
- Check internet connection
- Try simpler topic
- Check browser console for details

### Low Brand Score
- Look for red X marks in checklist
- Common issues:
  - "legal compliance" phrase (auto-replaced)
  - Title Case headlines (should be sentence case)
  - Missing 3 steps on slide 5
- Edit slides to fix

### Slides Don't Match Brand Colors
- This is automatic (hard-coded)
- Slides 1,7,8 = Dark (Trust Navy)
- Slides 2-6 = Light (Cloud 50)
- If wrong: check slideNumber in data

### URL Scraping Fails
- Some sites block scrapers
- Use "Topic Notes" instead
- Or use "Both" and add context manually

---

## Tips for Best Results

### Write Detailed Topics
❌ Bad: "Privacy issues"  
✅ Good: "DPDPA consent checkbox compliance for D2C brands who bundle consent with terms and conditions"

### Use Specific Context
- Mention industry (D2C, B2B, HR, etc.)
- Mention problem type (consent, retention, vendor, etc.)
- Mention target audience (SMB, enterprise, startups)

### Review Before Export
- Check brand score is 85+
- Verify no prohibited phrases slipped through
- Ensure 3-step fix has action verbs
- Confirm verdict is quotable

### Use Image Prompts
- Copy prompts for KEI AI
- Each slide gets custom prompt
- Includes brand guidelines automatically
- Edit prompts if needed before generating images

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Ctrl+Enter` | Generate carousel |
| `Esc` | Cancel edit mode |

---

## Brand Reminders

The AI is trained to avoid:
- ❌ "Legal compliance" → ✅ "Privacy readiness"
- ❌ Title Case Headlines → ✅ Sentence case
- ❌ Fear-mongering → ✅ Business consequence
- ❌ Jargon without explanation → ✅ Plain English

---

## Cost Estimate

OpenRouter pricing (approximate):
- 1 carousel generation ≈ $0.10
- 100 carousels ≈ $10

KEI AI pricing (if used):
- 8 images per carousel
- Check KEI AI pricing page

---

## Getting Help

1. Check browser console (F12 → Console tab)
2. Check terminal running `npm run dev`
3. Review `/docs` folder documentation
4. Test with simple topic first

---

**You're ready to create professional carousels!** 🚀
