# Vici 2.0: the ground-up rebuild

This file is the working record of Vici's rebuild on the branch `rework/ground-up`: its status, every score and inventory, the direction and the plan. The brief is [rework/BRIEF.md](rework/BRIEF.md); it replaces the 2.0 plan in `V2_PLAN.md`, whose findings stay as evidence. The completion contract is [rework/GATES.md](rework/GATES.md), checked by the oracles in `rework/gates/`. In Phase 7, this file, `V2_PLAN.md` and `rework/` move to `history/`.

## Status

| Phase | State |
|---|---|
| 0. Set up | Done, 3 December 2026 |
| 1. Diagnose and brief | Done, 3 December 2026 |
| 2. Direction (Stop 1) | Done, 3 December 2026: Victor chose Exhibit |
| 3. Plan (Stop 2) | Next |
| 4. Build the system | Not started |
| 5. Docs and starters | Not started |
| 6. Make Vici travel | Not started |
| 7. Verify and deliver (Stop 3) | Not started |

Now: Phase 3, the plan (superpowers:writing-plans, with Impeccable's shape answered from the brief and Phase 1), ending at Stop 2 where Victor approves it. The direction is Exhibit; its contract is under Direction and in `.impeccable/surfaces/src-starters-app-html.md`.

To resume in a new chat, paste: `Continue the ViciDesign ground-up rebuild: clone VictorPflueger/ViciDesign, check out rework/ground-up, read REWORK.md (status first) and rework/BRIEF.md, re-approve rework/GATES.md with unlazy, and carry on from "Now".`

Task lines from superpowers' executing-plans are copied here as they complete (from Phase 4).

## Running the gates

From the repository root, with the unlazy skill loaded:

```sh
node <unlazy>/scripts/gate-check.mjs --status rework/GATES.md                        # read only
node <unlazy>/scripts/gate-check.mjs --cwd . --timeout 900 --approve rework/GATES.md # after reading every oracle
node <unlazy>/scripts/gate-check.mjs --cwd . --timeout 900 --reverify rework/GATES.md
```

`<unlazy>` is the skill's folder in the session; `rework/gates/lint.mjs` finds it under `~/.claude` by itself. Approvals live outside the repository and don't survive a new chat: read `rework/gates/*.mjs` again, then approve. The render oracles need Playwright with Chromium, as `npm run check:render` does.

## How the gates read this file

`rework/gates/records.mjs` reads the first table under each of these headings, so keep their columns.

| Heading | Columns | Rule the gate applies |
|---|---|---|
| Decisions | Id, Decision, Recommendation, Answer, Status | Status starts with `answered` (and Answer is filled) or `open` |
| Inventory | Id, Kind, Name, Fate, Check, Reason | Fate is keep, change, drop or new; every 1.x check, class root (`vc-tint-*` covers a prefix) and `…Problems()` function appears; a script named under Check exists and runs in `npm run check` or `check:render`; a drop's Reason says "Approved" |
| Requirements | Id, Requirement, Check, Evidence | A wired check script, or `review` with evidence |
| Changed checks | Check, Change, Reason | Every check script or `scripts/lib` module changed since main, and the check chains in `package.json`, with a reason |
| Phase 1 baseline / Phase 7 final | Page, (Replaces), Design Health Score, Audit Health Score, Jobs verdict, Heuristics score | Phase 7 beats Phase 1 on every scored page; Jobs reads INSANELY GREAT where Phase 1 took a verdict |
| Phase 7 heuristic findings | Issue, Heuristic, Severity, Status | No severity 3 or 4 |
| Phase 7 trunk test | Page type, 1280 px, 375 px | Every cell starts with `pass` |
| Finish reviewer | Surface, Phase, Verdict, Open items | `ship`, or open items listed |
| Unslop | Page, Item, Result, Answer | `pass` or `fixed`, or an answer that says "approved" |
| Hallmark | Finding, Result, Answer | `fixed` or `none`, or an approved answer |
| EGM | Document, Finding, Severity, Status | No blocker or major left open |

## Phase 0 baseline

Measured on 3 December 2026 on `main` at `4398d82` (pull request #57), Node 22.23, Playwright with Chromium 1243.

| Command | Result |
|---|---|
| `node scripts/build.mjs` | Built 89 files (v1.0.0) |
| `npm run check` | Exit 0. TOKENS OK (178 contrast pairs across light and dark, weakest at 1.20× its minimum; 16 status separations), BUILD UP TO DATE (89 files), HEX OK (self-test 11/11; 25 CSS, 124 SVG, 71 HTML files; 34/34 would-be-round components), FONTS OK (9 @font-face rules), DOCS OK (35 pages, 23 required topics, 1,933 links; 14 planted writing patterns, 45 stock words), BYLINE OK (6/6; 35 pages and the Streamlit helper), GUIDE OK (20/20; 3 starters), AI NOTICE OK, STORAGE OK, POLICY OK, RECORD IDS OK, COUNTS OK, FRAMEWORK OK, RING OK, DROPZONE OK, RISK MATRIX OK, HORIZON OK, LIVE DIALOG OK, REPORT OK, LOGO OK, INTEGRATIONS OK |
| `npm run check:render` | Exit 0 in 80 s. RENDER OK (140 renders of 35 pages, 2,396 hexagon parts, 70 wide renders), CALLOUT INK OK (555 pairs), TABLE FIGURES OK, LIVE DIALOG FIT OK (29 renders), DIALOG RENDER OK, TARGETS OK, REPORT PRINT OK, GUIDE BEHAVIOUR OK for the app, dashboard and blank starters |
| Gate oracles on today's tree | Met: assets, Vertex goal node, byline (repository check, independent render oracle, negative controls), guide (starters, negative controls), no third-party requests with a vendored copy, fonts, relative links. Unmet as expected: the structural trunk test (no search on any page type; on a phone no page says where you are), and everything the rebuild has yet to make |

## Changed checks

| Check | Change | Reason |
|---|---|---|
| `scripts/lib/files.mjs` | The file walker skips `rework/`, `history/`, `.impeccable/` and `.hallmark/` at the repository root; a walk that starts inside one still lists it | Those folders hold this rebuild's records and specimens and the design tools' state, not site pages. A specimen in another direction's shape language, or without a byline, must not count as a page of the site. No site page lives there, so no check loses a page (Phase 0, as the brief asks) |

## Decisions

| Id | Decision | Recommendation | Answer | Status |
|---|---|---|---|---|
| D1 | The direction for Vici 2.0 | Comes with the specimens at Stop 1 | Exhibit, chosen at Stop 1 with the question tool on 3 December 2026; Abfahrt is the challenger on record | answered, 3 December 2026 |

## Requirements

The requirements from the brief, each with the check that decides it today, or `review` and its evidence where no check can. The plan (Phase 3) adds the checks marked "to add"; this table is updated as they land.

| Id | Requirement | Check | Evidence |
|---|---|---|---|
| Q01 | Plain HTML and CSS with an optional script: no framework, nothing to install or build for the people using it | review | `package.json` has no dependencies; a page works with `vici.min.css` alone. To add: a render check of a classless page and of a page without the script |
| Q02 | Works from a vendored `vici/` copy and offline | review | Gate G11 renders a vendored copy of `dist/` and `assets/` offline with every font loaded (3 December 2026). To add: the same in `check:render` |
| Q03 | Vici loads nothing from a third-party host, so a page under a strict content security policy works | `scripts/check-render.mjs`, `scripts/check-policy.mjs` | Render fails on failed requests; the blank starter carries a strict policy |
| Q04 | Fonts and icons are self-hosted under licences that allow redistribution | `scripts/check-fonts.mjs` | Three OFL families and Vici's own mask font as local WOFF2; icons are Vici's own SVG |
| Q05 | WCAG 2.2 AA for every colour pair the system defines, in every theme, checked by the build | `scripts/check-tokens.mjs`, `scripts/check-callout.mjs` | 178 pairs in light and dark; 555 callout pairs |
| Q06 | Full keyboard use | `scripts/check-guide-render.mjs`, `scripts/check-dialog-render.mjs` | The guide, dialogs and counts by keyboard. To add: a keyboard pass over every interactive demo |
| Q07 | Visible focus on every control | `scripts/check-dialog-render.mjs` | Checked for dialog bodies only. To add: a focus-ring check over every focusable element in both themes |
| Q08 | Reduced motion respected | `scripts/check-dialog-render.mjs` | Checked for dialogs. To add: every animated component |
| Q09 | Windows contrast themes (forced colours) | review | `src/css/forced-colors.css` covers 27 components; nothing renders it. To add: a forced-colours render check |
| Q10 | Reflow at 320 px | `scripts/check-render.mjs` | Every page and starter at 320 px without overflow |
| Q11 | Light and dark themes, for projectors, laptops and phones | `scripts/check-render.mjs`, `scripts/check-tokens.mjs` | Every page rendered in both; contrast in both |
| Q12 | British English and German; every built-in word translatable | `scripts/check-docs.mjs`, `scripts/check-guide.mjs` | `lang` is en-GB or de; the guide self-test accepts a German guide. To add: a check that `vici.js` writes no English of its own |
| Q13 | Data first: tabular figures where numbers live | `scripts/check-figures.mjs` | Number cells share one figure width; text cells don't |
| Q14 | A chart palette that colour-blind viewers can tell apart | `scripts/check-tokens.mjs` | data-1 to data-6 apart under protan, deutan and tritan simulation |
| Q15 | Every number with its unit | review | Needs reading: the Writing guideline's rule, the partner review |
| Q16 | Reports print cleanly | `scripts/check-report.mjs`, `scripts/check-report-print.mjs` | Printed to PDF and read back |
| Q17 | Every rule that can be checked has a check in npm run check or check:render | review | The inventory below and gate G14 |

## Inventory

Everything 1.x ships, as of 3 December 2026 (`4398d82`). Fates are provisional until the direction is chosen at Stop 1: a part whose look depends on it is `change`; its behaviour and rules carry over. A `drop` needs Victor's approval, written into its reason. Class names may be renamed in 2.0 (a major version with a migration guide), so `change` covers a rename.

| Id | Kind | Name | Fate | Check | Reason |
|---|---|---|---|---|---|
| C01 | component | Actions: `vc-button`, `vc-icon-button`, `vc-button-group`, `vc-link`, `vc-segmented`, `vc-attention` | change | `scripts/check-targets.mjs`, `scripts/check-render.mjs` | Look follows the new world; 40 px targets, the attention ring and the segmented radios' square corners carry over |
| C02 | component | Forms: `vc-field`, `vc-label`, `vc-help`, `vc-fieldset`, `vc-input`, `vc-textarea`, `vc-select`, `vc-input-group`, `vc-checkbox`, `vc-radio`, `vc-switch`, `vc-slider`, `vc-slider-field`, `vc-chip`, `vc-chip-group`, `vc-rating` | change | `scripts/check-targets.mjs` | Native controls stay native; the reach to 40 px carries over |
| C03 | component | Drop zone: `vc-dropzone` | change | `scripts/check-dropzone.mjs` | Built for Prototype Ideator; its rule carries over |
| C04 | component | Content: `vc-card`, `vc-accordion`, `vc-list`, `vc-list-group`, `vc-list-item`, `vc-divider`, `vc-tag`, `vc-badge`, `vc-badge-anchor`, `vc-avatar`, `vc-avatar-wrap`, `vc-avatar-group`, `vc-presence`, `vc-timeline`, `vc-code`, `vc-platform-mark`, `vc-prose` | change | `scripts/check-render.mjs` | Avatars, badges, presence and timeline markers are hexagons today; the form language decides their shape |
| C05 | component | Byline: `vc-byline` | change | `scripts/check-byline.mjs` | Fixed: its parts and placement stay, its look may change completely |
| C06 | component | Navigation: `vc-header`, `vc-sidenav`, `vc-footer`, `vc-tabs`, `vc-breadcrumb`, `vc-pagination`, `vc-stepper`, `vc-step`, `vc-carousel`, `vc-skip-link` | change | `scripts/check-render.mjs` | Steps as buttons (the guide's rail) and `--vc-step-fill` carry over |
| C07 | component | Feedback: `vc-alert`, `vc-callout`, `vc-toast`, `vc-toast-region`, `vc-tooltip`, `vc-tooltip-anchor`, `vc-progress`, `vc-progress-field`, `vc-progress-hex`, `vc-spinner`, `vc-skeleton`, `vc-skeleton-lines`, `vc-empty` | change | `scripts/check-callout.mjs`, `scripts/check-docs.mjs` | Tooltips only on focusable elements and never the only place for what the story needs (Sovereignty Assessment); callout ink follows the new palette |
| C08 | component | Overlays: `vc-dialog`, `vc-popover`, `vc-menu` | change | `scripts/check-dialog-render.mjs` | Reduced motion stills the backdrop; a scrolling body shows its focus ring inside the edge |
| C09 | component | How it works guide: `vc-guide` | change | `scripts/check-guide.mjs`, `scripts/check-guide-render.mjs` | Fixed: content and behaviour stay as section 3 of `V2_PLAN.md` defines them; look, classes and markup may change |
| C10 | component | Live-run dialog: `vc-live` | change | `scripts/check-live.mjs`, `scripts/check-live-fit.mjs` | Built for SWOT Challenger; the AI notice, the key field's rules and the fit from 1280 × 720 to 1920 × 1080 carry over |
| C11 | component | Data display: `vc-table`, `vc-table-wrap`, `vc-table-toolbar`, `vc-num`, `vc-stat`, `vc-count`, `vc-sparkline`, `vc-legend`, `vc-chart` | change | `scripts/check-figures.mjs`, `scripts/check-counts.mjs` | A count opens what it counts; tabular figures in number cells only; key figures never contradict the screen |
| C12 | component | Risk matrix: `vc-risk` | change | `scripts/check-risk.mjs` | Built for SWOT Challenger; markers are numbered hexagons today |
| C13 | component | Horizon strip: `vc-horizon` | change | `scripts/check-horizon.mjs` | Built for PESTEL Challenger |
| C14 | component | Framework view: `vc-framework`, `vc-item` | change | `scripts/check-framework.mjs` | Built for SWOT and Business Model Canvas Challengers; states as a mark and a word |
| C15 | component | Ring: `vc-ring` | change | `scripts/check-ring.mjs` | Built for PESTEL Challenger; six hexagon cells around a centre today, so its form follows the form language |
| C16 | component | Report: `vc-report`, `vc-report-file` | change | `scripts/check-report.mjs`, `scripts/check-report-print.mjs` | Prints alone on A4 with its footer; light scheme in print |
| S01 | component | Shape primitives: `vc-hex`, `vc-hex-ring`, `vc-capsule`, `vc-cell`, `vc-hex-img`, `vc-icon`, `vc-honeycomb`, `vc-tile`, `vc-bg-honeycomb`, `vc-rounded` | change | `scripts/check-hex.mjs`, `scripts/check-render.mjs` | The hexagon may stay, change or go (the brief opens it). If it goes, these become the new form language's primitives or leave with a migration line; the honeycomb's print and edge rules go with it |
| U01 | component | Layout: `vc-container`, `vc-section`, `vc-stack`, `vc-flow`, `vc-cluster`, `vc-grid`, `vc-grid-12`, `vc-span-*`, `vc-split`, `vc-center` | change | `scripts/check-render.mjs` | Spacing scale and rhythm come from the new world (refactoring-ui) |
| U02 | component | Type utilities: `vc-display`, `vc-h1`, `vc-h2`, `vc-h3`, `vc-h4`, `vc-h5`, `vc-h6`, `vc-lead`, `vc-caption`, `vc-text-xs`, `vc-text-sm`, `vc-text-md`, `vc-text-lg`, `vc-text-muted`, `vc-text-subtle`, `vc-text-accent`, `vc-tabular`, `vc-mono`, `vc-medium`, `vc-semibold`, `vc-balance`, `vc-truncate`, `vc-nowrap`, `vc-align-center`, `vc-align-end` | change | `scripts/check-figures.mjs` | The type scale and faces come from web-typography |
| U03 | component | Surfaces: `vc-surface`, `vc-surface-subtle`, `vc-surface-inverse`, `vc-tint-*`, `vc-shadow-sm`, `vc-shadow-md`, `vc-shadow-lg`, `vc-border` | change | `scripts/check-tokens.mjs` | Tints are the eight pastel families today; the palette is open |
| U04 | component | Visibility: `vc-visually-hidden`, `vc-hide`, `vc-hide-mobile`, `vc-hide-desktop`, `vc-when-light`, `vc-when-dark`, `vc-js` | keep | `scripts/check-render.mjs` | Behaviour, not look; `vc-when-light` and `vc-when-dark` carry the header logo under a strict policy |
| B01 | behaviour | `vici.js`: theme toggle and theme set (`data-vc-theme-toggle`, `data-vc-theme-set`), `vici-theme.js` before first paint | keep | `scripts/check-policy.mjs`, `scripts/check-storage.mjs` | Only `vc-theme` persists |
| B02 | behaviour | `vici.js`: dialogs, menus, popovers, tabs, carousel, accordion, dismissable alerts, toasts (`Vici.toast`), copy buttons (`Vici.copy`), sortable tables, select status, indeterminate checkboxes, slider fill and currency output | keep | `scripts/check-dialog-render.mjs`, `scripts/check-render.mjs` | Every visible word comes from the markup, so German pages need no script change |
| B03 | behaviour | `vici.js`: the guide (`data-vc-guide*`, `vc:guidechange`, `vc:guideclose`, once per tab, `?guide=0`, `?guide=present`) | keep | `scripts/check-guide-render.mjs` | Fixed |
| B04 | behaviour | `vici.js`: drop zone (`vc:files`), counts that open lists, `vc-attention`, report print, prepare and file (`Vici.report`) | keep | `scripts/check-dropzone.mjs`, `scripts/check-counts.mjs`, `scripts/check-report-print.mjs` | Carried over from the prototypes |
| K01 | check | check-tokens | change | `scripts/check-tokens.mjs` | Contrast for every pair in every theme, the status separations and the colour-blind chart palette stay; the merlot `#250010` assertion and the ramp rules follow the new palette |
| K02 | check | check-hex | change | `scripts/check-hex.mjs` | Enforces today's look. If the approved direction retires the hexagon rule, a check for the new form rule replaces it, listed under Changed checks; not a weakening |
| K03 | check | check-fonts | change | `scripts/check-fonts.mjs` | Requires the three 1.x families today; the approved type choice decides which, self-hosting and licences stay |
| K04 | check | check-integrations | change | `scripts/check-integrations.mjs` | Expects the merlot values; follows the new palette |
| K05 | check | check-render | change | `scripts/check-render.mjs` | Its hexagon and roundness tests follow the form language; console errors, failed requests, phone overflow, 320 px, wide layout and fonts stay |
| K06 | check | check-docs | change | `scripts/check-docs.mjs` | Required topics follow the new docs structure; links, metadata, `lang` and the writing rules stay |
| K07 | check | check-byline | change | `scripts/check-byline.mjs` | Fixed rule; adapts to new class names |
| K08 | check | check-guide, check-guide-render | change | `scripts/check-guide.mjs`, `scripts/check-guide-render.mjs` | Fixed standard; adapts to new class names |
| K09 | check | check-logo | keep | `scripts/check-logo.mjs` | The marks are Fixed |
| K10 | check | check-ai, check-storage, check-policy, check-ids, check-counts | keep | `scripts/check-ai.mjs`, `scripts/check-storage.mjs`, `scripts/check-policy.mjs`, `scripts/check-ids.mjs`, `scripts/check-counts.mjs` | Rules from the prototypes' reviews; they follow renamed classes |
| K11 | check | check-framework, check-ring, check-dropzone, check-risk, check-horizon, check-live, check-report | keep | `scripts/check-framework.mjs`, `scripts/check-ring.mjs`, `scripts/check-dropzone.mjs`, `scripts/check-risk.mjs`, `scripts/check-horizon.mjs`, `scripts/check-live.mjs`, `scripts/check-report.mjs` | Component rules; they follow renamed classes |
| K12 | check | check-callout | change | `scripts/check-callout.mjs` | Measures pastel callouts in both themes; follows the new callout tones |
| K13 | check | check-figures, check-live-fit, check-dialog-render, check-targets, check-report-print | keep | `scripts/check-figures.mjs`, `scripts/check-live-fit.mjs`, `scripts/check-dialog-render.mjs`, `scripts/check-targets.mjs`, `scripts/check-report-print.mjs` | Behaviour checks; figures re-measured with the new text face |
| K14 | check | `node scripts/build.mjs --check` | change | | Stays; adds DESIGN.md's token block, `llms.txt`, the skill's references and the search index |
| R01 | rule | Every surface says Victor built it: `bylineProblems()` | keep | `scripts/check-byline.mjs` | Fixed |
| R02 | rule | Every prototype, demo, challenge and showcase opens with the guide: `guideProblems()` | keep | `scripts/check-guide.mjs` | Fixed |
| R03 | rule | Two to four key figures, explained in the guide, never contradicting the screen; a cost estimate says what a live run would cost: `keyFigureProblems()` | keep | `scripts/check-guide.mjs` | From Repack Pilot, Navigator, Sovereignty Assessment |
| R04 | rule | The AI notice wherever a live model run can start: `aiNoticeProblems()` | keep | `scripts/check-ai.mjs` | From Navigator (pull request #7) |
| R05 | rule | The live-run dialog's parts and order: `liveDialogProblems()` | keep | `scripts/check-live.mjs` | From SWOT Challenger |
| R06 | rule | Nothing kept: keys and inputs in memory only: `storageProblems()`, `storedKeyProblems()` | keep | `scripts/check-storage.mjs` | From PESTEL Challenger |
| R07 | rule | The blank starter runs under a strict content security policy: `policyProblems()` | keep | `scripts/check-policy.mjs` | From PESTEL Challenger |
| R08 | rule | Names, not record ids: `recordIdProblems()` | keep | `scripts/check-ids.mjs` | From Rebate Hunter 8.0.0 |
| R09 | rule | A count opens what it counts: `countProblems()` | keep | `scripts/check-counts.mjs` | From Duty Radar 2.2.0 |
| R10 | rule | Writing: no eyebrows, no numbered headings that aren't steps, no bold-label lists, no em dashes, no stock words, no escaped quotes, hover only adds, tooltips on focusable elements: `writingProblems()` | keep | `scripts/check-docs.mjs` | From the 2.0 diagnosis, Duty Radar and Sovereignty Assessment |
| R11 | rule | Targets of at least 40 px each way | keep | `scripts/check-targets.mjs` | From PESTEL Challenger |
| R12 | rule | Reports print cleanly: `reportProblems()` | keep | `scripts/check-report.mjs`, `scripts/check-report-print.mjs` | From PESTEL and SWOT Challengers |
| R13 | rule | Framework, ring, drop zone, risk matrix and horizon strip show states with a mark and a word: `frameworkProblems()`, `ringProblems()`, `dropzoneProblems()`, `riskMatrixProblems()`, `horizonProblems()` | keep | `scripts/check-framework.mjs`, `scripts/check-ring.mjs`, `scripts/check-dropzone.mjs`, `scripts/check-risk.mjs`, `scripts/check-horizon.mjs` | Never colour alone |
| R14 | rule | Docs content stays beside the sidebar on wide screens: `wideLayoutProblems()` | keep | `scripts/check-render.mjs` | The new docs shell keeps the rule |
| R15 | rule | Every number carries its unit; two scales on one screen meet once, in words | keep | review | Needs reading (Duty Radar, Sovereignty Assessment) |
| R16 | rule | WCAG 2.2 AA for every pair; status colours apart, also under protan and deutan vision | keep | `scripts/check-tokens.mjs` | Values change with the palette |
| R17 | rule | Cells, not circles: nothing round, every would-be-round part a flat-top hexagon | change | `scripts/check-hex.mjs` | Open in the brief; the direction decides, and the check follows |
| R18 | rule | Merlot `#250010` is the deep base | change | `scripts/check-tokens.mjs` | Open in the brief; Vertex is drawn in merlot, so a palette that leaves it must still sit beside it |
| R19 | rule | Flat pastel grounds, no blurred gradients or glows | change | `scripts/check-docs.mjs` | The atmosphere comes from the new world; a ban gives way only to a choice Victor approves |
| R20 | rule | Relative docs links; generated files never edited by hand; `lang` en-GB or de | keep | `scripts/check-docs.mjs` | Working rules |
| R21 | rule | SIMULATION or LIVE in the prototype header; open-source or synthetic data, labelled; the partner review; no link to a project's own repository | keep | review | Build a prototype and its brief |
| R22 | rule | The website address lives only in `src/brand/profile.json` | keep | review | Fixed. To add: a check that greps the sources |
| P01 | page | Docs: home, Start (Getting started, Build a prototype, Theming, Integrations, Starters, Tokens, Licence), Guidelines (Principles, Writing, Colour, Typography, Hexagon, Layout, Elevation, Motion, Icons, Data visualisation, Accessibility), Components (Actions, Forms, Content, Navigation, Feedback, Overlays, Data display, Framework view, Report, How it works guide), Brand (Logo, Byline and profile links) | change | `scripts/check-docs.mjs` | Rebuilt by the new world's rules to the structure Impeccable's shape sets in the plan |
| P02 | page | Starters: app (Atlas), dashboard, landing, blank | change | `scripts/check-guide.mjs`, `scripts/check-byline.mjs` | Rebuilt; the landing starter becomes the template for Victor's site |
| P03 | page | The prototype brief (`src/docs/prototype-brief.md`) | change | | Rewritten with writing-for-agents; its rules carry over |
| P04 | page | Integrations: Power BI themes, Streamlit themes and byline helper, Python palette, Tailwind theme | change | `scripts/check-integrations.mjs` | Regenerated from the new tokens |
| P05 | page | Icons: 86 in `src/icons/` | change | `scripts/check-hex.mjs` | Round forms are hexagons today; the form language decides |
| P06 | page | Tokens (`src/tokens/tokens.json`, `scripts/palette.mjs`) and fonts (`assets/fonts/`, Vici Mask) | change | `scripts/check-tokens.mjs`, `scripts/check-fonts.mjs` | Rebuilt in three layers: primitive, semantic, component |
| P07 | page | Victor's marks (`assets/logo/`, `assets/brand/`, `scripts/lib/logos.mjs`, `src/brand/wordmarks.json`) and `src/brand/profile.json` | keep | `scripts/check-logo.mjs` | Fixed |
| N01 | new | Search in the docs, from a generated static index | new | | V2 decision D8; the trunk test fails without it |
| N02 | new | `llms.txt`, generated by the build | new | | V2 decision D9 and the brief |
| N03 | new | `DESIGN.md` and `.impeccable/design.json`, with a build check of its token block | new | | The brief |
| N04 | new | The vici plugin and its skill (`.claude-plugin/marketplace.json`, `integrations/claude/`) | new | | The brief |
| N05 | new | The migration guide from 1.x with the old-to-new map | new | | The brief |
| N06 | new | A 404 page and redirect pages for moved addresses | new | | V2 decision D11 |
| N07 | new | The diagram-design profile (`integrations/diagram-design/vici.md`) | new | | The brief |
| N08 | new | A structural trunk-test check over every page type | new | | The brief's trunk test, made checkable |

## Surfaces and modes

Impeccable's modes, chosen per surface, not per product. The real scene for all of them: a partner presents in a lit meeting room on a projector or a large screen; later the same link is opened alone on a laptop or a phone.

| Surface | Mode | Success looks like |
|---|---|---|
| Prototype screens: the app, dashboard and blank starters and the prototypes built on them | Operate | A viewer across the room sees what the agent does, what it is worth and which figure just moved |
| The How it works guide | Read, then presented | A cold reader understands the screen in a minute; the last chapter carries the presenter through 3–7 timed steps |
| The documentation site | Read | Victor or an agent finds a rule, a class or a token in one search and copies it |
| The landing starter and Victor's own site | Persuade | A partner or client opens a prototype or gets in touch |
| Reports | Read, printed | A one-page record that prints cleanly and still names its sources |

The 1.x look (hexagons, merlot, pastels, Inter with Bricolage Grotesque) is evidence and anti-reference for the new world, not a constraint; Fixed and the requirements are the constraints.

## Verdicts

### Phase 1 baseline

| Page | Design Health Score | Audit Health Score | Jobs verdict | Heuristics score |
|---|---|---|---|---|
| Home (`index.html`) | 21/40 | 14/20 | NOT DONE (4/10) | 5/10 |
| Getting started (`start/getting-started.html`) | 23/40 | 15/20 | NOT DONE (4/10) | 3/10 |
| Actions (`components/actions.html`) | 24/40 | 16/20 | — | — |
| App starter (`starters/app.html`) | 21/40 | 13/20 | — | — |

Measured on 3 December 2026 on the build of `main` at `4398d82`, cold, at 1280 and 375 px, light and dark (the app starter also at 1280 × 720 and 1920 × 1080).

- Design Health Score: Impeccable's `critique`. Assessment A by a sub-agent with the rubric (Nielsen's ten, 0–4 each); Assessment B by Impeccable's detector (CLI, and the URL at 1280 and 390 px), every finding verified in context. The reports are in `rework/phase1/*-critique.md` (Impeccable also keeps them, untracked, in `.impeccable/critique/`). Findings: home P1 3, P2 15, P3 20; Getting started P1 4, P2 14, P3 14; Actions P1 1, P2 14, P3 29; app starter P1 7, P2 23, P3 26. No P0.
- Audit Health Score: Impeccable's `audit`, five dimensions of 0–4, from a Playwright probe (requests and bytes; landmarks, headings, names and labels; overflow at 320, 375 and 768 px and at 200 % zoom; target sizes), the repository's own checks and the verified detector findings. The reports are in `rework/phase1/*-audit.md` (and, untracked, in `.impeccable/audit/`). Appendix A of `V2_PLAN.md` scored the home 13, Getting started 14 and Actions 16 on 19 November.
- Jobs verdict: ux-design:steve-jobs-design-review on the two pages a newcomer meets first. Both pass three of the seven rows (reviewed cold, a working demo, something removed this cycle) and fail four: the One Thing, value in three steps or fewer, edge states as good as the hero, and "would you sign it". The `@v1.0.0` pin that Getting started hands over is dead: the repository has no tags.
- Heuristics score: ux-design:ux-heuristics on the same two pages; findings below.

| Id | Finding | Heuristic | Severity |
|---|---|---|---|
| H1 | No search anywhere on the site | Help and documentation; trunk test | 3 |
| H2 | Getting started pins `@v1.0.0`, which doesn't exist (no tags) | Error prevention | 4 |
| H3 | Getting started opens with three sources to choose from, and its snippets have no Copy button | Don't make me think | 3 |
| H4 | A v1.0.0 badge beside "2.0 in progress" | Consistency | 2 |
| H5 | The changelog fills the home page (89 % of its words) | Minimalist design | 2 |
| H6 | On a phone no page says where you are | Trunk test | 2 |
| H7 | The full sidebar on every page, at every size | Recognition over recall | 2 |
| H8 | No 404 page | Error recovery | 2 |
| H9 | The home headline is clever, not clear | Match with the real world | 1 |
| H10 | The blank snippet says `lang="en"`, the docs `en-GB` | Consistency | 1 |
| H11 | Code clips on a phone | Flexibility | 1 |
| H12 | Reference material inside onboarding | Minimalist design | 2 |

The structural trunk test (gate G23) fails on every page type for search, and at 375 px for "where am I".

#### What Phase 1 says, and the critiques' questions answered from the brief

1. The 1.x pages are well built and badly aimed. Tokens, contrast in both themes, keyboard use, skip links, reduced motion and self-hosting all hold (Audit: Theming 4/4 on every page). What fails is what they hand over and what they say: a snippet without a byline, a third-party CDN as the first route, a dead version pin, a home page that is a changelog, an app starter whose controls don't do what they say.
2. Home: what besides the hero? The starters, copied in one step, and the way in to the components; the release log moves to its own page. Identity without the hexagon: the chosen direction's signature move must say Vici on its own (Stop 1). Which address to paste: neither `@main` nor a tag on a CDN; the brief makes a vendored `vici/` copy the route, offline and third-party-free.
3. Getting started: yes, it becomes "copy a starter, open it, replace its content", as both specimens show. The code block becomes a labelled file with a Copy button. The facts come from one machine-readable source: the brief's Phase 6 generates the skill's references, `llms.txt` and DESIGN.md from the tokens and the docs data (gates G28, G32, G37).
4. Actions: each component page leads with its class string and code, the demo illustrates; one page per component and an A–Z class index behind search (the trunk test needs search anyway). Real toolbars from the prototypes' public repositories where one fits.
5. App starter: built for the room first (the real scene), the desk second. Rows show the agent's decisions and the person approves or overrules them; every control does what it says, and the key figures move only with a decision (carried-over rules). The guide stays a dialog with chapters, opening once per tab, as Fixed keeps it; a docked tour would change Fixed behaviour, so it is not planned without asking.

### Phase 7 final

| Page | Replaces | Design Health Score | Audit Health Score | Jobs verdict | Heuristics score |
|---|---|---|---|---|---|

### Phase 7 heuristic findings

| Issue | Heuristic | Severity | Status |
|---|---|---|---|

### Phase 7 trunk test

| Page type | 1280 px | 375 px |
|---|---|---|

## Direction

Phase 2, following Impeccable's new-work flow for a replacement world (`reference/new-work.md`, `new-work-world.md`), with a prototype screen as the first surface (Operate). The brief answers the flow's product questions: the surfaces, their users and what must stay (Fixed and the requirements).

### Derivation

The product's mechanism in one sentence: Vici turns Victor's agentic-AI prototypes into signed working screens that explain themselves and show what they are worth, so a partner can present them in a meeting. The real scene: a meeting room in a German consultancy or at a client, a projector or a large screen in a lit room, a partner presenting to a client's leadership; later the same link opened alone on a laptop or a phone. The cultural home: German management consulting and enterprise IT, travelling between clients, and the graphic traditions of both. What the first surface must prove: a viewer across the room sees what the agent is doing, what it is worth and which figure just moved, and can tell the work is Victor's.

The rut, kept off the list: the SaaS AI dashboard (dark sidebar, violet sparkles, glass KPI cards, Inter everywhere) and its predictable opposite, the hacker terminal. The brief's own picture (hexagons and merlot) gets one candidate.

Seven candidates from that world, ordered by resonance before the roll (3 December 2026):

| Rank | Candidate | Why it resonates | How it looks |
|---|---|---|---|
| 1 | Exhibit: the consulting exhibit page | Partners communicate one claim per page: an action title, one exhibit that proves it, a source line. Matches the guide's one claim per chapter and key figures that never contradict the screen | White paper, near-black ink, grey data with one highlight, numbered exhibits, small source lines, a tracker of the deck's sections |
| 2 | Title block: the technical drawing sheet | German engineering; the drawing's title block names who drew it, like the byline; revisions record what changed | White sheet, black hairlines, zone grid on the frame, Normschrift-like lettering, red revision clouds |
| 3 | Kennzahlen: the annual report's key-figures page | Key figures first, every figure audited and footnoted | Large tabular numerals, footnotes, two-column report grid, restrained colour |
| 4 | Erscheinungsbild: Otl Aicher's systematic identity programs | German design heritage; rules exact enough to check, like Vici's | Strict modular grid, pictograms, a small clear palette without red |
| 5 | Moderation: the Metaplan board of German workshops | Every consulting workshop: cards by shape and colour, voting dots | Pinboard, coloured cards of several shapes, marker lettering, adhesive dots |
| 6 | Abfahrt: the German departure board and timetable poster | Consultants live between trains and airports; boards make order, time and status legible from across a hall; the yellow departure poster lists every train in columns | Deep platform blue, departure-poster yellow, white; condensed signage type with tabular times; platform numbers in squares |
| 7 | Cells: today's hexagons and merlot, refined | The brief's own picture | Hexagons, merlot, pastels |

Families span print documents (1, 3), technical drawing (2), identity programs (4), workshop materials (5), signage (6) and the incumbent (7).

### The roll

Impeccable's `concept-seed --scope direction --mode operate` ran twice, the second time from the same seed as the brief allows. The roll service (`impeccable.style/api/roll`) is unreachable from this sandbox (HTTP 000 both times), so the roll ran degraded: no catalog challengers and no quality-bar boards. It assigned candidate 6, Abfahrt. Seed reference `seed:a0b6b42433796f24`. With no challengers dealt, the second direction shown is Impeccable's pick, the top-ranked candidate (Exhibit), as the brief asks. The category standard stays the quiet exit, and a re-roll (plain, safer or bolder, with a steer such as "keep the hexagon") remains open.

Faces come from ux-design:web-typography; ui-ux-pro-max's `--domain` searches widened the options (they returned category defaults, Tailwind's transit blue and a "professional navy", which neither direction takes).

### Abfahrt (assigned by the roll)

- Thesis: every Vici screen reads like a German departure board: what runs, in what order, where, and whether it is on time, set in the column rhythm of the yellow departure poster, with the agent's current step as the row lit in yellow. It refuses the SaaS AI dashboard.
- World: a platform-blue rail (`#0d2a66`) over sign white; departure-poster yellow (`#ffd23f`) for the one row or action that is now; signal red for disruption only; line colours for data series. Fira Sans for text and Fira Sans Condensed for figures and board rows, all figures tabular; Fira Code for code. Flat sign panels with 3 px corners; platform squares number steps and chapters. The hexagon goes.
- Fira's lineage is part of the fit: Erik Spiekermann drew FF Meta for the Deutsche Bundespost, and Fira is its open descendant.
- First viewport (prototype screen): the blue rail with the product's icon and name, SIMULATION and How it works; key figures as condensed board numerals top right; the one-sentence account under them; the five steps as a timetable strip with the current step in yellow; the options as board rows with tabular euros; the "Your turn" bar in yellow; the byline in the footer strip.
- Signature move: the run as a departure list, every step a row in the timetable's column rhythm, the current row lit departure yellow; a changed figure flips like a split-flap (instantly under reduced motion).
- Reach: the docs as a timetable book, tables in column rhythm; the landing hero as a departure board of Victor's thirteen prototypes; reports printed like timetables.
- Honest risk: blue and yellow is also IKEA's, Lidl's and Deutsche Post's pairing, so the board's grammar (columns, tabular times, platform squares) has to carry the identity rather than the colours. The dark theme, the night board, sits near the near-black-with-one-bright-accent look; light is the default for projectors in lit rooms.

### Exhibit (Impeccable's pick)

- Thesis: every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. It refuses the dashboard of equal tiles.
- World: white paper, Vertex's own merlot (`#250010`) as ink and as the tracker band, the goal node's rose as the highlighter that marks the point, warm greys for the rest. Source Serif 4 for claims, Source Sans 3 for exhibits and interface, Source Code Pro for code. Square corners, hairline rules, exhibit captions and source lines. The hexagon and the pastels go.
- First viewport (prototype screen): the merlot tracker band with the product, SIMULATION and the five steps as the deck's tracker; the action title in serif with its figure highlighted; key figures top right; the exhibit (the three options, the point in ink, the rest grey) with its caption and source line; the decision bar.
- Signature move: the highlighter. The words of the claim that carry its number get a rose highlighter stroke, and the same figure is the only marked element in the exhibit.
- Reach: docs pages as exhibits; the landing hero as a cover slide with an exhibit of the thirteen prototypes; reports print as a deck.
- Honest risk: the most familiar direction for a consultant. It can read as PowerPoint in a browser, and serif claims over grey charts sit close to the editorial look many tools ship. It keeps merlot, so it is the nearest to 1.x in colour.

### The quiet exit

The category standard played straight: white and slate greys, one blue accent, a neutral grotesk, rounded cards and standard controls, at full craft. Offered, never recommended.

### The direction contract (Exhibit, chosen 3 December 2026)

Victor chose Exhibit at Stop 1, answering the question tool on 3 December 2026 after the comparison page and the specimens. Recorded as Impeccable's direction contract in the surface brief of the first surface, the prototype screen (`.impeccable/surfaces/src-starters-app-html.md`, for `src/starters/app.html` with the dashboard and blank starters); the docs, the landing and reports get briefs of their own in Phase 5. Build path: code-led (an Operate surface, and no image generation here).

THESIS: Every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. It refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

OWN-WORLD: White paper; Vertex's merlot `#250010` as ink and as the tracker band; the goal node's rose `#c77d74` as the one highlighter (the claim's figure, the current step, the current row) and nowhere else; warm greys for everything that is not the point. Source Serif 4 for claims and figures, Source Sans 3 for interface and exhibits, Source Code Pro for code. Square corners, hairline rules, numbered exhibit captions over an ink rule, a source line under every exhibit. Night: merlot-black paper, rose point.

STORY: Across the room the viewer reads the claim and its marked figure, sees the one exhibit that proves it, trusts it because its source sits underneath, and sees that only the person's decision moves the key figures. Alone later, every count opens what it counts.

FIRST VIEWPORT: At 1280 × 720: the 60 px merlot band with the product's name, SIMULATION, the run's steps as the deck's tracker (rose underline on the current step), language, How it works and theme. Below, left, the action title in serif at about 36 px, two lines at most, its figure highlighted, one sentence of account under it; right, the key figures as serif numerals, label above, qualifier below. Then two exhibits side by side at 7:5, each captioned "Exhibit n.m" over an ink rule, the point in merlot, the rest grey, its source line under it. At the bottom the "Your turn" bar with the one primary action, then the byline strip.

FORM: Exhibit, the consulting exhibit page: first of seven on the ordered list (the roll, degraded, assigned the sixth, Abfahrt; Victor chose Exhibit). seed:a0b6b42433796f24

Signature interaction and motion grammar (code-led): the highlighter draws left to right across a figure that a decision changed (about 400 ms, ease-out) and nothing else moves on its own; interface transitions stay at 150–250 ms and only show state; under reduced motion every change appears at once with the mark in place.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

### Specimens for Stop 1

Shown to Victor on a private comparison page, "Vici 2.0 Stop 1" (<https://claude.ai/artifact/7SgMXpLrYLjmR3XL1Pu3PX>, visible to its owner only), and in draft pull request #58. Four specimens per direction in `rework/specimens/abfahrt/` and `rework/specimens/exhibit/`, on specimen stylesheets (the system itself is built in Phase 4), listed in `rework/specimens/manifest.json`. Screenshots in `rework/specimens/shots/` at 1440 × 900 in light and dark; the screen also at 1280 × 720, a projector's resolution.

| Specimen | Real data from |
|---|---|
| Getting started, with the byline in the footer | Vici's own docs |
| Duty Radar at step 4, It prices, with the byline in its footer strip | Duty Radar's public repository: `data/story.js` (the options, their figures and wording), `README.md` and `DATA_SOURCES.md` (sources, dates, the 22,217 cap) |
| The guide's first chapter over that screen | Duty Radar's `index.html`, chapter What it does |
| The landing hero, with the byline in the footer | The thirteen entries of the VIP site's `data/prototypes.js` |

How each hosts Vertex: Abfahrt sets the white Vertex on the platform-blue rail; Exhibit sets the linen Vertex on the merlot band, where the goal node's rose `#c77d74` is also the highlighter and the tracker's underline. In both the goal node keeps `#c77d74`; the marks' files are untouched.

Checked before the stop: every rendered text pair in both themes at AA or better (weakest: Abfahrt 1.21×, Exhibit 1.24× its minimum); both screens fit 1280 × 720 with the decision bar and the byline in view. Impeccable's hook flagged one low-contrast line on the Exhibit landing; the rendered scan measures it above AA in both themes, so it is a static false positive, left unsuppressed because specimens are not site pages.

Corrected while building: the Abfahrt guide had shortened Duty Radar's lead and put the relief (€1.51m) where the run prices the two reports' cost (€3.70m); both guides now quote Duty Radar's chapter. Both screens quote the options' own wording from `story.js`.

## Plan

Phase 3.

## Reviews

### Finish reviewer

| Surface | Phase | Verdict | Open items |
|---|---|---|---|

### Unslop

| Page | Item | Result | Answer |
|---|---|---|---|

### Hallmark

| Finding | Result | Answer |
|---|---|---|

### EGM

| Document | Finding | Severity | Status |
|---|---|---|---|

## Overrides

Skill bans that give way to a choice Victor approved (fonts, italics, capitals, gradients), one row each.

| Skill | Ban | Approved choice | Date |
|---|---|---|---|

## Travel

The Design System artifact, the frontend-slides test and the plugin's validation are recorded here in Phase 6.
