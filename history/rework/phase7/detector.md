# Assessment B: detector evidence (Vici 2.0, Phase 7)

Run by detect-b on 7 December 2026, commit `d3427a4` (branch rework/ground-up). Detector: `impeccable detect --json`, run from /home/claude/vicidesign so DESIGN.md was loaded. Two modes per page:

- **Source scan** of the built HTML file.
- **URL scan** of the page's file:// URL at `--viewport 1280x800` and `--viewport 390x844`. URL mode **accepted file://** and rendered the page (it found rendered-only rules such as line-length and gray-on-color), so no server was needed or started. The app starter was scanned both as `starters/app.html` and as `starters/app.html?guide=0` (the meeting view). The results were identical.

Each finding below was checked against the source and a render: Playwright on file://, with screenshots in /tmp/p7-detect-b/shots/. Raw JSON is in /tmp/p7-detect-b/out/.

Exit codes: home, Getting started and Actions exit 2 (findings) in every mode. The app starter exits 0 in every mode, but it still lists advisory findings, because advisories do not set the exit code. An empty or advisory-only result does not mean the page is clean. The detector does not judge layout.

## Counts

Each colour finding is reported once per border side (top, right, bottom and left). The table counts the raw findings first, then the distinct issues in brackets.

| Page | Source | URL 1280 | URL 390 | True positives (distinct) | False positives (distinct) |
|---|---|---|---|---|---|
| Home (index.html) | 2 | 6 (3) | 6 (3) | 3 | 3 |
| Getting started | 2 | 6 (3) | 5 (2) | 2 | 3 |
| Actions | 7 | 16 (11) | 11 (8) | 2 | 7 |
| App starter | 1 | 5 (2) | 5 (2) | 0 | 2 |

## Home: index.html

