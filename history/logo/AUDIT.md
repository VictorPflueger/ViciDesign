# Square Vertex: audit against modern logo standards

7 December 2026, on main at eaa4900 (PR #61), before this rework.

Skills and tools used: unlazy (this ledger, `AUDIT-GATES.md`); logo-design (critique scorecard, testing checklist, `svg_audit.py`, `preview_sheet.py` with the size ladder, pixel test, greyscale, one colour, squint, mirror, 180° rotation, backgrounds, browser tab, app grid, avatar circle crop, header and business card, and a shelf next to git, relay, graphql, appdynamics and pagerduty from its library; `search_library.py` for V letterforms, square geometry and node graphs); ui-ux-pro-max:brand (logo usage rules: variant set, clear space, minimum sizes, approved backgrounds, don'ts); design:design-critique; design:accessibility-review (WCAG 2.1 contrast, 1.4.11 non-text contrast, alt text).

## First impression

A V drawn as a path through three square nodes, the last one rose and not yet reached. It reads as a V and as a small diagram at once, and it sits naturally beside the Exhibit system's square shapes and serif.

## Scorecard (logo-design critique, 1–5)

| Dimension | Score | Evidence |
| --- | --- | --- |
| Idea | 5 | One sentence: a path from a start through a checkpoint to a goal not yet reached, in the shape of his initial |
| Simplicity | 4 | Five parts; the outline nodes close below 48 px, which the small cut already covers |
| Distinction | 4 | No V-with-nodes in the 1,400-logo library; node graphs (git, graphql) are round or diamond, not a letter |
| Memorability | 4 | The open gap under the rose goal is the one feature to remember |
| Relevance / tone | 5 | Consulting, data, prototypes: engineered, calm, merlot and rose of the system |
| Craft | 4 | Exact 60° arms, flat cuts parallel to the nodes, four-sided shapes only; the reversed version was not thinned (fixed) |
| Versatility | 3 | No stacked lockup, no one-colour white, no PNG/ICO for places without SVG, app icon outside the maskable safe zone (all fixed) |
| Longevity | 5 | Built on geometry and an idea, no effect or trend |
| Colour | 4 | Two colours plus one-colour versions; the rose goal falls under 3 : 1 on tinted light grounds (rule added) |
| Typography | 4 | Source Serif 4 is free, so the square dots are the only ownable detail; one family; monogram stop specked at 24 px (fixed) |

Total 42 / 50, no fatal flaw.

## Findings

| # | Finding | Standard | Status |
| --- | --- | --- | --- |
| F1 | No stacked lockup | brand: primary variants horizontal, stacked, icon, wordmark | Fixed: `vertex/lockup-stacked*.svg` in four colourways |
| F2 | No one-colour white version of any mark, and no one-colour lockup | brand: monochrome dark and light; logo-design: one-colour black and white | Fixed: `*-white`, `lockup-mono`, `lockup-white`; mono is now true black for single-ink print |
| F3 | Reversed versions not thinned against irradiation | logo-design testing checklist, colour and value | Fixed: arms 5 % narrower, ring nodes 10 % thinner in dark and white |
| F4 | The app icon's symbol reached 55.9 of 60 from the centre, outside the maskable safe zone (48) | Android maskable icons, logo-design media check | Fixed: symbol at 58 % of the tile, reach 47.8 |
| F5 | No raster set: no favicon.ico, apple-touch-icon, manifest icons or PNG lockups for email and Office | logo-design delivery (web icons), modern favicon practice | Fixed: `assets/brand/icons/`, rendered by `scripts/brand/web-icons.mjs`, freshness checked; docs link them |
| F6 | Lockup minimum of 120 px let the ring counters close to under 2 px | logo-design scale test | Fixed in the usage rules: horizontal lockup 240 px, stacked 120 px, symbol 48 px with the small cut below; print minimums added |
| F7 | Rose goal #c77d74 has 3.18 : 1 on white but 2.98 on paper and 2.72 on light grey | WCAG 1.4.11 as a target (logos are exempt) | Fixed in the usage rules: colour version on white, one-colour on tinted grounds; the goal is also set apart by size and the gap, never by hue alone |
| F8 | Monogram tile's stop shrank to about 1.5 px at 24 px | logo-design scale test | Fixed: the tile's stop is drawn 40 % larger and the monogram set at weight 700 |
| F9 | The monogram's V edges are 1–3° off a clean angle | svg_audit near-miss angles | Kept: they are Source Serif 4's own V; redrawing them would leave the face |
| F10 | Trademark clearance not checked | logo-design honesty | Handed to Victor: a search in the DPMA, EUIPO and WIPO databases and a reverse image search before commercial use |

## What works

- The idea reads in one look and survives the squint, mirror and 180° tests without an unwanted reading.
- The small cut holds at 16 px in the browser tab and the 26 px band.
- Every edge sits on the square-and-60° lattice, which `check-logo.mjs` now enforces.
