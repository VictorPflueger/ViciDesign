# Review of Vici 2.0 after PR 58 (7 December 2026)

What was reviewed: `main` at 693cdf9, all 41 built pages and the four starters, in light and dark, at 1280, 1200, 1440 and 1920 px and on 390 and 320 px phones. The completion contract is [GATES.md](GATES.md), checked by [check.mjs](check.mjs) with unlazy (`gate-check.mjs --cwd . --timeout 900 --approve --reverify history/review/GATES.md`; the axe gate reads axe-core from `AXE_PATH`, by default `/tmp/review/node_modules/axe-core/axe.min.js`).

## Lenses

- **anthropic-skills:unlazy**: the ledger came first; each oracle failed on `main` before the fix (G10 was also run against the stashed fix as its control).
- **impeccable** (audit, craft floor, detector on all pages): 0 slop findings on the stylesheets. Its two design-system findings were real: the landing claim's `clamp(…, 6rem)` was off the type ramp, and the lede ran past 75 characters. The rest (`monotonous-spacing`, `tight-leading` in tables, `cramped-padding` on demo tiles, one `low-contrast` on a disabled field) are static-analysis noise on docs pages, checked by eye.
- **axe-core 4** (WCAG 2.2 AA and best practice), 164 renders: two violations, both fixed (G6).
- **ux-design:ux-heuristics** (Krug, Nielsen) on the home page and the app starter's decide-and-undo flow: feedback, undo and the live region work; the home page failed "is the main action obvious" for an agent or person who doesn't have `vici/` yet.
- **Browser test** with Playwright: keyboard order and focus rings in the app starter, Approve, Review, Dispute and Undo, the existing `check:render` suite (156 renders).

## Found and fixed

| # | Sev. | Finding | Fix | Gate |
|---|---|---|---|---|
| 1 | Major | The home page tells you to put Vici in `vici/` but never says how to get it | Get Vici is the first section: the clone and copy commands, the latest release's ZIP, a link to Getting started; the lede links to it | G1 |
| 2 | Major | No tag or release v2.0.0 exists, so the clone command, the ZIP and the jsDelivr lines fail | Left to Victor (he chose to leave it for now) | G9, abandoned |
| 3 | Minor | Bars exhibits with a narrow track run their tick numbers together (app starter at 1200 px: `10,00020,00030,000`) | The axis is its own container; under 11 rem it keeps the first and last numbers | G10 |
| 4 | Minor | App starter: every lane name in Exhibit 3.2 wraps at 1280 × 720 | Lanes stay on one line from 48 em; the actions cell drops its start padding, so nothing overflows at 1200 | G5 |
| 5 | Minor | Landing claim 81 px at 1280 against the brief's 58, off the ramp | 6xl (62 px at most), 12 ch | G3 |
| 6 | Minor | Landing close on a phone: GitHub wraps alone, its ghost text off the email button's edge | LinkedIn and GitHub are outlined (secondary), so every row starts on one edge | G4 |
| 7 | Minor | Home lede 81–85 characters a line | 60 ch, about 72 characters | G2 |
| 8 | Minor (axe) | Navigation page: the demo's navs share names with the docs' own | Named "The prototype's sections" and "Components, an example" | G6 |
| 9 | Serious (axe) | Layout page on a phone: the diagram scrolls but can't be reached by keyboard | `docs.js` makes it a named, focusable region while it scrolls | G6 |

## Still open (not changed here)

- The home cover's right half stays empty at 1280 px (key figures unbuilt).
- The claim's highlighter can break across lines (home, landing); `box-decoration-break: clone` keeps both pieces padded.
- App starter: Exhibit 3.2 has no point row (a working list whose rows move; the point is Exhibit 3.1's), no language control in the band, Your turn far down on a phone.
- Getting started: On this page marks Get Vici while you read the steps (deliberate in `docs.js`: "the first section is next").
