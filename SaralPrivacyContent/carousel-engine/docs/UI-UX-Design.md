# UI/UX Design Specification
## SaralPrivacy Carousel Engine

---

## 1. Design Principles

### Core Philosophy
**"The machine, not the artist"** — Every interaction should feel like operating a precision instrument, not freestyle creation. The UI reinforces the "factory floor" mental model.

### Key Principles
1. **Clarity over cleverness** — No hidden gestures, no cryptic icons
2. **Progress visibility** — Always show where you are in the pipeline
3. **Brand authority** — The UI itself feels like SaralPrivacy (colors, typography, spacing)
4. **Error prevention** — Hard rules enforced, soft guidance provided

---

## 2. Visual Identity

### Color System
```
Primary:
- Trust Navy:     #121A2E (Dark surfaces, authority)
- Cloud 50:       #F7F9FC (Light surfaces, breathing room)

Accents:
- Verification Green: #07B981 (Success, progress)
- Assurance Teal:     #35B6AE (Interactive, links)
- Signal Gold:        #E8AB42 (Warnings, highlights)

Text:
- Slate 700:      #334155 (Body text on light)
- White:          #FFFFFF (Text on dark)
- Slate 400:      #94A3B8 (Secondary, hints)
```

### Typography
```
Headlines:    Inter Display, 700 weight
Body:         Inter, 400 weight
UI/Labels:    Inter, 500 weight, uppercase tracking

Scale:
- Display:    48px / 56px line
- H1:         36px / 44px line
- H2:         28px / 36px line
- Body:       16px / 24px line
- Small:      14px / 20px line
- Caption:    12px / 16px line (uppercase, letter-spacing)
```

### Spacing Scale
```
4px  (xs)  — Tight gaps, icon padding
8px  (sm)  — Component internal padding
16px (md)  — Default spacing
24px (lg)  — Section gaps
32px (xl)  — Large section breaks
48px (2xl) — Page-level spacing
64px (3xl) — Hero sections
```

---

## 3. Page Structure

### App Layout
```
┌─────────────────────────────────────────────────────────┐
│  HEADER                                                  │
│  [Logo] SaralPrivacy Carousel Engine    [Help] [Settings] │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  MAIN CONTENT AREA (3-column on desktop)                │
│                                                          │
│  ┌──────────┐  ┌──────────────────┐  ┌──────────────┐   │
│  │ INPUT    │  │ PREVIEW          │  │ QUALITY      │   │
│  │ PANEL    │  │ CAROUSEL         │  │ DASHBOARD    │   │
│  │          │  │                  │  │              │   │
│  │ • Text   │  │ [8 slides        │  │ Score: 94/100│   │
│  │ • URL    │  │  vertical]       │  │ ✓ All checks │   │
│  │ • File   │  │                  │  │ ✗ 1 warning  │   │
│  │          │  │                  │  │              │   │
│  │ [Generate│  │                  │  │ [Export]     │   │
│  │  Button] │  │                  │  │              │   │
│  └──────────┘  └──────────────────┘  └──────────────┘   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Responsive Behavior
- **Desktop (1280px+):** 3-column layout
- **Tablet (768px-1279px):** 2-column (input + preview)
- **Mobile (<768px):** Single column, stacked vertically

---

## 4. Component Specifications

### 4.1 Input Panel

#### Topic Input Field
```
┌────────────────────────────────┐
│  LABEL: "What are we covering?" │
│  hint: "Paste notes, a URL,     │
│        or upload a briefing"   │
├────────────────────────────────┤
│                                │
│  ┌──────────────────────────┐  │
│  │                          │  │
│  │  [Text Area]             │  │
│  │                          │  │
│  │  Your DPDPA consent      │  │
│  │  checkbox is weaker than │  │
│  │  you think...            │  │
│  │                          │  │
│  └──────────────────────────┘  │
│                                │
│  ┌────────┐  ┌──────────────┐  │
│  │📎 File │  │🔗 Paste URL │  │
│  └────────┘  └──────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │  ⚡ GENERATE CAROUSEL    │  │
│  │     [Loading spinner]    │  │
│  └──────────────────────────┘  │
└────────────────────────────────┘
```

**States:**
- Default: White background, Slate 700 text
- Focus: Teal border (2px), subtle shadow
- Loading: Disabled, spinner, "Generating..." text
- Error: Red border, error message below

#### URL Input (Alternative Tab)
```
┌────────────────────────────────┐
│  [Topic] [URL] [Upload]       │
├────────────────────────────────┤
│  LABEL: "Source URL"          │
│  ┌──────────────────────────┐  │
│  │ https://example.com/...  │  │
│  └──────────────────────────┘  │
│                                │
│  [Scrape Content] → Preview   │
│  of extracted text appears    │
│  below...                     │
└────────────────────────────────┘
```

---

### 4.2 Preview Panel (Carousel Display)

#### Slide Card
```
┌────────────────────────────────┐
│  SLIDE 1 OF 8                  │
│  Role: Hook                    │
├────────────────────────────────┤
│                                │
│  ┌──────────────────────────┐  │
│  │                          │  │
│  │   TRUST NAVY BACKGROUND  │  │
│  │                          │  │
│  │   [Optional image with   │  │
│  │    navy overlay]         │  │
│  │                          │  │
│  │   Your consent checkbox  │  │
│  │   is weaker than you     │  │
│  │   think.                 │  │
│  │                          │  │
│  │   ─────────────────────  │  │
│  │   Body text appears here │  │
│  │   in sentence case.      │  │
│  │                          │  │
│  └──────────────────────────┘  │
│                                │
│  [✏️ Edit]  [🎨 Regenerate]   │
└────────────────────────────────┘
```

#### Slide Types Visual Spec

**Slide 1, 7, 8 (Dark - Trust Navy)**
```
Background: #121A2E
Text: #FFFFFF (white)
Accent: #E8AB42 (Signal Gold for badges)
Headline: 48px, Inter Display, sentence case
Body: 20px, Inter, 0.9 opacity
Padding: 80px from edges
```

**Slides 2-6 (Light - Cloud 50)**
```
Background: #F7F9FC
Text: #334155 (Slate 700)
Accent: #07B981 (Verification Green bullets)
Headline: 36px, Inter Display
Body: 18px, Inter
Padding: 60px from edges
```

**3-Step Fix (Slide 5 Special)**
```
┌────────────────────────────────┐
│  How to fix it                 │
│                                │
│  ① Separate consent from T&Cs  │
│     → Brief explanation        │
│                                │
│  ② Say exactly what data is    │
│     used for                   │
│                                │
│  ③ Let users say no without    │
│     punishment                 │
│                                │
│  [Green checkmark bullets]     │
└────────────────────────────────┘
```

---

### 4.3 Quality Dashboard

```
┌────────────────────────────────┐
│  BRAND COMPLIANCE              │
│  ┌──────────────────────────┐  │
│  │        94/100            │  │
│  │    [Circular Gauge]      │  │
│  └──────────────────────────┘  │
├────────────────────────────────┤
│  ✅ STRUCTURE                  │
│     8 slides present           │
│     Correct order verified     │
│                                │
│  ✅ COPY                       │
│     Sentence case applied      │
│     No "legal compliance"      │
│     Active voice detected      │
│                                │
│  ⚠️  VISUALS (1 warning)      │
│     Slide 6 image may need     │
│     manual review              │
│                                │
│  ✅ BRAND                      │
│     Colors match v3 spec       │
│     Typography correct         │
│     CTA format valid           │
└────────────────────────────────┘
```

---

### 4.4 Export Panel

```
┌────────────────────────────────┐
│  EXPORT OPTIONS                │
├────────────────────────────────┤
│                                │
│  ┌──────────────────────────┐  │
│  │ 📱 PNG Sequence          │  │
│  │    8 slides as images    │  │
│  │    [Download ZIP]        │  │
│  └──────────────────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │ 📄 PDF Document          │  │
│  │    Single scrollable     │  │
│  │    [Download PDF]        │  │
│  └──────────────────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │ 🎥 Video (MP4)           │  │
│  │    With background music │  │
│  │    [Render & Download]   │  │
│  │    (takes ~2 minutes)    │  │
│  └──────────────────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │ 📝 Image Prompts         │  │
│  │    For Nano Banana       │  │
│  │    [Copy All]            │  │
│  └──────────────────────────┘  │
└────────────────────────────────┘
```

---

## 5. Interaction Patterns

### Generation Flow
```
1. User enters topic → Input panel
2. Clicks "Generate" → Button enters loading state
3. Progress indicator shows:
   - "Analyzing topic..."
   - "Planning 8-slide structure..."
   - "Writing copy..."
   - "Generating image prompts..."
   - "Finalizing..."
