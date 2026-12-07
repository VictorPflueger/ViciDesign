### Audit Health Score: start/getting-started.html (Vici 1.x)

Measured on 3 December 2026 on the built site from `main` at 4398d82, served locally: Playwright with Chromium at 320, 375, 768 and 1280 px (and 1280 px at 200 % zoom), the repository's own checks, and Impeccable's detector verified in context (Assessment B).

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | AA met where measured; the detector's low-contrast hit is a false positive (the tag's own capsule gives 8.36:1) |
| 2 | Performance | 3 | 10 requests: 318 KB of unminified CSS, 186 KB of fonts, 65 KB of JS |
| 3 | Theming | 4 | Token-driven throughout; both themes pass the build's contrast check |
| 4 | Responsive Design | 3 | No overflow at 320–1280 px or at 200 % zoom; code blocks clip on a phone |
| 5 | Implementation Integrity | 2 | The minimal page it hands over has no byline, which Vici's own rules require on every surface |
| **Total** | | **15/20** | **Good** |

### Implementation Integrity Verdict
Fail on content, pass on build. The page is assembled from the system's tokens and components, but what it hands over breaks the system's own rules: the minimal page lacks the "Built by" byline, and the first route offered loads Vici from a third-party CDN, against PRODUCT.md and the brief.

### Executive Summary
- Audit Health Score: **15/20** (Good)
- Issues: P0 0, P1 2, P2 3, P3 1
- Top issues: no byline in the minimal page; the CDN route first; snippets without a copy button; measure over 80 characters.

### Detailed Findings by Severity
- **[P1] The minimal page has no byline.** Location: `src/docs/pages/start/getting-started.html:44–64`. Category: Implementation Integrity. Impact: every page started from it is unsigned; `check-byline` doesn't see snippets. Recommendation: hand over a starter, not a bare page. Suggested command: /impeccable onboard.
- **[P1] The CDN route comes first.** Location: `:14–26`. Category: Implementation Integrity. Impact: a third-party request by default; breaks offline use. Recommendation: the vendored `vici/` copy first and only. Suggested command: /impeccable clarify.
- **[P2] The snippets have no Copy button.** Location: `:19–20`, `:44–64`. Category: Accessibility (efficiency). Suggested command: /impeccable harden.
- **[P2] Measure over 80 characters at 1280 px** (three paragraphs; `.doc-article > p` capped at 44rem). Suggested command: /impeccable typeset.
- **[P2] No search on the site.** Category: Responsive and navigation. Impact: the trunk test fails. Suggested command: /impeccable shape.
- **[P3] Code blocks clip on a phone.** Suggested command: /impeccable adapt.

### Patterns & Systemic Issues
- Rules the system enforces on built pages are not enforced on the code it hands over in snippets.

### Positive Findings
- Skip link, contents and pager; every control named; no heading skips; no third-party request when served from the repository; the version pin is injected by the build.

## Recommended Actions
1. **[P1] `/impeccable onboard`**: Getting started becomes "copy a starter, open it, replace its content".
2. **[P1] `/impeccable clarify`**: one install route, the vendored copy.
3. **[P2] `/impeccable harden`**: a Copy button on every snippet.
4. **[P2] `/impeccable typeset`**: prose measure in `ch`.
5. **[P3] `/impeccable polish`**
