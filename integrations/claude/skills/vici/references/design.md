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
  surface-hover: "#faf5f5"
  neutral-bg: "#f3eceb"
  neutral-text: "#453438"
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
  note:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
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
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-hover}"
    textColor: "{colors.text}"
  button-ghost:
    backgroundColor: "transparent"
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
    backgroundColor: "transparent"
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
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.none}"
    padding: "2px 8px"
---

# Design System: Vici

## Overview

**Creative North Star: "The Consulting Exhibit"**

Every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. A partner presents it on a projector in a lit room; the viewer reads the claim and its marked figure from across the room, sees the one exhibit that proves it, and trusts it because its source sits underneath. The system refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

The world is white paper and merlot ink. Vertex's merlot is the ink of every word and the band across the top of every surface; a pale rose highlighter marks the one figure, row or chapter that is the point; warm, merlot-tinted greys carry everything that is not. Claims and figures are set in Source Serif 4, interface and exhibits in Source Sans 3, code in Source Code Pro. Corners are square, rules are hairlines, and an exhibit stands under a numbered caption over an ink rule. Density is that of a deck page, not a dashboard: one claim, two to four key figures, two exhibits at most in a first viewport, then the decision.

Night is merlot-black paper with the band still merlot and the point turned rose. Both themes pass WCAG 2.2 AA on every rendered pair, and the build checks it.

