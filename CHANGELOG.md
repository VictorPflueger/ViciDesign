# Changelog

All notable changes to Vici are listed here. Versions follow [Semantic Versioning](https://semver.org/):
breaking changes to class names or token names bump the major version.

## Unreleased

### Added

- Deliver it (`start/presentations.html#deliver`) and `scripts/deck-files.mjs`: a presentation is always delivered as
  two files, the deck as one HTML file and its PDF handout. The script writes both from a deck beside its `vici/`
  folder: the HTML file with Vici's stylesheet, fonts, scripts and images inside it, so it opens from a download or an
  attachment with no folder beside it, and the PDF printed from it in the light theme, one A4 landscape sheet a
  slide. It fails when the sheets and the slides differ, and runs on the deck starter in `npm run check:render`. The
  vici skill says the same after its page check. From Victor, 9 December 2026.
- Build a presentation (`start/presentations.html`, after Build a prototype): how a presentation is built with Vici,
  one page that a presenter shows one slide at a time, that people read as a page and that prints as a handout. It
  sets out when a deck is a presentation, a showcase, a report or a prototype; its two views (slides on a 16:9 stage
  from 1280 × 720 px up, sized by the root so text stays crisp, and a read view below that, with `?view=read`, under a
  200 % zoom and without the script); its anatomy (a title on the merlot ground, slides of one claim and at most two
  numbered exhibits each, a close with the byline); nine registered layouts in `data-layout` and how much each holds;
  the keys (Right, Down, Page Down and Space forward, Left, Up, Page Up and Shift+Space back, Home and End, T for the
  contents, V for the view, F for full screen, a clicker's keys the same, a control's keys its own), builds marked
  `data-build`, the wheel and a swipe one step at a time; five interaction patterns, the turning card among them;
  motion that moves only when the presenter does; printing one A4 landscape sheet a slide in the light theme with
  every build in; sharing and a PDF left behind; words, and what makes a deck look generated; and how to start and
  check one.
- The deck starter (`starters/deck.html`), the fifth starter: Vici in twelve slides, a deck about Vici whose every
  figure is counted from the repository file its source line names, with one slide for each layout. On the stage a
  column of dots down the right edge shows where the talk is: the slides shown filled, the current one larger, the
  ones to come open, each a link to its slide. Its layout CSS and its script stay in the page, as the landing keeps
  its layout. Copy it from the starters, or the vici skill copies `references/starter-deck.html`.
- `scripts/check-deck.mjs`, in `npm run check:render`: the view by window and address, each key one build or one slide
  with the others hidden and inert, the dots marking it, a focused control's keys its own, the contents, a burst of
  wheel turns one step, the fragment, nothing changing in 30 s without input, reduced motion, the read view's keys and
  scroll, printing one sheet a slide with every build in, and every slide fitting the stage from 1280 × 720 to
  1920 × 1080; it catches eleven planted mistakes first.

### Changed

- The vici skill names a presentation in "Name the surface first" (the deck starter, no guide, no key figures) and
  checks it with `--website`; the project instructions send decks to the deck starter and Build a presentation instead
  of frontend-slides and ui-ux-pro-max:slides, which bring a look of their own.
- Four starters are five on the home page, Starters, Getting started, `DESIGN.md`'s Terms, the skill and llms.txt.
  The home page's starters exhibit says "No guide" for the landing and the deck.

### Rules from the prototypes' reviews

- From Sovereignty Assessment 2.2.0: a key figure's name means one thing to a stranger (How it works guide, Key
  figures; prototype brief item 5). 2.1.0's rule that a key figure never contradicts the screen wasn't enough: a
  second review read "Weakest critical link: level 4 of 4" beside a block at 0 as a contradiction, because
  "critical" reads as "at risk". A figure now names the part it covers in words without an everyday second
  meaning, "Weakest essential block", and names those parts on its tile, "all 5 essential blocks at level 4". No
  check: whether a word has a second meaning takes reading.
- From Sovereignty Assessment 2.2.0: a what-if shows its arithmetic (How it works guide, Key figures; prototype
  brief item 5). The review asked how an action's "+8" was worked out with half of the six layers missing. A
  what-if now opens, on a click or Enter, from the change to every figure it moves (the block from 0 to 2, its
  layer from 0 to 25, the overall from 66.7 to 75) and says what the sum leaves out (three layers without
  evidence). No check: which figures a what-if moves only the prototype's own engine knows.
- From Sovereignty Assessment 2.2.0: an agent's open question says what its answer could change (prototype brief
  item 5). The prototype proposed "levers" that only filled in what no source named, and its review read them as
  findings. An open question now says what is unknown and how far the answer could move each key figure, best
  and worst ("Overall 92 → at most 100; it can't fall"); a gap is never proposed as a change, and approving the
  question asks someone to clarify it. No check: what an answer could change only the prototype's engine knows.
- From Sovereignty Assessment 2.2.0: an unknown never looks like a finding (Data visualisation, An unknown never
  looks like a finding; prototype brief item 5). A level that a missing maker set read "2" like an evidenced 2, and
  an essential block no source named counted as passed in a check that couldn't run on it. A value that missing
  information sets is now marked provisional in words and with `data-vc-provisional`, which gives a key figure's
  value a dashed rule and the legend a key of its own (the hexagon cell the lesson named went with 1.x's
  hexagons), and a part a check couldn't run on says "can't be checked". `provisionalProblems(html)`
  (`scripts/lib/provisional.mjs`) reports a provisional value without its word, a legend without its key and an
  unchecked part that reads as passed; `check-page.mjs` runs it, and `scripts/check-provisional.mjs` proves it on
  planted pages first.
