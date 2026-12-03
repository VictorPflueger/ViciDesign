---
name: Vici
description: Victor Pflüger's personal design system for prototypes, demos and websites; every screen a consulting exhibit.
colors:
  bg: "#ffffff"
  bg-subtle: "#faf5f5"
  bg-sunken: "#f3eceb"
  text: "#250010"
  text-muted: "#5b4b4e"
  text-subtle: "#716163"
  text-link: "#8f2f42"
  border-subtle: "#e7ddda"
  border: "#d6c9c6"
  border-strong: "#8e7f80"
  accent: "#250010"
  accent-hover: "#5c1230"
  on-accent: "#ffffff"
  focus: "#8f2f42"
  band: "#250010"
  on-band: "#faf5f5"
  on-band-muted: "#d6c9c6"
  point: "#5c1230"
  highlight: "#f3cfc9"
  marker: "#c77d74"
  data-point: "#5c1230"
  data-rest: "#8e7f80"
  chart-grid: "#e7ddda"
  chart-axis: "#716163"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  claim:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "0em"
  headline:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.028em"
  title:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.016em"
  figure:
    fontFamily: "Source Serif 4, Georgia, Cambria, Times New Roman, serif"
    fontSize: "clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.05
    fontFeature: "\"tnum\", \"lnum\""
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  caption:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
  source:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
  code:
    fontFamily: "Source Code Pro, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875em"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
  round: "50%"
spacing:
  hair: "2px"
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
  "20": "80px"
  "24": "96px"
  "32": "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
  button-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.text}"
  button-ghost:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "4px 16px"
    height: "40px"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "40px"
  chip:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "32px"
  chip-selected:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.on-band}"
    rounded: "{rounded.none}"
    height: "60px"
  claim:
    textColor: "{colors.text}"
    typography: "{typography.claim}"
  key-figure:
    textColor: "{colors.text}"
    typography: "{typography.figure}"
  exhibit-caption:
    textColor: "{colors.text}"
    typography: "{typography.caption}"
    padding: "0 0 8px"
  exhibit-source:
    textColor: "{colors.text-subtle}"
    typography: "{typography.source}"
  bar-rest:
    backgroundColor: "{colors.data-rest}"
    height: "28px"
  bar-point:
    backgroundColor: "{colors.data-point}"
    height: "28px"
  turn-bar:
    backgroundColor: "{colors.bg-subtle}"
    textColor: "{colors.text-muted}"
    padding: "16px clamp(1rem, 4vw, 2.5rem)"
  tag:
    backgroundColor: "{colors.bg-sunken}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
---

# Design System: Vici

## Overview

**Creative North Star: "The Consulting Exhibit"**

Every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. A partner presents it on a projector in a lit room; the viewer reads the claim and its marked figure from across the room, sees the one exhibit that proves it, and trusts it because its source sits underneath. The system refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

The world is white paper and merlot ink. Vertex's merlot is the ink of every word and the band across the top of every surface; a pale rose highlighter marks the one figure, row or chapter that is the point; warm, merlot-tinted greys carry everything that is not. Claims and figures are set in Source Serif 4, interface and exhibits in Source Sans 3, code in Source Code Pro. Corners are square, rules are hairlines, and an exhibit stands under a numbered caption over an ink rule. Density is that of a deck page, not a dashboard: one claim, up to three key figures, two exhibits at most in a first viewport, then the decision.

Night is merlot-black paper with the band still merlot and the point turned rose. Both themes pass WCAG 2.2 AA on every rendered pair, and the build checks it.

**Key Characteristics:**
- One claim per screen, in the serif, with the words that carry its number under the highlighter.
- One point per exhibit: the point in merlot or under the highlighter, the rest grey.
- Every exhibit numbered ("Exhibit 4.1") over an ink rule, with a source line under it.
- A 60 px merlot band with the deck's tracker: a 3 px rose mark under the current step.
- Square corners and hairline rules; depth only on things that float.
- One motion of its own: the highlighter drawing across a figure a decision changed.

## Colors

