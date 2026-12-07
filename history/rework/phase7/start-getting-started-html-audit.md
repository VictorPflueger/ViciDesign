### Audit Health Score: Getting started, start/getting-started.html (Vici 2.0, Phase 7)

Measured on 7 December 2026 at commit `d3427a4`, from the built page at file:///home/claude/vicidesign/start/getting-started.html, by detect-b. What was run:

- A Playwright/Chromium probe of requests and bytes, landmarks and headings, accessible names (from the CDP accessibility tree), contrast in light and dark, and 25 Tab stops.
- Overflow at 320, 375, 390 and 768 px, and at 200 % and 400 % zoom (640×400 and 320×200 CSS px).
- Target sizes at 390 px, with the WCAG 2.5.8 spacing test.
- Reduced motion and forced colours, both emulated.
- `npm run --silent check`: **passed**, all 25 checks.
- `impeccable detect` on the source and at 1280 and 390 (see detector.md).

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | The band's logo and wordmark nearly vanish in forced colours. Otherwise clean: 0 contrast failures in either theme, 47 controls all named, 6 labelled navigations, h1 → h2 → h3 with no skips. |
| 2 | Performance | 3 | 11 local requests, 702 KB on disk. Unminified `vici.css` (54 KB gzipped against 30 KB minified) and `starters.js` (79 KB) load up front. |
| 3 | Theming | 4 | Only token colours and token mixes. Dark mode has 0 contrast failures. |
| 4 | Responsive Design | 3 | No overflow from 320 px to 400 % zoom, code blocks included. Controls are 40 px. Breadcrumb and list links are 20–21 px tall and pass 2.5.8 by spacing. |
| 5 | Implementation Integrity | 3 | Body text widens from 53 ch (the steps) to 87 ch (from "Get Vici" on), about 102–104 characters per line. A muted cell on the point row on mobile. |
| **Total** | | **16/20** | **Good** |

### Implementation Integrity Verdict
**Pass.** The page uses the system as documented: numbered steps, an Exhibit table of starters with the point row highlighted, Vici code blocks, and a single docs chrome shared with every page. The detector's 3 distinct rendered rules: line-length is true, gray-on-color is true but low impact (5.69:1), and the band-hairline colour is a false positive. Both source rules (dialog clip, 4 px rhythm) are false positives, verified in a render and against the token scale.

### Executive Summary
- Audit Health Score: **16/20 (Good)**
- Issues: P0 0, P1 0, P2 3, P3 1
- Top issues: the logo in forced colours; the uneven, overlong prose measure; the unminified CSS.
- Next: forced-colours rule for the band mark; one prose measure of about 65–70 ch; `vici.min.css`.

### Detailed Findings by Severity

**[P2] Logo and wordmark vanish in forced colours**
- Location: `a.vc-header__brand.doc-brand` SVG (stroke `var(--vc-text)` on the band)
- Category: Accessibility
- Impact: In forced colours the band turns white and the near-white mark disappears. The name "Vici, home" stays.
- Standard: WCAG 1.4.11 in forced-colours mode.
- Recommendation: Use `CanvasText` strokes and fills under `@media (forced-colors: active)`.
- Suggested command: /impeccable harden

**[P2] Prose measure is inconsistent and too wide**
- Location: `.doc-article` paragraphs. The first four (the steps) run at 53 ch; `p:nth-of-type(9)` onward runs at 87 ch at 1280 (detector: ~102–104 characters).
- Category: Implementation Integrity / Responsive
- Impact: This is the page a new reader follows step by step. Lines of about 100 characters slow the read, and the jump in width mid-page looks unintended.
- Recommendation: One measure for running text in the article, about 65–70 ch, with code and tables free to run wider.
- Suggested command: /impeccable typeset

**[P2] Unminified stylesheet and starters.js on first load**
- Location: `<link href="../dist/vici.css">`, `assets/docs/starters.js` (79 KB)
- Category: Performance
- Impact: About 24 KB more gzipped CSS than needed, and a script used only by the Copy buttons.
- Recommendation: Serve `vici.min.css`; load `starters.js` on first interaction.
- Suggested command: /impeccable optimize

**[P3] Muted cell on the point row on mobile**
- Location: `docs.css` L400 (the starters table, shared with Home)
- Category: Implementation Integrity
- Impact: Passes AA (5.69:1), but differs from desktop and from the point-row rule.
- Recommendation: Exclude `.is-point` rows from the muted rule.
- Suggested command: /impeccable polish

### Patterns & Systemic Issues
- The same three docs-chrome issues as on Home (forced-colours brand mark, article measure, unminified CSS). Fixing the chrome fixes them on every docs page.

### Positive Findings
- The navigation is fully labelled: Sections, You are here, the Start sidenav, Previous and next page, On this page. A skip link shows at the top left when focused.
- 191 text nodes, 0 contrast failures in light and dark. Every Tab stop shows a ring.
- Code blocks and the table reflow at 320 px without page-level horizontal scroll.
- 2 en dashes and no em dashes in the copy. `--` appears only in class names.

## Recommended Actions
1. **[P2] `/impeccable harden`**: forced-colours treatment for the band's logo and wordmark.
2. **[P2] `/impeccable typeset`**: one prose measure for the article, about 65–70 ch.
3. **[P2] `/impeccable optimize`**: `vici.min.css`, lazy `starters.js`.
4. **[P3] `/impeccable polish`**: point-row cell colour on mobile.
5. `/impeccable polish` as the final pass.

Not saved with `audit-storage write`: this delegated run may not write inside the repository.
