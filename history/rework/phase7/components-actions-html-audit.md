### Audit Health Score: Components > Actions, components/actions.html (Vici 2.0, Phase 7)

Measured on 7 December 2026 at commit `d3427a4`, from the built page at file:///home/claude/vicidesign/components/actions.html, by detect-b. What was run:

- A Playwright/Chromium probe of requests and bytes, landmarks and headings, accessible names (from the CDP accessibility tree), contrast in light and dark, and 25 Tab stops.
- Overflow at 320, 375, 390 and 768 px, and at 200 % and 400 % zoom.
- Target sizes at 390 px, with the 2.5.8 spacing test.
- Reduced motion (running animations listed) and forced colours (screenshot), both emulated.
- `npm run --silent check`: **passed**.
- `impeccable detect` on the source and at 1280 and 390 (see detector.md).

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | The band's logo nearly vanishes in forced colours. Otherwise strong: 76 controls named, radios in the segmented demo named, 0 contrast failures among 824 text nodes in both themes, rings on every stop. |
| 2 | Performance | 3 | 10 local requests, 650 KB on disk, the unminified `vici.css` among them. The demo spinner animates. JS deferred. |
| 3 | Theming | 4 | The demo's "literal" colours are tokens (`--vc-red-700` danger solid; `--vc-blue-800` and `--vc-green-800` code highlighting). Dark mode passes. |
| 4 | Responsive Design | 3 | No overflow from 320 px to 400 % zoom, demos and code included. Controls are 40 px, below 44 px. |
| 5 | Implementation Integrity | 3 | Prose at about 96–108 characters per line at 1280 (6 paragraphs). A long code chip wraps at 1.25 leading on mobile. The em-dash and colour findings are false positives. |
| **Total** | | **16/20** | **Good** |

### Implementation Integrity Verdict
**Pass.** Each demo shows the live component, its classes and the exact markup, with Copy. The parts are Vici's own: square buttons, ink primary, a danger solid from the red ramp, and an attention cue that respects reduced motion. Detector: 11 distinct findings at 1280. The em-dash finding (80) is a **false positive**: the page has 0 em dashes, and every hit is a `--` in a BEM class name. The colour findings are false positives because each one is a token primitive or the band's token mix. Line-length (6 paragraphs) and tight-leading (the code chip) are true and minor.

### Executive Summary
- Audit Health Score: **16/20 (Good)**
- Issues: P0 0, P1 0, P2 3, P3 1
- Top issues: the brand mark in forced colours; the prose measure; the unminified CSS.
- Next: the same docs-chrome fixes as Home and Getting started.

### Detailed Findings by Severity

**[P2] Logo and wordmark vanish in forced colours**
- Location: `a.vc-header__brand.doc-brand` SVG. The forced-colours screenshot is in /tmp/p7-detect-b/shots/components-actions-html-fc.png.
- Category: Accessibility
- Impact: The home mark is nearly invisible in Windows High Contrast. Everything else on the page survives well: buttons keep their borders (38 of 38), and the selected sidenav item takes Highlight.
- Standard: WCAG 1.4.11 in forced-colours mode.
- Recommendation: Use `CanvasText` for the logo and wordmark under `forced-colors: active`.
- Suggested command: /impeccable harden

**[P2] Prose paragraphs run at about 100 characters**
- Location: `article.doc-article > p` (detector: `p:nth-of-type(1, 4, 6, 8, 9, 11)`, ~96–108 characters; measured 87 ch)
- Category: Implementation Integrity / Responsive
- Impact: Long lines between demos make the guidance ("only when it goes somewhere", "danger is for what destroys") harder to take in.
- Recommendation: Cap `p` and lists in the article at about 65–70 ch, and leave demo boxes full width.
- Suggested command: /impeccable typeset

**[P2] Unminified stylesheet on a demo-heavy page**
- Location: `../dist/vici.css` (287 KB, 54 KB gzipped) plus `docs.css` (41 KB)
- Category: Performance
- Recommendation: Serve `vici.min.css` (30 KB gzipped).
- Suggested command: /impeccable optimize

**[P3] Long inline code chip wraps tightly on mobile**
- Location: `main p:nth-of-type(4) > code` (source L96), at 390 px
- Category: Implementation Integrity
- Impact: The inline-block chip wraps to two lines at a 1.25 line height inside a paragraph set at 1.65. It is readable, but cramped next to the text around it.
- Recommendation: Make the chip `display: inline` with `box-decoration-break: clone`, or move this snippet into a small code block.
- Suggested command: /impeccable typeset

### Patterns & Systemic Issues
- Docs chrome: the same forced-colours, measure and CSS-weight issues as on the other docs pages.
- Detector noise on component pages comes from code samples (BEM `--` and syntax-highlight tokens). A detector ignore file for `.tk-*` spans and `<code>` text would cut it.

### Positive Findings
- Reduced motion is handled with care: the global rule cuts the attention cue to 0.01 ms, but the spinner keeps a slow 2.4 s sweep "as the only cue that work is happening".
- Forced colours: every button keeps a border, and pressed or checked states map to Highlight.
- Demos are real, focusable controls with names. The page has no unnamed controls, no duplicate IDs and no broken references.
- 0 contrast failures in 824 text nodes, light and dark.

## Recommended Actions
1. **[P2] `/impeccable harden`**: forced-colours brand mark.
2. **[P2] `/impeccable typeset`**: article prose measure; the wrapped code chip.
3. **[P2] `/impeccable optimize`**: `vici.min.css` on the docs.
4. `/impeccable polish` as the final pass.

Not saved with `audit-storage write`: this delegated run may not write inside the repository.