White paper, one merlot ink, one pale rose highlighter, one deeper rose marker and warm greys; status colours stay in quiet tints and never decorate.

### Primary
- **Vertex Merlot** (`text`, `accent`, `band`): the ink. All body text and headings, the primary button's fill, the exhibit caption's rule, the table header's rule, and the band. The band is merlot in both themes; the build gives it the night tokens so every control on it reads as on a dark island.
- **Deep Merlot** (`point`, `data-point`, `accent-hover`): the point. The bar that is the point, its value, and the primary button on hover. Merlot 800 on paper; rose `#f2bdb8` at night.
- **Claret Link** (`text-link`, `focus`): links (1 px underline at 45 % of the colour, 2 px and full colour on hover) and the 2 px focus outline, offset 2 px.

### Secondary
- **Highlighter Rose** (`highlight`): the highlighter. Behind the words that carry the claim's figure, behind a key figure a decision changed, across the row that is an exhibit's point, across the current chapter in the guide's rail and the current page in a side navigation, under a selected table row (`surface-selected`). Merlot 200 on paper; `#573333` at night.
- **Goal-Node Rose** (`marker`): the marker, Vertex's goal node. The 3 px mark under the band's current step and the header's current section, the underline of the selected tab, the current timeline dot, the rule of a framework area a card points at, and the attention outline around the next action. The same `#c77d74` in both themes.

### Neutral
- **Paper** (`bg`, `surface`, `on-accent`): the page and every surface; flat white, with raised surfaces also white and lifted only by their shadow.
- **Blush Paper** (`bg-subtle`, `surface-hover`): the "Your turn" bar, hover fills, card media.
- **Sunken Paper** (`bg-sunken`, `surface-pressed`, `neutral-bg`): code blocks, inline code, neutral tags.
- **Muted Ink** (`text-muted`): ledes, labels of key figures, table header words, the ask in the decision bar.
- **Subtle Ink** (`text-subtle`, `chart-axis`): source lines, placeholders, axis numbers, bar notes.
- **Hairline** (`border-subtle`, `chart-grid`): table rows, dividers between key figures, the bars' tick lines.
- **Rule** (`border`): card and dialog edges, `<hr>`.
- **Strong Rule** (`border-strong`, `data-rest`): input and chip edges, outline buttons, and the grey of every bar that is not the point.
- **Band Words** (`on-band`, `on-band-muted`): the band's current step and brand in full, the other steps muted.

### Status families (prose only)
Four quiet tints, each with a ground, a border, a text and a solid; light then night:
- **Info (blue):** bg `#e1f0ff` / `#152b46`, border `#b1d4fa` / `#2f6197`, text `#214771` / `#cae4ff`, solid `#2f6197` / `#b1d4fa`. Also the AI notice and the AI callout.
- **Success (green):** bg `#e2f3e6` / `#12311f`, border `#b4dcbf` / `#2d6e47`, text `#1e5133` / `#cde9d4`, solid `#123621` / `#cde9d4`.
- **Warning (amber):** bg `#f9ecd8` / `#3d2401`, border `#dbb177` / `#835300`, text `#623c00` / `#f3ddbd`, solid `#eacb9e` / `#eacb9e` (its words on it `#291601`).
- **Danger (red):** bg `#ffe8e3` / `#451c18`, border `#fcc0b4` / `#954238`, text `#6f2e28` / `#efa295`, solid `#954238` / `#d88071`.

### Data series (prose only)
An exhibit is grey with one point (`data-rest`, `data-point`). Where a chart truly needs categories, six colour-blind-safe series, in this order:
- Light: 1 `#250010`, 2 `#477fbb`, 3 `#a56f1a`, 4 `#123621`, 5 `#c77d74`, 6 `#716163`.
- Night: 1 `#fbe8e5`, 2 `#6ba0d8`, 3 `#c3914a`, 4 `#2d6e47`, 5 `#f2bdb8`, 6 `#8e7f80`.
- Sequential (light, low to high): `#fbe8e5`, `#f3cfc9`, `#f2bdb8`, `#c77d74`, `#8f2f42`, `#5c1230`, `#250010`. Diverging (light): `#2f6197`, `#90bdee`, `#cae4ff`, `#f3eceb`, `#f3cfc9`, `#c77d74`, `#5c1230`.