This file describes Vici 2.0.0. [Using Vici](#using-vici), at the end, says which files a page takes and what its script does; the markup of each component is on its page in the docs.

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
Paper `#13060b`, subtle paper `#250010`, sunken `#090103`, raised surface `#2d0617`, hover `#350f1f`, pressed `#3f1927`, selected and highlighter `#573333`. Text `#faf5f5`, muted `#d6c9c6`, subtle `#b2a4a3`; links `#f3cfc9`; focus `#f2bdb8`. Hairline `#3f1927`, rule `#4d2834`, strong rule `#937178`. The primary action inverts: fill `#faf5f5` with words `#250010`, hover `#f3cfc9`, pressed `#f2bdb8`. Disabled words `#716163`; the inverse surface `#f3eceb` with words `#250010`; the band's hover `#350f1f`. The point and data point are rose `#f2bdb8`, the rest `#716163`. The band and the marker keep their light values.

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
**Mono Font:** Source Code Pro (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace), for code only; labels are the body font.

**Character:** A deck's pairing: the serif states the claim and the numbers that prove it, the sans carries everything a person reads to operate the screen. All three faces are self-hosted under the SIL Open Font Licence.

### Hierarchy
- **Display** (600, `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)`, 1.08, −0.028em): `h1`, a docs page title, and the section heads of a long page (the landing starter's parts). The ramp's next step, 6xl (`clamp(2.875rem, 2rem + 3.6vw, 3.875rem)`), is for the one closing line on the merlot field at the end of such a page.
- **Claim** (600, `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`, 1.12, at most 30ch, balanced): a prototype screen's action title; about 38 px at 1280 px, two lines at most. Its figure goes in `<mark>`.
- **Headline** (600, `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)`, 1.12, −0.028em): `h2`, serif.
- **Title** (600, `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)`, 1.18, −0.016em): `h3`, serif; card titles, callout titles and the "Your turn" title are serif at 1.125–1.3125 rem.
- **Key figure** (600, `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)`, 1.05, tabular lining figures): the serif numeral of a key figure; its unit in the sans at 1 rem, muted; label above at 0.875 rem 600, qualifier below.
- **Body** (400, 1 rem, 1.5): Source Sans 3, running text at 75 characters a line at most (a lede, the ask in the decision bar, a printed report's paragraphs); `h4`–`h6` are the sans at 600 (1.5625, 1.3125, 1.125 rem).
- **Caption** (600, 1 rem, 1.3): an exhibit's caption, its number muted and tabular.
- **Label** (600, 0.875 rem): buttons and key-figure labels; a table's header words at 0.8125 rem 600, muted, in sentence case. Table cells are body text at 400.
- **Source** (400, 0.8125 rem, 1.45, `text-subtle`, up to 90ch): the source line under an exhibit; the one line of text allowed past 75 characters, because it is one line of small type.
- **Note** (400, 0.875 rem, 1.4): a key figure's qualifier, a bar's note under its label, the axis numbers under the bars and a timeline's dates and text, in `text-subtle` or `text-muted`.

The size scale: xs 0.8125, sm 0.875, md 1, lg 1.125, xl 1.3125, 2xl 1.5625 rem, then the fluid steps 3xl (`h3`), 4xl (`h2`), 5xl (`h1`), 6xl and 7xl (up to `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)`). One title leaves the ramp: a long page's cover claim on the merlot field, set like a deck's title slide at `clamp(2.25rem, 0.25rem + 6vw, 6rem)` (up to 96 px), line height 1.04, at most 11 characters a line, so it stands as a block beside the exhibit next to it.

### Named Rules
**The 13 px Floor Rule.** No visible text under 13 px (0.8125 rem) on any page or starter, in either theme, at 375 and 1280 px. Notes, axis numbers and key-figure notes sit at 14 px, because a projector in a lit room needs it.

**The Tabular Figures Rule.** Figures that line up are tabular: key figures, bar values, axis numbers, exhibit numbers, number cells (`.vc-num`). Every number carries its unit.

**The Serif Claims Rule.** The serif is for claims, headings and figures; the interface never sets a control, label or table cell in it.

**The Sentence Case Rule.** No stylesheet sets text in capitals or small capitals, or tracks letters past 0.03em: labels, captions, table heads and a divider's label are the text face a step smaller, in sentence case. An avatar's initials are the one exception, because they are capitals by nature. `check-craft` enforces it.

## Layout

A screen reads top to bottom as a deck page: the 60 px band; the claim and its one-sentence account on the left with the key figures on the right; the exhibits (two side by side at 7:5 on the prototype screen); the "Your turn" bar; the byline strip. At 1280 × 720 the claim, the key figures, both exhibits with their source lines, the decision bar and the byline are all in view.

**The screen** (`vc-screen`) is the frame every single-screen prototype uses: the band; then the head (claim and account left, key figures right, over a hairline); the body; the decision bar; the foot with the byline (0.875 rem, muted, over a hairline). On a desk the screen is exactly as high as the window: the band, the head, the decision bar and the foot stay in view while the exhibits scroll inside the body. From 1200 px two exhibits stand side by side at 7:5 (a screen may set its own split through `--vc-screen-split`); narrower, where bars would have no room, they stack. A lone exhibit takes the body's whole width, and an exhibit still to be made fills the body with its empty state in the middle. Narrower than 1000 px or lower than 600 px the screen flows as an ordinary page and the foot comes last.

**Sticky heads:** a table's head sticks at the band's foot (`--vc-sticky-top`, the band's 60 px wherever a sticky header is on the page) and at the top of a body or wrapper that scrolls.

- **Gutter:** `clamp(1rem, 4vw, 2.5rem)` on the band, containers and the decision bar.
- **Containers:** prose 50ch, narrow 760 px, content 1160 px, wide 1400 px.
- **Spacing:** a 4 px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px) and a 2 px hair.
- **Breakpoints:** 480, 768, 1024, 1280, 1536 px, plus the screen's own 1000 px (page flow) and 1200 px (exhibits side by side). Below 480 px a bar's label stands above its track; below 768 px the header's sections fold behind a toggle; below 900 px the guide's rail becomes a strip of 40 px numbered squares; wide tables scroll inside `.vc-table-wrap`. Pages reflow at 320 px.
- **The band's steps** take the room the band's brand and actions leave and scroll sideways inside the band where they don't fit (a phone, or long German step names on a narrow desk), with the current step kept in view; they never wrap the band's actions onto a second row. Where less than one step's 10 rem is left, they move to a row of their own.
- **Key figures** sit in a row kept apart by hairlines, each at least 9 rem wide. On a phone (below 48 em) they stand two to a row, and the first of each row has no hairline before it, so it lines up with the claim.
- **Widths:** a box is never `100vw` wide (on a desk the scrollbar is part of the viewport, so it makes the page scroll sideways); a fixed or top-layer box takes 100 % instead.
- **Docs** use a left side navigation, the page column, and an "On this page" list; a page opens with its title, a lede and numbered exhibits.
- **Targets:** a control is 40 px high by default (`control-md`), 48 px large (`control-lg`) and 32 px small (`control-sm`), and the small size is for dense, data-heavy screens only. A link in running text is as tall as its line. The close buttons of alerts, toasts and dialogs, a tag's remove button, the rating's stars and the footer's links are smaller than 40 px: an open item for a later release.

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
- **Secondary:** transparent with a 1 px ink border; **Outline:** the strong rule's border; **Ghost:** nothing until hovered. Their hover is the blush ground (`surface-hover`), and pressed they sit on `surface-pressed`. `.vc-button--toggle` makes a button that `vici.js` presses and releases on each click, through its `aria-pressed`.
- **Pressed / toggle:** a pressed button fills with ink; in a choice among buttons it also shows a check (`.vc-button__check`), and the page says in words what was chosen.
- **Danger:** the danger solid with its own words.
- **Focus:** 2 px `focus` outline, 2 px offset. Background, border and word colour change in 150 ms (`quick`); the 1 px press moves in 70 ms (`instant`).
- **Disabled:** a disabled control fades to 45 % and turns the pointer away (`cursor: not-allowed`, or no pointer events at all).
- **One filled action:** a screen has one filled (primary) button, and it lives in the decision bar. Decisions on a row of a table use secondary (ink outline) and ghost buttons at the small size, so the bar's action stays the one filled shape on the screen.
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
- Rows of 12 px × 16 px between hairlines, 0.875 rem; the header in muted 0.8125 rem 600 words over an ink rule, in sentence case, sticky on the paper at the band's foot (Layout, Sticky heads); hover the blush ground; a selected row in `surface-selected`; an exhibit's point row under the highlighter. On a phone a table scrolls in its wrapper.

### Tags and badges
- **Tags:** square, 24 px minimum, 0.8125 rem semibold (600); neutral by default (`neutral-bg`, its words in `neutral-text`), an ink outline for a mark the screen carries, ink solid for one that must stand out, and the four status tints. The word carries the meaning, never the colour.
- **Badges:** square counts and dots, 20 px high, 0.8125 rem semibold (600), tabular; ink by default, a soft neutral and the four status solids.

### Divider
- A 1 px `border` rule; a labelled divider carries its label between two rules in 0.8125 rem semibold `text-subtle`, in sentence case.

### Tooltip
- A square label in ink (`surface-inverse`, paper words at 0.8125 rem), up to 16 rem wide; it opens at once on keyboard focus and after a moment on hover, so passing the pointer over a row of buttons does not flash their labels: 100 ms with `vici.js`, which lifts it into the top layer, 120 ms with the stylesheet alone. With the script it stays open while the pointer moves onto it, closes 150 ms after the pointer leaves, and closes at once on Escape or when the control is used.

### Callouts
- No box: a 2 px rule in the callout's colour above, a hairline below, an icon in a narrow cell, a serif title. Tip green, note blue, caution amber, AI blue.

### The Exhibit (signature)
- **Claim** (`.vc-claim`): the action title in the serif, up to 30ch; `<mark>` around its figure.
- **Key figures** (`.vc-figures` of `.vc-stat`): label, serif numeral with its unit, qualifier; a figure a decision moved shows its old value struck through and an arrow, and `Vici.figure()` draws the highlighter on it.
- **Exhibit** (`figure.vc-exhibit`): a caption with its number ("Exhibit 4.1") over a 1 px ink rule, the figure, and `.vc-exhibit__source` under it. It prints with its colours (`print-color-adjust: exact`).
- **Bars** (`.vc-bars`): label with an optional note (0.875 rem), a 28 px track with hairline ticks, the value in the serif at 1.125 rem; grey bars, the point's bar and value in `data-point` / `point`; an axis of tick numbers (0.875 rem, tabular) centred on the hairlines.
- **Sequence** (`.vc-timeline` inside `figure.vc-exhibit`): the steps of a run in order, each a square on a 2 px rail with its time, title and text; the step that is the point (`.is-point`) has its square filled and its time set in the point colour, as the point's bar has. Outside an exhibit the timeline marks progress instead: done steps ink, the current step's square rose.
- **Your turn** (`.vc-turn`, `role="region"`, named "Your turn"): an ink rule above, the blush ground (`bg-subtle`), a serif title at 1.3125 rem, the ask in up to 75 characters, the one primary action and its alternatives as secondary buttons.

### The highlighter (signature)
A hard-edged band from 40 % to 88 % of the line behind `mark` or `.vc-mark`, drawn as a background gradient (decision D5: the only gradient that colours words; no soft gradients or glows). It replaces the browser's own mark colour, so no yellow shows round it, and reaches 0.08 em past its words on each side. It prints, and under forced colours it becomes a Mark background. When a decision changes a figure, `Vici.figure()` draws it left to right in 400 ms on the enter easing; under reduced motion it is simply there.

### How it works guide
A dialog 64 rem wide and `min(85vh, 46rem)` high: its header is the merlot band at 60 px with the title at 1.3125 rem, a 15 rem rail of chapters as 40 px rows between hairlines with the chapter on show under the highlighter, and one chapter at a time (up to 46 rem wide) with Back and Next. With `data-vc-guide-auto` it opens by itself once per browser tab, remembered in session storage under `vc-guide:` and the page's path; a reload doesn't reopen it. `?guide=0` or `?guide=off` keeps it closed; `?guide=present`, or any chapter's id or number, opens it at that chapter.

### Byline
"Built by" with Victor's 24 px square portrait, his name (a 40 px target) and the profile links, at 0.875 rem in muted words; at the end of a page, or in a single-screen app's foot (`.vc-screen__foot`).

### Motion
Interface transitions show state only: 70 ms (`instant`: a button's press, a table row's hover), 150 ms (`quick`), 200 ms (`base`) and 250 ms (`slow`) on `cubic-bezier(0.32, 0.08, 0.24, 1)`, entrances on `cubic-bezier(0.12, 0.76, 0.32, 1)`, exits on `cubic-bezier(0.52, 0, 0.84, 0.36)`. Under reduced motion every change appears at once, with two exceptions: a spinner keeps turning, slowly (2.4 s a turn), as the one sign that work goes on, and the attention outline (`.vc-attention`), which closes in on a control in 600 ms, is shown settled. An accordion opens at once at its full height while its words fade in.

**The Paint Only Rule.** A transition moves paint and transform only: colour, background, border colour, opacity, shadow, `translate`, `scale`. Never width, height, an offset (`top`, `inset`) or `all`, which lay the page out again on every frame. `check-craft` enforces it.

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
- **Do** build a single-screen prototype on `vc-screen`: exhibits side by side at 7:5 from 1200 px, stacked below, the page flowing below 1000 px wide or 600 px high.
- **Do** keep a screen's one filled button in the decision bar; decide rows with secondary and ghost buttons.
- **Do** take every colour from a token, white included.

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
- **Don't** set capitals or letter tracking in a stylesheet; labels, captions, table heads and divider labels are in sentence case (an avatar's initials aside).
- **Don't** transition width, height, an offset or `all`; don't size a box with `100vw`.
- **Don't** set running text wider than 75 characters; only an exhibit's one-line source runs longer.
- **Don't** fade a disabled control and leave the pointer inviting a click, or make a keyboard user wait for a tooltip.

## Using Vici

A page keeps its own copy of a release in `vici/` beside it: the release's `dist/` and `assets/` folders, unchanged.

- **Files:** `dist/vici.css`, or `vici.min.css`, holds the whole system: fonts, tokens, both themes, base styles, layout, components, icons and utilities. `dist/vici-theme.js` sets the reader's theme before the first paint. `dist/vici.js` is optional and runs the components. `dist/vici-tokens.css` holds the custom properties alone, `dist/vici-icons.svg` every icon in one sprite, and `dist/tokens.json` every token's resolved value in both themes, for tools outside the page. `assets/fonts/` holds the three faces with their licences; `assets/logo/`, `assets/brand/` and `assets/marks/` hold Vertex and the byline's images.
- **The head:** `<link rel="stylesheet" href="vici/dist/vici.min.css">`, then `<script src="vici/dist/vici-theme.js"></script>` without `defer`, then `<script src="vici/dist/vici.js" defer></script>`.
- **Names:** a class starts with `vc-`, a part adds `__` and a variant `--` (`vc-stat__value`, `vc-button--secondary`); a custom property starts with `--vc-` and is named after its role (`--vc-text-muted`), never its value. A knob is a custom property a page sets on a component, such as `--vc-grid-min` on a `vc-grid`.
- **Themes:** without a choice a page follows the operating system, or the theme `data-vc-theme-default` names on `<html>` (`light` for a prototype shown on projectors). A button with `data-vc-theme-toggle` switches the theme, and the choice is kept under `vc-theme`. `data-theme="dark"` or `"light"` on any element makes it a theme island: what is inside takes that theme and keeps its contrast.
- **The script:** `vici.js` wires up the components it finds when the page loads; after a script inserts markup, `Vici.init(container)` wires up what it inserted. Its calls are `Vici.toast()`, `Vici.figure()`, `Vici.copy()`, `Vici.theme.get()` and `.set()`, `Vici.guide.open()` and `.show()`, and `Vici.report.prepare()`, `.print()` and `.html()`; `Vici.version` names the release. It fires `vc:themechange`, `vc:tabchange`, `vc:copy`, `vc:files`, `vc:guidechange` and `vc:guideclose`. The words it writes itself, such as a count or a button's name after a copy, come from `data-vc-` attributes on the page, so a German page has none of its English.
- **Without the script:** the stylesheet alone draws every component; native `<details>` accordions and tooltips on hover and focus still work, key figures and marks show, and the guide's chapters stand in the page where its markup is. Dialogs, tabs, menus, toasts, sorting, copying and the theme toggle need the script.
