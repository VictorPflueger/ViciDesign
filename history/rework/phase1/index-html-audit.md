### Audit Health Score: index.html (Vici 1.x home)

Measured on 3 December 2026 on the built site from `main` at 4398d82, served locally: Playwright with Chromium at 320, 375, 768 and 1280 px (and 1280 px at 200 % zoom), the repository's own checks (`npm run check`, `npm run check:render`), and Impeccable's detector (CLI, URL at 1280 and 390, verified in context in Assessment B).

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | AA met where measured; 22 icon captions at 10.88 px mono are hard to read |
| 2 | Performance | 2 | The live starter iframe doubles the system: 18 requests, 609 KB of CSS, 122 KB of JS, 6 font files |
| 3 | Theming | 4 | 3,093 `var()` uses; the 120 hex literals are the token definitions; 178 pairs pass in both themes |
| 4 | Responsive Design | 3 | No overflow at 320–1280 px or at 200 % zoom; on a phone the page no longer says where you are |
| 5 | Implementation Integrity | 2 | The only install snippet loads `@main`, against Getting started's own pinning advice |
| **Total** | | **14/20** | **Good** |

### Implementation Integrity Verdict
Pass, with verified drift. The page is built from Vici's own tokens and components and the detector's hexagon, stripe and side-tab findings are the system's own state styles (false positives, verified in Assessment B). Drift: the snippet a cold-start reader copies loads `@main` while Getting started tells them to pin a release; the release log takes 89 % of the page's words.

### Executive Summary
- Audit Health Score: **14/20** (Good)
- Issues: P0 0, P1 1, P2 4, P3 2
- Top issues: the `@main` snippet; the doubled payload of the live starter; captions at 10.88 px; a measure of 84–95 characters at 1280 px; no location on a phone.
- Next: decide the install route the brief allows (a vendored `vici/` copy, nothing third-party) and give the home one job.

### Detailed Findings by Severity
- **[P1] The install snippet loads `@main`.** Location: `src/docs/pages/index.html:38–39`. Category: Implementation Integrity. Impact: a copied page changes under its author; contradicts `start/getting-started.html:66`. Recommendation: one route, the vendored copy. Suggested command: /impeccable clarify.
- **[P2] The live starter doubles the payload.** Location: the home's iframe. Category: Performance. Impact: 609 KB of unminified CSS and 122 KB of JS on the first visit. Recommendation: a screenshot or a lighter live slice; serve `vici.min.css`. Suggested command: /impeccable optimize.
- **[P2] Icon captions at 10.88 px.** Location: the icon grid (22 captions). Category: Accessibility. Impact: unreadable on a projector or a phone. Recommendation: 14 px minimum for UI text. Suggested command: /impeccable typeset.
- **[P2] Measure 84–95 characters at 1280 px.** Location: `docs.css:632` (`max-width: 44rem`). Category: Responsive. Recommendation: cap prose in `ch`. Suggested command: /impeccable typeset.
- **[P2] No location on a phone.** Location: the docs header at 375 px. Category: Responsive. Impact: the trunk test fails (where am I). Suggested command: /impeccable adapt.
- **[P3] Five stragglers** in list items (`text-wrap: wrap`). Suggested command: /impeccable polish.
- **[P3] Three transitions on layout properties.** Suggested command: /impeccable optimize.

### Patterns & Systemic Issues
- Every docs page loads the unminified `vici.css` (291 KB).
- UI text below 14 px recurs in captions and tags across the system.

### Positive Findings
- No third-party request; fonts self-hosted. Skip link, landmarks, one h1, no heading skips, every image and control named, `lang="en-GB"`, 55 `:focus-visible` rules, 7 reduced-motion blocks. Token contrast is checked in both themes by the build.

## Recommended Actions
1. **[P1] `/impeccable clarify`**: one install route on the home, the vendored copy.
2. **[P2] `/impeccable optimize`**: drop the doubled live starter; serve the minified stylesheet.
3. **[P2] `/impeccable typeset`**: 14 px floor for UI text; prose measure in `ch`.
4. **[P2] `/impeccable adapt`**: show the current section on phones.
5. **[P3] `/impeccable polish`**
