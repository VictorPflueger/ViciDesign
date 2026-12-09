# Gates: Build a presentation, and the deck starter

OWNS: src/docs/pages/start/**, src/starters/deck.html, src/skill/**, src/docs/project-instructions.md, src/docs/pages/index.html, scripts/**, DESIGN.md, CHANGELOG.md, package.json, history/presentations/**, and every file `node scripts/build.mjs` writes from them

Scope: Vici gains a docs page, Build a presentation, and a fifth starter, the deck, whose example is a deck about Vici, presented one slide at a time (Victor's change of direction, 9 December 2026: the scrolling deck is replaced by slides in the same pull request); the build carries both into the vici skill (the Claude plugin marketplace) and llms.txt, and the checks hold the deck to its rules.

Baseline on main at bc5a0e6, 9 December 2026: `node scripts/build.mjs --check` BUILD UP TO DATE; `npm run check` exit 0 (INTEGRATIONS OK last); `npm run check:render` exit 0. Raw logs are not kept; rerun on main to compare.

Gate scripts live in `history/presentations/gates.mjs`; each subcommand prints its token only after every assertion passed. Run the ledger from the repository's root with `node <unlazy>/scripts/gate-check.mjs --cwd . --timeout 900 history/presentations/GATES.md` (check:render takes about 6 minutes).

## Plan and stops

- [x] G1: Victor approved the Stop 1 plan (page, deck storyline, starter, files, checks), or his changes are folded in
  EVIDENCE: Victor chose "Approve as planned" on the Stop 1 decision card, 9 December 2026 09:14 UTC (plan: https://claude.ai/artifact/9hof5qG1ALgyJ6iGMdaN4J)

- [x] G2: Victor saw the cover and the first two deck pages at 1920 × 1080, 1280 × 720 and 375 px in both themes and gave the go-ahead (Stop 2)
  EVIDENCE: Victor, 9 December 2026: "Go ahead, but make sure to colouring is right - this is way more pink than on the website". The highlighter now prints in opaque stops (#622b31 on the merlot ground, measured in poppler and cairo renders of the PDF); his go-ahead covers the rest of the deck.

- [x] G24: Victor chose to replace the scrolling deck with slides in pull request 70, after seeing three slide decks he wants Vici's to match (html-slides, Vela Slides, UNU C3)
  EVIDENCE: Victor chose "Replace the deck in 70" on the decision card "Where should the slide-style template and guide go?", 9 December 2026.

- [x] G25: the in-depth research Victor asked for (the trend, how the best HTML decks are built, where to find examples) is delivered as a report before the slides are built
  EVIDENCE: /mnt/project-files/presentations/research/HTML presentation decks 2026.md, attached in the thread 9 December 2026; its design brief set the stage, the read view, the layouts and print.

## The deck starter

- [x] G3: src/starters/deck.html exists, is in STARTER_ROWS as deck/Deck, and the build publishes starters/deck.html, the skill's references/starter-deck.html and a deck line in llms.txt
  CHECK: node history/presentations/gates.mjs starter
  EXPECT: GATE STARTER OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=98e2cba88fb3f003738f3a4391817856e5935bdfeb9429be685e324c6eec5c18; exit=0; EXPECT=matched; output-sha256=a02daaec762d524e54dcdadb6de04632c1bf202e557f9adb94a0bb6a63460efc; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G4: the deck has twelve slides, each a group described as a slide and named from inside it, with a layout from the nine Build a presentation lists and every layout but statement shown; the title on the merlot ground, the close last; one claim per slide in the serif with a mark (the quote slide a blockquote with a linked source instead); at most two exhibits per slide numbered by slide, each with a source line; at most five builds; each slide's number at its foot; the contents link every slide in order; the byline with both rel="author" links after the slides; no How it works guide and no key figures
  CHECK: node history/presentations/gates.mjs anatomy
  EXPECT: GATE ANATOMY OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=57957e44276ee97ad6d136ce25058ccc147593edb46edda7a39bf5de887b34d0; exit=0; EXPECT=matched; output-sha256=f29c6ed24dd88913ca8917189500c0d1bcb2e3ed560d19404811342ee810d92e; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G5: every figure under a slide's highlighter is recomputed from the repository file its source line names, and matches (the 42 days and 526 of 603 classes from CHANGELOG.md, the quoted sentence from PRODUCT.md)
  CHECK: node history/presentations/gates.mjs figures
  EXPECT: GATE FIGURES OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f66762c62721b3d9185c03d8fbf58092db28c304a5289ee131208c4ec1092680; exit=0; EXPECT=matched; output-sha256=c768eeb1a3425a22b268b6e59cda47b25dcaca0e91ec9fae092bebb980f78a46; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G6: the deck uses only vc- classes the stylesheet defines, its own classes carry no vc- prefix, it loads nothing from another host and names no slide or animation library
  CHECK: node history/presentations/gates.mjs hygiene
  EXPECT: GATE HYGIENE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=467b853319a8f83cdd59db2455e78e4951e470eb012fd0f711a56d0132ca2d67; exit=0; EXPECT=matched; output-sha256=49152befe0a6c8fc3099a378bf107219cd9527066f09ab58a196035acc2f53db; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G7: the deck moves only when the presenter does, with Vici's motion: no smooth scrolling, scroll snapping, scroll-driven reveal, keyframes, timers, intervals or count-up; every transition on a Vici duration token (a 40 ms stagger of at most 280 ms the one literal); a reduced-motion version that stills slides, builds and cards
  CHECK: node history/presentations/gates.mjs motion
  EXPECT: GATE MOTION OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=41501660dd57aae97c2ac8c1dd5d80d464a46a2d4459d79504dbe6f87db588e1; exit=0; EXPECT=matched; output-sha256=6d2a9ff00a95bbb02fba3cf4fbf113e0ca8c2611c1ed6b931817652e4c55baf5; output-bytes=15; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G8: the deck's and the page's words keep Vici's writing rules: no dash as punctuation, no American spellings from the check's list, sentence-case headings
  CHECK: node history/presentations/gates.mjs words
  EXPECT: GATE WORDS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=12adc0e219222745262e06a2a6131027722c95897bd9734e34d4286a4f0c023a; exit=0; EXPECT=matched; output-sha256=bab7daf24f3e77955a295edd069452de066e994385811e17a1ef0c48e50d7627; output-bytes=14; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G9: the deck uses at least four of the five interaction patterns (tabs or segmented control, the contents, a card that turns over, dialog or drawer, a count that opens what it counts)
  CHECK: node history/presentations/gates.mjs interactions
  EXPECT: GATE INTERACTIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7ea7ad693c43b501db72d63482666c0666b268afa59eda8921f20ba7921ae444; exit=0; EXPECT=matched; output-sha256=75d8e7e0c76548f6eceb92d64ba0674d7f80552e0ead07d01bb0b4ae0575f479; output-bytes=149; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

## The deck check

- [x] G10: scripts/check-deck.mjs catches ten planted mistakes first (a key that skips a slide, a key taken from a focused control, a slide that skips its builds, hidden slides left open to the keyboard, a wheel turn for every step, slides on a window too small, a fragment that opens the first slide, a timer, a dark print, a slide on two sheets) and then passes the deck starter: views, keys and builds, controls, contents, wheel, fragment, 30 s without input, reduced motion, the read view, one A4 landscape sheet per slide in light with every build in, fit on the stage from 1280 × 720 to 1920 × 1080, no sideways scroll at 1100, 375 and 320 px
  CHECK: node scripts/check-deck.mjs
  EXPECT: DECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7bf0bd856a581bf9757c1088beffcacb64cc67fb3d951933eec911b274c96b82; exit=0; EXPECT=matched; output-sha256=d4370d373514098c12e3c12a2a1bc5f4343761ddc5816639b006a5ad154a3d07; output-bytes=1253; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G11: npm run check:render runs check-deck
  CHECK: node history/presentations/gates.mjs wiring
  EXPECT: GATE WIRING OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=01c5cbf7a7cb4ee79cb78baa734a4789cdfba95b08dca58169ef868314fe8026; exit=0; EXPECT=matched; output-sha256=49912ecf42f8f4b8a5a3c06c47cea91648e2b37e6f83ae978ade137747c13a15; output-bytes=15; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G12: the deck copied as a new deck starts (a temporary folder with a vici/ copy, as the skill's steps 2 and 3) passes the vici skill's check-page.mjs with --website
  CHECK: node history/presentations/gates.mjs newdeck
  EXPECT: GATE NEWDECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ca6dbf03f72ec9d237f39b939bc962fa50ee98a355aefbb9135a3a953e00d4f1; exit=0; EXPECT=matched; output-sha256=730f97e57aa52c47f2d3d211b1d15b390b59059ddcd867992cb8977f89748ec2; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

## The page

- [x] G13: src/docs/pages/start/presentations.html exists with nav "Build a presentation", icon megaphone, ordered right after Build a prototype, covers what, views, anatomy, layouts (all nine in its table), keys, interaction, motion, printing and sharing, words, start and check, links starters/deck.html, shows a miniature built from Vici's components and no image or screenshot; the build publishes start/presentations.html and the skill's start-presentations.md
  CHECK: node history/presentations/gates.mjs page
  EXPECT: GATE PAGE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=41ccf88a538b193c56d859a473be86264213a7037ef22cbbba1e746f624a7795; exit=0; EXPECT=matched; output-sha256=8ab745a49f472beee97d2e63282d0498fb63426aff404fd75ec2c827836af945; output-bytes=13; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

## Wired into Vici

- [x] G14: SKILL.md names a presentation in "Name the surface first" with the deck starter, no guide and no key figures, runs the check with --website for it, and says five starters; no "four starters" is left in src, scripts, DESIGN.md or README.md, and PRODUCT.md's only mention is its 1.x inventory
  CHECK: node history/presentations/gates.mjs skill
  EXPECT: GATE SKILL OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=fb01137a11a36af2217f04e9c59cfdb57730091ef58e964e5b3b5d1643d0a1e9; exit=0; EXPECT=matched; output-sha256=15b3645b854b159f7875a310b3573bbbee5019a62833c1593130511cbbf2e019; output-bytes=14; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G15: project-instructions.md's Present names the deck starter and Build a presentation, and no longer frontend-slides or ui-ux-pro-max:slides
  CHECK: node history/presentations/gates.mjs instructions
  EXPECT: GATE INSTRUCTIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=0682f4e1165184a1c8d2f29c2f40ad8040659fe613ac6f531b1d602ce1e0b5b0; exit=0; EXPECT=matched; output-sha256=701c691f5e5a2cc5bb9d31184a1af66cf1cbe26b5f43a1b07660b10eeff19311; output-bytes=21; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G16: CHANGELOG.md has an Unreleased entry for Build a presentation and the deck starter, and package.json's version is still 2.0.0
  CHECK: node history/presentations/gates.mjs changelog
  EXPECT: GATE CHANGELOG OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=6d572c9c808fb2924d0e0f61c2cacbee9637aac9f599e52bc40d82b10b595a9d; exit=0; EXPECT=matched; output-sha256=e6729fd870724822a2ae54e17a0f0e0916feb3cb9e7582bf1379df54d6436f3d; output-bytes=18; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G17: DESIGN.md's Terms name the presentation as a surface and five starters, the deck among them
  CHECK: node history/presentations/gates.mjs design
  EXPECT: GATE DESIGN OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=9613692812d8c44447bbe7dfbcb2bf4119393abecc77c3e7f076effc5b7362f4; exit=0; EXPECT=matched; output-sha256=17ed5918936443e244cb66cc0a0b045078e601f0cc5d9bba675f5b8033cc860f; output-bytes=15; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

## Repository checks

- [x] G18: generated files match their sources
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: automatic-evidence=v1; definition-sha256=40d58e0dd4bdc595b57a373768a461f57203917838c94dcb4e7fc22fc68fd809; exit=0; EXPECT=matched; output-sha256=8248cb555c0ad0fa6696ec727c913d23306443bea69db682c56db5ea4194744c; output-bytes=96; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G19: npm run check passes
  CHECK: npm run check
  EXPECT: INTEGRATIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=de135333256144771f953b4705a9f95c6a3820ed44657956bfabce0dbe984247; exit=0; EXPECT=matched; output-sha256=95b089b6f641f30cb3074f3a59a21b32948eefb745a13d03b23c4902c147f77b; output-bytes=11131; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

- [x] G20: npm run check:render passes, check-deck included
  CHECK: npm run check:render
  EXPECT: DECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a5f87168ff30d21ba30ce2209713b8c65a3cf403afd1cd3096d0b5a06c573fa8; exit=0; EXPECT=matched; output-sha256=7f0f92b22970a78b668d1260d752adb2f1fa744694b8c9b89f556332fd34a32a; output-bytes=11162; shell=/bin/sh; cwd=/home/user/ViciDesign; path=15dfe74d6c24/16 entries

## Review and delivery

- [x] G21: the reviews ran and what they found is fixed or listed: impeccable audit and critique, accessibility review (WCAG 2.2 AA, keyboard only, reduced motion, 320 px), steve-jobs-design-review, humanizer, code-review, verification-before-completion
  EVIDENCE: 9 December 2026, first on the scrolling deck: impeccable detect found 0 anti-patterns on the deck (2 on the page come from the docs shell, kept); accessibility found the first Tab skipping the skip link and a focus ring cut at the window's top (fixed); code-review's eight findings fixed in 966e7f1; humanizer found no tells. Then on the slides (8a0480e to cccb8a0): accessibility, keyboard alone and reduced motion: hidden slides inert, a focused control and a field keep their keys, a live region names each slide, under reduced motion no slide, build or highlighter moves (all now in check-deck); 320 px and 375 px have no sideways scroll. Cold look at 1280 × 720 and print: three slides overflowed the stage (tightened), a key landed a slide 80 px low under Vici's scroll padding (fixed), turning cards printed on top of each other (printed one under the other, now checked). code-review of the deck script: no defect; T, V and F act with a control focused, by design, since no control uses those keys. humanizer on the guide and the deck: one weak "simply" left, no other tells. Verification: gate-check --approve --reverify, 18 of 18 runnable gates pass.

- [x] G22: screenshots of the page and of every deck page at 1920 × 1080, 1280 × 720 and 375 px in both themes, and the deck's PDF, are attached to the pull request
  EVIDENCE: Slides: all 12 at 1920 × 1080 and 1280 × 720 in light and dark (48 shots); at 375 px the deck is in its read view, both themes at full length (2 shots holding all 12 slides); the guide page at 1280 × 720 in both themes and at 375 px; the 12 PDF sheets. All on the private artifact https://claude.ai/artifact/GEhXW7sZwsyQw4WKmQWGkq, linked from the pull request; the PDF in the project files (presentations/final/vici-deck.pdf). Screenshots are kept out of the repository.

- [x] G23: a pull request from claude/project-thread-2h67ns lists what changed, these gate counts, baseline and final check results, the skills used and their findings, the proposed later components, the "For Vici" list and what needs syncing after the merge; it is not merged
  EVIDENCE: https://github.com/VictorPflueger/ViciDesign/pull/70, body rewritten for the slides on 9 December 2026: what changed, these gate counts, baseline and final checks, skills and findings, later components, For Vici and after the merge; assigned to Victor, not merged.
