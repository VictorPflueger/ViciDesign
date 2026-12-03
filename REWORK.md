# Vici 2.0: the ground-up rebuild

This file is the working record of Vici's rebuild on the branch `rework/ground-up`: its status, every score and inventory, the direction and the plan. The brief is [rework/BRIEF.md](rework/BRIEF.md); it replaces the 2.0 plan in `V2_PLAN.md`, whose findings stay as evidence. The completion contract is [rework/GATES.md](rework/GATES.md), checked by the oracles in `rework/gates/`. In Phase 7, this file, `V2_PLAN.md` and `rework/` move to `history/`.

## Status

| Phase | State |
|---|---|
| 0. Set up | Done, 3 December 2026 |
| 1. Diagnose and brief | Done, 3 December 2026 |
| 2. Direction (Stop 1) | Done, 3 December 2026: Victor chose Exhibit |
| 3. Plan (Stop 2) | Done, 3 December 2026: Victor approved the plan with all recommendations |
| 4. Build the system | Done, 3 December 2026: Tasks 0–11 complete |
| 5. Docs and starters | In progress: Tasks 12–14 done, next Task 15 |
| 6. Make Vici travel | Not started |
| 7. Verify and deliver (Stop 3) | Not started |

Now: Phase 5, Task 15, Guidelines (Plan, section 6): every guideline page rewritten for the Exhibit world, `data-viz` as "Exhibits and charts", the new `guidelines/form.html` (corners, rules, the one shadow), and `hexagon.html` and `elevation.html` as redirect pages to it from `src/docs/redirects.json` (G52). Files: `src/docs/pages/guidelines/*`, `src/docs/redirects.json`, `scripts/lib/docs.mjs`. Done so far in Phase 5: the shell (Task 12), the home page and the changelog (Task 13), the Start section, the brief and `llms.txt` (Task 14).

To resume in a new chat, paste: `Continue the ViciDesign ground-up rebuild: clone VictorPflueger/ViciDesign, check out rework/ground-up, read REWORK.md (status first) and rework/BRIEF.md, re-approve rework/GATES.md with unlazy, and carry on from "Now".`

Task lines from superpowers' executing-plans are copied here as they complete (from Phase 4).

- Task 0: complete (3 December 2026). Oracles for G47–G52 written: `negative.mjs shape` and `exhibit`, `render.mjs text-floor` and `app`, `profile.mjs`, `artefacts.mjs addresses`. Each fails today for the reason it exists (no check-shape or check-exhibit in the chain; text under 13 px on all 35 pages and starters; the app starter's decision, chips, Review and Undo; the address in `PRODUCT.md` and the report page), except G52, which passes: all 35 addresses of 1.x resolve.
- Task 1: complete (3 December 2026). Source Serif 4 (weight and optical size), Source Sans 3 (with italic) and Source Code Pro, variable WOFF2 from @fontsource-variable 5.3.1, latin and latin-ext, with OFL licences that carry each font's own copyright line; Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask removed (Bricolage stays in `scripts/brand/fonts/` only as the Fixed wordmarks' source). `npm run check` and `check:render` pass; G11, G12 and G4 still met.
- Task 2: complete (3 December 2026). The Exhibit palette: merlot re-anchored (950 ink and band, 800 point, 700 links, 500 `#c77d74` marker, 200 `#f3cfc9` highlighter; the plan's "400" was a slip, 500 is the goal node's 1.x step), white paper and merlot-tinted greys, status families red, amber, green and blue, night with dark paper `#13060b`; both themes re-pointed with the new roles (band, on-band, point, highlight, marker, data-point, data-rest) and six colour-blind-safe series (weakest pair ΔOK 0.101 in light, under every simulation); a component layer (`--vc-band-height`, `--vc-tracker-mark`, `--vc-exhibit-rule`, `--vc-claim-size`, `--vc-figure-size`, `--vc-highlight-duration`); every 1.x name 2.0 drops is listed in `src/tokens/renamed.json` and emitted as an alias until its component is restyled. `npm run check` and `check:render` pass.
- Task 3: complete (3 December 2026). The form. `check-shape` (new, with `scripts/lib/shape.mjs` and a self-test of 30 samples) replaces `check-hex` in `npm run check`: it fails on a rounded corner, a round clip or mask, or a round SVG primitive outside the radio dot, the switch thumb and the spinner, and on a radius token other than 0 (round is 50%). `check-render` measures every rendered box and pseudo-element for corners (150,098) and every text element for the 13 px floor (28,528), and under forced colours the highlighter keeps a Mark background while a plain highlight loses it. Tokens: xs is the 13 px floor and 2xs an alias of it; every radius is 0 and round 50%; transitions run at 150, 200 and 250 ms, and bounce is an alias of standard. Base: the highlighter (`mark`, `.vc-mark`) is the one hard-edged gradient band (D5); bullets are squares in the text colour; quotations sit under a hairline; plain radios keep the browser's round dot; range thumbs, progress bars and meters are square; selection inverts the ink. Gone (D3): `vc-hex`, `vc-hex-ring`, `vc-capsule`, `vc-cell`, `vc-hex-img`, `vc-honeycomb`, `vc-tint-*`, `vc-bg-honeycomb`, `vc-rounded`, `vc-shadow-sm` and `vc-shadow-md`. G47 and G49 met; `npm run check` and `check:render` pass.
  - Ruling: `check-shape` also forbids polygon and hexagon geometry, except in the 12 files of `HEXAGON_PENDING` (`scripts/lib/shape.mjs`), each named with the task that restyles it. A file whose geometry is gone must leave the list, so the list only shrinks and is empty before 2.0.0. Without it, nothing would stop a hexagon from surviving the rebuild; if this is wrong, each component task edits one line.
  - Ruling: Task 3 took the type, radius and motion tokens along with the base, because its tests depend on them (Task 2 did colour). The cell tokens and `--vc-shadow-sm` and `-md` stay until their components are restyled (cells in Task 5; small shadows in Tasks 4, 5 and 7) and then move to `renamed.json`; their utility classes went now.
  - Ruling: the honeycomb's render tests (first column at the edge, no overlap, print keeps the columns) went with the honeycomb (D3). Their print lesson, that a printed report keeps the columns it shows on screen, is Task 7's to re-express for the report.
  - Ruling: R19 (flat grounds, one gradient) has no check yet: the inventory named `check-docs`, which never had such a rule. The ban joins `check-shape` in Task 5, when the last component gradients (forms, navigation, feedback) go; Task 3 adds only the highlighter.
  - Ruling: selection inverts the ink, so it never reads as the highlighter; the band needs selection colours of its own in Task 5. The drop zone and the docs' demo previews lost the honeycomb texture along with its tokens; Tasks 4 and 12 restyle them.
  - Impeccable's detector on the changed pages: 60 findings, all on docs pages and `docs.css` (Phase 5), none in Task 3's stylesheets.
- Task 4: complete (3 December 2026). Actions, forms and the drop zone (C01–C03), with states and feedback from ux-design:microinteractions and signifiers from ux-design:design-everyday-things: every state shows in shape or light as well as hue. Buttons are square; the primary is ink, secondary is outlined in ink, outline is a grey hairline, ghost shows on hover, and a pressed toggle fills with ink. Icon buttons are square cells with a transparent border, so forced colours keep them outlined. The segmented control's checked option fills with ink. `vc-attention` is a rose outline that closes in once and settles (600 ms; reduced motion shows it settled), a closed loop instead of three pulses. Fields are square with hairline borders; an error draws a full 2 px border, not a side bar. The checkbox shows a tick, the radio is a round ring with an ink dot (D4), and the switch is a square track whose round thumb moves to the far side (D4). The slider is a square fader on an ink fill; chips are outlined tokens that fill with ink and show a tick when pressed; rating cells are outlined squares filled up to the value. The drop zone is a dashed grey edge that turns to solid ink while files are dragged over it. Forced colours: a checked radio keeps its dot as a Canvas ring; pressed chips fill with Highlight. `actions.css` and `forms.css` left `HEXAGON_PENDING`: on the old sheets check-shape now finds 19 problems, on the new ones none. Impeccable's detector: 0 findings on the four stylesheets. `npm run check` and `check:render` (targets, drop zone, live-dialog fit, dialogs, guide) pass.
  - Ruling: pressed and checked controls fill with ink, never with the highlighter: the contract keeps rose for the claim's figure, the current step and the current row (`--vc-surface-selected` is for selected rows, Task 6). The soft icon button takes the subtle grey, because `--vc-accent-soft` is now an alias of the highlighter.
  - Ruling: the slider keeps its hard-stop fill, a gradient with no blend, as 1.x had under R19. The ban that joins check-shape in Task 5 is on blending gradients, which neither the slider nor the highlighter is.
  - `--vc-shadow-sm` is now read only by `report.css` (Task 7), `--vc-shadow-md` by `content.css` and `navigation.css` (Task 5).
- Task 5: complete (3 December 2026). Content, navigation, feedback and overlays (C04–C08) and the band. New `band.css`: `vc-band` (the bare strip) and `vc-header` are merlot in both themes, 60 px high; the build makes both dark islands (like the brand footer), so every component inside reads on the merlot without rules of its own, selection and focus ring included. On the band the stepper is the run's tracker (number and name, no rails or cells), and the current section and the current step carry the rose mark (3 px, `--vc-marker`) along the band's bottom edge. Navigation: the side navigation names its section in the serif over an ink rule, its pages as rows between hairlines, the page on show under the highlighter; tabs take the rose mark, filled tabs (`vc-tabs--capsule`, the name kept) and the page on show in pagination take the ink; the stepper's markers are squares: done filled with ink and a tick, current the highlighter inside an ink edge, to come a grey outline; the carousel shows a bar per slide. Content: cards are ruled panels; square tags, badges, avatars (neutral grey, the name beside them), presence (outline, filled, half-filled, with a bar) and timeline markers; the date of a timeline step is a quiet figure, no longer a caps label over its title; bullets are squares in the text colour; the byline's name and globe are 40 px targets. Feedback: alerts are ruled boxes in the colour of their status and callouts sit between the tone's rule and a hairline, neither with a ground of its own; tooltips are square, without a pointer; the progress bar is square; the spinner is a ring with a turning arc (D4); the skeleton is a flat grey block that pulses. Overlays: square, a hairline edge and the overlays' shadow, a backdrop that dims without blurring, a checked menu item with a tick. The flat-grounds rule (R19) joins `check-shape`: a gradient that blends, a blur filter or a glow fails. `check-callout` measures callouts and alerts as ruled, not pastel; `check-render` renders the band. The five stylesheets left `HEXAGON_PENDING`. The cell tokens and `--vc-shadow-md` are gone, listed in `renamed.json`. Impeccable's detector: 0 findings on the six stylesheets. `npm run check` and `check:render` pass.
  - Ruling: the classes 1.x only needed for a dropped look go with it, each into the old-to-new map (Plan, section 3): the pastel families' modifiers of tag, avatar and tile, `vc-card--elevated` (its shadow, D3) and `vc-card--tinted` (its tint was the highlighter's rose), `vc-divider--hex`, `vc-skeleton--hex`, `vc-tile` with its modifiers (S01), and `vc-progress-hex` (D3). A 1.x page keeps working: the base class still styles each element. The docs and starters that show them are rebuilt in Phase 5 (Tasks 13–19); until then their demos show the base look.
  - Ruling: a callout's or alert's tone is its rule and its icon; the tone's colour is the status colour that holds 3:1 on paper in both themes (info, success and danger solid, warning text, neutral solid). The AI tone keeps the info colour, as the AI notice does (feature became info in Task 2); its sparkle and its words tell it apart from a note.
  - Ruling: `vc-tabs--capsule` keeps its name (D2: a name stays where its role survives; the role, tabs as filled cells, does).
  - Ruling: the tooltip loses its pointer: a square label close to what it names needs none, and the pointer was a polygon. `vici.js` still sets `--_arrow-x` and `data-below`, which nothing reads now; Task 9 removes them.
  - Ruling: under forced colours the band's marks, the current tab and the side navigation's current page take Highlight, avatars an outline, and the stepper, timeline and presence keep their state in their shape; `check-render` renders the band and the side navigation under forced colours.
  - Ruling: the docs shell (`src/docs/docs.css`, Task 12) took one line now: its header height follows `--vc-band-height`, so the sidebar starts under the band. The landing starter's topic list shows the browser's own bullets since its honeycomb went in Task 3; Task 19 rebuilds that section.
- Task 6: complete (3 December 2026). The exhibit components, test first: `check-exhibit` (new, with `exhibitProblems()` and `exhibitsOf()` in `scripts/lib/exhibit.mjs`, a self-test of 8 planted mistakes and 4 clean samples in English and German, in `npm run check`) holds every exhibit on the pages and starters to rule R23: a `figure.vc-exhibit` with a number in its caption (`.vc-exhibit__no` inside the `figcaption`), a source line (`.vc-exhibit__source`) and one `is-point` at most. New `exhibit.css`: `vc-claim` (the action title in the serif at `--vc-claim-size`, 30 characters wide at most), `vc-figures` (key figures in a row, kept apart by hairlines), `vc-exhibit` (the caption over an ink rule, its number quieter, the source line under it; a table's point row under the highlighter), `vc-bars` (rows of label, track and value on a subgrid, grey bars and the point's bar and value in the point colour, ticks as hairlines, the label above its bar on a phone) and `vc-turn` (the decision bar under an ink rule). In `data.css` the key figure (`vc-stat`) is no longer a card: label, serif numerals at `--vc-figure-size`, qualifier; a button stat underlines its value on hover; the delta is a square tint; tables are ruled (the header in sentence case over an ink rule, the total under one, no box); sparklines are grey with the last reading in the point colour; legend keys are squares, from the seventh on the rest's grey (D6); the chart frame lost its box. `check-render` renders the components from a fixture in light and dark at 1280 px and on a 320 px phone. G48 met. `npm run check` and `check:render` pass.
  - Ruling: `vc-mark` stays in the base (`base.css`, Task 3), where the highlighter is drawn for `<mark>` as well; `exhibit.css` doesn't repeat it.
  - Ruling: `check-exhibit` finds no exhibit on today's pages, as none shows one yet; once `components/exhibits.html` exists (Task 16) it fails when no page holds an example, as `check-counts` does for counts.
  - Ruling: `data.css` keeps its place in `HEXAGON_PENDING` for the risk matrix's markers, which Task 7 squares (C12); its entry now names Task 7.
  - Ruling: print colours for the highlighter, the bars and the point come with Task 7's print test (review focus 2), not here.
  - The app and dashboard starters show 1.x stat cards, sparklines in series colours, a waffle of hexagons in an inline chart and a removed `vc-progress-hex` as plain text until Task 19 rebuilds them.
