# Gates: Build a presentation, and the deck starter

OWNS: src/docs/pages/start/**, src/starters/deck.html, src/skill/**, src/docs/project-instructions.md, src/docs/pages/index.html, scripts/**, DESIGN.md, CHANGELOG.md, package.json, history/presentations/**, and every file `node scripts/build.mjs` writes from them

Scope: Vici gains a docs page, Build a presentation, and a fifth starter, the deck, whose example is a deck about Vici; the build carries both into the vici skill (the Claude plugin marketplace) and llms.txt, and the checks hold the deck to its rules.

Baseline on main at bc5a0e6, 9 December 2026: `node scripts/build.mjs --check` BUILD UP TO DATE; `npm run check` exit 0 (INTEGRATIONS OK last); `npm run check:render` exit 0. Raw logs are not kept; rerun on main to compare.

Gate scripts live in `history/presentations/gates.mjs`; each subcommand prints its token only after every assertion passed.

## Plan and stops

- [x] G1: Victor approved the Stop 1 plan (page, deck storyline, starter, files, checks), or his changes are folded in
  EVIDENCE: Victor chose "Approve as planned" on the Stop 1 decision card, 9 December 2026 09:14 UTC (plan: https://claude.ai/artifact/9hof5qG1ALgyJ6iGMdaN4J)

- [x] G2: Victor saw the cover and the first two deck pages at 1920 × 1080, 1280 × 720 and 375 px in both themes and gave the go-ahead (Stop 2)
  EVIDENCE: Victor, 9 December 2026: "Go ahead, but make sure to colouring is right - this is way more pink than on the website". The highlighter now prints in opaque stops (#622b31 on the merlot ground, measured in poppler and cairo renders of the PDF); his go-ahead covers the rest of the deck.

## The deck starter

- [ ] G3: src/starters/deck.html exists, is in STARTER_ROWS as deck/Deck, and the build publishes starters/deck.html, the skill's references/starter-deck.html and a deck line in llms.txt
  CHECK: node history/presentations/gates.mjs starter
  EXPECT: GATE STARTER OK

- [ ] G4: the deck has a cover and a close on the merlot ground, eight deck pages in all, one claim per page in the serif with a mark, at most two numbered exhibits per page each with a source line, and the byline with both rel="author" links at the end; no How it works guide and no key figures
  CHECK: node history/presentations/gates.mjs anatomy
  EXPECT: GATE ANATOMY OK

- [ ] G5: every figure under a deck page's highlighter is recomputed from the repository file its source line names, and matches
  CHECK: node history/presentations/gates.mjs figures
  EXPECT: GATE FIGURES OK

- [ ] G6: the deck uses only vc- classes the stylesheet defines, its own classes carry no vc- prefix, it loads nothing from another host and names no slide or animation library
  CHECK: node history/presentations/gates.mjs hygiene
  EXPECT: GATE HYGIENE OK

- [ ] G7: the deck's motion is Vici's own: no smooth scrolling, scroll snapping, scroll-triggered reveal, keyframes, timers or intervals in its own CSS and script
  CHECK: node history/presentations/gates.mjs motion
  EXPECT: GATE MOTION OK

- [ ] G8: the deck's and the page's words keep Vici's writing rules: no dash as punctuation, no American spellings from the check's list, sentence-case headings
  CHECK: node history/presentations/gates.mjs words
  EXPECT: GATE WORDS OK

- [ ] G9: the deck uses at least four of the five interaction patterns (tabs or segmented control, toggle, Source and method accordion, dialog or drawer, a count that opens what it counts)
  CHECK: node history/presentations/gates.mjs interactions
  EXPECT: GATE INTERACTIONS OK

## The deck check

- [ ] G10: scripts/check-deck.mjs catches planted mistakes first (a key that skips a page, a key taken from a focused control, a tracker that doesn't follow, a fragment that opens the wrong page, a timer that changes the page, a page that prints on two sheets) and then passes the deck starter: keys, tracker, fragment, 30 s without input, one A4 landscape sheet per page in light, fit at 1920 × 1080 and 1280 × 720, no sideways scroll at 375 and 320 px
  CHECK: node scripts/check-deck.mjs
  EXPECT: DECK OK

- [ ] G11: npm run check:render runs check-deck
  CHECK: node history/presentations/gates.mjs wiring
  EXPECT: GATE WIRING OK

- [ ] G12: the deck copied as a new deck starts (a temporary folder with a vici/ copy, as the skill's steps 2 and 3) passes the vici skill's check-page.mjs with --website
  CHECK: node history/presentations/gates.mjs newdeck
  EXPECT: GATE NEWDECK OK

## The page

- [ ] G13: src/docs/pages/start/presentations.html exists with nav "Build a presentation", icon megaphone, ordered right after Build a prototype, covers every section the handover lists, links starters/deck.html, shows a miniature built from Vici's components and no image or screenshot; the build publishes start/presentations.html and the skill's start-presentations.md
  CHECK: node history/presentations/gates.mjs page
  EXPECT: GATE PAGE OK

## Wired into Vici

- [ ] G14: SKILL.md names a presentation in "Name the surface first" with the deck starter, no guide and no key figures, runs the check with --website for it, and says five starters; no "four starters" is left in src, scripts, DESIGN.md or README.md, and PRODUCT.md's only mention is its 1.x inventory
  CHECK: node history/presentations/gates.mjs skill
  EXPECT: GATE SKILL OK

- [ ] G15: project-instructions.md's Present names the deck starter and Build a presentation, and no longer frontend-slides or ui-ux-pro-max:slides
  CHECK: node history/presentations/gates.mjs instructions
  EXPECT: GATE INSTRUCTIONS OK

- [ ] G16: CHANGELOG.md has an Unreleased entry for Build a presentation and the deck starter, and package.json's version is still 2.0.0
  CHECK: node history/presentations/gates.mjs changelog
  EXPECT: GATE CHANGELOG OK

- [ ] G17: DESIGN.md's Terms name the presentation as a surface and five starters, the deck among them
  CHECK: node history/presentations/gates.mjs design
  EXPECT: GATE DESIGN OK

## Repository checks

- [ ] G18: generated files match their sources
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE

- [ ] G19: npm run check passes
  CHECK: npm run check
  EXPECT: INTEGRATIONS OK

- [ ] G20: npm run check:render passes, check-deck included
  CHECK: npm run check:render
  EXPECT: DECK OK

## Review and delivery

- [ ] G21: the reviews ran and what they found is fixed or listed: impeccable audit and critique, accessibility review (WCAG 2.2 AA, keyboard only, reduced motion, 320 px), steve-jobs-design-review, humanizer, code-review, verification-before-completion
  EVIDENCE: pending

- [ ] G22: screenshots of the page and of every deck page at 1920 × 1080, 1280 × 720 and 375 px in both themes, and the deck's PDF, are attached to the pull request
  EVIDENCE: pending

- [ ] G23: a pull request from claude/project-thread-2h67ns lists what changed, these gate counts, baseline and final check results, the skills used and their findings, the proposed later components, the "For Vici" list and what needs syncing after the merge; it is not merged
  EVIDENCE: pending