### Night theme (prose only)
Paper `#13060b`, subtle paper `#250010`, sunken `#090103`, raised surface `#2d0617`, hover `#350f1f`, pressed `#3f1927`, selected and highlighter `#573333`. Text `#faf5f5`, muted `#d6c9c6`, subtle `#b2a4a3`; links `#f3cfc9`; focus `#f2bdb8`. Hairline `#3f1927`, rule `#4d2834`, strong rule `#937178`. The primary action inverts: fill `#faf5f5` with words `#250010`, hover `#f3cfc9`. The point and data point are rose `#f2bdb8`, the rest `#716163`. The band and the marker keep their light values.

### Primitives (prose only)
- **Merlot:** 50 `#fef4f3`, 100 `#fbe8e5`, 200 `#f3cfc9`, 300 `#f2bdb8`, 400 `#dd9d96`, 500 `#c77d74`, 600 `#ab5558`, 700 `#8f2f42`, 800 `#5c1230`, 900 `#3d051e`, 950 `#250010`.
- **Neutral (merlot-tinted):** 0 `#ffffff`, 50 `#faf5f5`, 100 `#f3eceb`, 200 `#e7ddda`, 300 `#d6c9c6`, 400 `#b2a4a3`, 500 `#8e7f80`, 600 `#716163`, 700 `#5b4b4e`, 800 `#453438`, 900 `#301f24`, 950 `#1e0e14`.
- **Night:** 0 `#090103`, 1 `#13060b`, 2 `#250010`, 3 `#2d0617`, 4 `#350f1f`, 5 `#3f1927`, 6 `#4d2834`, 7 `#67444e`, 8 `#937178`.
- **Blue:** 50 `#f2f8ff`, 100 `#e1f0ff`, 200 `#cae4ff`, 300 `#b1d4fa`, 400 `#90bdee`, 500 `#6ba0d8`, 600 `#477fbb`, 700 `#2f6197`, 800 `#214771`, 900 `#152f4c`, 950 `#0b1c2f`.
- **Green:** 50 `#f2faf4`, 100 `#e2f3e6`, 200 `#cde9d4`, 300 `#b4dcbf`, 400 `#94c8a3`, 500 `#6eac82`, 600 `#488d61`, 700 `#2d6e47`, 800 `#1e5133`, 900 `#123621`, 950 `#092113`.
- **Amber:** 50 `#fcf7ee`, 100 `#f9ecd8`, 200 `#f3ddbd`, 300 `#eacb9e`, 400 `#dbb177`, 500 `#c3914a`, 600 `#a56f1a`, 700 `#835300`, 800 `#623c00`, 900 `#422700`, 950 `#291601`.
- **Red:** 50 `#fff5f3`, 100 `#ffe8e3`, 200 `#ffd6cd`, 300 `#fcc0b4`, 400 `#efa295`, 500 `#d88071`, 600 `#b95d50`, 700 `#954238`, 800 `#6f2e28`, 900 `#4b1e19`, 950 `#2f110e`.

### Named Rules
**The One Point Rule.** An exhibit has at most one point: one bar in `data-point` or one row under `highlight`. Everything else is `data-rest` grey. `check-exhibit` fails an exhibit with two.

**The Grey First Rule.** A chart starts grey and its author colours the point. The six series are for categories a reader must tell apart, never for decoration; Power BI and Python themes ship grey bars by default for the same reason.

**The Two Roses Rule.** The pale highlighter (`highlight`) sits behind words and rows; the deeper marker (`marker`) is a mark: the tracker's 3 px line, a tab's underline, an outline, the current point on a timeline. Neither fills a button, a card or a panel.

**The Inverted Selection Rule.** Selected text inverts the ink (paper on merlot), so a selection never reads as the highlighter.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Cambria, Times New Roman, serif)
**Body Font:** Source Sans 3 (with ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif)
**Label/Mono Font:** Source Code Pro (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)

