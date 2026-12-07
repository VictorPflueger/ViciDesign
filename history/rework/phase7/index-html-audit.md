### Audit Health Score: Home, index.html (Vici 2.0, Phase 7)

Measured on 7 December 2026 at commit `d3427a4`, from the built page at file:///home/claude/vicidesign/index.html, by detect-b. What was run:

- A Playwright/Chromium probe of requests and bytes, landmarks and headings, accessible names (from the CDP accessibility tree), contrast in light and dark, and 25 Tab stops.
- Overflow at 320, 375, 390 and 768 px, and at 200 % and 400 % zoom (emulated as 640×400 and 320×200 CSS px).
- Target sizes at 390 px, with the WCAG 2.5.8 spacing test.
- Reduced motion and forced colours, both emulated.
- `npm run --silent check`: **passed**, all 25 checks, with the work tree unchanged.
- `impeccable detect` on the source and at 1280 and 390 (see detector.md).

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | The header logo and wordmark nearly vanish in forced colours. Otherwise clean: 0 contrast failures in light and dark, every control named, one h1 with no skipped levels, a visible focus ring on every stop. |
| 2 | Performance | 3 | 11 local requests, 695 KB on disk. The unminified `dist/vici.css` (287 KB, 54 KB gzipped) loads where the 30 KB-gzipped `vici.min.css` exists, plus `starters.js` (79 KB). |
| 3 | Theming | 4 | Every flagged colour is a token or a token mix. Dark mode has 0 contrast failures. No inline colours. |
| 4 | Responsive Design | 3 | No horizontal scroll from 320 px to 400 % zoom. Controls are 40 px (documented) and list links 20 px tall: they pass 2.5.8 by spacing but sit below 44 px. |
| 5 | Implementation Integrity | 3 | Prose measure of about 89–105 characters at 1280 against Vici's own 50 ch, a caption straggler, and a muted cell on the point row on mobile only. |
| **Total** | | **16/20** | **Good** |

### Implementation Integrity Verdict
**Pass.** The page expresses a coherent, product-specific system: Exhibit figures with numbered captions and sources, the rose highlighter on the point row, the merlot band and square corners. All of it comes from tokens: the detector's colour findings resolve to `--_band-rule` (a mix of two tokens), and `npm run check` passes. Of the 3 detector rules that fired in rendered mode, 3 are true. Two of them are minor (line length, straggler) and one is a stylistic inconsistency (gray-on-color, 5.69:1). Both source-mode findings (dialog clip, 4 px rhythm) are false positives.

### Executive Summary
- Audit Health Score: **16/20 (Good)**
- Issues: P0 0, P1 0, P2 3, P3 3
- Top issues: the logo disappears in forced colours; the docs prose measure; the unminified stylesheet.
- Next: give the band's SVG logo system colours under `forced-colors`; cap docs prose near 65–75 ch; serve `vici.min.css` on the docs.

### Detailed Findings by Severity

**[P2] Logo and wordmark vanish in forced colours**
- Location: `a.vc-header__brand.doc-brand > svg.vc-logo` and `.vc-wordmark` on every docs page. The strokes come from `style="stroke:var(--vc-text)"` in the band's dark island.
- Category: Accessibility
- Impact: In Windows High Contrast the band's background becomes Canvas (white) while the SVG keeps its near-white stroke, so the home link's visible mark is lost. The accessible name "Vici, home" stays.
- Standard: WCAG 1.4.11 (non-text contrast), in forced-colours mode.
- Recommendation: Under `@media (forced-colors: active)`, set the logo and wordmark strokes and fills to `CanvasText`, or set `forced-color-adjust: none` on the band with system colours.
- Suggested command: /impeccable harden

**[P2] Docs prose runs too wide at desktop**
- Location: `.doc-article` (`--doc-article-max: 54rem`, docs.css L11 and L122). On this page: `p.vc-lead` and the body paragraphs.
- Category: Implementation Integrity / Responsive
- Impact: About 98–105 characters per line (detector), 79–89 ch measured. Long lines slow reading on a Read-mode page, and the width contradicts Vici's own `.vc-prose` 50 ch rule.
- Recommendation: Cap running text in the article at about 65–70 ch with `max-inline-size` on `p` and lists, keeping the wider box for demos and tables.
- Suggested command: /impeccable typeset

**[P2] Docs load the unminified stylesheet**
- Location: `<link rel="stylesheet" href="dist/vici.css">`
- Category: Performance
- Impact: 287 KB (54 KB gzipped) against 200 KB (30 KB gzipped) for `dist/vici.min.css`, on every docs page. `starters.js` (79 KB) also loads up front on the home page.
- Recommendation: Link `vici.min.css` in the built docs (keep the readable file for "view source" readers). Load `starters.js` only when a Copy button is used.
- Suggested command: /impeccable optimize

**[P3] Muted text on the point row on mobile only**
- Location: `docs.css` L400, `.doc-starters tbody td:nth-child(3)` inside `tr.is-point`
- Category: Implementation Integrity
- Impact: 5.69:1, so it passes AA. But the point row is in full ink on desktop and muted on mobile, contrary to the rule that a point row is drawn in ink.
- Recommendation: Use `:not(.is-point)` on the muted rule, or accept and document it.
- Suggested command: /impeccable polish

**[P3] Caption straggler**
- Location: `figure.vc-exhibit:nth-of-type(2) > figcaption` at 390 px: "own" alone on line 2.
- Category: Implementation Integrity
- Recommendation: Give `.vc-exhibit > figcaption` `text-wrap: pretty` (or `balance`), as the paragraphs already have.
- Suggested command: /impeccable typeset

**[P3] Footer LinkedIn mark is 840×779 for a 23×21 display**
- Location: footer byline, `assets/marks/linkedin.png` (11 KB)
- Category: Performance
- Recommendation: Ship a 48 px or SVG mark. Add `loading="lazy"` to the footer images.
- Suggested command: /impeccable optimize

### Patterns & Systemic Issues
- Forced colours: thorough for components (over 60 rules), but the band's own SVG brand mark is not covered. This affects every docs page.
- The docs chrome's article width (54 rem) is set without a prose measure, so every docs page reads at about 100 characters per line.

### Positive Findings
- Landmarks are clean (banner, main, contentinfo, a labelled navigation and an aside). `lang="en-GB"`, one h1, no skipped heading levels, 0 unnamed controls, 0 broken ARIA references, no duplicate IDs.
- A skip link shows at the top left when focused (136×40). All 25 Tab stops show a ring.
- 0 contrast failures among 133 text nodes in both themes.
- No horizontal scroll from 320 px to 400 % zoom.
- Reduced motion: all transitions removed, nothing left running. JS deferred, no external requests, no `will-change`.

## Recommended Actions
1. **[P2] `/impeccable harden`**: forced-colours rules for `.vc-logo` and `.vc-wordmark` in the band.
2. **[P2] `/impeccable typeset`**: cap docs prose at about 65–70 ch; `text-wrap: pretty` on exhibit captions.
3. **[P2] `/impeccable optimize`**: serve `vici.min.css` on the docs, defer `starters.js`, shrink the LinkedIn mark.
4. **[P3] `/impeccable polish`**: point-row cell colour on mobile.
5. `/impeccable polish` as the final pass.

Not saved with `audit-storage write`: this delegated run may not write inside the repository.