- From Sovereignty Assessment 2.2.0: short forms are checked (Writing, Short forms and unfamiliar names; prototype
  brief, Check it). The writing rule existed and nothing enforced it: the prototype's screens carried about fifty
  short forms and names, SDK, DVDV and PKI among them, that the room couldn't expand. `shortFormProblems(html,
  glossary)` (`scripts/lib/shortforms.mjs`) reports a short form that isn't written out where it first appears, or
  that the prototype's glossary lacks; `check-page.mjs` runs it on every page, and `scripts/check-shortforms.mjs`
  proves it on planted pages first.
- From Sovereignty Assessment 2.2.0: two panels say what they are (How it works guide, Presenting step by step;
  prototype brief item 5). The review asked what the right-hand side of the screen showed. Where a screen pairs a
  stage with a story, each panel now carries a label of its own (`data-vc-panel`, `vc-panel-label`), and one
  sentence at the first step says once how they relate (`data-vc-relation`). `panelProblems(html)`
  (`scripts/lib/panels.mjs`) reports a panel without its label, two with the same one, and a relation said never or
  twice; `check-page.mjs` runs it where a page has panels, and `scripts/check-panels.mjs` proves it first.

### Changed

- Nothing moves on by itself (How it works guide, Presenting step by step; prototype brief item 5; the vici
  skill). No step, section, chapter or slide of a page built with Vici opens without a click, a key or a clicker:
  Play, Pause and Replay that walk the steps, autoplay, countdowns such as "Next in 10 s" and timers that press Next
  are banned, and the rules that described Play are gone. Rebate Hunter 8's "Playing. Next, step 2 … in 10 s" bar is
  the pattern: a visitor who looked away came back to another screen, and a presenter raced the page while talking.
  `--vc-step-fill` now shows only how far the agent's work on a step has got.
- `autoAdvanceProblems()` (`scripts/lib/advance.mjs`) reports such a walk: a Play or Pause button, the pause icon,
  "Playing" in the bar, a countdown to the next step and code named for autoplay or auto-advance. The vici skill's
  `check-page.mjs` runs it on every page and its own scripts, and `scripts/check-advance.mjs` proves it on planted
  walks and clean controls, then holds the starters and the guide page to it.
- Victor's marks drawn for 2.0: Vertex's nodes are squares instead of hexagons, its arms run at exactly 60° and
  stop a gap short of each node, with a wider gap under the rose goal. A small cut (`vertex/small-*.svg`) with
  solid nodes takes over under 48 px and draws the band's inline mark; the app icon and favicon sit on a square
  merlot tile. The wordmarks are Source Serif 4 outlines with square dots instead of Bricolage Grotesque with
  hexagon dots, and the VP monogram (`monogram/*.svg`) replaces the five hexagon options. Vertex in hexagons
  moves to `archive/vertex-hex/`. `scripts/check-logo.mjs` fails on any edge off the square-and-60° lattice.
- The logo set measured against modern logo standards (`history/logo/AUDIT.md`) and completed: a stacked lockup,
  one-colour black and white versions of every mark, reversed versions thinned against irradiation, the app icon
  inside the maskable safe zone, a larger full stop on the monogram tile, and `assets/brand/icons/` with
  `favicon.ico`, the Apple touch icon, manifest icons and PNG lockups for email and Office, which the docs link.
  The Logo page's minimum sizes and grounds follow the tests.

### Fixed (review of 2.0, 7 December 2026)

- The home page shows how to get Vici: Get Vici comes first, with the clone and copy commands and the latest
  release's ZIP, and the lede points there. Its lede keeps to about 72 characters a line.
- A bars exhibit whose track is narrow keeps only its first and last tick numbers, so the numbers never run
  into each other (the app starter's Exhibit 3.1 at 1200 px showed `10,00020,00030,000`).
- The app starter: an invoice's lane in Exhibit 3.2 stays on one line on a laptop.
- The landing starter: the cover's claim takes the type ramp's 6xl (62 px at most, near the brief's 58 px),
  and the close's LinkedIn and GitHub are outlined, so on a phone every row of actions starts on one edge.
- Accessibility: the Navigation page's examples have names of their own beside the docs' navigation, and the
  Layout page's diagram can be reached and scrolled by keyboard where it scrolls on a phone.

## 2.0.0 (4 December 2026)

Vici rebuilt from the ground up as a consulting exhibit: white paper, merlot `#250010` as ink and as the band,
warm greys for everything else and one rose highlighter on the point; Source Serif 4, Source Sans 3 and Source
Code Pro; square corners and hairline rules. Every component, the docs and the four starters follow the new
rules, and 2.0 keeps 526 of 1.x's 603 classes. To move a page from 1.x, follow
[Move from 1.x](start/migration.html): replace its `vici/` folder, then the 1.x names its checks find.

### Breaking changes

- 74 classes are removed and the three icon classes renamed: the hexagon parts (`vc-hex`, `vc-hex-ring`,
  `vc-hex-img`, `vc-capsule`, `vc-cell`, `vc-honeycomb`, `vc-bg-honeycomb`, `vc-tile`, `vc-rounded`),
  `vc-progress-hex`, `vc-tint-*`, `vc-shadow-sm` and `vc-shadow-md`, the pastel modifiers of tags, avatars,
  cells and tiles, `vc-card--elevated`, `vc-card--tinted`, `vc-divider--hex` and `vc-skeleton--hex`.
  [Move from 1.x](start/migration.html#classes) gives each its replacement.
- 57 custom properties are renamed. The status ramps `--vc-coral-*`, `--vc-honey-*`, `--vc-sage-*` and
  `--vc-fjord-*` become `--vc-red-*`, `--vc-amber-*`, `--vc-green-*` and `--vc-blue-*`, the feature tone becomes
  the info tone (`--vc-feature-bg` is `--vc-info-bg`), `--vc-font-size-2xs` becomes `--vc-font-size-xs` and
  `--vc-ease-bounce` becomes `--vc-ease-standard`.
- 63 custom properties and 11 knobs are removed: the ramps `--vc-apricot-*`, `--vc-teal-*` and `--vc-lilac-*`,
  `--vc-accent-soft` and `--vc-night-accent`, whose rose 2.0 keeps for the point, each replaced by the role for what
  it did, the series `--vc-data-7` and `--vc-data-8` with the pastel series, the hexagon, cell and honeycomb sizes,
  `--vc-shadow-sm` and `--vc-shadow-md`, `--vc-spin` and `--vc-tracking-caps`. 2.0.0 ships no alias for a
  renamed or removed name; [Move from 1.x](start/migration.html#custom-properties) lists them all.
- The icons `hexagon`, `honeycomb` and `globe-hex` are redrawn as `square`, `grid` and `globe`, and their
  classes, custom properties and sprite ids take the new names. Every icon is drawn on the 24 px grid in one
  1.6 stroke with flat ends, and none is round.
- Source Serif 4, Source Sans 3 and Source Code Pro replace Bricolage Grotesque, Inter and JetBrains Mono, and
  Vici Mask is gone; the font tokens keep their names.
- Charts have six categorical series instead of eight and start grey, with one point in its own colour; past
  six, a table or small multiples.
- A How it works guide's markup comes before the byline, and a chapter's lead is one or two sentences;
  `guideProblems()` fails a guide that breaks either rule.

### Added

- The parts of an exhibit, on [Exhibits](components/exhibits.html): the claim (`vc-claim`) with its figure
  under the highlighter (`vc-mark`), key figures in a row (`vc-figures`), the numbered exhibit with its source
  line (`vc-exhibit`, `vc-exhibit__no`, `vc-exhibit__source`), bars in HTML (`vc-bars`) and the decision bar
  (`vc-turn`).
- The merlot band (`vc-band`, also the look of `vc-header`) with the run's steps as its tracker, and the screen
  layout `vc-screen`, which keeps the band, the decision bar and the byline in view at 1280 × 720 while the
  exhibits scroll.
- `Vici.figure(el, text, options)` sets a key figure and draws the highlighter across it, at once under
  reduced motion. With scripting off, a How it works guide stands in the page where its markup sits.
- The docs: search on every page (`/`), [Classes A–Z](components/classes.html), a 404 page, this changelog as a
  page, code first on every component page, the migration guide, and `llms.txt` for agents.
- The vici plugin for Claude: add this repository as a marketplace and every chat knows Vici, through one skill
  whose references the build writes from the docs. [Integrations](start/integrations.html) says how.
- `DESIGN.md`, Vici's design contract, with its sidecar `.impeccable/design.json`; `node scripts/build.mjs
  --check` holds its colours to the tokens. diagram-design's `vici` profile is in
  `integrations/diagram-design/vici.md`.
- New checks: `check-shape` in place of `check-hex` (square corners, no soft gradient, blur or glow),
  `check-craft`, `check-icons`, `check-profile`, `check-exhibit`, `check-trunk`, `check-starter-copy` and
  `check-starter-fit`, the 13 px text floor in `check-render`, and the move from 1.x in `check-docs`.

### Changed

- Every component is redrawn: square buttons with the primary in ink, fields with hairline borders, ruled
  cards, callouts and alerts ruled in their status colour, tabs and the side navigation marked in rose,
  tooltips without a pointer, and one shadow, for what floats over the page. Only the radio dot, the switch's
  knob, the spinner and the ring's orbit are round.
- The prototypes' parts keep their rules in the new look. The guide opens under the merlot band and marks the
  chapter on show, the framework view is ruled cells, the ring a hairline orbit with six stations, the risk
  matrix's markers numbered squares, and the report prints as a deck on A4 landscape with numbered exhibits
  and their sources.
- The starters are rebuilt: the app is a prototype screen of a synthetic freight audit, the dashboard a demo of
  four exhibits, the blank a band, a claim and an empty exhibit under a strict security policy, and the landing
  a cover beside Exhibit 1 of the work on Victor's site.
- The docs are rebuilt in their four sections. Guidelines gains Form, which takes over Hexagon geometry and
  Elevation and surfaces, whose addresses lead there, and Data visualisation becomes Exhibits and charts.
- The Power BI, Streamlit, Python and Tailwind exports are regenerated: grey with one point by default, ink and
  paper, the six series and Vici's faces where the tool can use them.
- `check-tokens`, `check-fonts`, `check-render`, `check-callout`, `check-docs`, `check-guide` and
  `check-integrations` follow the new rules, and none of them is weakened.

### Rules from the prototypes' reviews

Rules learned from reviews of Victor's prototypes after 1.0.0. They reached 1.x pages through copies of main
and are released here: 2.0 keeps each with its check, in the new look. The honeycomb two of them mention went
with the hexagons.

- From Sovereignty Assessment 2.1.0: in a simulation the cost tile's label says what its figure is (How it works
  guide, Key figures; Build a prototype, Key figures; prototype brief item 3). Three cold reads of the
  prototype, in English and German, took "Session cost ≈ €0.62 for a live run" for money spent at first glance,
  though each answered that the replay was free once it read the note. The label now reads "A live run would
  cost" over the estimate, with "this replay: €0" under it, and a live run shows its measured cost under
  "Session cost", the figure's name; the example on Build a prototype follows it. `keyFigureProblems(html)`
  checks the same words as before.
- From Sovereignty Assessment 2.1.0: two scales on one screen meet once, in words (Data visualisation, Rules;
  prototype brief item 3). The score step showed levels from 0 to 4 beside layer scores from 0 to 100, and how
  one became the other was written only in the README and the guide, so the reviewer read the 4 and the 100 as
  two verdicts. Where two scales show together, one line at the size of the text around them now says how one
  becomes the other. No check: whether two numbers on a page are scales of one thing takes reading.
- From Sovereignty Assessment 2.1.0: nothing the story needs lives only in a hover or a tooltip (Overlays,
  Tooltip; Writing, Short forms). It builds on Duty Radar's "hover only adds": in the review, what a
  level and a critical block meant stood in small type and behind hover, and the reviewer found neither. A
  tooltip now hangs on a control or on an element that takes the focus, so a keyboard brings it up as well as
  a pointer, and what the story needs stands in a key at the story's size, with a figure's make-up one click or
  Enter away. `writingProblems(html)` reports a tooltip (role="tooltip") described from an element that takes
  no focus, and `scripts/check-docs.mjs` plants one in its self-test beside a focusable tag and an icon button
  that pass.
- From Sovereignty Assessment 2.1.0: session cost in a simulation never reads as money spent (How it works
  guide, Key figures; Build a prototype, Key figures; prototype brief item 3). After a replay the reviewer
  thought he had spent the €0.52 the tile showed as "estimated". The value now says what a live run would
  cost, "≈ €0.52 for a live run", and the note that the replay is free, "this replay: €0"; the example on Build
  a prototype follows it. `keyFigureProblems(html)` reports a cost figure that is an estimate without naming a
  live run and the replay's €0, and `scripts/check-guide.mjs` plants the old example in its self-test.
- From Sovereignty Assessment 2.1.0: a key figure never contradicts the screen (How it works guide, Key
  figures; Data display, Stat card). The weakest critical link counts only the blocks a service can't run
  without, so a tile read level 4 of 4 while the stage showed a block at 0, and the review stopped
  there. A figure that covers part of the data on purpose now names that part in `data-vc-part` and says in a
  `vc-stat__also` line under its value what lies lower outside it. `keyFigureProblems(html)` from
  `scripts/lib/guide.mjs`, which `guideProblems(html)` runs too, reports such a tile without the line, and
  `scripts/check-guide.mjs` plants one in its self-test. The prototype brief's item 3 says so.
- From Duty Radar 2.2.0: a count opens what it counts (Data display). A number that stands for a set of things
  on the screen, such as 745 duties or 48 clusters, is a button that opens that set beside the content, by
  click, Enter or Space, and gives the focus back when Esc closes it; a figure that isn't a set opens where it
  comes from. `.vc-count` sets a count in a sentence, and `button.vc-stat` makes a stat card the button.
  `countProblems(html)` from `scripts/lib/counts.mjs` reports a count that isn't a button, holds no number or
  opens nothing on the page; `scripts/check-counts.mjs` runs it over every page and starter, and
  `scripts/check-dialog-render.mjs` opens the Data page's count with Enter, compares its number with what its
  list holds and closes it with Esc. The prototype brief and its page list the check.
- From Duty Radar 2.2.0: hover only adds. Short forms and unfamiliar names in the Writing guideline offered the
  short form on hover as an equal choice and took Duty Radar's law map as its example, but a projector and a
  touch screen show no hover, and a visitor who doesn't know to point never finds it. The rule now asks for
  the name in words on the element, with the law map's names in words as the example; a citation keeps its
  short form on the screen, and a tooltip's text also stands on the screen or in the control's name.
  `writingProblems(html)` reports a `title` on anything that isn't a control, so the palette strips on the
  Data visualisation page no longer keep their values on hover: the Tokens page lists them.
- From Duty Radar 2.2.0: every number carries its unit, on the element or in a legend in words (Writing,
  Numbers and units). A bare count beside a name leaves the room to guess what it counts. No check: whether a
  heading or a legend names a number's unit takes reading.
- From Prototype Ideator 1.0.0: a honeycomb keeps its columns on paper. A print dialog reports A4's page area
  to the media queries, 178 mm or 673 px between a report's margins, so the phone rule below 768 px took over
  a printed comb: a report's cover of five ideas in a row printed in two columns of phone-sized cells. The
  phone rule now applies to screens only, and the hexagon guideline says so. `scripts/check-render.mjs` prints
  every page with a honeycomb at 673 px and fails when a comb lays out other columns than on a wide screen.
- From Business Model Canvas Challenger 1.0.0: `.vc-framework__area--compact` shows the first line of each closed
  item in one area alone, as `.vc-framework--compact` does for the whole framework. A canvas block short of
  room at 1920 × 1080 hid its items one by one while its neighbours showed theirs in full; it can now show
  more of them, each on its first line, before it hides any. The framework page says when to use which.
- From Business Model Canvas Challenger 1.0.0: the live-run dialog's acknowledgement takes 40 px each way,
  as every target at the default size does. In a wide dialog its text fits on one line, and the line was a
  20 px target: the label now reaches 0.625rem above and below its text and gives the space back, so the
  dialog keeps its height. A checkbox's tick and a radio's focus ring follow such a reach (`--_reach`).
  `scripts/check-targets.mjs` measures the acknowledgement with one line of text and catches it without its
  reach.
- From Prototype Ideator 0.4.0: a honeycomb's first column starts at the comb's edge. As a list it kept the
  base style's 1.4em indent, so a comb sat 22 px right of where its box began and a comb sized to its box ran
  past it. `.vc-honeycomb` now drops the indent, and the hexagon guideline says when an odd number of columns
  works: in a single row, where every second cell is every second column, but not over two rows, where a cell
  of the second row lands on one of the first. `scripts/check-render.mjs` fails when a honeycomb's first column
  starts indented or two of its cells overlap.
- From PESTEL Challenger 1.0.0: every target takes at least 40 px each way at the default size, as Layout's
  Density sets for controls. A segmented option was a 32 px target inside its 40 px control: its radio now
  reaches into the control's padding, which grows from 3 to 4 px, so the control stands 42 px tall. A
  switch's label was 24 px and a slider 28 px: each now reaches above and below to 40 px and gives the extra
  space back, so no layout moves. The summary that opens the numbers behind a risk matrix or a horizon strip
  was a 21 px line and reaches 40 px the same way. `scripts/check-targets.mjs`, part of the render checks,
  measures them on the Actions, Forms, Data and Overlays pages in both schemes, and catches the controls
  without their reach.
- From SWOT Challenger 1.0.0: a report printed from the dark theme with its background graphics on sat in a
  black frame. The page's margins print in the canvas colour of the root's colour scheme, which stayed dark. In
  print the root of a page with a report now takes the light scheme. `scripts/check-report-print.mjs` fails when
  the root keeps the dark scheme in print, with the system in dark mode or with `data-theme="dark"`.
- From PESTEL Challenger 1.0.0: in the dark theme a report's sheets lie on the page's own background. As a
  theme island the report painted the light canvas behind them, so a light slab framed the white sheets on a
  dark page. `.vc-report` now paints no background; the sheets keep theirs. `scripts/check-report-print.mjs`
  fails when the report paints anything behind its sheets in the dark theme.
- From SWOT Challenger 1.0.0: the live-run dialog fits every window from 1280 × 720 to 1920 × 1080. Its short-window
  rule stopped at 760 px of height, so from 761 to about 860 px the dialog fell back to a dialog's 85 % of the
  window: at 1366 × 768 the body scrolled by 63 px and the estimate slid under the footer. The rule now holds up to
  880 px, above which 85 % holds every part. `scripts/check-live-fit.mjs` opens the demo at 1280 × 720, 1366 × 768,
  1440 × 900 and 1920 × 1080 in both schemes, and at every height from 720 to 1080 px in steps of 20 px with 761
  and 881 px, where the spacing changes.
- From PESTEL Challenger 1.0.0: reduced motion stills a dialog's backdrop too. Its fade escaped the rule,
  which shortened the animations of elements and their `::before` and `::after` only, so a method dialog still
  faded in its backdrop for a fifth of a second. And a dialog's body that holds only text and scrolls, which
  Chromium makes focusable, showed only the top edge of its focus ring: the dialog cut off the rest, drawn
  outside the body. The ring of `.vc-dialog__body`, `.vc-guide__rail` and `.vc-guide__chapters` now sits just
  inside their edge. `scripts/check-dialog-render.mjs`, part of the render checks, opens the demo dialog with
  reduced motion and fails when anything moves (without reduced motion its entrance must be seen moving), and
  Tabs into a dialog whose body holds only text and fails when the ring doesn't show along the body's side (a
  ring moved back outside the edge must be caught).
- From PESTEL Challenger 0.4.0: the report, the document a run ends in (`components/report.html`). `.vc-report`
  is a column of pages, a cover first, that read as light sheets on screen in either theme and print on A4,
  each page from a new sheet. The prototype's footer stands on every page: "Created with" the tool and its
  address at the bottom left, "Built by Victor Pflüger · page 2 of 5" at the bottom right, and an optional
  notice at the top, such as a run that stopped at its budget cap. They print in the page's margin boxes,
  with the words from the report's own attributes, so one stylesheet serves both languages; Firefox and
  Safari, which have no margin boxes, print the report's fixed footer instead. `Vici.report.print(report)`,
  or a button with `data-vc-report-print`, prints the report alone through a copy at the end of `body`;
  `Vici.report.prepare(report)` makes that copy for Ctrl+P and marks it for Chromium 131 to 147, which print
  margin boxes but cannot say so to `@supports at-rule()`; `Vici.report.html(report)` returns the report as an
  HTML file of its own, with the title as its h1, its pictures as data, the style rules that reach it, no
  script and a policy that loads nothing; report headings look the same at any level. `reportProblems(html)` in `scripts/lib/report.mjs` checks a report's structure, proved on
  planted mistakes by `scripts/check-report.mjs`. `scripts/check-report-print.mjs`, part of the render checks,
  prints the example in Chromium, reads the PDF with `scripts/lib/pdf.mjs` and fails when a page lacks the
  footer, its page number or the notice, prints the footer twice, or when the file asks for anything or loses
  the report's look.
- From Prototype Ideator 0.3.0: the live-run dialog fits 1280 × 720. Below 760 px of height it took at most a
  dialog's 85 % of the window, so with research and Advanced the body scrolled by 64 px and the estimate slid
  under the footer: a person saw the start button but not what the run would cost. It now takes up to 94 % and
  its parts sit 8 px apart, so every part shows until a warning appears; then the body scrolls and the footer
  stays. `scripts/check-live-fit.mjs`, part of the render checks, opens the demo at 1280 × 720 and 1920 × 1080
  with no warning and fails when the body has to scroll or the box, the estimate or the start button is out of
  view, with a self-test that shows the warning.
- From Prototype Ideator 0.3.0: a callout's actions keep to its ink as well. The callout already set its text and
  surface tokens, but a button, a link and a secondary button still took the page theme's accent: in the dark
  theme a secondary button put the callout's dark ink on the night's dark accent, at 1.4:1, and a link turned
  pale pink on the pastel, at 1.2:1. Inside a callout a button now keeps the light theme's merlot, a link the
  light theme's accent text, and a secondary button and its hover mix the callout's ink into its tone.
  `scripts/check-callout.mjs` also measures a secondary button's and a button's text on their fills, a link on
  the callout and a button's edge against the pastel, in every tone and theme.
- From Prototype Ideator 0.3.0: tables set tabular figures in number cells only. `.vc-table` and the classless
  table set them on every cell, and Inter's tabular figures also give the hyphen a figure's width, so a text cell
  read "person - days". Number cells, marked `.vc-num` or `data-type="number"`, keep them, in the classless table
  too; a number column without either mark now sets proportional figures. `scripts/check-figures.mjs`, part of
  the render checks, fails when a text cell sets a hyphenated word wider than a paragraph does, or when a number
  cell's figures differ in width.
- From Prototype Ideator 0.3.0: a callout gives its content every text and surface token in its own ink. It
  stays pastel in both themes, but `--vc-text-subtle`, `--vc-on-accent-soft`, `--vc-bg`, `--vc-bg-subtle`,
  `--vc-surface-raised`, `--vc-surface-hover` and `--vc-border-strong` still followed the page theme, so in the
  dark theme a note in subtle text, a hint in `--vc-on-accent-soft` or a box on `--vc-bg-subtle` turned pale on
  the pastel and vanished, at 1:1 to 1.6:1. `scripts/check-callout.mjs`, part of the render checks, puts a probe
  into a callout of every tone in the light theme and in both ways of setting the dark one, and fails when a text
  token falls below the ratio the token check asks for on the page.
- From SWOT Challenger 0.3.0: the live-run dialog, on the Overlays page. `.vc-live` is the dialog where a person
  hands a prototype their own API key and starts a live run, with its parts in a fixed order: the key, the setting,
  research and Advanced where a prototype has them, the budget cap, the acknowledgement, the estimate, and the start
  button in the footer with "You are interacting with an AI system" beside it. The key field sits in no form,
  carries `autocomplete="off"`, `spellcheck="false"`, `data-1p-ignore` and `data-lpignore="true"`, has a show
  button and a note on where the key stays, and a held key shows masked with "Forget key". The box is unticked at
  every opening and the start button disabled until the page enables it. Where the page finds what is usually
  private, a warning lists it above the footer; it warns and does not block. The body scrolls and the footer
  doesn't, so the start button and the notice stay in view at 1280 × 720. `liveDialogProblems(html)` in
  `scripts/lib/live.mjs` checks the parts, their order and every rule, with a self-test of planted mistakes, and
  Build a prototype and the brief list it. A slider's `<output>` with `data-vc-currency="EUR"` now shows its value
  as money in the language of the page around it, such as "€0.50" or "0,50 €".
- From PESTEL Challenger 0.2.0: the risk matrix and the horizon strip keep one column as wide as the figure. The
  figure's single column used to grow to the width of its numbers table once "Show the numbers" opened, so the
  grid above it stretched, its markers moved and the figure ran over whatever stood beside it. The table now
  scrolls in its own wrap and the grid stays where it was. The render check opens every figure's numbers and
  fails when that makes a risk matrix or horizon strip wider than it was closed.
- From PESTEL Challenger 0.2.0: the segmented control's radios take square corners. Each radio lies unseen over its
  whole option, and the browser's own radio is round, so a check of rendered shapes found a round element the
  size of every option. They now draw no radio of their own and have square corners.
- From Business Model Canvas Challenger 0.2.0: risk-matrix markers sized by what an issue puts at stake.
  `.vc-risk__marker--sm` and `--lg` either side of the default give three steps the prototype draws from its own
  figures, such as thirds of the largest; the key names each size used in words and the table carries the figures, so
  a size never stands for a number on its own. `riskMatrixProblems(html)` fails a sized marker whose size the key
  leaves unnamed, and the Data display page shows the sizes.
- From PESTEL Challenger 0.2.0: the horizon strip, on Data display. When the issues of a risk matrix arrive, in
  lanes for spans of time from left to right, such as now, in one to three years and later. Each lane names its
  span in words, an empty lane says so, and the issues sit in it as the risk matrix's own numbered markers, each
  an image named in words with its number, so the room follows one issue across both views. An arrow under the
  lanes shows which way time runs, and the numbers sit in a table one click away. It is one compact row that fits
  under a matrix at 1280 × 720. `horizonProblems(html)` checks the name, the lanes, the empty lanes, every marker's
  words, an issue in one lane only, a key for sized markers and the table, with a self-test of planted mistakes.
- From Prototype Ideator 0.2.0: the drop zone, on the Forms page. `.vc-dropzone` is the `<label>` of a real file
  input that stays in the tab order but out of sight, so a click, the keyboard and a screen reader all open the file
  dialog; `accept` names the kinds of file, and `.vc-dropzone__notice` says what may be uploaded. Dragged files turn
  the dashed edge solid and the zone the soft accent. vici.js sends dropped and chosen files as one cancelable
  `vc:files` event and clears the input; a page that checks files calls `preventDefault()` and lists them, otherwise
  Vici lists each with its size and a remove button. While a zone is on the page, a file dropped beside it is caught
  instead of opened, which would leave the page. Each file row has its name, kind and size, tags and a remove button
  that names it; `data-state="refused"` or `"warning"` adds the reason in words. `dropzoneProblems(html)` checks the
  input, its label, the notice, the list and every file, with a self-test of planted mistakes.
- From PESTEL Challenger 0.2.0: the ring, on the Framework view page. `.vc-ring` puts a subject in the centre and the
  six areas of a framework around it as flat-top hexagons, clockwise from the top, such as a company and the six
  dimensions of PESTEL. The order of the markup is the layout, so a strict security policy needs no style attribute.
  A cell takes an area's states with the same marks and words: under pressure (coral face, wide coral edge, the
  warning mark), on watch (honey, the eye) or addressed (sage, the check), in `.vc-ring__state`. Button cells select
  the area a list beside the ring shows, with `aria-pressed` and the accent edge, and focus draws a ring outside the
  cell. Forced colours repaint the edges and faces in system colours. `ringProblems(html)` checks the name, the
  order, the six names and every state's mark and word, with a self-test of planted mistakes.
- From Business Model Canvas Challenger 0.2.0: block states on the framework view. A whole area can be under pressure
  (coral edge, the warning mark and its issues in words, such as "2 issues · high"), on watch (honey edge, the eye and
  "1 issue · low") or addressed by a chosen answer (sage edge, the check and a word such as "Adapted"), and
  `data-source="ai"` says the AI completed it. Each state is a tag with a mark and a word in `.vc-framework__states`
  under the title, so it never rests on colour alone. Items gain a removed state (the minus mark, struck through,
  "Removed"), and an item a chosen answer rewords keeps its old text struck through above the new. `frameworkProblems(html)`
  checks the block states and removed items, and the Framework view page shows them.
- From SWOT Challenger 0.2.0: the risk matrix, on Data display. Five by five, impact up and likelihood across,
  each cell in its band (low 1 to 4, medium 5 to 9, high 10 to 15, critical 16 to 25) in the status colours, with
  its score in the corner and the bands named in a key, so nothing rests on colour alone. Issues are numbered
  hexagon markers in their cells, what is left after an answer a hollow marker, `aria-current` lights one, and the
  numbers sit in a table one click away. The grid places everything in the order of the markup, so it needs no
  style attribute under a strict policy. `scripts/lib/risk.mjs` gives prototypes `riskMatrixProblems(html)` and
  `band(score)`, and `npm run check` runs them with a self-test on the page.
- From SWOT Challenger 0.2.0: the framework view, a new component page. A strategy framework's areas (a SWOT's
  four fields, a PESTEL's six factors, a canvas's nine blocks) sit in `.vc-framework`, and every item is a `details`
  element whose state carries a mark and a word: entered, written by the AI (lilac, "AI"), added by the challenge
  (lilac, "Added"), challenged (coral edge, the fault in words) and addressed (sage, "Addressed"). `aria-current`
  points at the items a card elsewhere concerns, `.vc-framework--compact` shows first lines only, and a legend names
  every mark. `scripts/lib/framework.mjs` gives prototypes `frameworkProblems(html)`, and `npm run check` runs it with
  a self-test on the page. Build a prototype and the brief list the check.
- From PESTEL Challenger 0.1.0: the blank starter runs under a strict security policy. It carries a content
  security policy that lets in only the site's own scripts and styles, and has no inline script or style, so a
  prototype built on it runs under the same policy unchanged. `dist/vici-theme.js` applies the remembered theme before
  the first paint without an inline line, and `data-vc-theme-default="light"` on `<html>` sets the theme before anyone
  has chosen. `scripts/lib/policy.mjs` gives prototypes `policyProblems(html)`, and `npm run check` holds the blank
  starter to it. Getting started, Theming, Starters, Build a prototype and the brief say so. The app, dashboard and
  landing starters still inline their theme line and a few styles.
- From PESTEL Challenger 0.1.0: Nothing is kept, on Build a prototype. A prototype holds an API key, what a person
  enters or uploads and what its agents make in memory only: never in local or session storage, IndexedDB, the
  Cache API or a cookie, a URL, a log or an export. Only `vc-theme`, `<prefix>.lang` and the guide's `vc-guide:` note
  may persist, and a result leaves as a download the person starts. A live demo holds a test value in a variable and
  forgets it on reload. `scripts/lib/storage.mjs` gives prototypes `storageProblems()` for their scripts and
  `storedKeyProblems()` for what a run leaves behind; `npm run check` holds Vici's own scripts to the rule. The brief
  and the table of checks say so.
- From Duty Radar 2.1.0: Short forms and unfamiliar names in the Writing guideline. A short form the room can't
  expand (BStatG, MiLoAufzV) never carries a screen: the name in words, or the figure first and the short form on
  hover and for screen readers. A citation keeps its short form beside the name in words; a name the room has never
  heard (PflichtenLichten) says what it is where it first appears; a reason code reads as its words. The docs check
  requires the section, and the brief and Build a prototype point to it; the partner review puts any word you would
  have to look up on the fix list. Presenting step by step: once the person has decided, the step's title states the
  result.
- From Repack Pilot 0.7.0: where the story runs on between two steps, as its night does from one clock time to the
  next, Play counts that stretch in the step's reading time. It holds the step's moment for at least four seconds,
  plays on to the next step and opens it, so the walk keeps one pace and stops only where a person acts. The bar that
  asks says what pressing its action changes, in the visitor's words: “Confirm the agent's entry and the world model
  knows this barcode from now on”, where the button alone says “Confirm entry”. The guide page and the brief say so,
  and Build a prototype no longer names Repack Pilot for a Customer view and a Full view it dropped in 0.6.0.
- From Navigator 2.1.1: the bar under the story never covers what it asks about, so at a decision every option, doing
  nothing included, shows in full above it at 1280 × 720. Where the run starts by itself when the guide closes, the
  button for a live run says so, such as “Run it live”, and stands after the steps with the AI notice beside it, since
  a Start button before the steps invites a visitor to start what is already running. The guide page, Build a
  prototype and the brief say so.
- From the Sovereignty Assessment 2.0.0: Play holds until the story is over, on the last step too, so a decision that
  brings the next one (a lever, then its draft) keeps it playing; the talk track says a figure as its tile does, with
  the part of the data it rests on (“77 on 5 of 6 layers”). Numbers and units in the Writing guideline: a figure on part
  of the data, or with a side the sources leave open, says so in words, never with a question mark after the number.
- Presenting step by step (from Rebate Hunter 8.0.0): once the person has done the last step's action, Play ends at
  once and its button offers Replay, as the bar under the story does, rather than showing Pause beside a bar that says
  Done. A clock from detection to decision says when it has stopped (“stopped at your decision”), since “until your
  decision” reads as a countdown.
- Key figures answer first: before anything runs, they show what the case puts at stake rather than a row of zeros,
  and each is named for what it shows on the first screen (the Data Quality Agent's “At stake a year”). The brief,
  Build a prototype and the guide page say so. A first screen that waits for the person to start the run is their
  turn: its “Your turn” bar holds the start button, and Play starts with it. `vc-attention` starts at once wherever
  the page waits for the person, and after a few quiet seconds on a step that Play has paused. The guide page's
  example of a figure span now uses `data-fig`, as its text does.
- Names, not record ids (from Rebate Hunter 8.0.0): a prototype's screen shows names, places and words, never the ids
  its data gives a record (vendor 10003, RA-CISCO, CC-1000), and one module turns ids into words, the agent's text and
  drafts included. The Writing guideline sets it out with a do and a don't, the prototype brief and the page structure
  point to it, and `recordIdProblems(text, ids)` in `scripts/lib/ids.mjs` lists every id of a prototype's data that
  still reaches a screen. `scripts/check-ids.mjs` proves it on planted ids and runs with `npm run check`.
- Key figures: a figure computed from part of the data says so in its value, such as “77 on 5 of 6 layers”, and a
  figure that needs all the data shows “…” until it is in (the Sovereignty Assessment). The brief, Build a prototype
  and the guide page say so. The guide page now names the figure spans of the presenting chapter `data-fig`, as the
  Price Variance Agent, Navigator and Duty Radar write them.
- Presenting step by step: where every step shows at once, Play walks the steps at reading pace and stops wherever a
  person acts, with a merlot “Your turn” callout above the action (the Price Variance Agent). `.vc-attention` draws the
  eye to the one primary action: a merlot ring pulses out three times, then rests as a soft frame until it is pressed;
  reduced motion keeps only the frame. `--vc-step-fill` (0 to 1) on a `vc-step` fills its rail towards the next step.
  The guide page has a demo of the turn, Motion lists Attention as a pattern, and the stepper demo shows a filling rail.
- How it works guide: a page in two languages may carry one guide per language. `guideProblems` accepts it when each
  guide says its language in `lang`, no two share one, and each is titled in its language, has its own header button
  and gives every key figure its row in its How it works chapter under the name in its language (`data-vc-kpi-de`
  beside `data-vc-kpi`). The guide page shows the pattern under Two languages, with the script that keeps the guide to
  once per tab across both languages, and says where `vici.js` notes that a guide has opened. The self-test plants five
  two-language mistakes and accepts the app starter with a German guide added.

## 1.0.0 (23 October 2026)

First release.

- Tokens: OKLCH colour ramps anchored on merlot `#250010` (merlot, coral, apricot, honey, sage, teal, fjord, lilac,
  linen neutrals, night surfaces), semantic light and dark themes, chart palettes, type scale, spacing, radii,
  hexagon cell sizes, shadows, motion, z-index, breakpoints.
- Hexagon shape system: flat-top cells, hex capsules, even-odd rings and hexagonal focus rings. Icon cells come in the
  status tones and in the pastel families, to match the tags and tiles of a category.
- More than forty components across actions, forms, content, navigation, feedback, overlays and data display. Avatars
  take any height through `--vc-avatar-size`.
- 64 original icons with hexagons in place of circles.
- Documentation site with live demos, generated swatches, contrast and token tables.
- Logo: Vertex, with colour, dark and mono versions, lockups, app icon, favicon and the wordmark. Five monogram options
  (Ligature, Stem, Cell, Seal, Initials), each in colour, dark, mono and as an avatar tile. Facet and Honeycomb are
  archived.
- Profile links: a "Built by" byline with Victor's portrait in a hexagon and LinkedIn's [in] logo, profile links for
  footers and contact sections, a Streamlit byline helper, rules for other brands' logos (their unchanged files, black or
  white via `--vc-platform-mark` and `--vc-platform-mark-filter`), with LinkedIn's [in] logo and GitHub's Invertocat in
  `assets/marks/` and the portrait in `assets/brand/`. Link rules: `rel="author"` in bylines and `rel="me"` on the
  personal site, canonical profile addresses, the personal site at https://victorpflueger.github.io/VIP/index.html for
  the time being, and no links from a project to its own GitHub repository unless that is specifically required.
- Licence: MIT for code, tokens, icons and docs; Victor Pflüger's name, portrait, logo, monogram and wordmarks
  reserved; fonts under the SIL Open Font License. The docs show it in full under Start → Licence.
- Starters: app prototype, dashboard, personal landing page, blank page.
- Integrations: Streamlit, Power BI, Python (matplotlib/plotly), Tailwind CSS v4.
- Checks: contrast, colour-blind separation of chart colours, hexagon rule, fonts, links, logos, exports, build freshness.
- Accessibility: Windows contrast themes (forced colours, with hexagon outlines for cells, tiles and avatars), rem-based
  controls that grow with the reader's text size, a header, buttons and tags in clusters that wrap instead of overflowing
  at large text sizes,
  footer links of at least 32 px, reflow at 320 px, keyboard-scrollable tables and charts, tooltips in the top layer
  (also on every icon-only button of the starters and the docs header), toasts that work inside dialogs.
- Reading width: `--vc-container-prose` is 50ch, about 65 characters of Inter, inside the 55–75 the typography
  guideline asks for.