**Character:** A deck's pairing: the serif states the claim and the numbers that prove it, the sans carries everything a person reads to operate the screen. All three faces are self-hosted under the SIL Open Font Licence.

### Hierarchy
- **Display** (600, `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)`, 1.08, −0.028em): `h1`, a docs page title, the landing's cover line.
- **Claim** (600, `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`, 1.12, at most 30ch, balanced): a prototype screen's action title; about 38 px at 1280 px, two lines at most. Its figure goes in `<mark>`.
- **Headline** (600, `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)`, 1.12, −0.028em): `h2`, serif.
- **Title** (600, `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)`, 1.18, −0.016em): `h3`, serif; card titles, callout titles and the "Your turn" title are serif at 1.125–1.3125 rem.
- **Key figure** (600, `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)`, 1.05, tabular lining figures): the serif numeral of a key figure; its unit in the sans at 1 rem, muted; label above at 0.875 rem 600, qualifier below.
- **Body** (400, 1 rem, 1.5): Source Sans 3; `h4`–`h6` are the sans at 600 (1.5625, 1.3125, 1.125 rem).
- **Caption** (600, 1 rem, 1.3): an exhibit's caption, its number muted and tabular.
- **Label** (600, 0.875 rem): buttons, key-figure labels, table cells; a table's header words at 0.8125 rem 600, muted, in sentence case.
- **Source** (400, 0.8125 rem, 1.45, `text-subtle`, up to 90ch): the source line under an exhibit.

The size scale: 0.8125, 0.875, 1, 1.125, 1.3125, 1.5625 rem, then fluid steps up to `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)`.

### Named Rules
**The 13 px Floor Rule.** No visible text under 13 px (0.8125 rem) on any page or starter, in either theme, at 375 and 1280 px. Notes, axis numbers and key-figure notes sit at 14 px, because a projector in a lit room needs it.

**The Tabular Figures Rule.** Figures that line up are tabular: key figures, bar values, axis numbers, exhibit numbers, number cells (`.vc-num`). Every number carries its unit.

**The Serif Claims Rule.** The serif is for claims, headings and figures; the interface never sets a control, label or table cell in it.

## Layout

A screen reads top to bottom as a deck page: the 60 px band; the claim and its one-sentence account on the left with the key figures on the right; the exhibits (two side by side at 7:5 on the prototype screen); the "Your turn" bar; the byline strip. At 1280 × 720 the claim, the key figures, both exhibits with their source lines, the decision bar and the byline are all in view.

- **Gutter:** `clamp(1rem, 4vw, 2.5rem)` on the band, containers and the decision bar.
- **Containers:** prose 50ch, narrow 760 px, content 1160 px, wide 1400 px.
- **Spacing:** a 4 px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px) and a 2 px hair.
- **Breakpoints:** 480, 768, 1024, 1280, 1536 px. Below 480 px a bar's label stands above its track; below 900 px the guide's rail becomes a strip of 40 px numbered squares; on a phone the band's steps scroll inside the band with the current one kept in view, and wide tables scroll inside `.vc-table-wrap`. Pages reflow at 320 px.
- **Key figures** sit in a row kept apart by hairlines, each at least 9 rem wide.
- **Docs** use a left side navigation, the page column, and an "On this page" list; a page opens with its title, a lede and numbered exhibits.
- **Targets:** every control and link a person acts on is at least 40 px (`control-md`); small controls are 32 px, large 48 px.

## Elevation & Depth

Flat by default. Pages, cards, exhibits, tables and the band carry no shadow; structure comes from hairline rules, an ink rule under captions and table headers, and the blush ground of the decision bar. Only what floats above the page lifts, with a soft merlot-tinted shadow: dialogs and the guide, menus and popovers, toasts, the floating action button and the open mobile navigation. At night the shadows deepen to the night-black.