| Rule | Mode | Location | Verdict |
|---|---|---|---|
| clipped-overflow-container (advisory) | source L117 | `dialog.vc-dialog.doc-search` clips the "Close" `span.vc-tooltip--bottom` | **False positive.** I opened the dialog and hovered Close. At 1280 the tooltip sits at 159–188 px inside a dialog box running 80–223 px. At 390 it sits at 78–107 px inside a full-screen dialog. It is fully visible both times. |
| monotonous-spacing (warning) | source | "~4px used 12/18 times" | **False positive.** This is Vici's 4 px base grid (`--vc-space-1…32`). Rendered gaps vary from 4 px to 96 px, with tight groups and wide section breaks. |
| design-system-color (advisory ×4 sides) | URL 1280 / 390 | border of `button.doc-search-open` (1280) and of `button.doc-sidebar-toggle` (390), `oklab(0.4286 0.0493 -0.0016)` | **False positive.** This is `--_band-rule: color-mix(in oklab, var(--vc-on-band) 32%, var(--vc-band))` (vici.css ~L3730). It is a documented hairline mixed from two tokens, not a literal. |
| line-length (warning ×2) | URL 1280 | `p.vc-lead` (~98 chars), `main p:nth-of-type(3)` (~105 chars) | **True positive.** I measured 79 ch on the lead and 89 ch on the body paragraphs, because `.doc-article` is capped at 54 rem. That is above the usual 75 characters and well above Vici's own 50 ch prose measure (`.vc-prose`). |
| gray-on-color (warning) | URL 390 | `tr.is-point > td:nth-of-type(2)` in the starters table | **True positive, low impact.** On mobile, `docs.css` L400 sets the third cell to `text-muted` (#5b4b4e) on the rose highlight (#f3cfc9). The ratio is 5.69:1, so it passes AA. It is still inconsistent with the exhibit rule that a point row is drawn in full ink (vici.css L5235), and on desktop the same cell is in ink. |
| straggler (advisory) | URL 390 | `figure.vc-exhibit:nth-of-type(2) > figcaption` | **True positive.** Seen in a render: "own" sits alone on line 2. Exhibit figcaptions use `text-wrap: wrap`, while paragraphs use `pretty`. |

## Getting started: start/getting-started.html

| Rule | Mode | Location | Verdict |
|---|---|---|---|
| clipped-overflow-container | source L173 | search dialog's Close tooltip | **False positive.** Same dialog and same test as on the home page. |
| monotonous-spacing | source | ~4px 12/18 | **False positive.** The 4 px grid. |
| design-system-color ×4 | URL 1280 / 390 | band hairline on the search button and the sidebar toggle | **False positive.** The `--_band-rule` token mix. |
| line-length ×2 | URL 1280 | `article.doc-article > p:nth-of-type(2)` (~104), `p:nth-of-type(9)` (~102) | **True positive.** Body text runs at 87 ch from the "Get Vici" section on. The first four step paragraphs are 53 ch. |
| gray-on-color | URL 390 | `tr.is-point > td:nth-of-type(2)`, the same starters table | **True positive, low impact.** Same as on the home page: 5.69:1, which passes AA, but inconsistent. |

## Actions: components/actions.html

| Rule | Mode | Location | Verdict |
|---|---|---|---|
| em-dash-overuse (advisory) | source + URL 1280 / 390 | body: "80 em-dashes" | **False positive.** The page text contains 0 U+2014 em dashes and 2 en dashes. All 80 hits are the `--` in BEM class names inside code (`vc-button--secondary` and so on). |
| clipped-overflow-container | source L221 | search dialog's Close tooltip | **False positive.** Same as on the home page. |
| monotonous-spacing | source | ~4px 12/18 | **False positive.** The 4 px grid. |
| tight-leading (warning) | source L96, URL 390 `p:nth-of-type(4) > code` | line-height 1.25 | **True positive, cosmetic.** The long inline code `<span class="vc-icon vc-icon--check vc-button__check" …>` is an inline-block chip (13.76 px at 17.2 px leading). At 390 it wraps to two lines at 1.25 inside a paragraph set at 1.65. In the screenshot it is readable. This is acceptable for a code chip, so P3. |
| design-system-color (advisory) | source + URL | `#demo-code-7 span.tk-attr` rgb(33,71,113); `span.tk-str` rgb(30,81,51) (text and outline) | **False positive.** These are `--vc-blue-800` (#214771) and `--vc-green-800` (#1e5133), primitives from the token set used for syntax colouring in the docs demos. The detector only knows DESIGN.md's front-matter palette. |
| design-system-color (advisory) | source + URL | `button.vc-button--danger` background rgb(149,66,56) | **False positive.** This is `--vc-danger-solid` = `--vc-red-700` (#954238). |
| design-system-color ×4 | URL 1280 / 390 | band hairline on the search button and the sidebar toggle | **False positive.** The `--_band-rule` mix. |
| line-length ×6 | URL 1280 | `article.doc-article > p:nth-of-type(1)` (~102) and `p:nth-of-type(4, 6, 8, 9, 11)` (~96–108) | **True positive.** The prose paragraphs run at 87 ch, for the same 54 rem article cap reason. |

## App starter: starters/app.html (with and without ?guide=0)

| Rule | Mode | Location | Verdict |
|---|---|---|---|
| design-system-color (advisory) | source + URL 1280 / 390 | `span.vc-tag.vc-tag--lg` "SIMULATION", background rgb(53,15,31) | **False positive.** This is `--vc-night-4` (#350f1f), which DESIGN.md lists in prose (L289) as part of the night theme. The tag sits in the header's dark island. |
| design-system-color ×4 | URL 1280 / 390 | border of `.vc-header__actions > .vc-button--secondary` ("How it works") | **False positive.** The `--_band-rule` token mix. |

## The recurring false positives, judged again

- **`--` read as em dashes**: still a false positive. I counted 0 real em dashes on any of the four pages.
- **The 4 px rhythm (monotonous-spacing)**: still a false positive. It is the base grid, and rendered spacing varies widely.
- **The search dialog's clip**: still a false positive. The tooltip renders fully inside the dialog at 1280 and at 390.
- **Docs demos' literal colours**: still a false positive. They are token primitives (blue-800, green-800, red-700). One new member of this family: the derived `--_band-rule` oklab hairline now shows up in URL mode on every page with a band button.

## What the detector missed and the probe found

These are not detector findings, but they belong to the evidence:

- **Forced colours, every docs page:** the header's Vici logo and wordmark almost disappear. The SVG strokes use `var(--vc-text)` and `--vc-on-band` (near-white) on what becomes a white Canvas.
- **Forced colours, app starter:** the bars in Exhibit 3.1 (`.vc-bars__bar`) disappear. Only the axis and the values remain, because forced-colours handling does not cover `.vc-bars`.

The contrast probe found 0 text failures in light or dark mode on all four pages.