- Task 7: complete (3 December 2026). The prototypes' components (C09–C16), with Impeccable as lead designer (its craft floor read before each edit, its detector run on the changed stylesheets: 0 findings), test first for print. The guide opens like a deck: its header is the merlot band (the build makes `.vc-guide > .vc-dialog__header` a dark island, like the band, so its close button reads on the merlot), the rail lists the chapters as rows of 40 px between hairlines, and the chapter on show carries the highlighter across its row, as the page on show does in a side navigation; below 900 px the rail is a strip of 40 px numbered squares; a chapter's heading is its claim, in the serif. The live-run dialog's estimate stands between hairlines instead of on a grey box. The framework view is ruled cells: each area stands under an ink hairline that a state widens and colours (danger, warning, success) and a card pointing at it turns into the rose mark; its letter sits in an ink square; items run as rows between hairlines, what the AI wrote keeps the AI notice's quiet tint, a challenged item has the danger frame all round, a pointed item carries the highlighter; the entered item's mark is a small ink square. The ring is a hairline orbit with six stations, each a square on the orbit joined by a leader to its words, three down each side, clockwise from the top right, the state as the square's fill with its mark and word, the station on show with its name under the highlighter; it measures its column (a container) and becomes a list where the orbit and both columns of words don't fit (`--vc-ring-size`, 16 rem, replaces `--vc-ring-cell`, `--vc-ring-cell-sm` and `--vc-ring-gap`). The risk matrix's markers are numbered ink squares, hollow after an answer and under the highlighter when a card points at one; its bands are flat square tints, its axes in sentence case, its score at the 13 px floor. The horizon strip's lanes are flat and square. The report prints as a deck on A4 landscape: each sheet on screen has the landscape's proportions and a hairline edge (no small shadow), the cover is a title slide with the tool on the merlot band, the title in the serif and the facts of the run in a row over an ink rule, a page opens with its claim and proves it with numbered exhibits and their sources; the margin boxes name Source Sans 3. Exhibits, bars and key figures keep their colours in print (`print-color-adjust: exact`), as do the framework, the ring, the risk matrix and the horizon strip. `check-render` adds a print test (the exhibit printed to PDF without background graphics keeps its highlighter, the point's and the rest's bars and the point row, each found in the PDF by a colour given to it alone; with economy forced, the control loses all four) and a look test of the guide in five renders; `check-report-print` proves every printed page is A4 landscape (a portrait page is its control) and follows the brand's icon where the removed cell was; `check-targets` holds ring stations to 40 px; `scripts/lib/pdf.mjs` reads page sizes and the colours a PDF paints. `framework.css`, `ring.css` and `data.css` left `HEXAGON_PENDING` (only `docs.css` and the transitional block in `shape.css` remain, for Task 12). `--vc-shadow-sm` is gone, listed in `renamed.json`. `npm run check` and `check:render` pass.
  - Ruling: the ring's orbit is the one drawn circle in Vici. Plan section 2 (C15, approved at Stop 2) asks for "a hairline circle with six labelled stations", and D4 (approved the same day) lets only the radio dot, the switch thumb and the spinner be round. D4's allowlist is about boxes and controls; the orbit is a rule bent round a subject in a figure, so `check-shape` and `check-render` name it alone (the selector `.vc-ring__cells::before`; a box riding along with it, or a station's square, still fails, as three new planted samples prove). If Victor would rather keep D4 literal, the orbit becomes a hairline square with the stations on its corners and sides by editing one rule.
  - Ruling: the stations sit at 30°, 90° and 150° on the right and their mirror on the left, clockwise from the top right, rather than one at the top and one at the bottom, so every station's words stand in one of two columns beside the orbit and every leader runs level; the order is still clockwise, and `ringProblems()` reads it as before.
  - Ruling: a framework area or item, a ring station and a risk marker that a card points at (`aria-current`, `aria-pressed`) carries the highlighter or the rose mark, never a frame in the accent: the contract keeps rose for the current row and the current step, and the accent is ink, which said nothing next to ink markers.
  - Ruling: state frames on framework items are outlines, not inset shadows, so they survive Windows contrast themes; under forced colours the ring's squares, the risk matrix's markers and cells, the guide's chapter on show and a pointed item have rules of their own (`forced-colors.css`).
  - Ruling: the report's sheet keeps A4 landscape's proportions on screen as a minimum (`aspect-ratio`), and grows with its content; the measure of 75 characters applies to a page's own paragraphs only, not to the brand band. The demo on the Report page now shows a claim with its figure marked and an exhibit with its number and source (illustrative figures of its fictional company, as before), and its prose gives the new paper size and font; the rest of the component pages still describe the 1.x look in words until Task 16 rewrites them.
  - Ruling: under reduced motion every change still runs the base's 0.01 ms transition, so a render test that changes state waits a frame before it measures (the guide test does).
- Task 8: complete (3 December 2026). The icons, with Impeccable as lead designer (its craft floor read before the edit; a contact sheet of all 86 at 16, 20, 24 and 48 px in light and dark, and the icons in place: the docs sidebar, the band, the select, the checkbox, the chips and the byline), test first: `check-icons` (new, with `scripts/lib/icons.mjs` and a self-test of 17 planted mistakes and 5 clean drawings, in `npm run check` after `check-shape`) failed on 1,098 problems in the 1.x set, then passed. Every icon is ruled on the 24 px grid: one 1.6 stroke with flat ends and mitred corners on the `<svg>`, `<path>` only, straight segments only (M, L, H, V, Z), every point on the half-pixel grid inside the live area 2–22, solid marks closed and in currentColor, no hexagon (a closed six-cornered path with every turn near 60°). `square`, `grid` (four squares) and `globe` replace `hexagon`, `honeycomb` and `globe-hex`; the set stays at 86. Round subjects became squares: the search lens, a user's head, the clock face, the info, success, error and help badges, the dots of `more`, `grip` and `list`, the truck's wheels. Arrowheads and chevrons open at a right angle. New drawings where the old metaphor needed a curve: `scale` is a balance, `settings` three sliders with square knobs, `refresh` two arrows round a square, `link` two brackets and a bar, `bell` a squared dome, `book` an open book, `drop` a tapered drop, `warning` the triangle with its mark. The sprite's symbols and the stylesheet's masks take the set's attributes from `ICON_ATTRS`, and the select's chevron is now the set's `chevron-down` in the muted text colour instead of a round chevron of its own; `check-icons` holds every glyph the build draws into the stylesheet to the same stroke. The build reads the byline globe from `globe.svg`; the docs renderer, the Feedback and Report pages, two guideline pages' page icons and the app starter's brand use the new names. The three 1.x custom properties are listed under `removed` in `src/tokens/renamed.json` with their replacements, without aliases. The Iconography page's lead and drawing rules now state the rule `check-icons` enforces. The stylesheet's banner names the Exhibit world and the Source fonts instead of hexagons and the 1.x fonts. Impeccable's detector on the changed page: 3 findings on the docs shell (monotonous spacing, a striped gradient, and `--` in class names counted as em dashes), none in the icons; Task 12 rebuilds the shell. `npm run check` and `check:render` pass.
  - Ruling: flat ends and mitred corners (`butt`, `miter`), not the round caps and joins of the Stop 1 specimens: D4, approved after Stop 1, keeps everything but three controls square, and a round cap or join is a rounded corner at icon scale. If Victor prefers the specimens' softer line, it is one constant in `scripts/lib/icons.mjs` and the `<svg>` line of each file.
  - Ruling: straight segments only, so the check can decide "nothing round" exactly, without judging curvature. Where the roundness is the meaning, the globe and the moon cut their corners at 45° (an octagon with an equator and a meridian, an octagonal crescent): a square globe read as a spreadsheet in the byline. If that is too close to round for D4, the globe goes back to the square drawn on the contact sheet, one file.
  - Ruling: the three renamed icons get no aliases: an alias of `--vc-svg-hexagon` would keep a 1.x name alive in 2.0.0, and `vc-icon--hexagon` can't point at another glyph without carrying its old name. The migration map (Plan, section 3) now lists the classes beside the custom properties.
  - Ruling: the home page's "22 new icons" still says they have hexagon round forms; the home page is rebuilt in Task 13, which moves that note to the changelog. `package.json`'s description (hexagons, pastels) changes with the version in Task 22, and the Streamlit helper's docstring ("portrait in a hexagon") with the integrations in Task 10.
- Task 9: complete (3 December 2026). Behaviour, test first: a new block of `check-render` failed on a missing `Vici.figure` and on a guide that showed nothing with the script off, then passed. `Vici.figure(el, text, options)` (B05) sets a key figure and puts the highlighter on it: `el` is a key figure (`.vc-stat` or `[data-vc-kpi]`), its value, any other element (a claim's figure) or an id; `text` replaces the number and keeps a `.vc-stat__unit` beside it, or, left out, marks the figure as it stands; `{ mark: false }` sets it without a mark and takes away one it had. The figure carries `data-vc-changed` while it is marked, and each call makes a new `<mark>` so the stroke draws again. `base.css` draws it: `vc-highlight-draw` grows the band from zero width, left to right, for `--vc-highlight-duration` (400 ms) on `--vc-ease-enter`, only under `prefers-reduced-motion: no-preference`, so under reduced motion the mark is simply there; `data-vc-draw` leaves once it has drawn, so moving the figure later never replays it. With scripting off (`@media (scripting: none)` in `overlays.css`) the guide's chapters stand in the page where its markup sits: the band with its title, every chapter in order under a hairline, without the close button, the count, Back and Next. The guide's markup therefore comes before the byline: the three starters moved theirs (inside `main` before the credit in the app and dashboard starters, before the footer in the blank one), and `guideProblems()` fails a guide that comes after the byline (a planted sample proves it; the two-language sample now puts its German guide beside the English one). Blocked storage already held (the theme script and `vici.js` catch it; the guide opens when it can't remember that it did); the test now proves it: no errors, the guide opens, the theme toggle works for the visit. The tooltip's `--_arrow-x` and `data-below`, which nothing read since Task 5, are gone from `vici.js`. `npm run check` and `check:render` pass.
  - Ruling: the no-script guide hangs on `@media (scripting: none)`, not on the missing `vc-js` class: `vici.js` loads deferred, so a page would show the guide in place for a moment before the script opens it. Chromium, Firefox and Safari support the query (2023 on); an older browser without scripting keeps the guide hidden, as 1.x did.
  - Ruling: a mark stays until the figure is set again: one decision can move several figures, so `Vici.figure` clears no other figure's mark. A page that wants only the latest decision marked sets the others with `{ mark: false }` first.
  - Ruling: the guide-before-byline rule is new in 2.0 and travels with `guideProblems()`, so a prototype that keeps its guide at the end of `<body>` fails its own guide test when it moves to 2.0; the migration guide (Task 22) says to move the `<dialog>` before the byline. The components page for the guide shows the order when Task 16 rewrites it.
- Task 10: complete (3 December 2026). The integrations in the Exhibit world, test first: `check-integrations` gained the world's rules and failed on 37 of them, then passed. Power BI (light and dark): the six series stay `dataColors`; ink and paper are the foreground and background, tables are ruled in ink (`tableAccent` is the text colour, no longer merlot 700 in light), `null` is the rest grey, and bar and column charts (`barChart`, `clusteredBarChart`, `columnChart`, `clusteredColumnChart`) start grey through `visualStyles … dataPoint.defaultColor`, so a report is grey with one point (D6) until its author colours the point's bar. Both themes validate against Microsoft's published report theme schema (`reportThemeSchema-2.160.json` from microsoft/powerbi-desktop-samples, checked once here with Ajv; a theme with an unknown field fails it, as a control): the schema defines `dataPoint[].defaultColor` as `{ solid: { color } }` for all four charts. Streamlit (both configs): square corners (`baseRadius = "none"`), Streamlit's own `sans-serif`, `serif` and `monospace` faces, which are Source Sans, Source Serif and Source Code, Vici's families, with headings in the serif; `linkColor`, `borderColor`, `showWidgetBorder`, the six series as `chartCategoricalColors`, and `secondaryBackgroundColor` now `bg-subtle` in dark too (it was the page colour). The byline helper says what it said; its portrait is a 24 px square instead of a clipped hexagon, the name's link and the globe are 40 px targets, and the globe is the set's, in ink. Python: `POINT`, `REST` (and their dark forms), `cycle(name, categorical=False)` (the rest grey alone, or the six series), `colors(n, point=None, name="light")` for bars, `MARKER = "s"`, the text face first in `FONT_FAMILY`; `use_matplotlib()` draws grey with the grid behind and below, no frame, lines without markers and square scatter points, and `plotly_template()` does the same with square markers. Tailwind: beside the ramps, the roles `ink`, `paper`, `band`, `point`, `rest`, `highlight`, `marker`, `link` and `rule` in the light theme, and `--font-serif` for the claims' face. The check runs `use_matplotlib()` where matplotlib imports (it did here) and the pure parts everywhere. `integrations/README.md` names the new parts. `npm run check` and `check:render` pass.
  - Ruling: Power BI keeps Segoe UI in its text classes: a report can only use fonts installed where it opens, and Source Sans 3 is not among Power BI's. The point colour is not among the theme colours a report author picks from (they are the six series); `integrations/README.md` and the Integrations page (Task 14) give its value.
  - Ruling: Streamlit's basic palette (`redColor` and the rest) stays Streamlit's: setting only the solid colours would leave its text and background shades out of step, and Vici's status families have no orange, yellow or violet. Its sequential and diverging chart colours stay too: Streamlit wants exactly ten, and Vici's ramps have seven.
  - Ruling: the Python module drops the text face's CSS-only names (`ui-sans-serif`, `system-ui`) from `FONT_FAMILY`, so matplotlib looks for real families only; the CSS keeps them.
- Task 11: complete (3 December 2026). Step 1 done: the four Exhibit specimens rebuilt on the system in `rework/specimens/exhibit/system/` (`dist/vici.css`, `vici-theme.js`, `vici.js`; page CSS for layout only) and listed in the manifest with `system: true`: Getting started with its sidebar, exhibit and byline; Duty Radar at step 4 with its real data, claim, key figures, two exhibits, the decision bar and the byline strip, the decision bar and byline in view at 1280 × 720 while the exhibits scroll; Duty Radar's real guide over that screen, chapter 1 as an exhibit (the guide is part of the screen's page, as in a prototype); the landing hero as a cover on the merlot field beside Exhibit 1 of the thirteen prototypes. Screenshots at 1440 × 900 in light and dark, the screen also at 1280 × 720. G45 met. Building them found one gap, fixed test first: a unit in front of the number ("up to") had its space on the wrong side and `Vici.figure()` put the number before it; `vc-stat__unit--before` keeps its space on the number's side and `Vici.figure()` keeps it in front (`check-render`). Step 2 done: Impeccable's finish reviewer read the four specimens against the direction contract, the Stop 1 specimens and the craft floor. Round 1 shipped the guide and returned fix for the screen, the docs and the hero, with eight material fixes; they went in as one batch, the system's test first (`check-render` failed on 50 counts, then passed), and round 2 shipped all four surfaces. The system: the bars' axis numbers centred on their ticks and the track painting all n + 1 hairlines (its repeating gradient stopped one short); bar notes, key-figure notes and axis numbers at 14 px, notes 1.4 apart, exhibit captions and bar labels 1.3, the guide's lead 1.4 (Impeccable's detector had found nine tight lines and the stripes, and finds nothing now); `.vc-button__check`, a check shown while its button is pressed, on Components → Actions; the band's steps scroll inside the band on a phone, `vici.js` keeping the step on show in view; `.vc-turn__text` up to 75 characters (was 60), so the ask stays one line on a projector. The specimens: at 1280 × 720 both of the screen's exhibits show whole with their source lines; a decision presses its button and the bar says in Duty Radar's words what went into the dossier; tables scroll in `.vc-table-wrap` on a phone and no page is wider than 390 px; the docs drop the 1.x version tag and mark the Landing row; the hero's caption reads "Twelve prototypes and one showcase, by topic", as VIP's `data/prototypes.js` has it, and marks Repack Pilot. Step 3 done, test first: `node scripts/build.mjs --check` failed while DESIGN.md was missing, then Impeccable's documenter wrote `DESIGN.md` and `.impeccable/design.json` from the shipped system and specimens, and the check passed: 24 frontmatter colours, each named after its light-theme token with that token's value; the night theme, the series, the status families and the primitives in the prose. G28 and G29 met. Two stale comments in `base.css` corrected on the documenter's word ("the one gradient", "Inter's").
  - Ruling: where the shipped system and the direction contract's words differ, the plan Victor approved at Stop 2 decides, and DESIGN.md describes the system as shipped. The highlighter is merlot 200 `#f3cfc9` and the marker merlot 500 `#c77d74` (Plan, section 1). The rose also draws data series 5 and ramp steps (D6's six series), the current tab's underline and the current timeline dot. `vc-attention`'s settling outline is C01's fate, and the round exceptions are D4's.
  - Ruling: the seed is disclosed, not rolled again. `--check-seed` here cannot know `seed:a0b6b42433796f24`: the roll ran at Stop 1 in another session's sandbox and is recorded under The roll. FORM rests on Victor's choice of Exhibit, which a new roll would reopen; the reviewer accepted the record.
  - Ruling: on the screen each bar's note is the option's reason as Duty Radar's screen says it (`js/story.js`, its reasons and `keptText`), not the option's gist from `data/story.js` (three lines each), and the account drops its last sentence, which the byline strip says. Only so do both exhibits and their source lines fit the projector's first viewport, as the contract asks; the gists stay in Duty Radar.
  - Ruling: the hero's point is Repack Pilot, the one showcase its caption counts. If Victor would rather feature another prototype, the landing's brief in Phase 5 takes his pick.
  - Ruling: `.vc-stat__note` moves from 13 to 14 px everywhere, not only in exhibits: a qualifier under a figure is read from across a room wherever it stands.
  - Ruling: the docs specimen's steps list resets Vici's spacing between list items itself. The base rule stays: lists with a class lay out their items their own way.
  - Open, none material (for Victor): the hero's headline size and place; the night highlighter `#573333` reads cocoa rather than rose; the docs lede stays in the sans (the contract keeps the serif for claims and figures); the docs' copy actions are ghost buttons; on a phone a table that scrolls in its wrapper shows no cue that it does (docs, hero); the guide's "up to 0.53 million a year" has no unit, Duty Radar's own wording in its guide. From the documenter: a button's press and a table row's hover answer in 70 ms, faster than the contract's 150–250 ms; the landing's cover and the docs' lede mark words that hold no figure; `.vc-divider`'s uppercase tracked label reads as a kicker; the `--feature` variants of tag, badge, alert and toast outlived their token and now draw in the info colours (for the migration guide, Task 22).