### Shadow Vocabulary
- **Float** (`box-shadow: 0px 14px 32px -8px rgb(37 0 16 / 0.2), 0px 4px 10px -4px rgb(37 0 16 / 0.08)`): menus, popovers, toasts, the floating icon button, the open mobile navigation.
- **Overlay** (`box-shadow: 0px 28px 60px -12px rgb(37 0 16 / 0.3), 0px 8px 18px -8px rgb(37 0 16 / 0.12)`): dialogs, the How it works guide.

### Named Rules
**The Paper Rule.** Nothing on the page casts a shadow. A sheet of the printed report has a hairline edge, not a shadow; a card is a 1 px rule round a white surface.

## Shapes

Every corner is square: the radius scale is 0 throughout. Rules are 1 px (`stroke-thin`), state rules 2 px (`stroke-thick`), the tracker's mark 3 px, focus 2 px. List bullets are small squares in the text colour; numbered markers, the risk matrix's markers, the ring's stations and avatars are squares. Round (50 %) survives only where a control's meaning depends on it: the radio's dot, the switch's knob, the spinner, and the ring's hairline orbit.

Icons: 86 glyphs on a 24 px grid, one 1.6 stroke in `currentColor`, butt caps and mitred joins, straight segments only, every point on the half-pixel grid inside 2–22. Round subjects are drawn as squares (the search lens, a head, the clock face); arrowheads and chevrons open at a right angle. `check-icons` enforces it.

### Named Rules
**The Square Rule.** No rounded boxes. If a shape could be round or square, it is square; `check-shape` keeps boxes square.

## Components

Controls are square and quiet; state shows in light as well as hue, by filling with ink.

### Buttons
- **Shape:** square (0 px), 40 px high (32 small, 48 large), 1 px border.
- **Primary:** ink fill (`accent`), paper words, 0.875 rem 600, padding 4 px 16 px; hover deep merlot (`accent-hover`), active merlot 900 and a 1 px press.
- **Secondary:** transparent with a 1 px ink border; **Outline:** the strong rule's border; **Ghost:** nothing until hovered. Their hover is the blush ground.
- **Pressed / toggle:** a pressed button fills with ink; in a choice among buttons it also shows a check (`.vc-button__check`), and the page says in words what was chosen.
- **Danger:** the danger solid with its own words.
- **Focus:** 2 px `focus` outline, 2 px offset. Transitions 150 ms on colour.
- **On the band:** edges drawn in a hairline mixed from the band's words into the merlot.

### Chips
- **Style:** square, 32 px high, 1 px strong-rule border, transparent, 0.875 rem 500.
- **State:** selected or pressed fills with ink and shows a check that grows in; filter chips filter the table below them.

### Cards / Containers
- **Corner Style:** square.
- **Background:** paper (`surface`).
- **Shadow Strategy:** none (The Paper Rule).
- **Border:** 1 px `border`; a header row over a hairline.
- **Internal Padding:** 20 px body, 16 px × 20 px header; title in the serif at 1.3125 rem.

### Inputs / Fields
- **Style:** square, 40 px, 1 px `border-strong`, paper, 0.875 rem, padding 0 12 px; placeholder in `text-subtle`.
- **Hover:** the border darkens to `text-muted`.
- **Focus:** 2 px `focus` outline, 2 px offset.
- **Error:** the danger solid as a 2 px edge (border plus an inset 1 px); the help text below in the danger text.

### Navigation
- **Band / header:** the 60 px merlot band with the brand, the sections or the run's steps, and the actions (language, How it works, theme). The current section or step takes the band's full words and the 3 px rose marker along the band's bottom edge; the others are muted.
- **Side navigation and the guide's rail:** rows between hairlines; the page or chapter on show carries the highlighter across its row.
- **Tabs:** the selected tab in ink with the 3 px marker under it.

### Tables
- Rows of 12 px × 16 px between hairlines, 0.875 rem; the header in muted 0.8125 rem 600 words over an ink rule, sticky on the paper; hover the blush ground; a selected row in `surface-selected`; an exhibit's point row under the highlighter. On a phone a table scrolls in its wrapper.

