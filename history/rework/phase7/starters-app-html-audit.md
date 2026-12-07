### Audit Health Score: App starter, starters/app.html (Vici 2.0, Phase 7)

Measured on 7 December 2026 at commit `d3427a4`, from the built page at file:///home/claude/vicidesign/starters/app.html. The page was probed as the meeting view (`?guide=0`) and as it first opens (with the How it works guide), by detect-b. What was run:

- A Playwright/Chromium probe of requests and bytes, landmarks (from the CDP accessibility tree), headings, accessible names, contrast in light and dark, and 25 Tab stops.
- Overflow at 320, 375, 390 and 768 px, and at 200 % and 400 % zoom.
- Target sizes at 390 px.
- Reduced motion and forced colours (full-page screenshot in /tmp/p7-detect-b/shots/app-fc-full.png), both emulated.
- `npm run --silent check`: **passed**.
- `impeccable detect` on the source and at 1280 and 390, with and without `?guide=0` (see detector.md).

The mode is Operate: a prototype screen shown in meetings on projectors and laptops.

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | In forced colours the bars of Exhibit 3.1 vanish (`.vc-bars__bar` has no forced-colours rule). Otherwise: 0 contrast failures in either theme, 35 controls all named, tabs with tablist/tabpanel, a guide dialog that takes focus first. |
| 2 | Performance | 3 | 8 local requests, 553 KB on disk. The unminified `vici.css` is the bulk (287 KB, 54 KB gzipped). JS is a small inline script plus the deferred `vici.js`. |
| 3 | Theming | 4 | Every colour is a token. The detector's "SIMULATION" colour is `--vc-night-4`, and the button border is the band's token mix. Dark theme and toggle: 0 contrast failures. |
| 4 | Responsive Design | 3 | No overflow from 320 px to 400 % zoom, with 0 targets under 24 px. At 390 px the band's step tracker scrolls to the current step and shows its earlier labels cut mid-word ("mpares"). Most controls are 40 px. |
| 5 | Implementation Integrity | 4 | Detector findings are all false positives. The screen is assembled from Vici's own parts (claim, key figures, Exhibits 3.1 and 3.2, Your turn, byline) and reads as this product, not a generic dashboard. |
| **Total** | | **17/20** | **Good** |

### Implementation Integrity Verdict
**Pass.** Source scan: 1 advisory. URL scans: 2 distinct advisories at each viewport. All are false positives: `--vc-night-4` on the SIMULATION tag, and `--_band-rule` on "How it works". The structure is specific: a claim headline with the highlighted figure, a key figure for each outcome, numbered exhibits with sources, a decision bar ("Dispute €21,300 / Leave them"), and an honest footer ("synthetic invoices and a replayed run, no model is called"). `npm run check` passes, including the starter's copy, guide and byline checks.

### Executive Summary
- Audit Health Score: **17/20 (Good)**
- Issues: P0 0, P1 0, P2 2, P3 3
- Top issues: the bar chart disappears in forced colours; the unminified CSS; the clipped tracker labels on a phone.
- Next: a forced-colours rule for `.vc-bars`; ship `vici.min.css` in the starter; tidy the tracker's scroll start.

### Detailed Findings by Severity

**[P2] Exhibit 3.1's bars disappear in forced colours**
- Location: `.vc-bars__bar` (starters/app.html L70–74; vici.css's forced-colours block has no `.vc-bars` rule)
- Category: Accessibility
- Impact: With High Contrast on, the chart shows labels, values and an axis with no bars. On a projector or laptop in that mode the exhibit loses its shape. The values stay in text, and the `role="img"` label lists them, so no information is lost.
- Standard: WCAG 1.4.11 (non-text contrast) in forced-colours mode.
- Recommendation: In `@media (forced-colors: active)`, set `.vc-bars__bar { forced-color-adjust: none; background: CanvasText }` with the point bar in `Highlight` or `Mark`, matching how the timeline's point is treated.
- Suggested command: /impeccable harden

**[P2] The starter links the unminified stylesheet**
- Location: `<link rel="stylesheet" href="../dist/vici.css">`
- Category: Performance
- Impact: Copies made from the starter inherit a 287 KB (54 KB gzipped) stylesheet when 30 KB gzipped would do. This matters when the prototype is opened on a slow meeting-room network.
- Recommendation: Point the starter at `vici.min.css`, or say in its comment which to use for a shared prototype.
- Suggested command: /impeccable optimize

**[P3] The tracker shows clipped labels on a phone**
- Location: the band's step tracker at 390 px (also visible in /tmp/phase7/shots/app-mobile-light.png): "mpares  3 You decide"
- Category: Responsive
- Impact: The scrolled strip starts mid-word, which looks broken rather than scrollable.
- Recommendation: Snap the strip so the visible start is a step's edge (`scroll-snap-align: start`), or fade the clipped edge.
- Suggested command: /impeccable adapt

**[P3] Clickable key figures lose their button shape in forced colours**
- Location: `button.vc-stat` ("Money recovered", "Left to decide") and the tab buttons "To decide 10" and "Disputed 4"
- Category: Accessibility
- Impact: In forced colours these 4 buttons have no border or outline, so nothing shows they can be pressed. The tabs keep their selected bar.
- Recommendation: Add a 1 px `ButtonText` outline to `.vc-stat` when it is a `button`, in forced colours.
- Suggested command: /impeccable harden

**[P3] Exhibit 3.2's table has no accessible name**
- Location: the flags table inside `figure.vc-exhibit` (accessibility tree: `table:` with an empty name)
- Category: Accessibility
- Impact: A screen-reader user moving by tables hears no name. The figcaption names the figure, not the table.
- Recommendation: Add `aria-labelledby` on the table pointing to the figcaption, or a `<caption>`.
- Suggested command: /impeccable harden

### Patterns & Systemic Issues
- Forced-colours coverage is broad (over 60 rules: steps, timeline, ring, switches, sliders) but misses the parts drawn only as fills: the bars here, and the band's SVG logo on the docs.

### Positive Findings
- Operate-mode structure is clear: one h1 (the claim), regions named "This step", "Exhibits" and "Your turn", a tablist, the decision in a named region, and a skip link.
- Reduced motion: no animations running, transitions removed. The guide's state change still happens.
- The guide opens as a dialog with focus on Close, then its four chapter buttons, then Next. With `?guide=0` focus starts at the skip link.
- 0 contrast failures among 130–146 text nodes in light and dark. Every focus stop shows a ring.
- 0 targets under 24 px at 390 px, and no overflow at 320 px or at 400 % zoom.

## Recommended Actions
1. **[P2] `/impeccable harden`**: forced-colours bars, outlines on stat buttons, a name for the flags table.
2. **[P2] `/impeccable optimize`**: `vici.min.css` in the starter.
3. **[P3] `/impeccable adapt`**: snap the tracker strip to a step's edge on phones.
4. `/impeccable polish` as the final pass.

Not saved with `audit-storage write`: this delegated run may not write inside the repository.
