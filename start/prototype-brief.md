# Brief: build a prototype with Vici

You are building a prototype, demo, challenge or showcase for Victor Pflüger with Vici, his design system: https://victorpflueger.github.io/ViciDesign/

A partner shows it to a customer who has never seen it, often on a projector and often without Victor in the room. This brief is the short form of https://victorpflueger.github.io/ViciDesign/start/prototypes.html. Where the two differ, the page is right.

## The reader

Build for the dumbest user possible: someone with no knowledge of the subject, no interest in it and no time. At every step they can say what the prototype is doing, what it is worth and which key figure just moved. Make it lean: cut whatever the story doesn't need, and keep the case and its evidence whole.

## The three things it keeps

However lean it gets, every prototype keeps these:

1. The byline: "Built by", Victor's portrait and name linking to LinkedIn, and a globe linking to his website, both links with rel="author". It ends the page; a single screen that doesn't scroll carries it in the screen's foot (vc-screen__foot). Markup: https://victorpflueger.github.io/ViciDesign/brand/profile-links.html#byline-anywhere
2. The talk track: a How it works guide, a dialog with data-vc-guide and data-vc-guide-auto, that opens when the prototype starts and again from the How it works button in the band. Its chapters say what it does, then how it works, then how to present it. The How it works chapter gives every key figure a table row: its name as on the screen, what it measures and its value. The last chapter is the presenter's script, three to seven timed steps. Rules: https://victorpflueger.github.io/ViciDesign/components/guide.html
3. The key figures: two to four vc-stat figures in a vc-figures row at the top right, each marked data-vc-kpi="<name>". Before anything runs they show what the case puts at stake, such as "€10,293 at stake a year". A figure that counts what the run does starts from a value that reads, such as "0 of 23". Rules: https://victorpflueger.github.io/ViciDesign/components/guide.html#key-figures

## Build it

Work in the prototype's folder, with ViciDesign cloned beside it, in a POSIX shell (on Windows, the Git Bash that comes with Git for Windows). Each step ends with the state that shows it is done.

1. Put Vici in the folder:

       git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
       mkdir -p vici && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/

   Where ../ViciDesign is already a clone, fetch the release into it instead: git -C ../ViciDesign fetch --depth 1 origin tag v2.0.0 && git -C ../ViciDesign checkout v2.0.0. If git finds no tag v2.0.0, the release isn't tagged yet: clone without --branch. The prototype loads Vici from vici/ and nothing from another host, apart from the AI service a live run calls. Done when vici/dist/vici.css and vici/assets/fonts/ are there and ../ViciDesign/package.json reads "version": "2.0.0".
2. Start from a starter, its links pointing into vici/:

       sed 's#="\.\./#="vici/#g' ../ViciDesign/starters/app.html > index.html

   The app starter fits a screen where an agent works and a person decides, the dashboard starter a demo of figures and charts, and the blank starter anything else you lay out yourself. The blank starter runs under a strict content security policy, so your styles and scripts go in files of their own. Done when index.html opens from disk with its guide and its byline.
3. Lay the screen out as an exhibit, top to bottom, as https://victorpflueger.github.io/ViciDesign/start/prototypes.html#page-structure shows:
   - The band (vc-header): the name with its icon, SIMULATION or LIVE in a vc-tag, the run's steps in a vc-stepper with the current one marked aria-current="step", How it works and the theme toggle.
   - The claim (h1 with vc-claim): one sentence that says what the screen shows, its figure in a mark. Under it, one sentence on what the prototype does and whether its data is real. The key figures sit beside it.
   - The exhibits (figure with vc-exhibit): a caption that starts with its number in vc-exhibit__no, "Exhibit 4.1" or in German "Abbildung 4.1"; one point marked is-point and everything else grey; a vc-exhibit__source line under it. Bars are a vc-bars.
   - The decision bar (vc-turn, role="region", aria-label="Your turn"), wherever the story waits for a person: it says in words what to decide and what that changes, and holds the one primary action. Every option, doing nothing included, shows in full above it.
   - The byline, at the end of the page; on a single screen that doesn't scroll, in the screen's foot (vc-screen__foot).

   Done when the first view at 1280 × 720 shows the band, the claim with its figure, the key figures, the first exhibit and the decision bar.