### Tags
- Square, 24 px minimum, 0.8125 rem 600; neutral by default (sunken ground), an ink outline (`--accent`), ink solid, and the four status tints.

### Callouts
- No box: a 2 px rule in the callout's colour above, a hairline below, an icon in a narrow cell, a serif title. Tip green, note blue, caution amber, AI blue.

### The Exhibit (signature)
- **Claim** (`.vc-claim`): the action title in the serif, up to 30ch; `<mark>` around its figure.
- **Key figures** (`.vc-figures` of `.vc-stat`): label, serif numeral with its unit, qualifier; a figure a decision moved shows its old value struck through and an arrow, and `Vici.figure()` draws the highlighter on it.
- **Exhibit** (`figure.vc-exhibit`): a caption with its number ("Exhibit 4.1") over a 1 px ink rule, the figure, and `.vc-exhibit__source` under it. It prints with its colours (`print-color-adjust: exact`).
- **Bars** (`.vc-bars`): label with an optional note, a 28 px track with hairline ticks, the value in the serif; grey bars, the point's bar and value in `data-point` / `point`; an axis of tick numbers centred on the hairlines.
- **Your turn** (`.vc-turn`, `role="region"`, named "Your turn"): an ink rule above, the blush ground, a serif title, the ask in up to 75 characters, the one primary action and its alternatives.

### The highlighter (signature)
A hard-edged band from 40 % to 88 % of the line behind `mark` or `.vc-mark`, drawn as a background gradient (decision D5: the only gradient that colours words; no soft gradients or glows). It prints, and under forced colours it becomes a Mark background. When a decision changes a figure, `Vici.figure()` draws it left to right in 400 ms on the enter easing; under reduced motion it is simply there.

### How it works guide
A dialog 64 rem wide and up to 46 rem high: its header is the merlot band, a 15 rem rail of chapters as 40 px rows, one chapter at a time with Back and Next. It opens once per tab; `?guide=0` keeps it closed and `?guide=present` opens the presenting chapter.

### Byline
"Built by" with Victor's 24 px square portrait, his name (a 40 px target) and the profile links, at 0.875 rem in muted words; at the end of a page or in the strip under a single-screen app.

### Motion
Interface transitions show state only: 150 ms (`quick`), 200 ms (`base`) and 250 ms (`slow`) on `cubic-bezier(0.32, 0.08, 0.24, 1)`, entrances on `cubic-bezier(0.12, 0.76, 0.32, 1)`, exits on `cubic-bezier(0.52, 0, 0.84, 0.36)`. Under reduced motion every change appears at once.

## Do's and Don'ts

### Do:
- **Do** give every screen one claim in the serif and put its figure in `<mark>`.
- **Do** caption every exhibit with a number over an ink rule and put a source line under it.
- **Do** draw bars grey (`data-rest`) and the one point in `data-point`.
- **Do** keep the 60 px merlot band at the top of a prototype screen and a docs page, with the 3 px rose marker under the current step or section.
- **Do** use tabular figures wherever numbers line up, and give every number its unit.
- **Do** keep text at 13 px or more and targets at 40 px or more.
- **Do** keep corners square and rules at 1 px; use the 2 px rule for state.
- **Do** end every surface with the byline.

### Don't:
- **Don't** build a dashboard of equal tiles, or the SaaS AI screen of dark sidebar, violet sparkle and glass cards.
- **Don't** mark two points in one exhibit, or colour a chart's categories when grey with one point says it.
- **Don't** round a box; round is for the radio dot, the switch knob, the spinner and the ring's orbit only.
- **Don't** put a shadow on anything that does not float above the page.
- **Don't** add a soft gradient or a glow; the highlighter is the one gradient that colours words, and the build's other gradients are hard-edged drawing (tick hairlines, a slider's fill, a stepper's rail).
- **Don't** fill a button, a card or a panel with the highlighter or the marker.
- **Don't** use magenta or anything from Detecon's or Telekom's corporate design.
- **Don't** redraw, recolour or crop Vertex, the wordmarks, the monograms or the portrait.
- **Don't** set controls, labels or table cells in the serif.
