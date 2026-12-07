### Audit Health Score: starters/app.html (Vici 1.x app starter, "Atlas")

Measured on 3 December 2026 on the built starter from `main` at 4398d82, served locally: Playwright with Chromium at 320, 375, 768 and 1280 px (and 1280 px at 200 % zoom), the repository's own checks, and Impeccable's detector verified in context with the guide open and closed (Assessment B).

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 2 | A filter chip loads `aria-pressed="true"` but filters nothing; owners are 8.64 px initials with no name |
| 2 | Performance | 3 | 8 requests: 291 KB of unminified CSS, 186 KB of fonts, 57 KB of JS |
| 3 | Theming | 4 | Token-driven; both themes pass; the detector's low-contrast hits are pseudo-element capsules (6.74:1 and above) |
| 4 | Responsive Design | 3 | No page overflow at 320–1280 px or at 200 % zoom; the breadcrumb's Workspace link is 21 px tall |
| 5 | Implementation Integrity | 1 | Four controls don't do what they say, and after Approve the key figures contradict the toast |
| **Total** | | **13/20** | **Acceptable** |

### Implementation Integrity Verdict
Fail. The starter is built from Vici's components, but its behaviour breaks the rules Vici carries: chips flip `aria-pressed` without filtering, Review does nothing, Approve announces a release while the row, the tab and the key figures stay as they were, and owners appear as initials instead of names.

### Executive Summary
- Audit Health Score: **13/20** (Acceptable)
- Issues: P0 0, P1 4, P2 3, P3 2
- Top issues: states that aren't true (chips, Approve); a Review button that does nothing; initials instead of names; one-click release of an invoice three times over tolerance with no undo.

### Detailed Findings by Severity
- **[P1] Chips claim a filter they don't apply.** Location: chips `:141–145`; `src/js/vici.js:1208–1211`. Category: Accessibility (WCAG 4.1.2: the exposed state is false). Suggested command: /impeccable harden.
- **[P1] Approve contradicts the screen.** Location: `:164`. Category: Implementation Integrity. Impact: the toast says "released", the row, tab, sidebar and key figures don't move; breaks "key figures never contradict the screen". Suggested command: /impeccable harden.
- **[P1] Review does nothing.** Location: `:165–168`. Suggested command: /impeccable onboard.
- **[P1] Owners as 8.64 px initials without a name.** Location: `content.css:459` (`.vc-avatar--xs`). Category: Accessibility (legibility on a projector); breaks Vici's rule "names instead of ids". Suggested command: /impeccable typeset.
- **[P2] Reasons at 11 px** (`.vc-tag--sm`), the point of each row. Suggested command: /impeccable typeset.
- **[P2] The guide's leads at line height 1.22.** Suggested command: /impeccable typeset.
- **[P2] One click releases €48,210 at +6.2 %** with no confirmation or undo. Suggested command: /impeccable harden.
- **[P3] At 320 px a header button runs past the edge** (clipped; no page scroll). Suggested command: /impeccable adapt.
- **[P3] The breadcrumb's Workspace link is 21 px tall.** It likely passes WCAG 2.5.8 by spacing but misses Vici's 40 px rule. Suggested command: /impeccable adapt.

### Patterns & Systemic Issues
- Demo behaviour is stubbed: controls render and announce, but nothing downstream changes.

### Positive Findings
- Strict content security policy works; skip link and landmarks; the guide opens once per tab with `?guide=0` and `?guide=present`; every dialog has a clear exit.

## Recommended Actions
1. **[P1] `/impeccable harden`**: chips filter, Approve updates the row, tab and figures and can be undone.
2. **[P1] `/impeccable onboard`**: Review opens what it reviews.
3. **[P1] `/impeccable typeset`**: names, not initials; 14 px floor for reasons and tags.
4. **[P3] `/impeccable adapt`**: the header at 320 px and the breadcrumb's target.
5. **[P3] `/impeccable polish`**