4. Let the decisions move the figures. A decision changes a key figure through Vici.figure(el, text), which draws the highlighter across the figure it changed, and the presenter's script points at the figure as it moves. Done when every decision moves a key figure and the guide explains every figure.
5. Keep the rules Victor's reviews taught Vici:
   - Nothing moves on by itself. No step, section, chapter or slide opens without a click, a key or a clicker: no Play, Pause or Replay button that walks the steps, no autoplay, no countdown such as "Next in 10 s" and no timer that presses Next. Where the story runs on between two steps, the bar's primary action names the next one. check-page.mjs reports a walk: https://victorpflueger.github.io/ViciDesign/components/guide.html#no-auto-advance
   - A person approves everything the agent prepares, such as a payment or a message, before it leaves the page, and the prototype logs who approved what.
   - Where a live run with a model can start, "You are interacting with an AI system" stands beside the control in a vc-tag--feature tag while the run lasts, and the control carries data-vc-live. A replay that calls no model needs no notice: https://victorpflueger.github.io/ViciDesign/guidelines/principles.html#ai
   - What the AI generated, suggested or summarised carries the AI's mark: the info colour and the sparkle icon, as vc-callout--ai draws them.
   - A count that stands for a set on the screen, such as 745 duties, is a button that opens that set by click and by keyboard, and a price opens where it comes from: https://victorpflueger.github.io/ViciDesign/components/data.html#count
   - Records appear by name, place and words. One module turns the ids in the data, such as vendor 10003, into words, for the agent's text and its drafts too: https://victorpflueger.github.io/ViciDesign/guidelines/writing.html#names-not-ids
   - Every short form the room can't expand, such as BStatG, and every name it has never heard gets its words on the element itself. Hover only adds, since projectors and touch screens show none. Every number carries its unit: https://victorpflueger.github.io/ViciDesign/guidelines/writing.html#short-forms
   - Two scales on one screen, such as levels 0 to 4 beside scores 0 to 100, meet once, in a line of words that says how one becomes the other: https://victorpflueger.github.io/ViciDesign/guidelines/data-viz.html#two-scales
   - Two panels say what they are. Where a screen pairs a stage with a story, each carries a label of its own (data-vc-panel, vc-panel-label), and one sentence at the first step says once how they relate (data-vc-relation): https://victorpflueger.github.io/ViciDesign/components/guide.html#two-panels
   - An unknown never looks like a finding. A value that missing information sets is marked provisional in words and with data-vc-provisional, and the legend keeps it apart; a part a check couldn't run on says "can't be checked", never "passed": https://victorpflueger.github.io/ViciDesign/guidelines/data-viz.html#unknowns
   - A figure computed from part of the data says so in its value, such as "77 on 5 of 6 layers". A figure that covers part of the data on purpose names that part in data-vc-part and says under its value, in a vc-stat__also line, what lies outside it.
   - A key figure's name means one thing to a stranger: name the part it covers in words without an everyday second meaning ("essential", not "critical", which reads as "at risk"), and name those parts on the tile: https://victorpflueger.github.io/ViciDesign/components/guide.html#figure-names
   - A what-if shows its arithmetic, one click from its result: from the change to every figure it moves, and what the sum leaves out: https://victorpflueger.github.io/ViciDesign/components/guide.html#what-if
   - An agent's open question says what is unknown and how far its answer could move each key figure, at best and at worst: "Who makes the platform under ELSTER? The sources name only its operator. Overall 92 → at most 100; it can't fall." A gap is never proposed as a change; approving the question asks someone to clarify it.
   - A run that ends in a document ends in a report. It prints alone as a deck on A4 landscape through Vici.report.print, every page with its footer, and leaves as an HTML file of its own through Vici.report.html: https://victorpflueger.github.io/ViciDesign/components/report.html
   - The data is open source or synthetic, and the screen says what is synthetic or simulated.
   - A prototype that can run live asks at the start: simulation or live. Where the simulation starts by itself when the guide closes, the live button says so, such as "Run it live", and stands after the steps.
   - The API key, everything a person enters or uploads and everything the agents make stay in the page's memory and leave only as a download the person starts. Three keys may persist: vc-theme, <prefix>.lang and Vici's vc-guide: note. https://victorpflueger.github.io/ViciDesign/start/prototypes.html#nothing-kept

   Done when every rule that applies holds on every screen.
6. Write British English or German throughout, as https://victorpflueger.github.io/ViciDesign/guidelines/writing.html sets out. Give the prototype the icon its card has on Victor's website. Its README says what is real and what is simulated, and it runs on GitHub Pages with links to its sources, never to its own repository unless Victor asks for it.
7. Test it at 1920 × 1080 and 1280 × 720, in both themes, with text at Vici's sizes, 13 px at least: the room reads it from a distance.

## Check it