4. Preview panel populates with slides
5. Quality dashboard updates with score
6. Export panel becomes active
```

### Inline Editing
```
1. User clicks "Edit" on any slide
2. Slide enters edit mode:
   - Headline becomes editable field
   - Body lines become textarea
3. "Save" and "Cancel" buttons appear
4. Changes reflect immediately in preview
5. Quality score recalculates
```

### Error Handling
```
Network Error:
┌────────────────────────────────┐
│  ⚠️ Generation failed          │
│                                │
│  Could not connect to AI       │
│  service. Please try again.    │
│                                │
│  [Retry]  [Contact Support]   │
└────────────────────────────────┘

Validation Error:
┌────────────────────────────────┐
│  ⚠️ Input too short            │
│                                │
│  Please provide at least 50    │
│  characters describing the     │
│  topic.                        │
│                                │
│  [OK]                         │
└────────────────────────────────┘
```

---

## 6. Animations & Micro-interactions

### Loading States
- Button: Spinner rotation 1s linear infinite
- Progress dots: Fade pulse animation
- Skeleton slides: Shimmer gradient (light gray to white)

### Transitions
- Slide preview: 300ms ease-out on content change
- Panel switching: 200ms fade
- Export download: Progress bar fill animation

### Feedback
- Success: Green checkmark pop (scale 0→1.2→1)
- Warning: Yellow pulse on affected area
- Error: Red shake animation (left-right 5px)

---

## 7. Accessibility Requirements

### WCAG 2.1 AA Compliance
- [ ] All text meets 4.5:1 contrast ratio
- [ ] Interactive elements have focus indicators
- [ ] Keyboard navigation fully functional
- [ ] Screen reader labels for all icons
- [ ] Color is not the only indicator of state

### Keyboard Shortcuts
```
Ctrl/Cmd + Enter    → Generate carousel
Ctrl/Cmd + E        → Export current
Ctrl/Cmd + ←/→      → Navigate slides
Escape              → Close modals
```

---

## 8. Empty & Loading States

### Empty State (Before First Use)
```
┌────────────────────────────────┐
│                                │
│        [Carousel Icon]        │
│                                │
│    Ready to create your       │
│    first carousel?            │
│                                │
│    Enter a topic on the left  │
│    to get started.            │
│                                │
│    [View Example]              │
│                                │
└────────────────────────────────┘
```

### Loading State
```
┌────────────────────────────────┐
│  Generating your carousel...  │
│  ████████████████░░░░  75%     │
│                                │
│  Current step:                 │
│  Creating image prompts...     │
│                                │
│  [Cancel Generation]          │
└────────────────────────────────┘
```

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-29  
**Design System:** SaralPrivacy v3 Brand Guidelines
