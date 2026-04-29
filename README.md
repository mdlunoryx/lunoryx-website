# Lunoryx Design System

## Company Overview

**Lunoryx** (lunoryx.com) is an **AI Visibility Audit and monitoring offer** for regulated industries (legal, healthcare, finance, and brand-sensitive B2B). The current website is intentionally focused on one wedge:

- **AI Visibility Audit** - fixed-scope 2-week audit across monitored prompts and selected AI surfaces.
- **Monitoring** - recurring checks for hallucinations, source quality, compliance drift, and brand misrepresentation.
- **Correction workflow** - evidence packets, owner assignment, approved source updates, and follow-up checks.
- **Enterprise trust paths** - EU data residency, security posture review, and private deployment options when required.

**Positioning:** AI visibility and brand trust for regulated teams that need EU AI Act readiness, GDPR-aligned intake, source provenance, and evidence-led correction workflows. Entry offer: €2,900 AI Visibility Audit, credited toward monitoring. Recurring monitoring starts from €3,900/month, with custom enterprise paths for multi-brand or strict sovereignty requirements.

**Website:** [lunoryx.com](https://www.lunoryx.com) — A single-page marketing site (static HTML/CSS/JS on Cloudflare Pages)

## Sources

- **Website codebase:** `ui_kits/website/` - static site source including `index.html`, local React UMD runtime, component files, support pages, and the sample audit report.
- **Brand assets:** `assets/` - logos, wordmarks, favicons, and provider assets.
- **Provider logos:** `assets/providers/` - SVG/PNG assets for monitored AI surfaces such as OpenAI, Claude, Gemini, Mistral, DeepSeek, Grok, Perplexity, Qwen, Kimi, and Meta.

---

## CONTENT FUNDAMENTALS

### Voice & Tone
- **Direct and evidence-led.** Headlines state the control outcome: "Audit what AI says about your brand.", "From AI risk to corrected answer in 4 steps."
- **Technical authority.** Uses precise terminology without over-explaining: AI surfaces, source provenance, evidence packet, GDPR, EU AI Act, SSO, access control. The audience is legal, compliance, brand, security, and regulated growth teams.
- **Urgency without panic.** Deadlines are named (EU AI Act — Aug 2, 2026), risks are stated plainly, but the tone stays calm and confident rather than alarmist.
- **Third-person product identity.** "Lunoryx gives regulated teams a live evidence layer." Product is the expert, not a generic agency service.

### Casing
- **UPPERCASE** for section kickers, badge labels, status chips, nav labels, and ALL CTAs: "SAMPLE REPORT", "SEE EVIDENCE", "REQUEST AUDIT"
- **Title Case** for feature names: "Hallucination Detection", "Data Leak Prevention", "Zero-Trust Architecture"
- **Sentence case** for body copy and descriptive text

### Language
- English throughout the UI (codebase is French-commented, UI is English)
- No emoji anywhere in the product UI
- Simple separators for ranges and associations: "AI Visibility Audit - Fixed scope"
- Ampersand in proper feature names: "Legal & Compliance", "Healthcare & Biotech"
- Numbers/metrics used powerfully and sparingly: 99.9%, <50ms, 40+, 3x faster

### Pronouns
- **No "we/our" in hero and section heads.** The brand speaks declaratively.
- "We reply with a tailored audit within one business day." — only in small-print reassurance copy
- CTAs address the user directly: "Book a demo", "Request Audit", "Talk to our team"

### Copy Examples
```
Hero H1:    "Audit what AI says about your brand."
Section H2: "A visibility layer for the answers your buyers already trust."
Kicker:     "AI VISIBILITY FOR LEGAL, HEALTHCARE & FINANCE"
Body:       "Lunoryx gives regulated teams a live evidence layer for how AI systems describe, source, and risk-score their company."
Chip:       "EU AI Act" · "On-Premise" · "SOC 2"
CTA:        "Request Audit" / "See Evidence"
```

---

## VISUAL FOUNDATIONS

### Color System
- **Primary accent:** `#61eec2` — mint/turquoise green. Used on CTA buttons, check icons, progress bars, radar polygon strokes, and hover highlights.
- **Primary dark:** `#4fe6bb` — hover state for primary
- **Primary foreground:** `#0f172a` — dark navy, used as text on primary-colored backgrounds
- **Primary light:** `#e4f9f2` — very light mint, used on badges/chips in light sections

**Backgrounds (dual-mode):**
- Light sections: `#fff` (pure white), `#f7f7f7` (page bg), `#f5f5f5` (CTA surface), `#f9fafb` (gray-50)
- Dark sections: `#0a0a0a` (hero), `#111114` (deploy section), `#18181b` (zinc-900 cards in dark), `#000` (anonymize section)

**Text:**
- Light mode fg: `#111827` (gray-900) headings, `#4b5563` (gray-600) body, `#6b7280` (gray-500) muted, `#9ca3af` (gray-400) disabled
- Dark mode fg: `#fafafa` headings, `#a1a1aa` (zinc-400) body, `#71717a` (zinc-500) muted, `#52525b` (zinc-600) disabled
- Status: `#34d399` pass/green, `#fbbf24` warning/amber, `#f87171` fail/red

**Chart/Data:**
- Series 1 (primary): `#61eec2`
- Series 2: `#0ea5e9` (sky)
- Positive: `#61eec3`, Negative: `#ee6161`, Neutral: `#c8ebef`

### Typography
- **Display/UI font:** IBM Plex Sans (`300`, `400`, `500`, `600`, `700`) — loaded from Google Fonts
- **Mono font:** JetBrains Mono (`400`, `500`, `600`, `700`) — loaded from Google Fonts
- **No serif font** anywhere in the product

**Type scale:**
- Hero H1: 4.5–7rem, weight 700, line-height 1.0–1.1
- Section H2: 2.25–3.25rem, weight 700
- Section H3: 1.25–1.5rem, weight 700
- Body large: 1.125rem, weight 300–400, line-height 1.7
- Body: 1rem, weight 400
- Label/kicker: 0.6875rem (11px), weight 700, UPPERCASE, letter-spacing 0.1–0.15em
- Mono code: 0.6875–0.75rem, JetBrains Mono

### Corner Radii
- **`radius-xs` (2px)** — used on almost everything: buttons, cards, badges, chips, inputs, panels. This is the dominant radius.
- **`radius-sm` (4px)** — very rare
- **`radius-md` (6px)** — used only in the hero CTA buttons
- **`radius-full` (9999px)** — never used on UI elements; only radial background effects
- **Rule:** Lunoryx UI is **sharp-cornered**. Sharp rectangles signal precision and technical authority.

### Borders
- Light sections: `1px solid #e5e7eb` (gray-200) or `1px solid #e4e4e7` (zinc-200)
- Dark sections: `1px solid rgba(255,255,255,0.10)` — very subtle translucent white
- No colored borders (aside from primary ring on focus states)

### Shadows
- Light sections: `hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]` — subtle, only on hover
- Dark sections: `drop-shadow(0 4px 16px rgba(0,0,0,0.5))` — on floating icons
- Approach: shadows are almost never visible at rest; they appear only on hover or on floating elements. UI feels flat and technical.

### Backgrounds & Effects
- **Hero:** `#0a0a0a` with animated starfield canvas, moon glow radial gradient, gas canvas effect (`opacity: 0.10; mix-blend-mode: screen`)
- **Dark sections:** Solid `#111114` or `#000` — no gradients on backgrounds
- **Light sections:** White or `#f9fafb` — clean, no texture, no pattern
- **Gradient text:** Used sparingly on dark sections: `bg-gradient-to-r from-primary to-emerald-400` on hero accent spans
- **Backdrop blur:** Used on mobile nav (`bg-white/95 backdrop-blur`) and hero secondary CTA (`backdrop-filter: blur(8px)`)
- **Protection gradients:** Used inside the moon glow container to fade edges into background color

### Animations
- **Hero typewriter:** Words cycle with typed/erased animation + underline accent bar
- **Hero starfield:** Canvas-based twinkling stars (180 count), constant gentle shimmer
- **Gas effect:** Low-opacity canvas animation, screen blend mode on hero
- **Hero floating icons:** LLM provider logos orbit the central Lunoryx hub in SVG animation
- **Scroll-triggered:** Sections fade/slide in using CSS `opacity` + `transform` (likely IntersectionObserver in `script.js`)
- **Easing:** `cubic-bezier(0.4, 0, 0.2, 1)` (ease-in-out) as default; `cubic-bezier(0, 0, 0.2, 1)` (ease-out) for exits
- **Hover states:** Simple CSS transitions at `150ms` ease, no bounce or spring
- **Button hover:** Background darkens from primary to primary-dark; no scale transform

### Interactive States
- **Hover buttons:** `bg-primary → bg-primary-dark`; secondary buttons `bg-white → bg-zinc-200`
- **Hover links:** `opacity-40 grayscale → opacity-100 grayscale-0` (provider logo rail)
- **Hover cards:** `-translate-y-1` lift + shadow increase; `150ms` transition
- **Hover heatmap cells:** `scale-105`; `150ms`
- **Focus ring:** `ring-2 ring-primary ring-offset-2` — mint green focus indicator
- **Active/press:** No shrink; color change only

### Iconography → see ICONOGRAPHY section

### Cards
- Light sections: `bg-white border border-gray-100` with optional `shadow-sm` at rest, larger shadow on hover
- Dark sections: `bg-zinc-900 (#18181b) border border-white/10` — no shadow
- Padding: typically `p-6` to `p-10` (24–40px)
- Shape: always `rounded-xs` (2px) — sharp
- Inner structure: header bar (10px uppercase label) + content area + optional footer bar

### Layout Rules
- Max content width: `max-w-7xl` (80rem / 1280px)
- Fixed nav: `position: fixed; top: 0; left: 0; right: 0; z-index: 50; height: 64px`
- Top accent bar: `h-2 bg-primary` — 8px mint bar at very top of nav
- Section padding: `py-24 sm:py-32` (96–128px vertical)
- Section inner padding: `px-4 sm:px-6 lg:px-8`
- Alternating light/dark sections create strong visual rhythm

---

## ICONOGRAPHY

### Approach
- **No icon font or icon system** (e.g., no Lucide, no Heroicons CDN import). Icons are **inline SVG** drawn directly in JSX/HTML.
- **Style:** Stroke-based, `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`. This is the Tabler Icons / Heroicons outline style.
- **Size:** Typically `h-3.5 w-3.5` (14px) to `h-6 w-6` (24px). Never decorative-large.
- **Color:** `currentColor` — inherits from parent text color.
- **No emoji** anywhere.
- **No PNG icons** (only brand logos and provider logos are PNG/SVG files).

### Provider Logos (copied to `assets/providers/`)
Used in the hero animation, provider rail, pricing features, and deployment panel:
- `openai.svg`, `anthropic.svg`, `gemini.svg`, `mistral.svg`, `deepseek.svg`
- `grok.svg`, `perplexity.svg`, `ollama.svg`, `qwen.svg`, `kimi.svg`
- Also: `ai21.svg`, `amazon.svg`, `cohere.svg`, `google.svg` (in original codebase)

### Brand Logos (copied to `assets/`)
- `lunoryx-o-black.png` — circular "O" logomark, black version (used as favicon in light mode)
- `lunoryx-o-white.png` — circular "O" logomark, white version (used as favicon in dark mode, and in dark hero)
- `lunoryx-wordmark-black-on-white.png` — full wordmark, black text on white bg
- `lunoryx-wordmark-white-on-black.png` — full wordmark, white text on black bg
- `lunoryx-wordmark-black-transparent.png` — wordmark, transparent bg
- `lunoryx-wordmark-white-transparent.png` — wordmark, transparent bg

---

## FILE INDEX

```
README.md                          ← This file
SKILL.md                           ← Agent skill definition
colors_and_type.css               ← CSS custom properties for all tokens
assets/                           ← Brand logos, provider logos
  lunoryx-o-black.png
  lunoryx-o-white.png
  lunoryx-wordmark-*.png
  providers/
    openai.svg, anthropic.svg, gemini.svg, ...
preview/                          ← Design system cards (shown in DS tab)
  colors-brand.html
  colors-dark.html
  colors-semantic.html
  colors-status.html
  type-scale.html
  type-mono.html
  spacing-radii.html
  spacing-shadows.html
  components-buttons.html
  components-chips.html
  components-cards-light.html
  components-cards-dark.html
  components-nav.html
  brand-logos.html
  brand-providers.html
ui_kits/
  website/
    README.md
    index.html
    Nav.jsx
    Hero.jsx
    Sections.jsx
    Footer.jsx
```