From the prototype's folder, each function below returns an empty list for every page, and the guide's browser test ends on GUIDE BEHAVIOUR OK. A page passes when all of them do. node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs index.html runs every check below that reads the page and its own files, once for each HTML file; the two that need a run, storedKeyProblems and recordIdProblems, are yours to call.

- guideProblems(html) from ../ViciDesign/scripts/lib/guide.mjs: the guide follows the standard and explains every key figure.
- bylineProblems(html) from ../ViciDesign/scripts/lib/byline.mjs: the byline is complete.
- writingProblems(html) from ../ViciDesign/scripts/lib/writing.mjs: the text keeps the writing rules.
- aiNoticeProblems(html) from ../ViciDesign/scripts/lib/ai.mjs: a page that can run a model says so.
- exhibitProblems(html) from ../ViciDesign/scripts/lib/exhibit.mjs: every exhibit has its number, its source and one point at most.
- countProblems(html) from ../ViciDesign/scripts/lib/counts.mjs: every count opens what it counts.
- provisionalProblems(html) from ../ViciDesign/scripts/lib/provisional.mjs: every provisional value says so in words, the legend keeps it apart, and no part a check couldn't run on reads as passed.
- shortFormProblems(html, glossary) from ../ViciDesign/scripts/lib/shortforms.mjs, on each step's markup: every short form is written out where it first appears on the step, and the prototype's glossary lists it.
- panelProblems(html) from ../ViciDesign/scripts/lib/panels.mjs, where a screen pairs two panels: each says what it is, and their relation is said once.
- legacyNameProblems(html) from ../ViciDesign/scripts/lib/migration.mjs: no class or custom property of Vici 1.x is left, each one found named with what takes its place.
- policyProblems(html) from ../ViciDesign/scripts/lib/policy.mjs, for a page under a strict security policy.
- storageProblems(sources, { allow }) from ../ViciDesign/scripts/lib/storage.mjs, for the page's own files: sources maps each one's path to its text, its HTML and its scripts, not vici/ ({ 'index.html': html, 'app.js': js }), and allow lists the one file that keeps the language choice under <prefix>.lang, or nothing.
- storedKeyProblems(keys, { prefix }) from ../ViciDesign/scripts/lib/storage.mjs, for what a full run leaves: open the page in a fresh browser, walk every step, then read keys as { local: Object.keys(localStorage), session: Object.keys(sessionStorage), databases: (await indexedDB.databases()).map((d) => d.name), caches: await caches.keys(), cookie: document.cookie }. prefix is the lower-case name the prototype's language key starts with, pestel for pestel.lang. Either function given another shape returns nothing, so check that a planted storage call is caught.
- recordIdProblems(text, ids) from ../ViciDesign/scripts/lib/ids.mjs, at each step of that run: text is document.body.innerText, and ids is every value of the data's id and code fields, such as vendor numbers and agreement codes.
- For the parts a screen shows: riskMatrixProblems(html) from ../ViciDesign/scripts/lib/risk.mjs, horizonProblems(html) from ../ViciDesign/scripts/lib/horizon.mjs, frameworkProblems(html) from ../ViciDesign/scripts/lib/framework.mjs, ringProblems(html) from ../ViciDesign/scripts/lib/ring.mjs, liveDialogProblems(html) from ../ViciDesign/scripts/lib/live.mjs, dropzoneProblems(html) from ../ViciDesign/scripts/lib/dropzone.mjs and reportProblems(html) from ../ViciDesign/scripts/lib/report.mjs.
- node ../ViciDesign/scripts/check-guide-render.mjs . index.html tests the guide in a browser; a prototype served over http passes its address instead.

## Review it as a partner would

Before you call it done, review it cold at 1280 × 720, as the partner who presents it tomorrow:

1. Write the One Thing: one sentence on what it shows the customer, with the key figure that proves it.
2. Walk every step as the dumbest user possible. Where they can't say what it is doing, what it is worth or which key figure moved, fix the step or cut it. Where the page waits and they could miss what to press, fix the bar.
3. Count the steps until a key figure first moves, and cut every step that doesn't move the story.
4. Check that the case survived the cuts: every figure comes from the prototype's own data, and its evidence is one click away.
5. Look at the screens nobody demos: loading, empty, a failed live run, the other theme.
6. Present it once along the guide's script, with a timer.

Report a verdict (ready or not ready), the One Thing, whether it keeps its promise, a cut list, a ranked fix list and a keep list. The byline, the talk track and the key figures are always on the keep list, and a prototype with anything on its fix list is not ready. The full review: https://victorpflueger.github.io/ViciDesign/start/prototypes.html#partner-review
