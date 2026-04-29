# Lunoryx Website

## Positioning
Lunoryx is positioned as an AI Visibility Audit and monitoring offer for regulated companies in legal, healthcare, finance, and brand-sensitive B2B markets.

The homepage now follows the recommended path:

1. Hero focused on controlling what AI says about the company.
2. Trust bar with measurable operating proof.
3. Problem framing around EU AI Act timing and unseen AI answers.
4. Sample audit report as the main product proof.
5. Monitoring scope, correction workflow, industry use cases, trust center, testimonials, pricing, and final conversion form.
6. Model/provider rail placed near the bottom as monitored AI surfaces, not social proof.

## Visual Direction
The current visual direction is premium dark technology: deep black background, graphite panels, electric green accent, cinematic canvas lighting, a subtle intelligence-map hero scene, bold typography, and larger proof surfaces instead of generic SaaS illustration patterns.

## Files
- `index.html` — static entry point using production React UMD and local component files.
- `Nav.jsx` / `Nav.js` — navigation.
- `Hero.jsx` / `Hero.js` — hero section.
- `ProductVisual.jsx` / `ProductVisual.js` — sample audit visual and report download CTA.
- `Sections.jsx` / `Sections.js` — trust bar, problem, monitor, workflow, use cases, trust center, testimonials, pricing, CTA, model rail.
- `Footer.jsx` / `Footer.js` — enriched B2B footer.
- `sample-ai-visibility-report.html` — downloadable sample report.
- `privacy.html`, `terms.html`, `security.html` — trust and legal support pages.

## Local Preview
From the repository root:

```bash
python3 -m http.server 4174 --bind 127.0.0.1
```

Then open:

```text
http://127.0.0.1:4174/ui_kits/website/
```

## Notes
- The form uses `window.LUNORYX_FORM_ENDPOINT` when configured in `index.html`; otherwise it falls back to a prefilled email request.
- Keep `.jsx` and `.js` component files in sync when editing, because `index.html` serves the `.js` files directly.
