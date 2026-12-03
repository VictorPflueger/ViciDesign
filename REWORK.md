# Vici 2.0: the ground-up rebuild

This file is the working record of Vici's rebuild on the branch `rework/ground-up`: its status, every score and inventory, the direction and the plan. The brief is [rework/BRIEF.md](rework/BRIEF.md); it replaces the 2.0 plan in `V2_PLAN.md`, whose findings stay as evidence. The completion contract is [rework/GATES.md](rework/GATES.md), checked by the oracles in `rework/gates/`. In Phase 7, this file, `V2_PLAN.md` and `rework/` move to `history/`.

## Status

| Phase | State |
|---|---|
| 0. Set up | Done, 3 December 2026 |
| 1. Diagnose and brief | Not started |
| 2. Direction (Stop 1) | Not started |
| 3. Plan (Stop 2) | Not started |
| 4. Build the system | Not started |
| 5. Docs and starters | Not started |
| 6. Make Vici travel | Not started |
| 7. Verify and deliver (Stop 3) | Not started |

Now: Phase 1, baseline verdicts.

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
| D1 | The direction for Vici 2.0 | Comes with the specimens at Stop 1 | | open |

## Requirements

Filled in Phase 1.

| Id | Requirement | Check | Evidence |
|---|---|---|---|

## Inventory

Filled in Phase 1.

| Id | Kind | Name | Fate | Check | Reason |
|---|---|---|---|---|---|

## Surfaces and modes

Filled in Phase 1.

## Verdicts

### Phase 1 baseline

| Page | Design Health Score | Audit Health Score | Jobs verdict | Heuristics score |
|---|---|---|---|---|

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

Phase 2.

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