- Task 12: complete (3 December 2026). The docs shell, with Impeccable as lead designer (context and the docs' surface brief, `.impeccable/surfaces/src-docs-layout-html.md`, written from Plan section 4; its craft floor read before the edits; its detector run on the changed files), test first: `check-trunk` (new, in `check:render`) failed on 19 problems (no search on any page type, nothing under the band naming the page on a phone, no A–Z index, no 404 page), `check-docs` on 4 (the 404 page and the A–Z index missing, no search index, the Tokens page naming six properties nothing declares) and `check-profile` (new, in `npm run check`) on 2 (PRODUCT.md and the Report page spelling out the website); all three pass now. The band holds Vertex and the wordmark (the 1.x version tag is gone), the four sections with the rose mark under the current one, Search (a field-like button on the merlot, with `/` as its key) and the theme. Left, the current section's pages only, under the section's name and its ink rule, the page on show under the highlighter, no icons; right, On this page from 1200 px on a hairline rail, the section in view marked in rose. Below 1024 px the band's menu button opens the four sections as square cells (the current one in ink) above the section's pages, and a strip under the band names the section and the page (`vc-breadcrumb`, the page `aria-current`). Search is a dialog: the index (`assets/docs/search-index.js`, 1,139 entries: every page but the 404, their sections, all 549 classes with the page and section that show them, every token) loads on first use; results are rows between hairlines with their kind and place, a token's value and swatch; the first is the current one under the highlighter, the arrows move it, Enter opens it, Escape closes the search and gives the focus back; no results says so and offers the A–Z index and the Tokens page. A section or token reached by its address carries the highlighter (`:target`). New generated pages: `components/classes.html` (Classes A–Z: every class of `dist/vici.css` under its letter with its place; 32 are on no page yet) and `404.html` (search, then the four sections with their first pages; on GitHub Pages a base keeps its links working one folder down). The pager is two rows under an ink rule. The Tokens page names the component layer right (`--vc-band-height`, not `--vc-component-band-height`) and gives each token's row an id search links to. A search field's clear button is the set's close icon in the muted text colour (`forms.css`), test first in `check-render`. The docs stylesheet lost its last hexagons (the swatches, the data cells, the On this page marker), so `HEXAGON_PENDING` is empty and the transitional `--vc-hex` and `--vc-hex-ratio` left `shape.css` (listed in `renamed.json`). This answers Phase 1's H1 (no search), H6 (where am I on a phone), H7 (the full sidebar everywhere) and H8 (no 404 page). G23 and G51 can be met. `npm run check` and `check:render` pass.
  - Ruling: the search index ships as `assets/docs/search-index.js`, a script, not as `search-index.json` at the root (Plan, section 1): a page opened from disk can load a script but not fetch a JSON file, and the docs must work from disk. If an agent needs the index as JSON, Task 14 can publish a copy beside `llms.txt` from the same function.
  - Ruling: the redirect pages and `src/docs/redirects.json` wait for Task 15, which moves the first pages (Hexagon and Elevation to Form). Until then nothing has moved, G52 holds with every 1.x address kept, and a redirect mechanism would be code no page exercises.
  - Ruling: the A–Z index of classes (Plan, Task 16) is generated now, because search's empty state offers it (Plan, section 4) and search already works out where each class is shown. Task 16 restyles it with the component pages; its 32 classes on no page yet (the band's and the exhibits' among them) get their place there.
  - Ruling: search is a modal dialog, which the craft floor refuses for a task that needs no protected focus: its results are a keyboard-driven list with a current row, so it holds the focus; it closes on one Escape (a search field would clear itself first) and gives the focus back. On a phone it takes the whole screen.
  - Ruling: where a class is shown is worked out, not written by hand: a block on the page that names it most often, at the section of its first mention; a modifier or element on its block's page when that page names it. A class no page names points to its row in the A–Z index.
  - Ruling: the search field's clear-button test reads pixels in the light theme only: Chromium has no computed style for that part, and in the dark theme the browser's cross is grey, so the control could not show the test failing. The rule is the same in both themes.
  - Found by the gates after the commit: `check-profile` first listed files with `git ls-files`, so `npm run check` failed in a copy without `.git`, where the negative controls of G7, G10, G47 and G48 run it. It walks the folder now; reproduced in such a copy, then passing there and in the repository.
  - Ruling: `check-trunk` holds the home page's title to naming the site, not its tagline h1; every other page's title names its h1. `check-docs` leaves the 404 page out of the search index, which documents nothing.

- Task 13: complete (3 December 2026). The home page and the changelog, test first: `check-docs` failed on 5 (no changelog page, no `#parts` on the home, 1,531 words in the home's main content against a budget of 450, no link from it to the changelog or the A–Z index), then passed. The home is an exhibit page in the wide column: the claim in the serif, "One stylesheet for prototypes that are signed, explain themselves and show what they are worth.", with "explain themselves" under the highlighter; a lede naming the parts and the three things a prototype keeps; Get started and Search the docs. Exhibit 1: the four starters, what each is for and the guide it opens with, the app starter as the point. Exhibit 2, generated by `@parts-exhibit`: the families of parts, one Components page each, with the blocks that page shows most first and a count (base, layout and utility classes left out). Then three sentences on what 2.0 changed and a link to the changelog. 440 words in all, where 1.x had 1,531. The release log moved to `changelog.html`, generated from `CHANGELOG.md` by `scripts/lib/markdown.mjs` (headings, paragraphs, lists with run-on lines, code, links, bold); the 1.0.0 heading lost its em dash. The band's search reads "Search pages, classes and tokens" from 1200 px, as the Stop 1 docs specimen did. Humanizer went over the home's, the 404's and search's prose (one unverified claim cut, "the Exhibit world" made "a consulting exhibit", captions made to agree with their marked rows). Impeccable's detector: a tooltip "clipped" by the search dialog (a false positive: tooltips are top-layer popovers) and spacing it calls monotonous. `npm run check` and `check:render` pass.
  - Ruling: the starters' Copy on the home waits for Task 14, where Getting started settles how a starter is copied with Vici beside it (its links pointing into `vici/`). Until then each starter's name links to its live page. Plan section 4 asks for Copy on the home; Task 14 adds it to both pages from one source.
  - Ruling: the home's word budget is a check (`check-docs`, 450 words in its main content), so the release log can't creep back onto the home (Phase 1's H5).
  - Ruling: Exhibit 2 counts what the pages show, so its oddities (a select counted with Overlays, few blocks on How it works guide) follow the 1.x component pages until Task 16 rewrites them.

- Task 14: complete (3 December 2026). The Start section, the brief and `llms.txt`, with Impeccable as lead designer (the docs' surface brief, its craft floor before the edits, clarify and distill on the copy), code-craftsmanship:technical-documentation for the pages, mattpocock-skills:writing-for-agents for the brief and `llms.txt`, and humanizer over the prose. Test first: the new `check-starter-copy` (in `check:render`) failed on eight missing Copy buttons, `check-docs` on the missing `llms.txt` and on a homepage that wasn't the docs' address, and gate G37 on the missing file; all pass now. Exhibit 1 comes from one widget on the home page, Getting started and Starters: the four starters, what each is for, the guide each opens with (read from its file) and Copy, which puts the starter on the clipboard as `starters/` has it with its links into `vici/`; each copy opens from disk beside `vici/`, loads its fonts, makes no request outside its folder and passes the byline, writing, AI-notice, guide and policy checks and the guide's browser test. On a phone the exhibit's rows become blocks, the name and Copy on one line. Getting started is copy, open, replace: four steps, Exhibit 1, Get Vici with the exact commands and a table of what `vici/` holds (held by the build to the files it writes to `dist/`), adding Vici to a page you have (and from jsDelivr, pinned to the release), what to do when it doesn't look right, what Vici leaves out and browser support. The brief is rewritten for 2.0: the reader, the three things, seven steps that each end on a state the agent can see, the checks (with `exhibitProblems` and `countProblems`) and the partner review; its addresses come from `{{docs}}`. `scripts/lib/llms.mjs` writes `llms.txt` from the pages' front matter and the starters: what Vici is, what every page keeps, the starters with the `sed` line that copies one, every docs page with its description. `check-docs` holds `llms.txt` and the brief to what exists (addresses and sections, classes, properties, `Vici` calls, check functions; a self-test plants six mistakes), and `check-starter-copy` holds the `sed` line to the docs' Copy. Build a prototype in the Exhibit world: the screen from top to bottom with a demo of the sample Freight audit on 2.0 classes (band with SIMULATION and the run's steps, claim with its figure marked, key figures, Exhibit 2.1 in bars with its source, the decision bar, the byline strip, the guide). Starters, Theming (dark islands, the six roles in both themes with samples), Tokens (three layers, the component layer, square radii), Integrations (Streamlit's config shown as the build writes it, Power BI's point colour, Python's `POINT`, `REST`, `colors()`), Licence and the README's top rewritten for 2.0. G37 met. `npm run check` and `check:render` pass.
  - Ruling: a page's `vici/` folder is `dist/` and `assets/`, copied whole: D10's layout (`vici/dist/`, `vici/assets/fonts/`) with the byline's portrait and LinkedIn mark and the favicon beside them, 1.6 MB in all, and the copy gate G11 renders. The 1.x brief named four pieces; two folders can't be copied wrong.
  - Ruling: Copy reads the four copies from `assets/docs/starters.js`, a script the build writes and the exhibit loads with the page, because a page opened from disk can load a script but not fetch a file, and a copy made after a slow load can lose the click that allowed it. Without a script, Copy is hidden and each starter's name still opens it.
  - Ruling: `package.json`'s homepage is now the docs' address (it was the repository's, which stays under `repository`): the one place the build takes it from for `llms.txt` and the brief, and `check-docs` requires it.
  - Ruling: the starters' state labels (Copied, Copy failed) replace the button's own label for a moment instead of sitting hidden in the page, as the demos' copy buttons already did; the brief's copy button follows.
  - Ruling: Starters moves to second in the Start section, after Getting started, which hands the starters over; Build a prototype follows them. The Starters page describes the starters as Plan section 5 rebuilds them, so Task 19 holds that page to the rebuilt starters.
  - Ruling: Getting started leaves "Change the system" to the README, whose top now gives the same commands; the README's concept and contents describe 2.0.
  - Ruling: LICENSE section 1 no longer names the Vici Mask font, which left with Task 1; the terms are unchanged.
  - Ruling: the Layout page lost its `vc-tint-*` row with the Theming section it linked to; its other 1.x rows (`vc-bg-honeycomb`, `vc-rounded`, `vc-shadow-sm` and `-md`) wait for Task 15, which rewrites the page.
  - Ruling: the screen demo on Build a prototype runs two steps, so its band fits the docs' column at 1024 to 1920 px; with three steps the band's actions wrapped to a second row below 1440 px.
  - Open, for Task 19: on a phone, `vc-figures` keeps the hairline and inset of a figure that wraps to a new row; at a desktop width where the steps don't fit, the band wraps its actions instead of scrolling its steps.
  - Impeccable's detector on the changed pages: what every docs page shows (the search dialog "clipping" a tooltip, a false positive as in Task 13; the shell's spacing; `--` in custom property names counted as em dashes), the compact tables' 1.25 leading, the band's tag and the code colours outside DESIGN.md's light frontmatter, and the flush screen demo, which fills its frame by design.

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
| `scripts/check-fonts.mjs` | Requires Source Serif 4, Source Sans 3 (with italic) and Source Code Pro instead of Bricolage Grotesque, Inter and JetBrains Mono; each family needs a latin and a latin-ext face, and a licence that is the SIL OFL and names it; the token stacks must lead with them. The rule for Vici Mask goes with the font | Task 1: the type of the Exhibit world (D3 approved the drops). Stricter than before: the subsets and the licence's naming are new requirements |
| `scripts/check-render.mjs` | Task 12: a search field's clear button is the set's close icon: the field's pixels, decoded in the page, hold no blue, while a plain search field beside it (the control) shows the browser's blue cross; light theme only. Task 11 (finish review): in the exhibit fixture a bar's note, a key figure's note and the axis numbers at 14 px or more, the notes' lines 1.35 apart, the caption and a bar's label 1.3; each axis number centred on its tick within 1.5 px; the track's hairlines counted from its rendered pixels, n + 1 with the last at its end, and no repeating gradient; a pressed button's check shown and, as the control, one not pressed hidden. The run's steps on the band at 1280, 390 and 320 px: on a phone they scroll inside the band with the step on show in view, also after the run moves on, and the page is no wider than the window; on a desk none is scrolled. The guide's lead 1.3 apart. Task 11: a key figure with a unit before its number (`vc-stat__unit--before`) keeps the unit in front after `Vici.figure()`, with its space on the number's side. Task 9: runs `Vici.figure()` on a fixture: the figure set, its unit kept, `data-vc-changed` set, the mark drawn from zero width for `--vc-highlight-duration` and complete once drawn, an id resolved, `{ mark: false }` leaving no mark; under reduced motion the mark in place with no animation; with the script off and the system in dark, figures, marks and every chapter of the guide show after the main content, its close button and footer don't, and the page is the dark paper; the control, a scripted page with the guide closed, keeps the guide out of the page; with storage blocked, no page errors, the guide opens and the theme toggle works. Task 7: prints an exhibit fixture to PDF without background graphics and finds the claim's highlighter, the point's bar, the rest's bars and the point row in it, each by a colour the fixture gives it alone, with every element forced to economy as the control that loses them; renders the How it works guide from a fixture in light, dark, the toggled dark theme, on a phone and under forced colours: its header merlot and 60 px with its title at 7:1 and its close button's focus ring at 3:1, chapter rows of 40 px with the one on show under the highlighter and the others not, 40 px squares on a phone, Highlight under forced colours; the rendered-shape test allows the ring's orbit (`.vc-ring__cells::before`) beside the radio dot, the switch thumb and the spinner. Task 6: renders the exhibit components from a fixture in light and dark at 1280 px and on a 320 px phone: claim and key figures in the serif with tabular figures, the claim's figure under the highlighter, the caption over an ink rule, the point's bar and value in the point colour and the rest in grey (the rest is the control), bars as long as their values, the table's point row under the highlighter, the decision bar's rule, a hairline between key figures, no overflow, nothing under 13 px. Task 5: renders the band from a fixture in light, dark and the toggled dark theme: merlot `#250010` and 60 px high, its words (7:1 and 4.5:1), its focus ring (3:1) and its selection readable on it, the current section and step marked in rose along its bottom edge and the others not; under forced colours the marks and the side navigation's current page take Highlight; a band painted white is the control. Task 1: its font test asks the browser for Source Serif 4 and Source Sans 3 instead of Bricolage Grotesque and Inter. Task 3: the circle-and-pill test and the hexagon-parts test become one rendered-shape test (every box and its `::before` and `::after` square, round only for the radio dot, the switch thumb and the spinner); a 13 px text floor; under forced colours `mark` and `.vc-mark` keep a Mark background or an underline, with a plain highlight as the control that loses it. The honeycomb tests (edge, overlap, print columns) and their print pass go with the honeycomb | Task 12: a browser surface the shell's search found (craft floor); new test, nothing removed. Task 11: the finish review's material fixes (projector legibility, the bars' registration, the decision's state, reflow on a phone); new tests, nothing removed. Task 11: a gap the specimens found in B05; stricter. Task 9: B05 (`Vici.figure`) and review focus 4 (no script, blocked storage); new tests, nothing removed. Task 7: review focus 2 (print), the guide's look (C09) and the ring's orbit (plan section 2, C15; ruling under Task 7); stricter, nothing removed. Task 1: same test, new families. Task 3: the form rule (R17 as changed, D4), R24 and review focus 1; stricter than before (any radius, pseudo-elements, text size). The honeycomb tests' subject was dropped with Victor's approval (D3) |
| `scripts/build.mjs` with `scripts/lib/design-md.mjs` | Task 12: `--outputs` lists every file the build writes and writes nothing, for checks that must tell sources from generated files (`check-profile`); the stylesheet goes to the docs renderer for the search and the A–Z index. Task 11: `--check` also holds DESIGN.md to the tokens. It fails while DESIGN.md is missing or has no frontmatter `colors:` block, when the block names fewer than four colours, when a colour is not named after a light-theme semantic token, and when a colour's value is not that token's. | Task 12: R22's check reads it; nothing in `--check` changes. K14 as planned and G28, G29: DESIGN.md, written by Impeccable's documenter from the built world, must never describe colours the system doesn't ship; stricter, nothing removed |
| `scripts/check-integrations.mjs` | Task 10: the Exhibit world in each export: Power BI's foreground and background are ink and paper, `tableAccent` the ink, `null` the rest, and the four bar and column charts grey by default; Streamlit's `secondaryBackgroundColor`, `linkColor`, `borderColor`, square corners, its Source faces with serif headings and the six series; Python's `POINT`, `REST`, `cycle()`, `colors()`, `MARKER` and text face, and `use_matplotlib()`'s cycle, markers and font where matplotlib imports; Tailwind's roles, `--font-serif` and square radii; the byline helper's square portrait, 40 px targets and the set's globe. Task 1: the Tailwind theme's display font is read from the tokens instead of being spelled "Bricolage Grotesque" | Task 10: Plan, section 5 (the integrations regenerated in the new world) and D6 (grey with one point); stricter, nothing removed. Task 1: follows the token, so a later change of face can't slip past it. Task 2: six series instead of eight; dark `bg` is dark paper `#13060b`, and the band (`#250010`) and the marker (`#c77d74`) are checked in both themes instead |
| `scripts/check-tokens.mjs` | The world's fixed colours replace the 1.x base rule: merlot 950 `#250010`, 500 `#c77d74`, 200 `#f3cfc9`, night 1 `#13060b` and 2 `#250010`, band and marker in both themes, white light paper. The pastel-character rule becomes a quiet-tint rule for the four status families, and the 1.x families must be gone. Contrast adds ink on the highlighter, text on the band, the marker on the band, the point and the data roles; the feature tone and `on-accent-soft` leave with their tokens; six series instead of eight. New: no bare `var(--vc-…)` may read a custom property that nothing declares | Task 2: the Exhibit palette (D3, D6). Nothing is weakened: every 1.x contrast pair that survives keeps its minimum, and the new rules add pairs (186, from 178) |
| `scripts/check-shape.mjs`, `scripts/lib/shape.mjs` | Task 12: `HEXAGON_PENDING` is empty: `docs.css` lost its last hexagons and `shape.css` its transitional `--vc-hex` geometry, so hexagon geometry now fails in every file; the self-test's clean sample of pending geometry in `docs.css` became a planted one that must fail. Task 7: the ring's orbit joins the round allowlist as one named selector, `.vc-ring__cells::before`, with three planted samples that must still fail (a box riding along with it, a station's square, the orbit under another selector) and a clean one; `framework.css`, `ring.css` and `data.css` leave `HEXAGON_PENDING`, so the self-test's clean sample of pending hexagon geometry moves to `src/docs/docs.css`. Task 6: `data.css`'s entry in `HEXAGON_PENDING` now names Task 7, which squares the risk matrix's markers. Task 5: flat grounds (R19) join it: a gradient whose colours blend (a hard stop, as the highlighter's band, a slider's fill or a striped track, passes), a blur filter and a glow (a shadow with no offset that blurs) fail, in the stylesheets and in pages' styles; masks are left out, as they paint nothing; ten planted and seven clean samples join the self-test. `content.css`, `navigation.css`, `feedback.css`, `overlays.css` and `forced-colors.css` leave `HEXAGON_PENDING`. Task 4: `actions.css` and `forms.css` leave `HEXAGON_PENDING`, so the ban applies to them. New in Task 3: square corners everywhere (border radii resolved through the radius tokens), no round clip or mask, no circle or pill in SVG, CSS data URIs or inline SVG, polygon and hexagon geometry only in the files of `HEXAGON_PENDING`, radius tokens 0 with round at 50%; reports the selector; a self-test of 30 planted and clean samples | Task 12: the pending list shrinks to nothing, as Task 3's ruling requires before 2.0.0; stricter. Task 7: plan section 2 (C15) draws the ring as a hairline circle; the allowance names the orbit alone, so D4's rule for boxes and controls stays as strict (ruling under Task 7), and the pending list shrinks as the plan requires. Task 3: replaces `check-hex` (K02, R17 as changed, D4). It keeps every scan `check-hex` made (CSS, the icons, the logo files, the sprite, pages) and adds the token rule and the pending list |
| `scripts/check-callout.mjs` | Rewritten for the 2.0 callout and alert (Task 5): every tone of both, on the page's ground and on a section's subtle ground, in light, dark and the toggled dark theme, paints no ground of its own; a callout has a rule of 2 px across its top, an alert a full border; rule and icon at 3:1 on the ground, text at 7:1, muted text and links at 4.5:1; a planted pastel callout with a pale rule is caught | C07: callouts and alerts are ruled, not pastel. The 1.x check measured tokens a pastel callout redefined; with no ground of its own a callout keeps the page's tokens, so the check now holds the rule that keeps it so, and adds the alerts. It measures 438 pairs where 1.x measured 555: those were the page tokens the pastel callout redefined; a 2.0 callout redefines none, and `check-tokens` measures the page's own pairs in both themes |
| `scripts/check-guide.mjs`, `scripts/lib/guide.mjs` | Task 9: `guideProblems()` fails a guide whose markup comes after the byline; the self-test plants one, and its two-language page now puts the German guide beside the English one instead of after the byline | With scripting off the guide's chapters stand where its markup sits (Task 9), and the byline is Fixed at the end of the page. Stricter, nothing removed |
| `scripts/check-exhibit.mjs`, `scripts/lib/exhibit.mjs` | New (Task 6): every `figure.vc-exhibit` on the pages and starters has a number in its caption, a source line and one point at most; `exhibitProblems()` for prototypes' own tests; a self-test of 8 planted mistakes and 4 clean samples | Rule R23 of the plan (section 2), so a screen makes one claim per exhibit and says where its figures come from |
| `scripts/check-report-print.mjs` | Task 7: every page of the printed example and of the file of its own must be A4 landscape (842 × 595 points), with a portrait page as its control; the look test follows the brand's icon (`.vc-report__brand .vc-icon`) where the dropped `vc-cell` stood | C16: the report prints as a deck (plan section 2). Stricter: the page size is new; the look test measures the same five parts |
| `scripts/lib/pdf.mjs` | Task 7: `pdfPageSizes()` reads each page's size from its MediaBox and `pdfColours()` the colours a PDF paints (fills, gradient ends, and the PostScript functions in which Chromium writes a hard-edged gradient); `pdfPageTexts()` is unchanged | Read by the new A4 landscape test in `check-report-print` and the print test in `check-render` |
| `scripts/check-targets.mjs` | Task 7: measures a ring's stations as buttons on the Framework view page (12 in light and dark) and catches them without their reach | R11 (40 px targets): the restyled ring's stations are buttons whose words may be two short lines. Stricter, nothing removed |
| `scripts/check-hex.mjs` | Removed, and out of `npm run check` in the same commit as `check-shape` came in | Task 3: it enforced the hexagon that D3 drops; `check-shape` enforces the form that replaces it |
| `scripts/check-icons.mjs`, `scripts/lib/icons.mjs` | New (Task 8): every icon in `src/icons` ruled on the 24 px grid (one 1.6 stroke, flat ends, mitred corners; `<path>` and straight segments only; points on the half-pixel grid inside 2–22; solid marks closed; no hexagon), the set at 86 with `square`, `grid` and `globe` in place of `hexagon`, `honeycomb` and `globe-hex`, the sprite and the stylesheet carrying the same set, and every glyph the build draws into the stylesheet (the select's chevron) on the same stroke; a self-test of 17 planted mistakes and 5 clean drawings | Plan, Task 8 (P05): the icons leave the hexagon (D3) and nothing in them is round (D4). New, so nothing is weakened; `check-shape` keeps its ban on circles and pills in SVG |
| `package.json` (`check` and `check:render` chains) | Task 14: in `check:render`, `node scripts/check-starter-copy.mjs` after `check-trunk`. Task 12: `node scripts/check-profile.mjs` after `check-byline`; in `check:render`, `node scripts/check-trunk.mjs` after `check-render`. Task 8: `node scripts/check-icons.mjs` after `check-shape`. Task 6: `node scripts/check-exhibit.mjs` after `check-counts`. Task 3: `node scripts/check-shape.mjs` in the place of `node scripts/check-hex.mjs` | Task 14: Getting started's promise (Plan section 4) joins the chain. Task 12: R22 and N08 join the chains. Task 8: the icon rule joins the chain. Task 6: R23 joins the chain. Task 3: same position in the chain, after `build --check` |
| `scripts/lib/separation.mjs` | Adds the point against danger text (ΔOK 0.06) | Task 2: an exhibit's marked value must never read as an error |
| `scripts/lib/docs.mjs` | Task 14: the starters are read once: published in `starters/` with their links into `../`, and copied with the same links into `vici/` for `assets/docs/starters.js`; `@starters-exhibit` (Exhibit 1 with Copy, on the home and Getting started from one source; the guide each opens with read from its file), `@vici-files` (what `vici/` holds, failing the build when `dist/` gains or loses a file the list doesn't match), `@copy-button`, `@swatch` (a colour token with its sample) and `@generated-file` (a file the build wrote, shown as written); the brief takes the docs' address for `{{docs}}`; `llms.txt` from `scripts/lib/llms.mjs`. Task 13: the changelog page from `CHANGELOG.md`; `@parts-exhibit`, rendered with the home page after every other page; the home, the changelog and the A–Z index place no classes. Task 12: the shell: the band's sections, the current section's pages, the sections for the phone's menu, the strip under the band, the pager and On this page; bodies first, so the A–Z index (`components/classes.html`) and the search index are made from the rendered pages; the 404 page; each token's row on the Tokens page carries an id, and the names come from `cssVarName()`. Task 2: the colour page's token lists lose the removed roles (feature, `accent-soft`, `data-7`, `data-8`) and gain the Exhibit roles; status families are named red, amber, green, blue. Task 3: the radius scale draws `--vc-radius-round` as a radio dot, never on a plain box | Task 14: Plan section 4 (Getting started hands over a starter; the four starters with Copy from one source) and Phase 1's F5 (one list of the files a page needs). Task 12: Plan section 4 (the docs shell) and N01, N06, N08; the renderer reads the tokens and the pages, so search and the A–Z index follow them. The docs renderer reads the tokens, so it follows them; Phase 5 rewrites the pages |
| `scripts/check-trunk.mjs` | New (Task 12): the trunk test on one page of each type (home, a page of each section, the A–Z index, the 404 page) at 1280 and 375 px: site, page, sections, the section's pages, you are here and search, the phone's menu one tap away and closing on Escape; then search at both widths by / and by the band's button, finding a class, a token and a page whose addresses exist, arrows and Enter, no results offering the A–Z index, Escape giving the focus back; a self-test breaks a real page three ways | N08 and Plan section 4's states; new, nothing weakened |
| `scripts/check-profile.mjs` | New (Task 12): the website address appears in no file of the repository's folder but `src/brand/profile.json`, apart from the build's outputs (`build.mjs --outputs`), Python's caches and the records of past work; it walks the folder rather than asking git, so `npm run check` runs in a copy without `.git` (the gates' negative controls run it so); a self-test plants the address as stored, without its scheme and as the start of a deeper path | R22, which was reviewed by hand (G51) |
| `scripts/check-starter-copy.mjs` | New (Task 14): on the home and Getting started, Copy puts each of the four starters on the clipboard as `starters/` has it, with its links into `vici/` instead of `../`, and both pages hand over the same four; each copy, saved as `index.html` beside a `vici/` folder holding `dist/` and `assets/`, opens from disk without an error, a failed request or a request outside its folder, loads Source Sans 3 and Source Serif 4, and passes the byline, writing and AI-notice checks; the app, dashboard and blank starters also pass the guide's content check and its browser test, and the blank starter keeps its strict policy; the `sed` line the brief and `llms.txt` give agents with a clone makes the same copy | Plan section 4: Getting started hands over a starter that passes every check. New, nothing weakened |
| `scripts/check-docs.mjs` | Task 14: what agents read first: `llms.txt` and `start/prototype-brief.md` exist; every address in them under the docs' own (`package.json`'s homepage, which must be that address) resolves to a file and, where it names one, a section; every `vc-` class they name is in `dist/vici.css`, every `--vc-` property is declared there, every `Vici.*` call is one `dist/vici.js` offers, and every check function the brief names is exported by a file named on its line, with a self-test of six planted mistakes and a clean line; `llms.txt` opens with Vici's name and a summary and lists every docs page and starter. Task 13: the changelog page is required and has a section for every version `CHANGELOG.md` lists; the home page links from its main content to Getting started, the four starters, the changelog and the A–Z index, and keeps to 450 words there. Task 12: the 404 page and the A–Z index are required; the A–Z index has a row for every class in `dist/vici.css`; the Tokens page names only properties the stylesheet declares; the search index holds every docs page but the 404, every class and every token, and each of its addresses resolves | Task 14: G37 and the brief's promise that its links work: an agent sent to a page, class or function that isn't there is the cold start's worst failure; new rules, nothing weakened. Task 13: the release log stays off the home (H5); stricter. The docs shell (K06); stricter, nothing removed. The declared-names rule found the component layer misnamed on the Tokens page |
| `scripts/lib/search.mjs` | New (Task 12): `cssClasses()`, `classPlaces()` (where a class is shown), `searchIndex()` and `searchIndexScript()`, read by the build; Task 13: a place carries how often its page names the class, so a family can list its blocks the most shown first | N01: the search and the A–Z index come from the rendered pages, so they can't drift |
| `scripts/lib/markdown.mjs` | New (Task 13): `markdownHtml()` and `inlineHtml()`, the Markdown of the repository's notes as HTML, read by the build for the changelog page | The release log gets a page of its own (Plan section 4), made from the file it is kept in |
| `scripts/lib/llms.mjs` | New (Task 14): `renderLlms()`, the text of `llms.txt`: what Vici is, what every page keeps, the four starters with the `sed` line that copies one, and every docs page with its description by section, at the docs' published address | G37: `llms.txt` generated from the same sources as the site, so `build --check` fails on a hand edit |
| `scripts/lib/tokens.mjs` | Task 12: `cssVarName()`, the one function that names a token's custom property, used by the build and the docs | The Tokens page had its own copy, which named the component layer wrong |

## Decisions

| Id | Decision | Recommendation | Answer | Status |
|---|---|---|---|---|
| D1 | The direction for Vici 2.0 | Comes with the specimens at Stop 1 | Exhibit, chosen at Stop 1 with the question tool on 3 December 2026; Abfahrt is the challenger on record | answered, 3 December 2026 |
| D2 | Class and token names | Keep `vc-` and every name whose role survives (Plan, section 3) | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D3 | The drops: hexagon primitives, `vc-tint-*`, `vc-progress-hex`, `vc-shadow-sm` and `-md`, the pastel families and series, cell and hexagon tokens, the bounce easing, and the fonts Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask | Approve; each gets a replacement in the migration guide | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D4 | What may be round | Only the radio dot, the switch thumb and the spinner | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D5 | The highlighter's hard-edged band, drawn with a background gradient | Approve as the one exception to the gradient ban | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D6 | Charts | Grey with one point; six colour-blind-safe series; beyond six, a table or small multiples | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D7 | The caption word in German | "Abbildung" (English "Exhibit") | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D8 | Component docs | Family pages, code first, plus a generated A–Z class index | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D9 | The app starter's sidebar | Drop it; steps in the band's tracker, byline in the footer strip | Approved as recommended at Stop 2 | answered, 3 December 2026 |
| D10 | The vendored layout | Keep `vici/dist/` plus `vici/assets/fonts/` | Approved as recommended at Stop 2 | answered, 3 December 2026 |

## Requirements

The requirements from the brief, each with the check that decides it today, or `review` and its evidence where no check can. The plan (Phase 3) adds the checks marked "to add"; this table is updated as they land.

| Id | Requirement | Check | Evidence |
|---|---|---|---|
| Q01 | Plain HTML and CSS with an optional script: no framework, nothing to install or build for the people using it | review | `package.json` has no dependencies; a page works with `vici.min.css` alone. To add: a render check of a classless page and of a page without the script |
| Q02 | Works from a vendored `vici/` copy and offline | `scripts/check-starter-copy.mjs` | Each starter's copy opens from disk beside a `vici/` copy of `dist/` and `assets/`, with its fonts loaded and no request outside its folder (Task 14); gate G11 renders a vendored copy offline with every font loaded |
| Q03 | Vici loads nothing from a third-party host, so a page under a strict content security policy works | `scripts/check-render.mjs`, `scripts/check-policy.mjs` | Render fails on failed requests; the blank starter carries a strict policy |
| Q04 | Fonts and icons are self-hosted under licences that allow redistribution | `scripts/check-fonts.mjs`, `scripts/check-icons.mjs` | Source Serif 4, Source Sans 3 and Source Code Pro as local WOFF2 under the OFL, each licence beside it (Task 1); the icons are Vici's own SVG, drawn for it and held to its rule (Task 8) |
| Q05 | WCAG 2.2 AA for every colour pair the system defines, in every theme, checked by the build | `scripts/check-tokens.mjs`, `scripts/check-callout.mjs` | 178 pairs in light and dark; 555 callout pairs |
| Q06 | Full keyboard use | `scripts/check-guide-render.mjs`, `scripts/check-dialog-render.mjs`, `scripts/check-trunk.mjs` | The guide, dialogs and counts by keyboard. To add: a keyboard pass over every interactive demo Task 12: the docs search by keyboard (/, arrows, Enter, Escape) and the phone's menu (Escape gives the focus back) in `check-trunk`. |
| Q07 | Visible focus on every control | `scripts/check-dialog-render.mjs` | Checked for dialog bodies only. To add: a focus-ring check over every focusable element in both themes |
| Q08 | Reduced motion respected | `scripts/check-dialog-render.mjs`, `scripts/check-render.mjs` | Checked for dialogs, and for the highlighter's draw: under reduced motion `Vici.figure()` puts the mark in place with no animation (Task 9). To add: every animated component |
| Q09 | Windows contrast themes (forced colours) | `scripts/check-render.mjs` | The highlighter keeps a Mark background under forced colours, rendered with a control that loses its highlight (Task 3); the band's marks and the side navigation's current page take Highlight (Task 5), and so does the guide's chapter on show (Task 7); `src/css/forced-colors.css` covers the components, the ring's squares, the risk matrix's markers and a pointed framework item included (Task 7). To add: a forced-colours render of every component |
| Q10 | Reflow at 320 px | `scripts/check-render.mjs` | Every page and starter at 320 px without overflow |
| Q11 | Light and dark themes, for projectors, laptops and phones | `scripts/check-render.mjs`, `scripts/check-tokens.mjs` | Every page rendered in both; contrast in both |
| Q12 | British English and German; every built-in word translatable | `scripts/check-docs.mjs`, `scripts/check-guide.mjs` | `lang` is en-GB or de; the guide self-test accepts a German guide. To add: a check that `vici.js` writes no English of its own |
| Q13 | Data first: tabular figures where numbers live | `scripts/check-figures.mjs` | Number cells share one figure width; text cells don't |
| Q14 | A chart palette that colour-blind viewers can tell apart | `scripts/check-tokens.mjs` | data-1 to data-6 apart under protan, deutan and tritan simulation |
| Q15 | Every number with its unit | review | Needs reading: the Writing guideline's rule, the partner review |
| Q16 | Reports print cleanly | `scripts/check-report.mjs`, `scripts/check-report-print.mjs`, `scripts/check-render.mjs` | Printed to PDF and read back: footer and page numbers on every page, A4 landscape with a portrait control (Task 7); exhibits printed without background graphics keep their highlighter, bars and point row, with an economy control (`check-render`, Task 7) |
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
| C06 | component | Navigation: `vc-header`, `vc-sidenav`, `vc-footer`, `vc-tabs`, `vc-breadcrumb`, `vc-pagination`, `vc-stepper`, `vc-step`, `vc-carousel`, `vc-skip-link` | change | `scripts/check-render.mjs`, `scripts/check-trunk.mjs` | Steps as buttons (the guide's rail) and `--vc-step-fill` carry over. Task 12: the docs list the current section's pages only, the four sections move into the phone's menu, a strip under the band names section and page |
| C07 | component | Feedback: `vc-alert`, `vc-callout`, `vc-toast`, `vc-toast-region`, `vc-tooltip`, `vc-tooltip-anchor`, `vc-progress`, `vc-progress-field`, `vc-spinner`, `vc-skeleton`, `vc-skeleton-lines`, `vc-empty` | change | `scripts/check-callout.mjs`, `scripts/check-docs.mjs` | Tooltips only on focusable elements and never the only place for what the story needs (Sovereignty Assessment); callout ink follows the new palette |
| C08 | component | Overlays: `vc-dialog`, `vc-popover`, `vc-menu` | change | `scripts/check-dialog-render.mjs` | Reduced motion stills the backdrop; a scrolling body shows its focus ring inside the edge |
| C09 | component | How it works guide: `vc-guide` | change | `scripts/check-guide.mjs`, `scripts/check-guide-render.mjs`, `scripts/check-render.mjs` | Fixed: content and behaviour stay as section 3 of `V2_PLAN.md` defines them. Restyled in Task 7: the header is the merlot band, the chapter on show carries the highlighter across its row; `check-render` renders its look |
| C10 | component | Live-run dialog: `vc-live` | change | `scripts/check-live.mjs`, `scripts/check-live-fit.mjs` | Built for SWOT Challenger; the AI notice, the key field's rules and the fit from 1280 × 720 to 1920 × 1080 carry over. Restyled in Task 7: the estimate stands between hairlines |
| C11 | component | Data display: `vc-table`, `vc-table-wrap`, `vc-table-toolbar`, `vc-num`, `vc-stat`, `vc-count`, `vc-sparkline`, `vc-legend`, `vc-chart` | change | `scripts/check-figures.mjs`, `scripts/check-counts.mjs` | A count opens what it counts; tabular figures in number cells only; key figures never contradict the screen |
| C12 | component | Risk matrix: `vc-risk` | change | `scripts/check-risk.mjs` | Built for SWOT Challenger. Restyled in Task 7: markers are numbered ink squares, bands flat square tints, axes in sentence case |
| C13 | component | Horizon strip: `vc-horizon` | change | `scripts/check-horizon.mjs` | Built for PESTEL Challenger. Restyled in Task 7: flat square lanes |
| C14 | component | Framework view: `vc-framework`, `vc-item` | change | `scripts/check-framework.mjs`, `scripts/check-render.mjs` | Built for SWOT and Business Model Canvas Challengers; states as a mark and a word. Restyled in Task 7 as ruled cells |
| C15 | component | Ring: `vc-ring` | change | `scripts/check-ring.mjs`, `scripts/check-shape.mjs`, `scripts/check-targets.mjs` | Built for PESTEL Challenger. Rebuilt in Task 7 as a hairline orbit with six stations, a list where it has no room; the orbit is the one round line `check-shape` names (ruling under Task 7); stations are 40 px targets |
| C16 | component | Report: `vc-report`, `vc-report-file` | change | `scripts/check-report.mjs`, `scripts/check-report-print.mjs`, `scripts/check-render.mjs` | Prints alone with its footer; light scheme in print. Task 7: prints as a deck on A4 landscape, exhibits keep their colours |
| S01 | component | Shape primitives: `vc-hex`, `vc-hex-ring`, `vc-capsule`, `vc-cell`, `vc-hex-img`, `vc-honeycomb`, `vc-tile`, `vc-bg-honeycomb`, `vc-rounded`, and `vc-progress-hex` | drop | `scripts/check-shape.mjs` | Approved by Victor at Stop 2 (D3), 3 December 2026: the hexagon leaves with the Exhibit world; each gets its replacement in the migration guide (Plan, section 3), and `check-shape` keeps boxes square |
| S02 | component | Icon sizing: `vc-icon` | keep | `scripts/check-render.mjs` | Behaviour, not shape |
| U01 | component | Layout: `vc-container`, `vc-section`, `vc-stack`, `vc-flow`, `vc-cluster`, `vc-grid`, `vc-grid-12`, `vc-span-*`, `vc-split`, `vc-center` | change | `scripts/check-render.mjs` | Spacing scale and rhythm come from the new world (refactoring-ui) |
| U02 | component | Type utilities: `vc-display`, `vc-h1`, `vc-h2`, `vc-h3`, `vc-h4`, `vc-h5`, `vc-h6`, `vc-lead`, `vc-caption`, `vc-text-xs`, `vc-text-sm`, `vc-text-md`, `vc-text-lg`, `vc-text-muted`, `vc-text-subtle`, `vc-text-accent`, `vc-tabular`, `vc-mono`, `vc-medium`, `vc-semibold`, `vc-balance`, `vc-truncate`, `vc-nowrap`, `vc-align-center`, `vc-align-end` | change | `scripts/check-figures.mjs` | The type scale and faces come from web-typography |
| U03 | component | Surfaces: `vc-surface`, `vc-surface-subtle`, `vc-surface-inverse`, `vc-shadow-lg`, `vc-border` | change | `scripts/check-tokens.mjs` | Ruled surfaces; one shadow for overlays |
| U05 | component | Tints and small shadows: `vc-tint-*`, `vc-shadow-sm`, `vc-shadow-md` | drop | `scripts/check-tokens.mjs` | Approved by Victor at Stop 2 (D3), 3 December 2026: the pastel families go; `vc-surface-subtle` or `vc-mark` and `vc-border` replace them |
| U04 | component | Visibility: `vc-visually-hidden`, `vc-hide`, `vc-hide-mobile`, `vc-hide-desktop`, `vc-when-light`, `vc-when-dark`, `vc-js` | keep | `scripts/check-render.mjs` | Behaviour, not look; `vc-when-light` and `vc-when-dark` carry the header logo under a strict policy |
| B01 | behaviour | `vici.js`: theme toggle and theme set (`data-vc-theme-toggle`, `data-vc-theme-set`), `vici-theme.js` before first paint | keep | `scripts/check-policy.mjs`, `scripts/check-storage.mjs` | Only `vc-theme` persists |
| B02 | behaviour | `vici.js`: dialogs, menus, popovers, tabs, carousel, accordion, dismissable alerts, toasts (`Vici.toast`), copy buttons (`Vici.copy`), sortable tables, select status, indeterminate checkboxes, slider fill and currency output | keep | `scripts/check-dialog-render.mjs`, `scripts/check-render.mjs` | Every visible word comes from the markup, so German pages need no script change |
| B03 | behaviour | `vici.js`: the guide (`data-vc-guide*`, `vc:guidechange`, `vc:guideclose`, once per tab, `?guide=0`, `?guide=present`) | keep | `scripts/check-guide-render.mjs` | Fixed |
| B04 | behaviour | `vici.js`: drop zone (`vc:files`), counts that open lists, `vc-attention`, report print, prepare and file (`Vici.report`) | keep | `scripts/check-dropzone.mjs`, `scripts/check-counts.mjs`, `scripts/check-report-print.mjs` | Carried over from the prototypes |
| B05 | behaviour | `vici.js`: `Vici.figure(el, text, options)` sets a key figure and draws the highlighter on it; without scripting the guide's chapters stand in the page | new | `scripts/check-render.mjs`, `scripts/check-guide.mjs` | Task 9: the Exhibit world's one motion (the direction contract) and review focus 4; the guide's markup comes before the byline so the no-script guide never stands after it |
| K01 | check | check-tokens | change | `scripts/check-tokens.mjs` | Contrast for every pair in every theme, the status separations and the colour-blind chart palette stay; the merlot `#250010` assertion and the ramp rules follow the new palette |
| K02 | check | check-hex | change | `scripts/check-shape.mjs` | Replaced by check-shape in Task 3 (listed under Changed checks): square corners except the radio dot, the switch thumb and the spinner; hexagon geometry only in the files still waiting for their restyle |
| K03 | check | check-fonts | change | `scripts/check-fonts.mjs` | Requires the three 1.x families today; the approved type choice decides which, self-hosting and licences stay |
| K04 | check | check-integrations | change | `scripts/check-integrations.mjs` | Expects the merlot values; follows the new palette |
| K05 | check | check-render | change | `scripts/check-render.mjs` | Its hexagon and roundness tests follow the form language; console errors, failed requests, phone overflow, 320 px, wide layout and fonts stay |
| K06 | check | check-docs | change | `scripts/check-docs.mjs` | Required topics follow the new docs structure; links, metadata, `lang` and the writing rules stay. Task 12: the 404 page and the A–Z index required, the search index's addresses resolve, the Tokens page names only declared properties |
| K07 | check | check-byline | change | `scripts/check-byline.mjs` | Fixed rule; adapts to new class names |
| K08 | check | check-guide, check-guide-render | change | `scripts/check-guide.mjs`, `scripts/check-guide-render.mjs` | Fixed standard; adapts to new class names |
| K09 | check | check-logo | keep | `scripts/check-logo.mjs` | The marks are Fixed |
| K10 | check | check-ai, check-storage, check-policy, check-ids, check-counts | keep | `scripts/check-ai.mjs`, `scripts/check-storage.mjs`, `scripts/check-policy.mjs`, `scripts/check-ids.mjs`, `scripts/check-counts.mjs` | Rules from the prototypes' reviews; they follow renamed classes |
| K11 | check | check-framework, check-ring, check-dropzone, check-risk, check-horizon, check-live, check-report | keep | `scripts/check-framework.mjs`, `scripts/check-ring.mjs`, `scripts/check-dropzone.mjs`, `scripts/check-risk.mjs`, `scripts/check-horizon.mjs`, `scripts/check-live.mjs`, `scripts/check-report.mjs` | Component rules; they follow renamed classes |
| K12 | check | check-callout | change | `scripts/check-callout.mjs` | Rewritten in Task 5: callouts and alerts are ruled, not pastel, with their rule, icon and text measured on paper in both themes (Changed checks) |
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
| R17 | rule | Cells, not circles: nothing round, every would-be-round part a flat-top hexagon | change | `scripts/check-shape.mjs`, `scripts/check-render.mjs` | Became "square corners; round only for the radio dot, the switch thumb and the spinner" (D4), checked in the sources and rendered (Task 3); the ring's orbit is the one drawn circle beside them (Task 7, plan section 2, C15) |
| R18 | rule | Merlot `#250010` is the deep base | change | `scripts/check-tokens.mjs` | Open in the brief; Vertex is drawn in merlot, so a palette that leaves it must still sit beside it |
| R19 | rule | Flat pastel grounds, no blurred gradients or glows | change | `scripts/check-shape.mjs` | Flat paper and merlot fields since Task 5: `check-shape` fails a gradient that blends, a blur filter and a glow; hard stops pass, as the highlighter's band (D5) draws one. No check enforced it in 1.x |
| R20 | rule | Relative docs links; generated files never edited by hand; `lang` en-GB or de | keep | `scripts/check-docs.mjs` | Working rules |
| R21 | rule | SIMULATION or LIVE in the prototype header; open-source or synthetic data, labelled; the partner review; no link to a project's own repository | keep | review | Build a prototype and its brief |
| R22 | rule | The website address lives only in `src/brand/profile.json` | keep | `scripts/check-profile.mjs` | Fixed. Checked since Task 12: no file but `src/brand/profile.json` spells the address out, apart from the build's outputs and the records |
| R23 | rule | Every exhibit has a numbered caption, a source line and at most one point: `exhibitProblems()` | new | `scripts/check-exhibit.mjs` | Task 6; the Exhibit direction's one claim per exhibit, with its source |
| P01 | page | Docs: home, Start (Getting started, Build a prototype, Theming, Integrations, Starters, Tokens, Licence), Guidelines (Principles, Writing, Colour, Typography, Hexagon, Layout, Elevation, Motion, Icons, Data visualisation, Accessibility), Components (Actions, Forms, Content, Navigation, Feedback, Overlays, Data display, Framework view, Report, How it works guide), Brand (Logo, Byline and profile links) | change | `scripts/check-docs.mjs` | Rebuilt by the new world's rules to the structure Impeccable's shape sets in the plan |
| P02 | page | Starters: app (Atlas), dashboard, landing, blank | change | `scripts/check-guide.mjs`, `scripts/check-byline.mjs` | Rebuilt; the landing starter becomes the template for Victor's site |
| P03 | page | The prototype brief (`src/docs/prototype-brief.md`) | change | | Rewritten with writing-for-agents; its rules carry over |
| P04 | page | Integrations: Power BI themes, Streamlit themes and byline helper, Python palette, Tailwind theme | change | `scripts/check-integrations.mjs` | Regenerated from the new tokens |
| P05 | page | Icons: 86 in `src/icons/` | change | `scripts/check-icons.mjs`, `scripts/check-shape.mjs` | Redrawn in Task 8: ruled on the 24 px grid with one 1.6 stroke, flat ends and mitred corners, straight segments only, no hexagon; `square`, `grid` and `globe` replace `hexagon`, `honeycomb` and `globe-hex`; check-shape keeps check-hex's ban on circles and pills in SVG |
| P06 | page | Tokens (`src/tokens/tokens.json`, `scripts/palette.mjs`) and fonts (`assets/fonts/`) | change | `scripts/check-tokens.mjs`, `scripts/check-fonts.mjs` | Rebuilt in three layers: primitive, semantic, component; Source Serif 4, Source Sans 3 and Source Code Pro |
| P08 | page | The 1.x fonts: Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask in `assets/fonts/` | drop | `scripts/check-fonts.mjs` | Approved by Victor at Stop 2 (D3), 3 December 2026: replaced by the Source families |
| P07 | page | Victor's marks (`assets/logo/`, `assets/brand/`, `scripts/lib/logos.mjs`, `src/brand/wordmarks.json`) and `src/brand/profile.json` | keep | `scripts/check-logo.mjs` | Fixed |
| N01 | new | Search in the docs, from a generated static index | new | `scripts/check-trunk.mjs`, `scripts/check-docs.mjs` | V2 decision D8; the trunk test fails without it. Task 12: a dialog over `assets/docs/search-index.js`: pages, sections, classes and tokens |
| N02 | new | `llms.txt`, generated by the build | new | | V2 decision D9 and the brief |
| N03 | new | `DESIGN.md` and `.impeccable/design.json`, with a build check of its token block | new | | The brief |
| N04 | new | The vici plugin and its skill (`.claude-plugin/marketplace.json`, `integrations/claude/`) | new | | The brief |
| N05 | new | The migration guide from 1.x with the old-to-new map | new | | The brief |
| N06 | new | A 404 page and redirect pages for moved addresses | new | `scripts/check-docs.mjs`, `scripts/check-trunk.mjs` | V2 decision D11. Task 12: the 404 page; the redirect pages come with the first moved page in Task 15 (ruling under Task 12) |
| N07 | new | The diagram-design profile (`integrations/diagram-design/vici.md`) | new | | The brief |
| N08 | new | A structural trunk-test check over every page type | new | `scripts/check-trunk.mjs` | The brief's trunk test, made checkable (Task 12) |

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

Written on 3 December 2026 with superpowers:writing-plans. Victor approved it at Stop 2 the same day, with every recommendation (D2–D10) and no changes. The design doc is the Exhibit direction contract above plus this file; the brief is `rework/BRIEF.md`.

> **For agentic workers:** execute inline with superpowers:executing-plans, on `rework/ground-up` in the clone, no extra worktree (the brief's choice). Copy each "Task N: complete" line into Status; a new chat resumes from those lines and `git log`.

**Goal:** Vici 2.0.0: the Exhibit world as tokens, components and checks, the docs site and four starters rebuilt by its rules, and Vici available to every future Claude session.

**Architecture:** One token source (`src/tokens/tokens.json`) in three layers feeds one build (`scripts/build.mjs`) that writes `dist/`, the integrations, the docs, `llms.txt`, the search index and the skill's references. Every rule that can be decided by a script is a check in `npm run check` or `npm run check:render`, changed in the same task as the rule it enforces.

**Tech stack:** plain HTML, CSS and one optional script; Node 22 for the build and checks; Playwright with Chromium for the render checks. No framework, nothing to install for users.

**Spec:** `rework/BRIEF.md`; Direction ("The direction contract") and the Phase 1 records in this file; `.impeccable/surfaces/src-starters-app-html.md`.

### Global constraints

- Fixed: nothing under `assets/logo/` or `assets/brand/` changes; `scripts/lib/logos.mjs` and `src/brand/wordmarks.json` change only for new token names; the goal node stays `#c77d74`.
- Byline: "Built by", Victor's name, LinkedIn and website from `src/brand/profile.json`, both `rel="author"`, at the end of every page, never in the guide or a dialog.
- Guide: titles "How the prototype/demo/challenge/showcase works" (German forms too), chapters what, how, present (3–8), a presenting chapter of 3–7 timed steps, once per tab, `?guide=0`, `?guide=present`, translatable words.
- Plain HTML and CSS plus an optional script; works from a vendored `vici/` copy, offline; nothing from a third-party host; fonts and icons self-hosted under OFL-like licences.
- WCAG 2.2 AA for every colour pair in every theme, checked by the build; full keyboard use; visible focus; reduced motion; Windows contrast themes; reflow at 320 px.
- Light and dark; British English and German, every built-in word translatable; tabular figures; a colour-blind-safe chart palette; every number with its unit; reports print cleanly.
- Never delete or weaken a check to make it pass; edit sources only; end every task with `node scripts/build.mjs` and `npm run check`.

### Review focus

Five conditions no task's main test exercises, most likely first, each pinned by a test in the task that owns it:

1. Windows contrast themes: the highlighter is a background, which forced colours remove. The marked words must stay marked (Task 3).
2. Print: browsers drop backgrounds, so the highlighter, the bars and the point would print blank (Task 7).
3. German at 1280 px: longer step names and "Abbildung" captions must not wrap or overflow the band (Task 19).
4. No script or blocked storage: key figures, marks and the guide's content still render; the theme falls back to the system's (Task 9).
5. Short screens, 1280 × 720 and 1024 × 768: the decision bar and the byline stay in view while the exhibits scroll (Task 19).

### 1. Architecture

**Token layers**, all in `src/tokens/tokens.json` (DTCG style, as today):

| Layer | Group | What it holds | Emitted as |
|---|---|---|---|
| Primitive | `color.*` ramps of 11 steps, `font`, `space`, `radius`, `control`, `stroke`, `duration`, `easing`, `z`, `breakpoint`, `container`, `shadow` | Raw values | `--vc-<group>-<name>` |
| Semantic | `theme.light`, `theme.dark` | Roles: paper, ink, rules, band, point, highlight, status, data | `--vc-<role>`, switched by `[data-vc-theme]` and `prefers-color-scheme` |
| Component | `component.*` (new) | Values components share and integrations read: band height, tracker mark, exhibit rule, claim and figure sizes, highlight duration | `--vc-<component>-<prop>` |

Colour primitives, from `scripts/palette.mjs`:

- `merlot`, anchored: 950 `#250010` (ink and band), 800 `#5c1230` (the point), 700 `#8f2f42` (links), 500 `#c77d74` (the goal node, the marker; its 1.x step), 200 `#f3cfc9` (the highlighter); the other steps interpolated in OKLCH.
- `neutral`: merlot-tinted greys for rules, muted text and the grey data; 50 `#f7f3f1`.
- `red`, `amber`, `green`, `blue`: status families at print-like chroma (replace `coral`, `honey`, `sage`, `fjord`).
- `night`: the dark theme's merlot-black grounds, from `#13060b`.
- Data: `--vc-data-point`, `--vc-data-rest` and six categorical series `--vc-data-1` to `--vc-data-6`, colour-blind-safe; `--vc-seq-*` (merlot, one hue) and `--vc-div-*` (blue to merlot through neutral).

Semantic names keep 1.x's where the role survives (`bg`, `bg-subtle`, `surface*`, `text*`, `border*`, `accent*` for the primary action, `focus`, `scrim`, `info-*`, `success-*`, `warning-*`, `danger-*`, `neutral-*`), with new values. New roles: `band`, `band-hover`, `on-band`, `on-band-muted`, `point`, `highlight`, `marker` (always `#c77d74`). The full map is in section 3.

`scripts/palette.mjs` keeps its interface (`STEPS`, print by default, `--write` updates the `color` group) and its OKLCH maths; the families, anchors and ladders change as above. The pastel ladder goes.

`scripts/build.mjs` keeps every output it has and adds:

| New output | Made by | Checked by |
|---|---|---|
| `component` tokens in `dist/vici-tokens.css` and `dist/tokens.json` | `tokensCss()`, `tokensJson()` | `build --check`, `check-tokens` |
| `llms.txt` at the root | `renderLlms()` in new `scripts/lib/llms.mjs` | `build --check` (G37) |
| `search-index.json` at the root, for the docs search | `searchIndex()` in new `scripts/lib/search.mjs` | `build --check`, `check-trunk` |
| `404.html` and redirect pages for moved addresses, from `src/docs/redirects.json` | `renderDocs()` | `check-docs`, G52 |
| The skill's references under `integrations/claude/skills/vici/references/` | `skillReferences()` in new `scripts/lib/skill.mjs` | `build --check` (G32) |
| DESIGN.md's frontmatter colours against the light theme | `designMdProblems()` in new `scripts/lib/design-md.mjs`, run by `--check` | G28, G29 |

`dist/` ships what it ships today: `vici.css`, `vici.min.css`, `vici-tokens.css`, `vici.js`, `vici-theme.js`, `vici-icons.svg`, `tokens.json`. The vendored layout stays `vici/dist/` plus `vici/assets/fonts/`, so a 1.x prototype upgrades by copying the same two folders.

Fonts: Source Serif 4, Source Sans 3 (with italic) and Source Code Pro as variable WOFF2 from `@fontsource-variable` (OFL-1.1), latin and latin-ext, in `assets/fonts/` with their licences. Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask leave (decision D3).

### 2. The inventory's fates

The Phase 1 inventory stands; with Exhibit chosen, these are the final fates of the rows that change. Rows not listed keep the fate the inventory gives them. A `drop` waits for Victor's approval (D3).

| Id | Fate | What changes |
|---|---|---|
| C01 Actions | change | Square; primary in ink, secondary outlined, quiet link; `vc-attention` becomes a rose outline that settles |
| C02 Forms | change | Square fields with hairline borders, labels above; radio dot and switch stay round (D4) |
| C03 Drop zone | change | Ruled area with a dashed edge; rule kept |
| C04 Content | change | `vc-card` becomes a ruled panel without shadow; square avatars with the name beside them; tags at 13 px or more |
| C05 Byline | change | Look only; parts and placement are Fixed |
| C06 Navigation | change | `vc-header` becomes the merlot band; `vc-stepper` in the band is the deck's tracker with the rose underline; `vc-sidenav` lists the current section only; `vc-tabs` underline in rose |
| C07 Feedback | change | Callouts and alerts ruled, not pastel; `vc-progress-hex` dropped into `vc-progress` |
| C08 Overlays | change | Square; one overlay shadow |
| C09 Guide | change | Look only: merlot head, chapter list with the highlighter on the current chapter |
| C10 Live-run dialog | change | Look only |
| C11 Data display | change | `vc-stat` is the key figure (serif numerals); new exhibit components (below) |
| C12 Risk matrix | change | Markers become numbered squares |
| C13 Horizon strip | change | Look only |
| C14 Framework view | change | Ruled cells; state as mark and word |
| C15 Ring | change | A hairline circle with six labelled stations around the centre |
| C16 Report | change | Prints as a deck: numbered exhibits with sources, A4 landscape |
| S01 Shape primitives | drop, except `vc-icon` (keep) | `vc-hex`, `vc-hex-ring`, `vc-hex-img`, `vc-capsule`, `vc-cell`, `vc-honeycomb`, `vc-tile`, `vc-bg-honeycomb`, `vc-rounded` |
| U01 Layout | keep names, change values | Spacing from the new scale |
| U02 Type utilities | keep names, change values | `vc-display` and `vc-h*` in Source Serif 4 |
| U03 Surfaces | change; `vc-tint-*`, `vc-shadow-sm`, `vc-shadow-md` drop | Ruled surfaces; one shadow for overlays |
| U04 Visibility | keep | |
| B01–B04 | keep | |
| B05 (new) | new | `Vici.figure(el, text)`: sets a key figure and draws the highlighter; instant under reduced motion |
| K01 check-tokens | change | Anchors 950 `#250010` and 500 `#c77d74`; highlighter and band pairs; pastel rules go; status and series separations stay |
| K02 check-hex | replaced by `check-shape` | Square corners except the allowlist (D4); listed under Changed checks |
| K03 check-fonts | change | The three Source families, self-hosted, licences beside them |
| K04 check-integrations | change | New values |
| K05 check-render | change | The hexagon and roundness tests become a rendered-shape test; adds the 13 px text floor and the forced-colours mark |
| K06 check-docs | change | Required topics follow the new structure; the gradient ban allows the highlighter's hard-edged band only (D5) |
| K07, K08 | keep | Class names stay (D2) |
| K09–K11, K13 | keep | K11's risk and ring checks follow the new markers |
| K12 check-callout | change | New callout tones |
| K14 build --check | change | Adds DESIGN.md, `llms.txt`, the search index, redirects and the skill's references |
| R17 Cells, not circles | change | Becomes "square corners; round only for the radio dot, the switch thumb and the spinner", enforced by `check-shape` |
| R18 Merlot `#250010` is the deep base | keep | Ink and band |
| R19 Flat grounds | change | Flat paper and merlot fields; no soft gradients or glows; the highlighter's hard-edged band is the one gradient (D5) |
| R22 Address only in profile.json | keep, now checked | New `scripts/check-profile.mjs` |
| R23 (new) | new | Every exhibit has a numbered caption and a source line, and at most one point: `exhibitProblems()` in `scripts/check-exhibit.mjs` |
| R24 (new) | new | No visible text under 13 px: in `check-render` |
| P01 Docs | change | Section 4 |
| P02 Starters | change | Section 5 |
| P05 Icons | change | `hexagon`, `honeycomb` and `globe-hex` redrawn as `square`, `grid` and `globe`; the rest keep their names |
| P06 Tokens and fonts | change | Section 1 |
| N01–N08 | new | As listed; N08 is `scripts/check-trunk.mjs` |

### 3. Class and token names, and the old-to-new map

Names stay where the role survives (D2): `vc-` for classes and `--vc-` for custom properties, the same component names, the same BEM shape. A 1.x page keeps working after a copy of the new `dist/`, minus what this table removes.

New classes:

| Class | What it is |
|---|---|
| `vc-band` | The merlot band at the top of a prototype screen or docs page (`vc-header` gets the same look; `vc-band` is the bare strip) |
| `vc-claim` | The action title: one sentence, serif, its figure in `vc-mark` |
| `vc-mark` | The highlighter on words in a claim or a cell |
| `vc-exhibit`, `vc-exhibit__no`, `vc-exhibit__source` | A `figure` with its numbered caption and source line |
| `vc-bars` | A bar chart in HTML rows: label, track, value; `is-point` on the one marked row. Parts (Task 6): `vc-bars__row`, `__label`, `__track`, `__bar` (`--value` 0 to 100), `__value`, `__axis`; `--vc-bars-ticks` sets the track's intervals |
| `vc-figures` | The row of key figures (`vc-stat` inside) |
| `vc-turn` | The "Your turn" decision bar with its one primary action. Parts (Task 6): `vc-turn__text`, `vc-turn__title`; the bar takes `role="region"` and the name "Your turn" |

Removed or renamed (the migration guide lists each with its replacement):

| 1.x | 2.0 |
|---|---|
| `vc-hex`, `vc-hex-ring`, `vc-hex-img`, `vc-capsule`, `vc-cell`, `vc-tile`, `vc-rounded` | Removed; use the component itself (`vc-badge`, `vc-avatar`, `vc-tag`) or a plain box |
| `vc-honeycomb`, `vc-bg-honeycomb` | Removed; `vc-grid` |
| `vc-progress-hex` | `vc-progress` |
| `vc-tint-*` | Removed; `vc-surface-subtle`, or `vc-mark` for a highlight |
| `vc-shadow-sm`, `vc-shadow-md` | `vc-border` |
| `--vc-coral-*`, `--vc-honey-*`, `--vc-sage-*`, `--vc-fjord-*` | `--vc-red-*`, `--vc-amber-*`, `--vc-green-*`, `--vc-blue-*` |
| `--vc-apricot-*`, `--vc-teal-*`, `--vc-lilac-*` | Removed; `--vc-data-1` to `--vc-data-6` for series |
| `--vc-data-7`, `--vc-data-8`, `--vc-data-pastel-*` | Removed; six series, then a table (D6) |
| `--vc-feature-*` | `--vc-info-*` |
| `--vc-accent-soft`, `--vc-accent-soft-hover`, `--vc-on-accent-soft` | `--vc-highlight`, `--vc-text` |
| `--vc-night-accent`, `--vc-night-feature`, `--vc-night-info`, `--vc-night-success`, `--vc-night-warning`, `--vc-night-danger` | Removed; the dark theme's semantic roles |
| `--vc-cell-*`, `--vc-hex`, `--vc-hex-pointy`, `--vc-hex-ratio`, `--vc-honeycomb-*`, `--vc-capsule-height`, `--vc-progress-hex-size`, `--vc-skeleton-hex` | Removed; `--vc-control-*` or `--vc-space-*` |
| `--vc-ring-cell`, `--vc-ring-cell-sm`, `--vc-ring-gap` | `--vc-ring-size` (Task 7): the orbit's widest diameter, 16 rem; the ring narrows with its column and becomes a list where it has no room |
| `--vc-shadow-sm`, `--vc-shadow-md` | Removed; `--vc-border` (`-md` in Task 5, `-sm` in Task 7) |
| `--vc-ease-bounce` | `--vc-ease-standard` |
| `--vc-font-size-2xs` | `--vc-font-size-xs` (the floor, 13 px) |
| `--vc-svg-hexagon`, `--vc-svg-honeycomb`, `--vc-svg-globe-hex` | `--vc-svg-square`, `--vc-svg-grid`, `--vc-svg-globe` (Task 8; no aliases) |
| `vc-icon--hexagon`, `vc-icon--honeycomb`, `vc-icon--globe-hex`, and the sprite's `#vc-hexagon`, `#vc-honeycomb`, `#vc-globe-hex` | `vc-icon--square`, `vc-icon--grid`, `vc-icon--globe`; `#vc-square`, `#vc-grid`, `#vc-globe` (Task 8) |
| `--vc-radius-*` | Kept, all 0; `--vc-radius-round` (new) for the allowlist |
| `vc-tag--merlot`, `vc-tag--coral`, `vc-tag--apricot`, `vc-tag--honey`, `vc-tag--sage`, `vc-tag--teal`, `vc-tag--fjord`, `vc-tag--lilac` | Removed (Task 5): `vc-tag` for a category, named by its word; `vc-tag--danger`, `--warning`, `--success` or `--info` for a status; `vc-tag--accent` for a mark the screen carries |
| `vc-avatar--fjord`, `vc-avatar--sage`, `vc-avatar--honey`, `vc-avatar--lilac`, `vc-avatar--teal`, `vc-avatar--apricot`, `vc-avatar--coral` | Removed (Task 5): `vc-avatar`, with the person's name beside it |
| `vc-tile--solid`, `vc-tile--ghost`, `vc-tile--merlot`, `vc-tile--coral`, `vc-tile--apricot`, `vc-tile--honey`, `vc-tile--sage`, `vc-tile--teal`, `vc-tile--fjord`, `vc-tile--lilac` | Removed with `vc-tile` (Task 5): a `vc-card` in a `vc-grid` |
| `vc-card--elevated`, `vc-card--tinted` | Removed (Task 5): `vc-card`, a ruled panel; `vc-card--flat` for a grey ground; `vc-mark` on the figure that is the point |
| `vc-divider--hex`, `vc-skeleton--hex` | Removed (Task 5): `vc-divider`; `vc-skeleton` with a width and a height |
| `vc-progress-hex--sm`, `--lg`, `--success`, `--warning`, `--danger`, `--vc-progress-hex-size` | Removed with `vc-progress-hex` (Task 5): `vc-progress` and its modifiers |
| `--vc-spin` | Removed (Task 5): the spinner turns with `rotate`, no registered property |

Everything else in 1.x's list (the other 170 custom properties and 150 class roots) keeps its name. Gate G40 checks the migration guide against `dist/` at `main`.

### 4. The docs structure (Impeccable's shape)

The shape brief, answered from the brief and Phase 1:

- Job and audience: Victor and cold-start agents look up a rule, a class or a token and copy it; a partner sometimes reads a guideline. Read mode.
- Outcome and proof: from any page, search finds a class or token in one step; Getting started hands over a starter that passes every check; each component page leads with its class string and code.
- Direction: the Exhibit world; docs pages are exhibits (an action title, numbered exhibits with captions, sources where a figure has one).
- Scope: every page rebuilt; addresses kept where the page survives; moved pages leave a redirect page; the release log leaves the home page.
- States: search with no results says so and offers the A–Z index; a phone shows the section and page name under the band, with the section's pages behind a menu button; 404 offers search.
- Layout: band with Vertex, wordmark, sections, search and theme; the current section's pages on the left; "On this page" on the right from 1200 px; the byline in the footer.
- Open: nothing; D8 decides component pages.

Old-to-new page map (every 1.x address resolves; G52):

| 1.x | 2.0 |
|---|---|
| `index.html` | Kept: what Vici is, the four starters with Copy, the way into components; the release log moves out |
| `start/getting-started.html`, `prototypes.html`, `starters.html`, `theming.html`, `tokens.html`, `integrations.html`, `licence.html` | Kept, rewritten |
| | `start/migration.html` (new): Moving from 1.x, the migration guide |
| `guidelines/principles.html`, `writing.html`, `colour.html`, `typography.html`, `layout.html`, `motion.html`, `icons.html`, `data-viz.html`, `accessibility.html` | Kept, rewritten; `data-viz` becomes "Exhibits and charts" |
| `guidelines/hexagon.html`, `guidelines/elevation.html` | Redirect pages to `guidelines/form.html` (new: corners, rules, the one shadow) |
| `components/actions.html`, `forms.html`, `content.html`, `navigation.html`, `feedback.html`, `overlays.html`, `data.html`, `framework.html`, `guide.html`, `report.html` | Kept, code first, demo second |
| | `components/exhibits.html` (new): claim, mark, exhibit, bars, figures, decision bar |
| | `components/classes.html` (new, generated): every class A–Z with its page |
| `brand/logo.html`, `brand/profile-links.html` | Kept |
| | `changelog.html`, `404.html` (new) |

### 5. Starters and integrations

| Starter | 2.0 |
|---|---|
| App (`src/starters/app.html`) | A prototype screen in the contract's first viewport: band with SIMULATION and the run's steps, claim, two to four key figures that open what they count, an exhibit of the agent's decisions (what it compared, what it suggests, how sure it is), the decision bar; chips filter, Review opens the case, Approve moves the row, the tab and the figures and can be undone; names, not initials; the sidebar goes (D9); How the prototype works |
| Dashboard | A demo of figures: claim, key figures, four exhibits (bars, line, table, sequence), one point each, sources; How the demo works |
| Blank | The band, one claim, an empty exhibit, the guide's skeleton, the byline; runs under the strict policy |
| Landing | Persuade: the merlot cover with the claim and two actions, Exhibit 1 of the work, the byline; example text stays an example for Victor to replace; Hallmark audits it |

Integrations, regenerated by the build from the tokens: Power BI (light and dark: six series, point and rest, ink and paper), Streamlit (light and dark configs, the byline helper unchanged in what it says), Python (`POINT`, `REST`, `CATEGORICAL`, `use_matplotlib()`, `plotly_template()`, grey with one point by default), Tailwind (`@theme` variables).

### 6. Order of work

Each task names its files and its test; the test is written first and fails, then the change, then `node scripts/build.mjs && npm run check` (and `npm run check:render` where named), then a commit and push. A check that changes is listed under Changed checks in the same commit.

**Task 0: Gate oracles for the plan.** Write the oracle modes of G47–G52 (`rework/gates/negative.mjs shape|exhibit`, `render.mjs text-floor|app`, `assets.mjs profile`, `artefacts.mjs addresses`), read them, approve them; each runs and fails for the right reason before Task 1.

**Phase 4: the system**

- **Task 1: Fonts.** Test: `check-fonts` requires Source Serif 4, Source Sans 3 and Source Code Pro, each WOFF2 under `assets/fonts/` with an OFL text naming it, and no other family. Files: `scripts/check-fonts.mjs`, `src/css/fonts.css`, `assets/fonts/*`, `src/tokens/tokens.json` (`font.family`). Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask leave with D3.
- **Task 2: Palette and tokens.** Test: `check-tokens` asserts merlot 950 `#250010` and 500 `#c77d74`, `marker` `#c77d74` in both themes, AA for every pair including ink on `highlight`, `on-band` on `band` and `point` on `bg`, status separations and the six series apart under protan, deutan and tritan simulation. Files: `scripts/palette.mjs`, `src/tokens/tokens.json` (three layers), `scripts/lib/tokens.mjs`, `scripts/build.mjs` (`tokensCss()`, `tokensJson()` emit the component layer), `scripts/check-tokens.mjs`.
- **Task 3: Base, layout and form.** Tests: new `scripts/check-shape.mjs` (`shapeProblems(css)` in `scripts/lib/shape.mjs`, self-test with planted rounded rules) passes with the allowlist `.vc-radio`, `.vc-switch` thumb, `.vc-spinner`; `check-render`'s rendered-shape test, its 13 px text floor, and under `forced-colors: active` a `vc-mark` keeps a system-colour background (`Mark`) or an underline. Files: `src/css/base.css`, `layout.css`, `shape.css` (rewritten as form), `forced-colors.css`, `utilities.css`; `scripts/check-hex.mjs` removed from the chain only when `check-shape` replaces it in the same commit.
- **Task 4: Actions, forms, drop zone** (C01–C03). Tests: `check-targets` (40 px), `check-dropzone`, `check-render`. Files: `src/css/components/actions.css`, `forms.css`, `dropzone.css`.
- **Task 5: Content, navigation, feedback, overlays** (C04, C06–C08). Tests: `check-callout` (new tones), `check-dialog-render`, `check-render`. Files: `content.css`, `navigation.css` (`vc-header` as the band, `vc-stepper` as the tracker), `feedback.css`, `overlays.css`, new `src/css/components/band.css`.
- **Task 6: Exhibit components** (new). Test first: `scripts/check-exhibit.mjs` with `exhibitProblems(html)` in `scripts/lib/exhibit.mjs`: a `figure.vc-exhibit` without `.vc-exhibit__no` containing a digit, without `.vc-exhibit__source`, or with two `.is-point` fails; self-test with planted exhibits. Files: new `src/css/components/exhibit.css` (`vc-claim`, `vc-mark`, `vc-exhibit`, `vc-bars`, `vc-figures`, `vc-turn`), `data.css` (`vc-stat` as the key figure).
- **Task 7: The prototypes' components** (C09–C16). Tests: their checks (K11, `check-live-fit`, `check-report-print`), plus a print render: `vc-mark`, `vc-bars` and `is-point` keep their colours in print (`print-color-adjust: exact`). Files: `framework.css`, `ring.css`, `horizon.css`, `live.css`, `report.css`, the guide's rules in `navigation.css` or `overlays.css`.
- **Task 8: Icons.** Test: the sprite holds 86 icons, `square`, `grid` and `globe` replace `hexagon`, `honeycomb` and `globe-hex`, and every icon is a 24 px grid with a 1.6 stroke. Files: `src/icons/*.svg`, `iconsCss()`, `iconSprite()`.
- **Task 9: Behaviour.** Tests: render tests for `Vici.figure(el, text)` (sets the text, adds the mark, animates for `--vc-highlight-duration`, no animation under `prefers-reduced-motion`), and a page with script off and storage blocked that still shows figures, marks and the guide's content. Files: `src/js/vici.js`, `src/js/vici-theme.js`.
- **Task 10: Integrations.** Test: `check-integrations` with the new values. Files: `streamlit()`, `powerbi()`, `pythonModule()`, `tailwindTheme()` in `scripts/build.mjs`.
- **Task 11: Specimens on the system, the finish review, DESIGN.md.** Rebuild `rework/specimens/exhibit/*` on `dist/vici.css` (`system: true` in the manifest; G45). Impeccable's finish reviewer on the four specimens (two rounds at most, open items listed). The documenter writes `DESIGN.md` and `.impeccable/design.json`; test first: `node scripts/build.mjs --check` fails when DESIGN.md's colours drift (G28, G29).

**Phase 5: the docs and the starters**

- **Task 12: The docs shell.** Tests: new `scripts/check-trunk.mjs` (site, page, sections, local navigation, you are here, search, on one page of each type at 1280 and 375 px), `check-docs` (required topics), G52 (every 1.x address resolves), and new `scripts/check-profile.mjs` for R22 (G51; today `PRODUCT.md` and the report page spell the website out). Files: `src/docs/layout.html`, `docs.css`, `docs.js` (search over `search-index.json`), `scripts/lib/docs.mjs`, `scripts/lib/search.mjs`, `src/docs/redirects.json`.
- **Task 13: Home and changelog.** Files: `src/docs/pages/index.html`, new `changelog.html`.
- **Task 14: Start.** Getting started becomes copy, open, replace; the prototype brief is rewritten with writing-for-agents; `llms.txt` is generated from the same sources (G37). Files: `src/docs/pages/start/*`, `src/docs/prototype-brief.md`, `scripts/lib/llms.mjs`.
- **Task 15: Guidelines**, with the new `form.html` and the redirect pages.
- **Task 16: Components**, code first, with `exhibits.html` and the generated `classes.html`.
- **Task 17: Brand.**
- **Task 18: Diagrams.** diagram-design onboarded from the built tokens (Folder method, Font source: system), profile saved as `vici` and committed as `integrations/diagram-design/vici.md` (G35); each diagram checked in a screenshot.
- **Task 19: Starters.** Tests: `check-guide`, `check-guide-render`, `check-byline`, `check-policy`, G50 (the app starter behaves), and a fit test for every starter at 1280 × 720 and 1024 × 768 in English and German: band without overflow, decision bar and byline in view. Then `/hallmark audit starters/landing.html`, unslop on the starters and the home page, and the ux-heuristics trunk test on every page type.

**Phase 6: travel**

- **Task 20: DESIGN.md refreshed; the vici plugin.** `.claude-plugin/marketplace.json` listing `./integrations/claude`, the plugin there (`.claude-plugin/plugin.json` named vici, `skills/vici/SKILL.md`) with one skill written with skill-creator and writing-for-agents, references generated (G32), no `bin/`; `claude plugin validate` if it exists (G31); the skill test in `/tmp` with a fresh subagent (G33).
- **Task 21: The Design System artifact and the slides test** (G34, G36).
- **Task 22: Release.** `start/migration.html` from section 3's map (G40), the 2.0.0 entry in CHANGELOG.md (G39), version 2.0.0 everywhere (G38); egm-review-loop on DESIGN.md, the migration guide and the skill (G30).

**Phase 7: Task 23**, as the brief orders it: records to `history/`, the final runs, the verdicts again, the finish review, every gate re-run, the pull request ready for review (Stop 3).

### 7. Decisions for Victor

| Id | Decision | My recommendation |
|---|---|---|
| D2 | Class and token names | Keep `vc-` and every name whose role survives; renaming would touch all thirteen prototypes for no gain to their readers |
| D3 | The drops: the hexagon primitives, `vc-tint-*`, `vc-progress-hex`, `vc-shadow-sm` and `-md`, the seven pastel families and their pastel series, the cell and hexagon tokens, the bounce easing, and the fonts Inter, Bricolage Grotesque, JetBrains Mono and Vici Mask | Approve; the migration guide gives each a replacement |
| D4 | What may be round | Only the radio dot, the switch thumb and the spinner, the standard controls whose shape carries their meaning; everything else square |
| D5 | The highlighter is a hard-edged band drawn with a background gradient | Approve it as the one exception to the gradient ban (recorded under Overrides); no soft gradients anywhere |
| D6 | Charts | Grey with one point by default; six colour-blind-safe series when a chart compares categories; beyond six, a table or small multiples |
| D7 | The caption word in German | "Abbildung" (English "Exhibit"), translatable like every built-in word |
| D8 | Component docs | Family pages, code first, plus a generated A–Z class index; not one page per component |
| D9 | The app starter's sidebar | It goes; the run's steps live in the band's tracker and the byline in the footer strip |
| D10 | The vendored layout | Stays `vici/dist/` plus `vici/assets/fonts/`, so upgrading a prototype is copying two folders |

What I would cut: one docs page per component (D8); any motion besides the highlighter and state changes (no page-load or scroll animation); the Abfahrt specimens beyond their record in `rework/specimens/`; a dark Power BI theme only if Victor never uses one (today the build makes both, so it stays unless he says so).

### 8. Gates added for the plan

Added to `rework/GATES.md`; their oracle modes are written in Task 0.

| Gate | Outcome |
|---|---|
| G47 | `npm run check` fails when a box outside the allowlist gets rounded corners, and `check-shape` replaced `check-hex` in the chain |
| G48 | Every exhibit on the docs and starters has a numbered caption, a source line and at most one point, and `check-exhibit` fails on a planted exhibit without its source |
| G49 | No visible text under 13 px on any docs page or starter, in light and dark, at 375 and 1280 px |
| G50 | In the app starter a decision moves a key figure and draws the highlighter, chips filter the table, Review opens the case, Approve can be undone, and under reduced motion the mark appears without animation |
| G51 | The website address appears in no source but `src/brand/profile.json` |
| G52 | Every 1.x docs address resolves: the page is kept, or a redirect page leads to its successor |

## Reviews

### Finish reviewer

| Surface | Phase | Verdict | Open items |
|---|---|---|---|
| Screen: Duty Radar at step 4 (`rework/specimens/exhibit/system/screen.html`) | 4 | Ship in round 2 (round 1: fix) | The night highlighter `#573333` reads cocoa rather than rose (all surfaces) |
| Guide: How the prototype works over that screen | 4 | Ship in round 1 | "Up to 0.53 million a year" has no unit: Duty Radar's wording, Fixed content, Victor's call |
| Docs: Getting started (`docs.html`) | 4 | Ship in round 2 (round 1: fix) | The lede in the sans; copy actions as ghost buttons; on a phone no cue that the table scrolls |
| Hero: the landing (`landing.html`) | 4 | Ship in round 2 (round 1: fix) | The headline's size and place; on a phone no cue that the table scrolls (its Kind column off screen) |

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
| Impeccable's craft floor; Vici's rule R19 | Gradients | The highlighter `vc-mark`: a hard-edged band drawn with a background gradient, the only gradient in Vici; no soft gradients or glows (D5) | 3 December 2026 |

## Travel

The Design System artifact, the frontend-slides test and the plugin's validation are recorded here in Phase 6.
