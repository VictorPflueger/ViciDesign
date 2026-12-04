---
name: Vici
description: Victor Pflüger's personal design system for prototypes, demos and websites; every screen a consulting exhibit.
colors:
  bg: "#ffffff"
  bg-subtle: "#faf5f5"
  bg-sunken: "#f3eceb"
  surface: "#ffffff"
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
    fontSize: "max(0.875em, 0.8125rem)"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
  xs: "0px"
  sm: "0px"
  md: "0px"
  lg: "0px"
  xl: "0px"
  round: "50%"
spacing:
  "0": "0px"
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
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px"
    height: "40px"
  input:
    backgroundColor: "{colors.surface}"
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
    textColor: "{colors.text}"
    padding: "16px clamp(1rem, 4vw, 2.5rem)"
  tag:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.neutral-text}"
    rounded: "{rounded.none}"
    padding: "0.15em 0.5rem"
---

# Design System: Vici

## Overview

**Creative North Star: "The Consulting Exhibit"**

Every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. A partner presents it on a projector in a lit room; the viewer reads the claim and its marked figure from across the room, sees the one exhibit that proves it, and trusts it because its source sits underneath. The system refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

The world is white paper and merlot ink. The merlot of Vertex, Victor's logo, is the ink of every word and the band across the top of every surface; a pale rose highlighter marks the one figure, row or chapter that is the point; warm, merlot-tinted greys carry everything that is not. Claims and figures are set in Source Serif 4, interface and exhibits in Source Sans 3, code in Source Code Pro. Corners are square, rules are hairlines, and an exhibit stands under a numbered caption over an ink rule. Density is that of a deck page, not a dashboard: one claim, two to four key figures, two exhibits at most in a first viewport, then the decision.

Night is merlot-black paper with the band still merlot and the point turned rose. Both themes pass WCAG 2.2 AA on every pairing of words, marks and grounds the tokens are made for, and the build checks it (Checks, below).

This file describes Vici 2.0.0 for whoever builds with it or rebuilds it: Victor, the agents working for him, and tools such as Impeccable that read a design contract. It holds the look, the tokens, the named rules, what each component looks like and does, what a page takes and what its script offers ([Using Vici](#using-vici), [The script](#the-script)). The [Reference](#reference) at its end, written by the build, lists every custom property in both themes, every knob, every class with its parts, variants and states, and the icons. The markup of each component, code first, is on its docs page: [Exhibits](components/exhibits.html), [Actions](components/actions.html), [Forms](components/forms.html), [Content](components/content.html), [Data display](components/data.html), [Navigation](components/navigation.html), [Feedback](components/feedback.html), [Overlays](components/overlays.html), [How it works guide](components/guide.html), [Framework view and ring](components/framework.html) and [Report](components/report.html); [Layout](guidelines/layout.html) has the page's frame.

**Key Characteristics:**
- One claim per screen, in the serif, with the words that carry its number under the highlighter.
- One point per exhibit: the point in merlot or under the highlighter, the rest grey.
- Every exhibit numbered ("Exhibit 4.1") over an ink rule, with a source line under it.
- A 60 px merlot band with the deck's tracker: a 3 px rose mark under the current step.
- Square corners and hairline rules; depth only on things that float.
- One motion that is Vici's own: the highlighter drawing across a figure a decision changed. The rest of the motion shows state.

### Terms

- **Vertex:** Victor's logo, a merlot mark with one rose node, its goal node, in `#c77d74`; the rose marker takes that colour. The **wordmarks** and the five **monograms** are his other marks. All are files in `assets/logo/`, used as they are.
- **Surface:** a page Vici builds: a prototype, demo, challenge or showcase (one screen where an agent works and a person decides), a docs page, a website, a report. In the tokens, `surface` is also the colour of a panel's ground; the context says which.
- **Starter:** one of the four pages a surface starts from, in `starters/`: the app (a prototype), the dashboard (a demo of figures), the blank (a prototype under a strict security policy) and the landing (a website).
- **Run:** what a prototype's agent does from its first step to its last, shown in the band as the run's **steps**, the deck's **tracker**.
- **The claim, the key figures, the exhibit, the point:** the screen's title sentence, the two to four figures beside it, a numbered figure with its source, and the one figure, row or chapter that proves the claim.
- **The decision bar,** also called the "Your turn" bar (`.vc-turn`): where a person decides, with the screen's one filled button.
- **The merlot field:** a block of the page on the band's merlot ground, such as the landing page's cover and its closing line.
- **The guide:** the How it works guide, a dialog every prototype opens with (How it works guide, below).
- **The AI notice and the AI callout:** the tag "You are interacting with an AI system" beside a control that starts a live model run, and a callout (`.vc-callout--ai`) around what the AI wrote; both in the info colours with a sparkle icon.
- **The framework view, the ring, the risk matrix, the horizon strip, the drop zone, the live-run dialog and the report:** the prototypes' own parts: areas of a framework as ruled cells, six stations on a hairline orbit, risks scored on a 5 × 5 grid, lanes of what is coming, a field files are dropped on, the dialog before a run with a model, and the document a run ends in, printed as a deck on A4 landscape.
- **A mark and the marker:** the highlighter (`highlight`) sits behind words as a band, a mark; the marker (`marker`) is the 3 px rose line, tab underline or outline.
- **A knob:** a custom property a page sets on a component to change it, such as `--vc-grid-min`. The switch's round **knob** is its thumb.

## Colors

White paper, one merlot ink, one pale rose highlighter, one deeper rose marker and warm greys; status colours stay in quiet tints and never decorate. Each name below groups roles that share a value in the light theme; at night some of them part, as the Night theme and the Reference give.

### Primary
- **Vertex Merlot** (`text`, `accent`, `band`): the ink. All body text and headings, the primary button's fill, the exhibit caption's rule, the table header's rule, and the band. The band is merlot in both themes; the build gives it the night tokens so every control on it reads as on a dark island.
- **Deep Merlot** (`point`, `data-point`, `accent-hover`): the point. The bar that is the point, its value, and the primary button on hover. Merlot 800 on paper. At night the point and the data point turn rose `#f2bdb8` and the primary's hover `#f3cfc9`.
- **Claret Link** (`text-link`, `focus`): links and the 2 px focus outline, offset 2 px. A link is underlined 1 px at 45 % of its colour, 0.2 em below the text; on hover its words turn `text-link-hover` (`#250010` on paper, `#faf5f5` at night) and its underline 2 px in full colour, both in 150 ms.

### Secondary
- **Highlighter Rose** (`highlight`): the highlighter. Behind the words that carry the claim's figure, behind a key figure a decision changed, across the row that is an exhibit's point, across the current chapter in the guide's rail and the current page in a side navigation, under a selected table row (`surface-selected`). Merlot 200 on paper; `#573333` at night.
- **Goal-Node Rose** (`marker`): the marker, Vertex's goal node. The 3 px mark under the band's current step and the header's current section, the underline of the selected tab, the current timeline square, the rule of a framework area a card points at, and the attention outline around the next action. The same `#c77d74` in both themes.

### Neutral
- **Paper** (`bg`, `surface`, `on-accent`): the page and every surface; flat white, with raised surfaces also white and lifted only by their shadow.
- **Blush Paper** (`bg-subtle`, `surface-hover`): the decision bar, hover fills, card media.
- **Sunken Paper** (`bg-sunken`, `surface-pressed`, `neutral-bg`): code blocks, inline code, neutral tags.
- **Muted Ink** (`text-muted`): ledes, labels of key figures, table header words, the ask in the decision bar.
- **Subtle Ink** (`text-subtle`, `chart-axis`): source lines, placeholders, axis numbers, bar notes.
- **Hairline** (`border-subtle`, `chart-grid`): table rows, dividers between key figures, the bars' tick lines.
- **Rule** (`border`): card and dialog edges, `<hr>`.
- **Strong Rule** (`border-strong`, `data-rest`): input and chip edges, outline buttons, and the grey of every bar that is not the point.
- **Band Words** (`on-band`, `on-band-muted`): the band's current step and brand in full, the other steps muted.
- **The rest:** `scrim` (`#250010`, `#090103` at night) dims the page behind a dialog at 55 %; `text-inverse` (`#faf5f5`) is the words on `surface-inverse`, the tooltip's ink ground; `text-disabled` (`#b2a4a3`, `#716163` at night) is a disabled field's words, exempt from contrast as WCAG allows; `accent-text` (`#5c1230`, `#f2bdb8` at night) is an accent's words on paper; `rating`, `knob`, `track` and `platform-mark` colour the rating's filled squares, the switch's knob, a control's empty track and a platform's logo. The Reference has each value in both themes.

### Status families (prose only)
Four quiet tints, each with a ground, a border, words, a solid and the words on the solid; light then night:
- **Info (blue):** bg `#e1f0ff` / `#152b46`, border `#b1d4fa` / `#2f6197`, text `#214771` / `#cae4ff`, solid `#2f6197` / `#b1d4fa`, on solid `#ffffff` / `#0b1c2f`. Also the AI notice and the AI callout.
- **Success (green):** bg `#e2f3e6` / `#12311f`, border `#b4dcbf` / `#2d6e47`, text `#1e5133` / `#cde9d4`, solid `#123621` / `#cde9d4`, on solid `#ffffff` / `#092113`.
- **Warning (amber):** bg `#f9ecd8` / `#3d2401`, border `#dbb177` / `#835300`, text `#623c00` / `#f3ddbd`, solid `#eacb9e` / `#eacb9e`, on solid `#291601` in both.
- **Danger (red):** bg `#ffe8e3` / `#451c18`, border `#fcc0b4` / `#954238`, text `#6f2e28` / `#efa295`, solid `#954238` / `#d88071`, on solid `#ffffff` / `#2f110e`.
- **Neutral:** a fifth family for what has no status (a neutral tag, badge or alert): `neutral-bg`, `neutral-border`, `neutral-text`, `neutral-solid` and `neutral-on-solid`, in the Reference.

### Data series (prose only)
An exhibit is grey with one point (`data-rest`, `data-point`). Where a chart truly needs categories, six colour-blind-safe series, in this order, `--vc-data-1` to `--vc-data-6`:
- Light: 1 `#250010`, 2 `#477fbb`, 3 `#a56f1a`, 4 `#123621`, 5 `#c77d74`, 6 `#716163`.
- Night: 1 `#fbe8e5`, 2 `#6ba0d8`, 3 `#c3914a`, 4 `#2d6e47`, 5 `#f2bdb8`, 6 `#8e7f80`.
- Sequential, low to high, `--vc-seq-1` to `--vc-seq-7`: light `#fbe8e5`, `#f3cfc9`, `#f2bdb8`, `#c77d74`, `#8f2f42`, `#5c1230`, `#250010`; night from `#3d051e` up to `#fef4f3`. Diverging, `--vc-div-1` to `--vc-div-7`: light `#2f6197`, `#90bdee`, `#cae4ff`, `#f3eceb`, `#f3cfc9`, `#c77d74`, `#5c1230`; night from `#b1d4fa` to `#f2bdb8`. The Reference has every step in both themes.

### Night theme (prose only)
Paper `#13060b`, subtle paper `#250010`, sunken `#090103`, raised surface `#2d0617`, hover `#350f1f`, pressed `#3f1927`, selected and highlighter `#573333`. Text `#faf5f5`, muted `#d6c9c6`, subtle `#b2a4a3`; links `#f3cfc9`; focus `#f2bdb8`. Hairline `#3f1927`, rule `#4d2834`, strong rule `#937178`. The primary action inverts: fill `#faf5f5` with words `#250010`, hover `#f3cfc9`, pressed `#f2bdb8`. Disabled words `#716163`; the inverse surface `#f3eceb` with words `#250010`; the band's hover `#350f1f` (`#3d051e` in light). The point and data point are rose `#f2bdb8`, the rest `#716163`. The band and the marker keep their light values.

### Primitives (prose only)
- **Merlot:** 50 `#fef4f3`, 100 `#fbe8e5`, 200 `#f3cfc9`, 300 `#f2bdb8`, 400 `#dd9d96`, 500 `#c77d74`, 600 `#ab5558`, 700 `#8f2f42`, 800 `#5c1230`, 900 `#3d051e`, 950 `#250010`.
- **Neutral (merlot-tinted):** 0 `#ffffff`, 50 `#faf5f5`, 100 `#f3eceb`, 200 `#e7ddda`, 300 `#d6c9c6`, 400 `#b2a4a3`, 500 `#8e7f80`, 600 `#716163`, 700 `#5b4b4e`, 800 `#453438`, 900 `#301f24`, 950 `#1e0e14`.
- **Night:** 0 `#090103`, 1 `#13060b`, 2 `#250010`, 3 `#2d0617`, 4 `#350f1f`, 5 `#3f1927`, 6 `#4d2834`, 7 `#67444e`, 8 `#937178`; and the night highlighter and status steps, `--vc-night-highlight`, `--vc-night-info`, `-success`, `-warning` and `-danger`, in the Reference.
- **Blue:** 50 `#f2f8ff`, 100 `#e1f0ff`, 200 `#cae4ff`, 300 `#b1d4fa`, 400 `#90bdee`, 500 `#6ba0d8`, 600 `#477fbb`, 700 `#2f6197`, 800 `#214771`, 900 `#152f4c`, 950 `#0b1c2f`.
- **Green:** 50 `#f2faf4`, 100 `#e2f3e6`, 200 `#cde9d4`, 300 `#b4dcbf`, 400 `#94c8a3`, 500 `#6eac82`, 600 `#488d61`, 700 `#2d6e47`, 800 `#1e5133`, 900 `#123621`, 950 `#092113`.
- **Amber:** 50 `#fcf7ee`, 100 `#f9ecd8`, 200 `#f3ddbd`, 300 `#eacb9e`, 400 `#dbb177`, 500 `#c3914a`, 600 `#a56f1a`, 700 `#835300`, 800 `#623c00`, 900 `#422700`, 950 `#291601`.
- **Red:** 50 `#fff5f3`, 100 `#ffe8e3`, 200 `#ffd6cd`, 300 `#fcc0b4`, 400 `#efa295`, 500 `#d88071`, 600 `#b95d50`, 700 `#954238`, 800 `#6f2e28`, 900 `#4b1e19`, 950 `#2f110e`.

### Named Rules
**The One Point Rule.** An exhibit has at most one point: one bar in `data-point` or one row under `highlight`. Everything else is `data-rest` grey. `check-exhibit` fails an exhibit with two.

**The Grey First Rule.** A chart starts grey and its author colours the point. The six series are for categories a reader must tell apart, never for decoration; the Power BI and Python themes (`integrations/powerbi/` and `integrations/python/`) ship grey bars by default for the same reason.

**The Two Roses Rule.** The pale highlighter (`highlight`) sits behind words and rows; the deeper marker (`marker`) is a mark: the tracker's 3 px line, a tab's underline, an outline, the current square on a timeline. Neither fills a button, a card or a panel. The one fill is a row: a table's point or selected row, and the current row of a side navigation or the guide's rail, carry the highlighter across their width.

**The Inverted Selection Rule.** Selected text inverts the ink (paper on merlot), so a selection never reads as the highlighter.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Cambria, Times New Roman, serif)
**Body Font:** Source Sans 3 (with ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif)
**Mono Font:** Source Code Pro (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace), for code only; labels are the body font.

**Character:** A deck's pairing: the serif states the claim and the numbers that prove it, the sans carries everything a person reads to operate the screen. All three faces are self-hosted under the SIL Open Font Licence: variable WOFF2 files covering weights 200 to 900, in Latin and Latin Extended subsets that the browser picks by `unicode-range`, with `font-display: swap`; Source Sans 3 also has its italic. The stylesheet loads them from `../assets/fonts/`, beside `dist/`.

### Hierarchy
- **Display** (600, `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)`, 1.08, −0.028em): `h1`, a docs page title, and the section heads of a long page (the landing starter's parts). The ramp's next step, 6xl (`clamp(2.875rem, 2rem + 3.6vw, 3.875rem)`), is for the one closing line on the merlot field at the end of such a page; `.vc-display` sets 7xl at 1.02.
- **Claim** (600, `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`, 1.12, at most 30ch, balanced): a prototype screen's action title; about 38 px at 1280 px, two lines at most. Its figure goes in `<mark>`.
- **Headline** (600, `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)`, 1.12, −0.028em): `h2`, serif.
- **Title** (600, `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)`, 1.18, −0.016em): `h3`, serif. Card titles and the decision bar's title are serif at 1.3125 rem, callout titles at 1.125 rem.
- **Key figure** (600, `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)`, 1.05, tabular lining figures): the serif numeral of a key figure; its unit in the sans at 1 rem, muted; label above at 0.875 rem 600, qualifier below.
- **Body** (400, 1 rem, 1.5): Source Sans 3, running text at 75 characters a line at most (the ask in the decision bar, a printed report's paragraphs). `h4` to `h6` are the sans at 600: 1.5625 rem at 1.28 with −0.016em, 1.3125 rem at 1.34, 1.125 rem at 1.4. Headings take a 12 px margin below and balanced lines; paragraphs and other blocks a 16 px margin below.
- **Lede** (`.vc-lead`, 400, 1.125 rem, 1.65, `text-muted`): the sentence under a page's title.
- **Caption** (600, 1 rem, 1.3): an exhibit's caption, its number muted and tabular.
- **Label** (600, 0.875 rem): buttons and key-figure labels; a table's header words at 0.8125 rem 600, muted, in sentence case.
- **Source** (400, 0.8125 rem, 1.45, `text-subtle`, up to 90ch): the source line under an exhibit; the one line of text allowed past 75 characters, because it is one line of small type.
- **Note** (400, 0.875 rem, 1.4): a key figure's qualifier, a bar's note under its label, the bars' axis numbers and a timeline's dates and text, in `text-subtle` or `text-muted`.
- **Code:** inline `code` at `max(0.875em, 0.8125rem)`, line height 1.25, on the sunken ground with a hairline edge; a `pre` block at 0.875 rem and 1.6.
- **Quotation:** a `blockquote` is the serif at 1.125 rem under a 1 px rule in `border-strong`, the one place the serif sets running text.

The size scale: xs 0.8125, sm 0.875, md 1, lg 1.125, xl 1.3125, 2xl 1.5625 rem, then the fluid steps 3xl (`h3`), 4xl (`h2`), 5xl (`h1`), 6xl and 7xl (up to `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)`). Two titles leave the ramp. A printed report's title is `clamp(2rem, 1.4rem + 2.4vw, 3rem)` at 1.08, 24ch wide. A long page's cover claim on the merlot field is set like a deck's title slide at `clamp(2.25rem, 0.25rem + 6vw, 6rem)` (up to 96 px), line height 1.04, at most 11 characters a line, so it stands as a block beside the exhibit next to it; the landing starter's own stylesheet sets it, not `dist/vici.css`.

### Named Rules
**The 13 px Floor Rule.** No visible text under 13 px (0.8125 rem) on any page or starter: `check-render` measures every one in both themes at 1280 px and on phones at 375 and 320 px. Key-figure notes, bar notes and the bars' axis numbers sit at 14 px, because a projector in a lit room needs it; a chart's axis and the risk matrix's scale are 13 px. Print is measured in points: a printed report's footer is 8 pt in the page's margins.

**The Tabular Figures Rule.** Figures that line up are tabular: key figures, bar values, axis numbers, exhibit numbers, number cells (`.vc-num`, or a cell with `data-type="number"`). Every number carries its unit.

**The Serif Claims Rule.** The serif is for claims, headings, figures and quotations; the interface never sets a control, label or table cell in it.

**The Sentence Case Rule.** No stylesheet sets text in capitals or small capitals, or tracks letters past 0.03em: labels, captions, table heads and a divider's label are the text face a step smaller, in sentence case. An avatar's initials are the one exception, because they are capitals by nature. `check-craft` enforces it.

## Layout

A screen reads top to bottom as a deck page: the 60 px band; the claim and its one-sentence account on the left with the key figures on the right; the exhibits (two side by side at 7:5 on the prototype screen); the decision bar; the byline in the screen's foot. At 1280 × 720 the claim, the key figures, both exhibits with their source lines, the decision bar and the byline are all in view.

**The screen** (`.vc-screen` on `<body>`) is the frame every single-screen prototype uses: the band; then `.vc-screen__main`, which holds the head (`.vc-screen__head`: claim and account left, key figures right, over a hairline), the body (`.vc-screen__body`, where the exhibits stand) and the decision bar as its third row; then the foot (`.vc-screen__foot`, a `<footer>` with the byline, 0.875 rem, muted, over a hairline). On a desk the screen is exactly as high as the window: the band, the head, the decision bar and the foot stay in view while the exhibits scroll inside the body. From 1200 px two exhibits stand side by side at 7:5; a screen sets its own split with `--vc-screen-split`, a `grid-template-columns` track list (`minmax(0, 7fr) minmax(0, 5fr)` unless set). Narrower, where bars would have no room, they stack. A lone exhibit takes the body's whole width, and an exhibit still to be made fills the body with its empty state in the middle. Narrower than 1000 px or lower than 600 px the screen flows as an ordinary page and the foot comes last.

**Sticky heads:** a table's head sticks at the band's foot (`--vc-sticky-top`, which the stylesheet sets to the band's 60 px on a page with a `.vc-header`) and at the top of a screen's body or a wrapper that scrolls.

- **Gutter:** `clamp(1rem, 4vw, 2.5rem)` on the band, containers and the decision bar (`--vc-gutter`).
- **Containers:** prose 50ch, narrow 760 px, content 1160 px, wide 1400 px.
- **Spacing:** a 4 px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px) and a 2 px hair.
- **Breakpoints:** the scale 480, 768, 1024, 1280 and 1536 px, and the components' own: the screen's 1000 px (page flow), 600 px height and 1200 px (exhibits side by side); 900 px, below which the guide's rail becomes a strip of 40 px numbered squares; 600 px, at and below which the guide fills the screen; 1024 px, below which `.vc-grid--3` and `--4` take two columns, and 640 px, below which `.vc-grid--2` to `--4` take one; 768 px, from which a `.vc-grid-12`'s `.vc-span-1` to `.vc-span-12` apply (narrower, each child spans all twelve columns) and below which the header's sections fold behind its menu button, when the script runs; 48 em, below which key figures stand two to a row; and 480 px, below which a bar's label stands above its track. Wide tables scroll inside `.vc-table-wrap`. Pages reflow at 320 px.
- **The band's steps** take the room the band's brand and actions leave and scroll sideways inside the band where they don't fit (a phone, or long German step names on a narrow desk); the script keeps the current step in view. They never wrap the band's actions onto a second row. In a `.vc-header`, whose row wraps, steps left with less than 10 rem move to a row of their own; a bare `.vc-band` keeps one row.
- **Key figures** sit in a row kept apart by hairlines, each at least 9 rem wide. On a phone (below 48 em) they stand two to a row, and the first of each row has no hairline before it, so it lines up with the claim.
- **Widths:** a box is never `100vw` wide (on a desk the scrollbar is part of the viewport, so it makes the page scroll sideways); a fixed or top-layer box takes 100 % instead.
- **Docs** use a left side navigation, the page column and an "On this page" list, the docs' own layout (`src/docs/`), not part of `dist/`; a page opens with its title, a lede and numbered exhibits.
- **Targets:** a control is 40 px high by default (`control-md`), 48 px large (`control-lg`) and 32 px small (`control-sm`), and the small size is for dense, data-heavy screens only. A link in running text is as tall as its line. Smaller than 40 px, an open item for a later release: the close buttons of alerts, toasts and dialogs, a tag's remove button, the rating's squares, the footer's links, a small chip (26 px), the boxes of a checkbox and a radio (their label takes the click as well), an input group's button, a table's sort buttons, breadcrumb links, a framework item's summary and the drop zone's remove button (32 px), and pagination on a phone (32 px).

## Elevation & Depth

Flat by default. Pages, cards, exhibits, tables and the band carry no shadow; structure comes from hairline rules, an ink rule under captions and table headers, and the blush ground of the decision bar. Only what floats above the page lifts, with a soft merlot-tinted shadow: dialogs and the guide, menus and popovers, toasts, the floating icon button and the open mobile navigation. At night the same shadows are cast in night-black, each layer's opacity 2.6 times the light one's, at most 0.7.

### Shadow Vocabulary
- **Float** (`--vc-shadow-lg`; light `0px 14px 32px -8px rgb(37 0 16 / 0.2), 0px 4px 10px -4px rgb(37 0 16 / 0.08)`; night `0px 14px 32px -8px rgb(9 1 3 / 0.52), 0px 4px 10px -4px rgb(9 1 3 / 0.208)`): menus, popovers, toasts, the floating icon button, the open mobile navigation.
- **Overlay** (`--vc-shadow-xl`; light `0px 28px 60px -12px rgb(37 0 16 / 0.3), 0px 8px 18px -8px rgb(37 0 16 / 0.12)`; night `0px 28px 60px -12px rgb(9 1 3 / 0.7), 0px 8px 18px -8px rgb(9 1 3 / 0.312)`): dialogs, the How it works guide.
- **Backdrop:** behind a modal dialog, `color-mix(in oklab, var(--vc-scrim) 55%, transparent)`, never blurred.

### Named Rules
**The Paper Rule.** Nothing on the page casts a shadow. A sheet of the printed report has a hairline edge, not a shadow; a card is a 1 px rule round a white surface. The utility `.vc-shadow-lg` is for a page's own floating element only.

## Shapes

Every corner is square: the radius scale is 0 throughout. Rules are 1 px (`stroke-thin`), state rules 2 px (`stroke-thick`), the tracker's mark 3 px, focus 2 px. List bullets are small squares in the text colour; numbered markers, the risk matrix's markers, the ring's stations, the rating and avatars are squares. Round (50 %) survives only where a control's meaning depends on it: the radio's dot, the switch's knob, the spinner, and the ring's hairline orbit. A sparkline's 2 px line keeps round joins and caps, so a sharp turn in the data doesn't end in a spike.

Icons: 86 glyphs on a 24 px grid, one 1.6 stroke in `currentColor`, butt caps and mitred joins, straight segments only, every point on the half-pixel grid inside 2–22. Round subjects are drawn as squares (the search lens, a head, the clock face); arrowheads and chevrons open at a right angle. `check-icons` enforces it. An icon is `<span class="vc-icon vc-icon--check" aria-hidden="true"></span>` with the icon's name after `vc-icon--`, a mask in the colour of its text, 1.25 rem unless `.vc-icon--xs`, `--sm`, `--lg` or `--xl` (0.875, 1, 1.5 and 2 rem) or `--vc-icon-size` sets it; `dist/vici-icons.svg` holds the same icons as symbols `#vc-<name>` for `<svg><use>`. The Reference lists the names.

### Named Rules
**The Square Rule.** No rounded boxes. If a shape could be round or square, it is square; `check-shape` keeps boxes square.

## Components

Controls are square and quiet; state shows in light as well as hue, by filling with ink. A focus ring is the 2 px `focus` outline at a 2 px offset, drawn inside the box where outside it would be cut off: navigation rows, tabs, list items, accordions, the guide's rail and a dialog's body. Under Windows contrast themes every state keeps a shape: the current row and the band's marks take the system's Highlight colour, and the stepper, timeline and presence keep their state in their fill.

### Buttons
- **Shape:** square (0 px), 40 px high at least, 1 px border; the words wrap rather than overflow (line height 1.2, balanced), with 8 px between an icon at 1.15 em and the words. Small: 32 px, 0.8125 rem, 12 px padding, 4 px gap. Large: 48 px, 1 rem, 24 px padding. `.vc-button--block` takes the full width.
- **Primary:** ink fill (`accent`), paper words, 0.875 rem 600, padding 4 px 16 px; hover deep merlot (`accent-hover`), active merlot 900 and a 1 px press.
- **Secondary:** transparent with a 1 px ink border; **Outline:** the strong rule's border; **Ghost:** nothing until hovered. Their hover is the blush ground (`surface-hover`), and pressed they sit on `surface-pressed`.
- **Danger:** the danger solid with its own words; hover mixes 86 % of the solid with the ink, pressed 76 % (in oklab).
- **Toggle:** `.vc-button--toggle` with `aria-pressed` written in its markup is pressed and released by `vici.js` on each click; a toggle without `aria-pressed` does nothing. A pressed button fills with ink; in a choice among buttons it also shows a check (`.vc-button__check`), and the page says in words what was chosen. Each toggle presses on its own: a page that allows one choice releases the others itself.
- **Busy:** with `aria-busy="true"` the button takes the progress cursor, and a `.vc-spinner` the page puts in it is 1 em, in the button's word colour.
- **Focus:** 2 px `focus` outline, 2 px offset. Background, border and word colour change in 150 ms (`quick`); the 1 px press moves in 70 ms (`instant`).
- **Disabled:** a disabled button, or one with `aria-disabled="true"`, fades to 45 % and takes no pointer events, so it ignores a click; `vici.js` leaves such a toggle as it is when the keyboard presses it.
- **One filled action:** a screen has one filled (primary) button, and it lives in the decision bar. Decisions on a row of a table use secondary (ink outline) and ghost buttons at the small size, so the bar's action stays the one filled shape on the screen.
- **Groups:** `.vc-button-group` sets buttons edge to edge, each overlapping the one before by 1 px, the focused one on top.
- **On the band:** a control's edge is a hairline mixed from the band's words into the merlot, `color-mix(in oklab, var(--vc-on-band) 32%, var(--vc-band))`.

### Chips
- **Style:** square, 32 px high (26 px with `.vc-chip--sm`), 1 px strong-rule border, transparent, 0.875 rem 500; hover the blush ground.
- **State:** a chip with `aria-pressed` written in its markup is pressed by `vici.js` like a toggle button; pressed or selected (`aria-pressed="true"`, `aria-selected="true"`, or the checked checkbox of a chip built as a label), it fills with ink and hovers in `accent-hover`; a label-built chip's checkbox becomes a check that fades and grows in, and a button chip shows its `.vc-chip__check` while pressed. `aria-invalid="true"` draws its edge in the danger solid; disabled, it fades. A row of filter chips narrows a table only through the page's own script, which reads which chips are pressed; `vici.js` presses the chip and nothing more.

### Cards / Containers
- **Corner Style:** square.
- **Background:** paper (`surface`).
- **Shadow Strategy:** none (The Paper Rule).
- **Border:** 1 px `border`; a header row (`.vc-card__header`) over a hairline, a body (`.vc-card__body`), a footer (`.vc-card__footer`) and 16:9 media (`.vc-card__media`) on the blush ground.
- **Internal Padding:** 20 px body, 16 px × 20 px header; title (`.vc-card__title`) in the serif at 1.3125 rem.
- **Variants:** `.vc-card--flat` on the blush ground without an edge; `.vc-card--interactive` makes the whole card one link through the `.vc-card__link` on its title, which stretches over it: on hover its edge darkens and its title is underlined, and it takes the focus ring when the link has focus.

### Inputs / Fields
- **Style:** square, 40 px high at least, 1 px `border-strong`, on `surface`, 0.875 rem, padding 0 12 px; `--sm` 32 px at 0.8125 rem, `--lg` 48 px at 1 rem with 16 px padding; placeholder in `text-subtle`; numbers and dates in tabular figures. A select draws the set's chevron in `text-muted`; a textarea is at least 6.5 rem high, its lines at 1.5.
- **Hover:** the border darkens to `text-muted`.
- **Focus:** 2 px `focus` outline, 2 px offset, the border `text-muted`.
- **Error:** `aria-invalid="true"` draws the danger solid as a 2 px edge (the border plus an inset 1 px); the help text below in the danger text.
- **Read-only and disabled:** a read-only field sits on the blush ground; a disabled field doesn't fade but takes the `border` edge, the blush ground and `text-disabled` words. A disabled checkbox, radio or switch fades its box and turns its label `text-disabled`; the switch's knob fades to 0.6.

### Navigation
- **Band / header:** the 60 px merlot band with the brand, the sections or the run's steps, and the actions (language, How it works, theme). `.vc-header` is the band at a page's top, sticky above the page (layer 200), and on a page with one a table's head sticks at its foot; its row, `.vc-header__inner`, is at most `--vc-header-max` wide (the wide container, 1400 px, unless set; a `vc-screen` sets the whole window) and wraps the actions onto a second row only at large text sizes. `.vc-band` is the bare strip, not sticky, its row unwrapped. The current section (`aria-current` on its link) or step (`.vc-step--current` with `aria-current="step"`) takes the band's full words and the 3 px rose marker along the band's bottom edge; the others are muted.
- **Side navigation and the guide's rail:** rows between hairlines; the page or chapter on show carries the highlighter across its row.
- **Tabs:** the selected tab in ink with the 3 px marker under it; `.vc-tabs--capsule` sets them as square cells, the selected one filled with ink.
- **Pagination:** square steps, the current one filled with ink; a step that can't be taken fades to 0.4.

### Tables
- Rows of 12 px × 16 px between hairlines, 0.875 rem at 400; the header in muted 0.8125 rem 600 words over an ink rule, in sentence case, 8 px top and bottom, sticky on the paper at the band's foot (Layout, Sticky heads); a `tfoot` under an ink rule; hover the blush ground. A number cell (`.vc-num`, or `data-type="number"`) is right-aligned, tabular and unwrapped.
- **Selection:** a row is selected by `aria-selected="true"` on its `tr`, or by the checked checkbox in its first cell, and sits on `surface-selected`; with `data-vc-select` the script adds select-all, the row count and its words.
- **The point:** an exhibit's point row is `tr.is-point`, under the highlighter.
- **Variants:** `.vc-table--striped`, `.vc-table--compact`; `.vc-table-wrap` scrolls a wide table sideways, `.vc-table-wrap--scroll` also downwards to `--vc-table-height` (24 rem), its head sticking to the wrapper's top. On a phone a table scrolls in its wrapper.

### Tags and badges
- **Tags:** square, 24 px minimum, 0.8125 rem semibold (600), padding 0.15 em 0.5 rem; neutral by default (`neutral-bg`, its words in `neutral-text`), `.vc-tag--accent` an ink outline for a mark the screen carries, `.vc-tag--solid` ink solid for one that must stand out, the four status tints, and `.vc-tag--feature`, the AI's mark in the info colours; `--sm` and `--lg` sizes; `.vc-tag__remove` a button inside it. The word carries the meaning, never the colour.
- **Badges:** square counts and dots, 20 px high, 0.8125 rem semibold (600), tabular; ink by default, `.vc-badge--neutral` in the neutral solid, `.vc-badge--soft` in the neutral tint, the four status solids (`--info`, `--success`, `--warning`, `--danger`) and `--feature` in the info solid; `--lg` 24 px, and `--dot` a 10 px square without a count; `.vc-badge-anchor` places a badge on the corner of what it counts.

### Divider
- A 1 px `border` rule; a labelled divider carries its label between two rules in 0.8125 rem semibold `text-subtle`, in sentence case.

### Tooltip
- A square label in ink (`surface-inverse`, its words in `text-inverse` at 0.8125 rem 500), up to 16 rem wide, the `.vc-tooltip` inside a `.vc-tooltip-anchor` beside the control it names, above it (below with `.vc-tooltip--bottom`), 8 px away. It opens at once on keyboard focus and after a moment on hover, so passing the pointer over a row of buttons does not flash their labels: 100 ms with `vici.js`, which lifts it into the top layer where the browser has popovers and places it 10 px from the control, flipped and kept in the window; 120 ms with the stylesheet alone. With the script it stays open while the pointer moves onto it, closes 150 ms after the pointer leaves, and closes at once on Escape or when the control is used. The control keeps its own name: the tooltip only adds, as hover can't be seen on a projector or a touch screen.

### Callouts
- No box: a 2 px rule above, a 1 px `border` rule below, an icon in a narrow cell, a serif title at 1.125 rem. The rule is ink without a tone; tip `success-solid`, note `info-solid`, caution `warning-text` (the warning solid is too pale for a rule), AI `info-solid` with the sparkle.

### The Exhibit (signature)
- **Claim** (`.vc-claim` on the `h1`): the action title in the serif, up to 30ch; `<mark>` around its figure.
- **Key figures** (`.vc-figures` of `.vc-stat`): `.vc-stat__label`, the `.vc-stat__value` in serif numerals with its `.vc-stat__unit` (`.vc-stat__unit--before` for a unit in front, such as "up to"), and the qualifier `.vc-stat__note`; `.vc-stat__also` says what a partial figure leaves out, `.vc-stat__delta` (`--up`, `--down`) its change. A figure a decision moved shows its old value struck through in an `<s class="vc-stat__was">` and an arrow, and `Vici.figure()` draws the highlighter on it. `data-vc-kpi="name"` marks a key figure the guide explains.
- **Exhibit** (`figure.vc-exhibit`): a direct-child `figcaption` starting with its number in `.vc-exhibit__no` ("Exhibit 4.1"; numbers are written by hand, by step) over a 1 px ink rule, the figure, and `.vc-exhibit__source` under it. It prints with its colours (`print-color-adjust: exact`).
- **Bars** (`.vc-bars`): rows (`.vc-bars__row`) of a `.vc-bars__label` with an optional note (0.875 rem), a 28 px `.vc-bars__track` holding a `.vc-bars__bar` whose length is `--value` (0 to 100) on the row, and the `.vc-bars__value` in the serif at 1.125 rem; grey bars, the point's row `.is-point` with its bar and value in `data-point` / `point`; `.vc-bars__axis` holds `--vc-bars-ticks` + 1 tick numbers (3 ticks unless set; 0.875 rem, tabular) centred on the hairlines.
- **Sequence** (`.vc-timeline` inside `figure.vc-exhibit`): the steps of a run in order, each an `li` with a square on a 2 px rail and its `.vc-timeline__date`, `__title` and `__text`; the step that is the point (`.is-point`) has its square filled and its time set in the point colour, as the point's bar has. Outside an exhibit the timeline marks progress instead: `.vc-timeline__item--done` steps ink, the `--current` step's square rose.
- **Your turn** (`.vc-turn`, `role="region"`, named "Your turn"): an ink rule above, the blush ground (`bg-subtle`), a serif `.vc-turn__title` at 1.3125 rem, the ask in `.vc-turn__text` (`text-muted`, up to 75 characters), the one primary action and its alternatives as secondary buttons.

### The highlighter (signature)
A hard-edged band from 40 % to 88 % of the height of the marked text's own box behind `mark` or `.vc-mark`, drawn as a background gradient (an approved exception: the only gradient that colours words; no soft gradients or glows). It replaces the browser's own mark colour, so no yellow shows round it, and reaches 0.08 em past its words on each side. It prints, and under forced colours it becomes a Mark background. When a decision changes a figure, `Vici.figure()` draws it left to right in 400 ms on the enter easing; under reduced motion it is simply there.

### How it works guide
A `<dialog class="vc-dialog vc-guide" data-vc-guide>`, 64 rem wide and `min(85vh, 46rem)` high, the last element of the page's `<main>`, before the byline. Its header is the merlot band at 60 px with the title at 1.3125 rem; `.vc-guide__chapters` holds one `section.vc-guide__chapter` per chapter, each with `data-vc-chapter` (`what`, `how`, `present` and the like), `data-vc-nav` (its name in the rail) and an `h2` or `h3`; the footer holds the `.vc-guide__count`, Back (`data-vc-guide-back`) and Next (`data-vc-guide-next`). The script builds the 15 rem rail of chapters as 40 px rows between hairlines, the chapter on show under the highlighter and `aria-current="step"`, and shows one chapter at a time, up to 46 rem wide. Back is disabled on the first chapter, and Next on the last reads "Start" (`data-vc-guide-done`) and closes the guide. Focus goes to Next when it opens, to a chapter's heading when the chapter changes, and back to the button that opened it when it closes. At 600 px and below it fills the screen.

A guide with `data-vc-guide-auto` as well opens by itself once per browser tab, remembered in session storage under `vc-guide:` + the page's path + `#` + the dialog's id, with the value "1"; a reload doesn't reopen it, and where the browser blocks storage it opens on every load. For such a guide, `?guide=0` or `?guide=off` in the address keeps it closed; `?guide=present`, any chapter's `data-vc-chapter`, or its number from 1, opens it at that chapter (a number past the last opens the last, an unknown name the first), and any `?guide=` leaves storage alone. A button with `data-vc-guide-open="<dialog id>"` opens it, with `data-vc-guide-chapter` at a chapter.

### Byline
"Built by" with Victor's 24 px square portrait, his name (a 40 px target) and the profile links, at 0.875 rem in muted words; at the end of a page, or in a single screen's foot (`.vc-screen__foot`).

### Motion
Interface transitions show state only: 70 ms (`instant`: a button's press, a table row's hover), 150 ms (`quick`), 200 ms (`base`) and 250 ms (`slow`) on `cubic-bezier(0.32, 0.08, 0.24, 1)`, entrances on `cubic-bezier(0.12, 0.76, 0.32, 1)`, exits on `cubic-bezier(0.52, 0, 0.84, 0.36)`; 540 ms (`deliberate`) is left for a prototype's own large change. On entrance a dialog fades in as it rises 16 px over a backdrop that fades in, a drawer slides in from its edge and a toast rises 12 px, each in 250 ms on the enter easing, and a menu or popover fades in from 4 px above in 200 ms; a toast leaves by fading as it drops 8 px in 200 ms on the exit easing, and a dialog, menu or popover closes at once. A skeleton pulses; the spinner turns once in 900 ms; the attention outline (`.vc-attention`), 2 px at a 3 px offset, closes in from 14 px and transparent onto the next action once, in 600 ms; an accordion opens at once at its full height while its words fade in over 200 ms on the enter easing.

Under reduced motion every transition and animation runs in 0.01 ms, once, with three exceptions: the spinner keeps turning, slowly (2.4 s a turn), as the one sign that work goes on; the attention outline is shown settled; and an indeterminate progress bar becomes a still, striped, full track at 0.6, which says "working, amount unknown" where a frozen bar would read as a value.

**The Paint Only Rule.** A transition moves paint and transform only: colour, background, border colour, opacity, shadow, `translate`, `scale`. Never width, height, an offset (`top`, `inset`) or `all`, which lay the page out again on every frame. `check-craft` enforces it.

## Do's and Don'ts

### Do:
- **Do** give every screen one claim in the serif and put its figure in `<mark>`.
- **Do** caption every exhibit with a number over an ink rule and put a source line under it.
- **Do** draw bars grey (`data-rest`) and the one point in `data-point`.
- **Do** keep the 60 px merlot band at the top of a prototype screen and a docs page, with the 3 px rose marker under the current step or section.
- **Do** use tabular figures wherever numbers line up, and give every number its unit.
- **Do** keep text at 13 px or more and targets at 40 px or more, but for the small controls and the open items under Layout, Targets.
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
- **Don't** add a soft gradient or a glow; the highlighter is the one gradient that colours words, and the build's other gradients are hard-edged drawing (tick hairlines, a slider's fill, a stepper's rail, a half-filled presence square, the still progress bar's stripes).
- **Don't** fill a button, a card or a panel with the highlighter or the marker.
- **Don't** use magenta or anything from Detecon's or Telekom's corporate design.
- **Don't** redraw, recolour or crop Vertex, the wordmarks, the monograms or the portrait.
- **Don't** set controls, labels or table cells in the serif.
- **Don't** set capitals or letter tracking in a stylesheet; labels, captions, table heads and divider labels are in sentence case (an avatar's initials aside).
- **Don't** transition width, height, an offset or `all`; don't size a box with `100vw`.
- **Don't** set running text wider than 75 characters; only an exhibit's one-line source runs longer.
- **Don't** fade a disabled control and leave the pointer inviting a click, or make a keyboard user wait for a tooltip.

## Using Vici

A release is a tagged version of the repository, `v2.0.0` for this one (`git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git`). A page keeps its own copy of the release in `vici/` beside it: the release's `dist/` and `assets/` folders, unchanged, because the stylesheet finds the fonts at `../assets/fonts/` from `dist/`. To upgrade, replace both folders with the newer release's; across a major version, its migration guide lists every renamed name ([Move from 1.x](start/migration.html) for 1.x).

- **Files:** `dist/vici.css`, or `vici.min.css`, holds the whole system: fonts, tokens, both themes, base styles, layout, components, icons and utilities. `dist/vici-theme.js` sets the reader's theme before the first paint. `dist/vici.js` is optional and runs the components. `dist/vici-tokens.css` holds the tokens with the theme blocks and islands that set them, `dist/vici-icons.svg` every icon in one sprite, and `dist/tokens.json` every token's resolved value in both themes, for tools outside the page. `assets/fonts/` holds the three faces with their licences; `assets/logo/`, `assets/brand/` and `assets/marks/` hold Vertex and the byline's images. The themes for Power BI, Streamlit, Python and Tailwind are in the repository's `integrations/`.
- **The head:** `<link rel="stylesheet" href="vici/dist/vici.min.css">`, then `<script src="vici/dist/vici-theme.js"></script>` without `defer`, then `<script src="vici/dist/vici.js" defer></script>`.
- **Layers:** the stylesheet puts everything in five cascade layers, `vici.tokens`, `vici.base`, `vici.layout`, `vici.components` and `vici.utilities`, in that order, so a page's own unlayered CSS wins over Vici whatever its specificity, but where Vici marks a rule `!important`: reduced motion, `[hidden]`, the hide, theme-only and visually hidden utilities, printing a report on its own, and the gap above an alert's actions.
- **Browsers:** the evergreen ones from 2023 on: `:has()`, `color-mix()`, subgrid, container queries, `@starting-style`, `@media (scripting)`, `<dialog>` and the Popover API. Where one is missing, the component falls back to a plainer form.
- **Names:** a class starts with `vc-`, a part adds `__` and a variant `--` (`vc-stat__value`, `vc-button--secondary`); a state is an attribute (`aria-pressed`, `aria-current`, `aria-invalid`) or `.is-point`. A semantic custom property starts with `--vc-` and is named after its role (`--vc-text-muted`), never its value; a primitive is named after its ramp and step (`--vc-merlot-950`, `--vc-space-4`). A token's path in `src/tokens/tokens.json` gives its property: `color.merlot.950` is `--vc-merlot-950`, `theme.*.text-muted` `--vc-text-muted`, `font.family.display` `--vc-font-display`, `font.size.xs` `--vc-font-size-xs`, `font.weight.semibold` `--vc-weight-semibold`, `font.leading.*` `--vc-leading-*`, `easing.enter` `--vc-ease-enter`, `duration.quick` `--vc-duration-quick`, `shadow.lg` `--vc-shadow-lg`, and `component.band.height` `--vc-band-height`. A knob is a custom property a page sets on a component, such as `--vc-grid-min` on a `vc-grid`, and `--value` (0 to 100) sets a bar's or a progress bar's length. The Reference lists them all.
- **`dist/tokens.json`:** `version`; `color`, the primitives; `light` and `dark`, each semantic colour resolved to its value; `font`, `space`, `radius`, `control`, `stroke`, `duration`, `easing` (each four numbers of a cubic Bézier), `z`, `breakpoint`, `container`, `shadow` (each layer's offsets, blur, spread and opacity, without its colour, which the theme gives) and `component`.
- **Themes:** a page's theme is, in this order, the choice its reader made with the theme button, kept in local storage under `vc-theme` (not kept where the browser blocks storage); then `data-vc-theme-default="light"` or `"dark"` on `<html>`, which `vici-theme.js` reads; then the operating system's, which the stylesheet follows on its own. `vici-theme.js` writes the first two as `data-theme` on `<html>`, over one written in the markup. A button with `data-vc-theme-toggle` switches between light and dark and keeps the choice, its `aria-pressed` true while dark is on; one with `data-vc-theme-set="light"`, `"dark"` or `"system"` sets that, and "system" forgets the choice and follows the operating system (on the next load a `data-vc-theme-default` applies again). `data-theme="dark"` or `"light"` on any element makes it a theme island: what is inside takes that theme and keeps its contrast. The band (`.vc-band`, `.vc-header`, the guide's header) and `.vc-footer--brand` are always night islands, merlot in both themes; `.vc-surface-inverse` takes the opposite theme; `.vc-when-light` and `.vc-when-dark` show their content in one theme only.
- **Without the script:** the stylesheet alone draws every component and every key figure and mark; native `<details>` accordions work; a tooltip opens on hover and focus; menus and popovers open as the browser's own popovers, in the middle of the window. With scripting off, `@media (scripting: none)`, the guide's chapters stand in the page where its markup is; with scripting on and `vici.js` missing, the guide stays closed and can't open. The script is needed for dialogs, tabs, the theme toggle and theme buttons, the header's menu below 768 px (without it the sections scroll sideways in the header), keeping the band's current step in view, sorting and selecting table rows, the carousel, a slider's fill, the drop zone's file list and its `vc:files` event, keyboard access and names for scrolling wrappers, toasts, copying, pressing chips and toggle buttons, `data-vc-open`, `data-vc-close` and `data-vc-dismiss`, `Vici.figure()`, opening the guide, and printing a report on its own.

## The script

`vici.js` wires up the components it finds when the page loads, and then `window.Vici` offers these calls:

- **`Vici.init(scope?)`** sets up the components inside `scope`, an element (the whole page without it), not `scope` itself; after a script inserts markup, pass an element that holds it. Calling it again is safe. What a click starts needs no call: dialogs, the guide's button, the theme buttons, copying, dismissing, printing a report, chips, toggles and the header's menu are handled from the document.
- **`Vici.toast(text | { title, message, tone, duration, closeLabel })`** shows a toast and returns its element, or `null` with neither a title nor a message. `tone` is `info` (unknown tones too), `success`, `warning`, `danger` or `feature`; a danger toast is `role="alert"`, the others `role="status"`. It stays 5000 ms unless `duration` says otherwise, and 0 or Infinity keeps it until it is closed; hovering or focusing it pauses it, and it leaves 2 s after both end. While a modal dialog is open it appears inside the dialog. `closeLabel` names its close button ("Dismiss notification" without it).
- **`Vici.figure(el | id, text?, { mark } )`** sets a key figure (`.vc-stat` or `[data-vc-kpi]`), its value, or any element such as a claim's figure: `text` replaces the number and keeps its unit, or, left out, marks the figure as it stands; `{ mark: false }` sets it without a mark and takes away one it had. A marked figure carries `data-vc-changed` while it is marked and each call draws a new `<mark>`. It returns the mark, or the text it set. The old value, struck through, is the page's `<s class="vc-stat__was">`, which it keeps.
- **`Vici.copy(text, button?)`** copies text and resolves to true or false (the Clipboard API, or the older copy command where that is missing or refuses). The button gets `data-vc-copied="true"` or `"false"` for 1.6 s and fires `vc:copy`; a button with a name says how it went meanwhile. A button with `data-vc-copy` copies on a click: `"#id"` copies that element's text, anything else the attribute's own text.
- **`Vici.theme.get()`** returns the theme in force, `"light"` or `"dark"`; **`Vici.theme.set(theme)`** sets `"light"` or `"dark"`, anything else the system's.
- **`Vici.guide.open(dialog | id, chapter?)`** opens a guide as a modal dialog at a chapter and puts the focus on Next: `chapter` is a `data-vc-chapter` name, a number counted from 0, or a string of digits counted from 1, as in the address, and left out the first; **`Vici.guide.show(dialog | id, chapter)`** moves an open guide to a chapter and focuses its heading.
- **`Vici.report.prepare(report | id)`** puts a copy of a report where print shows it alone and returns a function that takes it away; **`Vici.report.print(report | id)`** does that around the browser's print dialog, and a button with `data-vc-report-print="<report id>"` calls it; **`Vici.report.html(report | id, { title })`** returns the report as an HTML file of its own: its pictures as data, its headings shifted so its title is the `h1`, absolute links, the styles it uses and a policy that loads nothing.
- **`Vici.version`** names the release, "2.0.0".

**Events:** `vc:themechange` on the document (`detail.theme`); `vc:tabchange` on a `.vc-tabs` when a tab is chosen and once when it is set up (`detail.tab`); `vc:copy` (`detail.text`, `detail.ok`), bubbling; `vc:files` on a drop zone (`detail.files`), bubbling and cancelable, so a page that lists files itself calls `preventDefault()`; `vc:guidechange` on a guide (`detail.id`, `detail.index`) and `vc:guideclose` (`detail.returnValue`: `"done"`, `"backdrop"` or a close button's `data-vc-close`), both bubbling.

**Attributes it reads:** `data-vc-open="<dialog id>"` and `data-vc-close` open and close a dialog, and `data-vc-dismissable="false"` keeps a dialog open on a click outside it (which closes one only when the press and the release both land outside); `data-vc-dismiss` removes the closest `.vc-alert`, `.vc-tag` or `.vc-toast` (or the closest match of its value) and moves the focus to a neighbour; `data-vc-sortable` on a table sorts by a column's `.vc-table__sort` button, by a cell's `data-value` or else its text, as numbers when it reads as one (without €, $, £ and %); `data-vc-select` on a table adds selection with `data-vc-count`; `data-vc-carousel` with `data-vc-prev` and `data-vc-next`; `data-vc-dropzone` on a drop zone; `data-vc-indeterminate` on a checkbox; `data-vc-currency` on a number field; `data-vc-keep-open` on a menu item; `data-vc-kpi` on a key figure; and the guide's (How it works guide, above).

**The words it writes** come from attributes on the page, so a German page names them in German; without them it writes English: a guide's `data-vc-guide-count` ("{n} of {total}"), `data-vc-guide-done` ("Start") and `data-vc-guide-rail` ("Chapters"); a copy button's `data-vc-copy-done` ("Copied") and `data-vc-copy-failed` ("Copy failed"), its name coming back from `data-vc-label`; a carousel's `data-vc-carousel-dot` ("Show slide {n} of {total}"); a selectable table's `data-vc-select-none` ("No rows selected") and `data-vc-select-status` ("{n} of {total} selected"); a drop zone's `data-vc-dropzone-remove` ("Remove {name}"), which writes each file's size in the page's language; a report's `data-vc-footer-start`, `data-vc-footer-end`, `data-vc-footer-of` and `data-vc-notice`; and a toast's `closeLabel` option.

**When something is missing:** where storage is blocked, the theme choice isn't kept and an automatic guide opens on every load; without the Popover API a tooltip stays in the page; without `ResizeObserver` or `MutationObserver` the components that measure themselves keep their first layout.

## Checks

The repository's checks hold the system to this file. `npm run check` runs the scripts in `scripts/` that read the sources and the built files, `npm run check:render` those that render the pages in Chromium, and `node scripts/build.mjs --check` fails when a generated file, or this file's front matter or Reference, differs from what the sources make. Among them: `check-tokens` measures, in both themes, every pairing the tokens are made for: the ink on each ground and the band's words on the band at 7:1, other words (muted, subtle, links, the point, status words, axis numbers) at 4.5:1, and marks (rules, the focus ring, bars, the marker, the rating) at 3:1, with disabled words left out as WCAG allows; `check-shape` fails a rounded corner, a round shape outside the four round parts, and a soft gradient; `check-craft` fails capitals, letter tracking past 0.03em, a transition of a size or an offset, and `100vw`; `check-icons` holds every icon to its grid; `check-exhibit` fails an exhibit without its number or its source, or with two points; `check-render` measures the 13 px floor, square corners and the highlighter under forced colours. The tokens are written in `src/tokens/tokens.json` (the ramps by `scripts/palette.mjs`), and `node scripts/build.mjs` makes `dist/` and the generated pages from them.

The front matter at the top of this file follows the DESIGN.md format that Impeccable reads: the light theme's colours, each named after its semantic token, which the build checks against the tokens; the type styles; spacing and radius; and the components as `backgroundColor`, `textColor`, `typography`, `rounded`, `padding` and `height`, `{colors.accent}` naming a colour above. The components there are `button-primary`, `-secondary` and `-ghost` (`.vc-button` and its variants), `input` (`.vc-input`), `chip` (`.vc-chip`), `band` (`.vc-header` and `.vc-band`), `claim` (`.vc-claim`), `key-figure` (`.vc-stat__value`), `exhibit-caption` (`.vc-exhibit > figcaption`), `exhibit-source` (`.vc-exhibit__source`), `bar-rest` and `bar-point` (`.vc-bars__bar`, and the point's row `.is-point`), `turn-bar` (`.vc-turn`) and `tag` (`.vc-tag`).

## Reference

<!-- Written by scripts/build.mjs from what it builds out of src/tokens, src/css, src/docs and src/icons; change those sources, not this section. -->

What Vici ships, name by name, as the build writes it from the files a page links: every custom property, the knobs a page sets, every block with its parts, variants and states and the docs page that shows its markup, every breakpoint, and the 86 icons. The sections above say what each is for.

### Colours by theme

The 91 custom properties each theme sets, from `dist/vici-tokens.css`: the light theme on `:root` and `[data-theme='light']`; night when the system prefers dark and the page doesn't name light, and on `[data-theme='dark']`. Each value is resolved to its colour, with the primitive it reads in brackets.

| Property | Light | Night |
| --- | --- | --- |
| `--vc-bg` | `#ffffff` (`--vc-neutral-0`) | `#13060b` (`--vc-night-1`) |
| `--vc-bg-subtle` | `#faf5f5` (`--vc-neutral-50`) | `#250010` (`--vc-night-2`) |
| `--vc-bg-sunken` | `#f3eceb` (`--vc-neutral-100`) | `#090103` (`--vc-night-0`) |
| `--vc-surface` | `#ffffff` (`--vc-neutral-0`) | `#13060b` (`--vc-night-1`) |
| `--vc-surface-raised` | `#ffffff` (`--vc-neutral-0`) | `#2d0617` (`--vc-night-3`) |
| `--vc-surface-hover` | `#faf5f5` (`--vc-neutral-50`) | `#350f1f` (`--vc-night-4`) |
| `--vc-surface-pressed` | `#f3eceb` (`--vc-neutral-100`) | `#3f1927` (`--vc-night-5`) |
| `--vc-surface-selected` | `#f3cfc9` (`--vc-merlot-200`) | `#573333` (`--vc-night-highlight`) |
| `--vc-surface-inverse` | `#250010` (`--vc-merlot-950`) | `#f3eceb` (`--vc-neutral-100`) |
| `--vc-scrim` | `#250010` (`--vc-merlot-950`) | `#090103` (`--vc-night-0`) |
| `--vc-text` | `#250010` (`--vc-merlot-950`) | `#faf5f5` (`--vc-neutral-50`) |
| `--vc-text-muted` | `#5b4b4e` (`--vc-neutral-700`) | `#d6c9c6` (`--vc-neutral-300`) |
| `--vc-text-subtle` | `#716163` (`--vc-neutral-600`) | `#b2a4a3` (`--vc-neutral-400`) |
| `--vc-text-disabled` | `#b2a4a3` (`--vc-neutral-400`) | `#716163` (`--vc-neutral-600`) |
| `--vc-text-inverse` | `#faf5f5` (`--vc-neutral-50`) | `#250010` (`--vc-merlot-950`) |
| `--vc-text-link` | `#8f2f42` (`--vc-merlot-700`) | `#f3cfc9` (`--vc-merlot-200`) |
| `--vc-text-link-hover` | `#250010` (`--vc-merlot-950`) | `#faf5f5` (`--vc-neutral-50`) |
| `--vc-border-subtle` | `#e7ddda` (`--vc-neutral-200`) | `#3f1927` (`--vc-night-5`) |
| `--vc-border` | `#d6c9c6` (`--vc-neutral-300`) | `#4d2834` (`--vc-night-6`) |
| `--vc-border-strong` | `#8e7f80` (`--vc-neutral-500`) | `#937178` (`--vc-night-8`) |
| `--vc-accent` | `#250010` (`--vc-merlot-950`) | `#faf5f5` (`--vc-neutral-50`) |
| `--vc-accent-hover` | `#5c1230` (`--vc-merlot-800`) | `#f3cfc9` (`--vc-merlot-200`) |
| `--vc-accent-pressed` | `#3d051e` (`--vc-merlot-900`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-on-accent` | `#ffffff` (`--vc-neutral-0`) | `#250010` (`--vc-merlot-950`) |
| `--vc-accent-text` | `#5c1230` (`--vc-merlot-800`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-focus` | `#8f2f42` (`--vc-merlot-700`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-shadow-color` | `#250010` (`--vc-merlot-950`) | `#090103` (`--vc-night-0`) |
| `--vc-band` | `#250010` (`--vc-merlot-950`) | `#250010` (`--vc-night-2`) |
| `--vc-band-hover` | `#3d051e` (`--vc-merlot-900`) | `#350f1f` (`--vc-night-4`) |
| `--vc-on-band` | `#faf5f5` (`--vc-neutral-50`) | `#faf5f5` (`--vc-neutral-50`) |
| `--vc-on-band-muted` | `#d6c9c6` (`--vc-neutral-300`) | `#d6c9c6` (`--vc-neutral-300`) |
| `--vc-point` | `#5c1230` (`--vc-merlot-800`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-highlight` | `#f3cfc9` (`--vc-merlot-200`) | `#573333` (`--vc-night-highlight`) |
| `--vc-marker` | `#c77d74` (`--vc-merlot-500`) | `#c77d74` (`--vc-merlot-500`) |
| `--vc-info-bg` | `#e1f0ff` (`--vc-blue-100`) | `#152b46` (`--vc-night-info`) |
| `--vc-info-border` | `#b1d4fa` (`--vc-blue-300`) | `#2f6197` (`--vc-blue-700`) |
| `--vc-info-text` | `#214771` (`--vc-blue-800`) | `#cae4ff` (`--vc-blue-200`) |
| `--vc-info-solid` | `#2f6197` (`--vc-blue-700`) | `#b1d4fa` (`--vc-blue-300`) |
| `--vc-info-on-solid` | `#ffffff` (`--vc-neutral-0`) | `#0b1c2f` (`--vc-blue-950`) |
| `--vc-success-bg` | `#e2f3e6` (`--vc-green-100`) | `#12311f` (`--vc-night-success`) |
| `--vc-success-border` | `#b4dcbf` (`--vc-green-300`) | `#2d6e47` (`--vc-green-700`) |
| `--vc-success-text` | `#1e5133` (`--vc-green-800`) | `#cde9d4` (`--vc-green-200`) |
| `--vc-success-solid` | `#123621` (`--vc-green-900`) | `#cde9d4` (`--vc-green-200`) |
| `--vc-success-on-solid` | `#ffffff` (`--vc-neutral-0`) | `#092113` (`--vc-green-950`) |
| `--vc-warning-bg` | `#f9ecd8` (`--vc-amber-100`) | `#3d2401` (`--vc-night-warning`) |
| `--vc-warning-border` | `#dbb177` (`--vc-amber-400`) | `#835300` (`--vc-amber-700`) |
| `--vc-warning-text` | `#623c00` (`--vc-amber-800`) | `#f3ddbd` (`--vc-amber-200`) |
| `--vc-warning-solid` | `#eacb9e` (`--vc-amber-300`) | `#eacb9e` (`--vc-amber-300`) |
| `--vc-warning-on-solid` | `#291601` (`--vc-amber-950`) | `#291601` (`--vc-amber-950`) |
| `--vc-danger-bg` | `#ffe8e3` (`--vc-red-100`) | `#451c18` (`--vc-night-danger`) |
| `--vc-danger-border` | `#fcc0b4` (`--vc-red-300`) | `#954238` (`--vc-red-700`) |
| `--vc-danger-text` | `#6f2e28` (`--vc-red-800`) | `#efa295` (`--vc-red-400`) |
| `--vc-danger-solid` | `#954238` (`--vc-red-700`) | `#d88071` (`--vc-red-500`) |
| `--vc-danger-on-solid` | `#ffffff` (`--vc-neutral-0`) | `#2f110e` (`--vc-red-950`) |
| `--vc-neutral-bg` | `#f3eceb` (`--vc-neutral-100`) | `#350f1f` (`--vc-night-4`) |
| `--vc-neutral-border` | `#d6c9c6` (`--vc-neutral-300`) | `#67444e` (`--vc-night-7`) |
| `--vc-neutral-text` | `#453438` (`--vc-neutral-800`) | `#e7ddda` (`--vc-neutral-200`) |
| `--vc-neutral-solid` | `#5b4b4e` (`--vc-neutral-700`) | `#d6c9c6` (`--vc-neutral-300`) |
| `--vc-neutral-on-solid` | `#ffffff` (`--vc-neutral-0`) | `#1e0e14` (`--vc-neutral-950`) |
| `--vc-data-point` | `#5c1230` (`--vc-merlot-800`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-data-rest` | `#8e7f80` (`--vc-neutral-500`) | `#716163` (`--vc-neutral-600`) |
| `--vc-data-1` | `#250010` (`--vc-merlot-950`) | `#fbe8e5` (`--vc-merlot-100`) |
| `--vc-data-2` | `#477fbb` (`--vc-blue-600`) | `#6ba0d8` (`--vc-blue-500`) |
| `--vc-data-3` | `#a56f1a` (`--vc-amber-600`) | `#c3914a` (`--vc-amber-500`) |
| `--vc-data-4` | `#123621` (`--vc-green-900`) | `#2d6e47` (`--vc-green-700`) |
| `--vc-data-5` | `#c77d74` (`--vc-merlot-500`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-data-6` | `#716163` (`--vc-neutral-600`) | `#8e7f80` (`--vc-neutral-500`) |
| `--vc-seq-1` | `#fbe8e5` (`--vc-merlot-100`) | `#3d051e` (`--vc-merlot-900`) |
| `--vc-seq-2` | `#f3cfc9` (`--vc-merlot-200`) | `#5c1230` (`--vc-merlot-800`) |
| `--vc-seq-3` | `#f2bdb8` (`--vc-merlot-300`) | `#8f2f42` (`--vc-merlot-700`) |
| `--vc-seq-4` | `#c77d74` (`--vc-merlot-500`) | `#c77d74` (`--vc-merlot-500`) |
| `--vc-seq-5` | `#8f2f42` (`--vc-merlot-700`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-seq-6` | `#5c1230` (`--vc-merlot-800`) | `#f3cfc9` (`--vc-merlot-200`) |
| `--vc-seq-7` | `#250010` (`--vc-merlot-950`) | `#fef4f3` (`--vc-merlot-50`) |
| `--vc-div-1` | `#2f6197` (`--vc-blue-700`) | `#b1d4fa` (`--vc-blue-300`) |
| `--vc-div-2` | `#90bdee` (`--vc-blue-400`) | `#477fbb` (`--vc-blue-600`) |
| `--vc-div-3` | `#cae4ff` (`--vc-blue-200`) | `#214771` (`--vc-blue-800`) |
| `--vc-div-4` | `#f3eceb` (`--vc-neutral-100`) | `#3f1927` (`--vc-night-5`) |
| `--vc-div-5` | `#f3cfc9` (`--vc-merlot-200`) | `#5c1230` (`--vc-merlot-800`) |
| `--vc-div-6` | `#c77d74` (`--vc-merlot-500`) | `#ab5558` (`--vc-merlot-600`) |
| `--vc-div-7` | `#5c1230` (`--vc-merlot-800`) | `#f2bdb8` (`--vc-merlot-300`) |
| `--vc-chart-grid` | `#e7ddda` (`--vc-neutral-200`) | `#3f1927` (`--vc-night-5`) |
| `--vc-chart-axis` | `#716163` (`--vc-neutral-600`) | `#b2a4a3` (`--vc-neutral-400`) |
| `--vc-rating` | `#a56f1a` (`--vc-amber-600`) | `#eacb9e` (`--vc-amber-300`) |
| `--vc-knob` | `#ffffff` (`--vc-neutral-0`) | `#f3eceb` (`--vc-neutral-100`) |
| `--vc-track` | `#e7ddda` (`--vc-neutral-200`) | `#3f1927` (`--vc-night-5`) |
| `--vc-platform-mark` | `#000000` | `#ffffff` (`--vc-neutral-0`) |
| `--vc-shadow-lg` | `0px 14px 32px -8px rgb(37 0 16 / 0.2), 0px 4px 10px -4px rgb(37 0 16 / 0.08)` | `0px 14px 32px -8px rgb(9 1 3 / 0.52), 0px 4px 10px -4px rgb(9 1 3 / 0.208)` |
| `--vc-shadow-xl` | `0px 28px 60px -12px rgb(37 0 16 / 0.3), 0px 8px 18px -8px rgb(37 0 16 / 0.12)` | `0px 28px 60px -12px rgb(9 1 3 / 0.7), 0px 8px 18px -8px rgb(9 1 3 / 0.312)` |
| `--vc-select-chevron` | an inline SVG (`url("data:…")`) | an inline SVG (`url("data:…")`) |
| `--vc-platform-mark-filter` | `none` | `brightness(0) invert(1)` |

### Primitives and scales

The 168 custom properties that are the same in both themes: the colour ramps, type, space, radius, control heights, strokes, motion, layers, breakpoints, containers and the exhibit's own.

| Property | Value |
| --- | --- |
| `--vc-merlot-50` | `#fef4f3` |
| `--vc-merlot-100` | `#fbe8e5` |
| `--vc-merlot-200` | `#f3cfc9` |
| `--vc-merlot-300` | `#f2bdb8` |
| `--vc-merlot-400` | `#dd9d96` |
| `--vc-merlot-500` | `#c77d74` |
| `--vc-merlot-600` | `#ab5558` |
| `--vc-merlot-700` | `#8f2f42` |
| `--vc-merlot-800` | `#5c1230` |
| `--vc-merlot-900` | `#3d051e` |
| `--vc-merlot-950` | `#250010` |
| `--vc-red-50` | `#fff5f3` |
| `--vc-red-100` | `#ffe8e3` |
| `--vc-red-200` | `#ffd6cd` |
| `--vc-red-300` | `#fcc0b4` |
| `--vc-red-400` | `#efa295` |
| `--vc-red-500` | `#d88071` |
| `--vc-red-600` | `#b95d50` |
| `--vc-red-700` | `#954238` |
| `--vc-red-800` | `#6f2e28` |
| `--vc-red-900` | `#4b1e19` |
| `--vc-red-950` | `#2f110e` |
| `--vc-amber-50` | `#fcf7ee` |
| `--vc-amber-100` | `#f9ecd8` |
| `--vc-amber-200` | `#f3ddbd` |
| `--vc-amber-300` | `#eacb9e` |
| `--vc-amber-400` | `#dbb177` |
| `--vc-amber-500` | `#c3914a` |
| `--vc-amber-600` | `#a56f1a` |
| `--vc-amber-700` | `#835300` |
| `--vc-amber-800` | `#623c00` |
| `--vc-amber-900` | `#422700` |
| `--vc-amber-950` | `#291601` |
| `--vc-green-50` | `#f2faf4` |
| `--vc-green-100` | `#e2f3e6` |
| `--vc-green-200` | `#cde9d4` |
| `--vc-green-300` | `#b4dcbf` |
| `--vc-green-400` | `#94c8a3` |
| `--vc-green-500` | `#6eac82` |
| `--vc-green-600` | `#488d61` |
| `--vc-green-700` | `#2d6e47` |
| `--vc-green-800` | `#1e5133` |
| `--vc-green-900` | `#123621` |
| `--vc-green-950` | `#092113` |
| `--vc-blue-50` | `#f2f8ff` |
| `--vc-blue-100` | `#e1f0ff` |
| `--vc-blue-200` | `#cae4ff` |
| `--vc-blue-300` | `#b1d4fa` |
| `--vc-blue-400` | `#90bdee` |
| `--vc-blue-500` | `#6ba0d8` |
| `--vc-blue-600` | `#477fbb` |
| `--vc-blue-700` | `#2f6197` |
| `--vc-blue-800` | `#214771` |
| `--vc-blue-900` | `#152f4c` |
| `--vc-blue-950` | `#0b1c2f` |
| `--vc-neutral-0` | `#ffffff` |
| `--vc-neutral-50` | `#faf5f5` |
| `--vc-neutral-100` | `#f3eceb` |
| `--vc-neutral-200` | `#e7ddda` |
| `--vc-neutral-300` | `#d6c9c6` |
| `--vc-neutral-400` | `#b2a4a3` |
| `--vc-neutral-500` | `#8e7f80` |
| `--vc-neutral-600` | `#716163` |
| `--vc-neutral-700` | `#5b4b4e` |
| `--vc-neutral-800` | `#453438` |
| `--vc-neutral-900` | `#301f24` |
| `--vc-neutral-950` | `#1e0e14` |
| `--vc-night-0` | `#090103` |
| `--vc-night-1` | `#13060b` |
| `--vc-night-2` | `#250010` |
| `--vc-night-3` | `#2d0617` |
| `--vc-night-4` | `#350f1f` |
| `--vc-night-5` | `#3f1927` |
| `--vc-night-6` | `#4d2834` |
| `--vc-night-7` | `#67444e` |
| `--vc-night-8` | `#937178` |
| `--vc-night-highlight` | `#573333` |
| `--vc-night-info` | `#152b46` |
| `--vc-night-success` | `#12311f` |
| `--vc-night-warning` | `#3d2401` |
| `--vc-night-danger` | `#451c18` |
| `--vc-font-display` | `'Source Serif 4', Georgia, Cambria, 'Times New Roman', serif` |
| `--vc-font-text` | `'Source Sans 3', ui-sans-serif, system-ui, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif` |
| `--vc-font-mono` | `'Source Code Pro', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |
| `--vc-weight-regular` | `400` |
| `--vc-weight-medium` | `500` |
| `--vc-weight-semibold` | `600` |
| `--vc-weight-bold` | `700` |
| `--vc-weight-display` | `600` |
| `--vc-font-size-xs` | `0.8125rem` |
| `--vc-font-size-sm` | `0.875rem` |
| `--vc-font-size-md` | `1rem` |
| `--vc-font-size-lg` | `1.125rem` |
| `--vc-font-size-xl` | `1.3125rem` |
| `--vc-font-size-2xl` | `1.5625rem` |
| `--vc-font-size-3xl` | `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)` |
| `--vc-font-size-4xl` | `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)` |
| `--vc-font-size-5xl` | `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)` |
| `--vc-font-size-6xl` | `clamp(2.875rem, 2rem + 3.6vw, 3.875rem)` |
| `--vc-font-size-7xl` | `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)` |
| `--vc-leading-none` | `1` |
| `--vc-leading-tight` | `1.08` |
| `--vc-leading-snug` | `1.22` |
| `--vc-leading-normal` | `1.5` |
| `--vc-leading-relaxed` | `1.65` |
| `--vc-tracking-display` | `-0.028em` |
| `--vc-tracking-heading` | `-0.016em` |
| `--vc-tracking-normal` | `0em` |
| `--vc-space-0` | `0px` |
| `--vc-space-1` | `4px` |
| `--vc-space-2` | `8px` |
| `--vc-space-3` | `12px` |
| `--vc-space-4` | `16px` |
| `--vc-space-5` | `20px` |
| `--vc-space-6` | `24px` |
| `--vc-space-8` | `32px` |
| `--vc-space-10` | `40px` |
| `--vc-space-12` | `48px` |
| `--vc-space-16` | `64px` |
| `--vc-space-20` | `80px` |
| `--vc-space-24` | `96px` |
| `--vc-space-32` | `128px` |
| `--vc-space-hair` | `2px` |
| `--vc-radius-none` | `0px` |
| `--vc-radius-xs` | `0px` |
| `--vc-radius-sm` | `0px` |
| `--vc-radius-md` | `0px` |
| `--vc-radius-lg` | `0px` |
| `--vc-radius-xl` | `0px` |
| `--vc-radius-round` | `50%` |
| `--vc-control-sm` | `2rem` |
| `--vc-control-md` | `2.5rem` |
| `--vc-control-lg` | `3rem` |
| `--vc-stroke-thin` | `1px` |
| `--vc-stroke-thick` | `2px` |
| `--vc-stroke-focus` | `2px` |
| `--vc-duration-instant` | `70ms` |
| `--vc-duration-quick` | `150ms` |
| `--vc-duration-base` | `200ms` |
| `--vc-duration-slow` | `250ms` |
| `--vc-duration-deliberate` | `540ms` |
| `--vc-ease-standard` | `cubic-bezier(0.32, 0.08, 0.24, 1)` |
| `--vc-ease-enter` | `cubic-bezier(0.12, 0.76, 0.32, 1)` |
| `--vc-ease-exit` | `cubic-bezier(0.52, 0, 0.84, 0.36)` |
| `--vc-z-base` | `0` |
| `--vc-z-raised` | `10` |
| `--vc-z-sticky` | `100` |
| `--vc-z-header` | `200` |
| `--vc-z-dropdown` | `300` |
| `--vc-z-overlay` | `400` |
| `--vc-z-modal` | `500` |
| `--vc-z-toast` | `600` |
| `--vc-z-tooltip` | `700` |
| `--vc-breakpoint-sm` | `480px` |
| `--vc-breakpoint-md` | `768px` |
| `--vc-breakpoint-lg` | `1024px` |
| `--vc-breakpoint-xl` | `1280px` |
| `--vc-breakpoint-2xl` | `1536px` |
| `--vc-container-prose` | `50ch` |
| `--vc-container-narrow` | `760px` |
| `--vc-container-content` | `1160px` |
| `--vc-container-wide` | `1400px` |
| `--vc-band-height` | `60px` |
| `--vc-tracker-mark` | `3px` |
| `--vc-exhibit-rule` | `1px` |
| `--vc-claim-size` | `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)` |
| `--vc-figure-size` | `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)` |
| `--vc-highlight-duration` | `400ms` |

### Knobs

The custom properties a component reads that are no token, so a page sets them on the element to change it. The default is what the component falls back to when nothing sets the knob, by reader where readers differ, or, for a knob read without a fallback, what its block sets on itself; every other value Vici sets is listed with the selector that sets it and the condition it holds under. `--value` takes 0 to 100, `--vc-step-fill` and `--vc-slider-value` 0 to 1, and `--vc-bars-ticks` counts the intervals of the axis; `--value` is the one without the `--vc-` prefix.

| Knob | Default | Set elsewhere | Read by |
| --- | --- | --- | --- |
| `--value` | `0` | — | `.vc-bars`, `.vc-progress` |
| `--vc-avatar-group-size` | `2.5rem` | — | `.vc-avatar`, `.vc-avatar-group` |
| `--vc-avatar-ring` | `var(--vc-bg)` | — | `.vc-avatar`, `.vc-avatar-group` |
| `--vc-avatar-size` | `var(--vc-control-md)` | — | `.vc-avatar` |
| `--vc-badge-ring` | `var(--vc-bg)` | — | `.vc-badge`, `.vc-badge-anchor` |
| `--vc-bars-ticks` | `3` | — | `.vc-bars` |
| `--vc-carousel-slide` | `100%` | — | `.vc-carousel` |
| `--vc-cluster-gap` | `var(--vc-space-3)` | `var(--vc-space-2)` on `.vc-cluster--sm`; `var(--vc-space-6)` on `.vc-cluster--lg` | `.vc-cluster` |
| `--vc-dialog-width` | `34rem` | `25rem` on `.vc-dialog--sm`; `50rem` on `.vc-dialog--lg`; `64rem` on `.vc-guide`; `38rem` on `.vc-live` | `.vc-dialog`, `.vc-guide` |
| `--vc-drawer-width` | `26rem` | — | `.vc-dialog` |
| `--vc-flow-space` | `1em` | — | `.vc-flow` |
| `--vc-framework-cols` | `2` | `3` on `.vc-framework--3` | `.vc-framework` |
| `--vc-grid-gap` | `var(--vc-space-6)` | — | `.vc-grid`, `.vc-grid-12` |
| `--vc-grid-min` | `16rem` | — | `.vc-grid` |
| `--vc-gutter` | `clamp(1rem, 4vw, 2.5rem)` | — | `.vc-alert`, `.vc-band`, `.vc-container`, `.vc-header`, `.vc-screen`, `.vc-turn` |
| `--vc-header-max` | `var(--vc-container-wide)` | `100%` on `.vc-screen` | `.vc-header` |
| `--vc-icon-size` | `1.25rem` | `0.875rem` on `.vc-icon--xs`; `1rem` on `.vc-icon--sm`; `1.5rem` on `.vc-icon--lg`; `2rem` on `.vc-icon--xl` | `.vc-icon` |
| `--vc-presence-ring` | `var(--vc-bg)` | — | `.vc-presence` |
| `--vc-report-footer-end` | `""` | — | `@page vc-report` |
| `--vc-report-footer-of` | `" / "` | — | `@page vc-report` |
| `--vc-report-footer-start` | `""` | — | `@page vc-report` |
| `--vc-report-notice` | `""` | — | `@page vc-report` |
| `--vc-ring-size` | `16rem` | — | `.vc-ring` |
| `--vc-screen-split` | `minmax(0, 7fr) minmax(0, 5fr)` | — | `.vc-screen` |
| `--vc-scroll-offset` | `5rem` | — | `html` |
| `--vc-section-space` | `clamp(3rem, 7vw, 6rem)` | — | `.vc-section` |
| `--vc-series` | `var(--vc-data-rest)` in `.vc-sparkline`; `var(--vc-data-1)` in `.vc-legend` | `var(--vc-data-1)` on `.vc-legend > li:nth-child(1)`; `var(--vc-data-2)` on `.vc-legend > li:nth-child(2)`; `var(--vc-data-3)` on `.vc-legend > li:nth-child(3)`; `var(--vc-data-4)` on `.vc-legend > li:nth-child(4)`; `var(--vc-data-5)` on `.vc-legend > li:nth-child(5)`; `var(--vc-data-6)` on `.vc-legend > li:nth-child(6)`; `var(--vc-data-rest)` on `.vc-legend > li:nth-child(n + 7)` | `.vc-legend`, `.vc-sparkline` |
| `--vc-slider-value` | `0` | — | `.vc-slider` |
| `--vc-spinner-color` | `var(--vc-accent-text)` | `currentColor` on `.vc-button > .vc-spinner` | `.vc-spinner` |
| `--vc-spinner-size` | `1.5rem` | `1em` on `.vc-button[aria-busy='true'] > .vc-spinner`; `1rem` on `.vc-spinner--sm`; `2.5rem` on `.vc-spinner--lg`; `4rem` on `.vc-spinner--xl` | `.vc-spinner` |
| `--vc-split-gap` | `var(--vc-space-8)` | — | `.vc-split` |
| `--vc-split-min` | `55%` | — | `.vc-split` |
| `--vc-split-side` | `18rem` | — | `.vc-split` |
| `--vc-stack-gap` | `var(--vc-space-4)` | `var(--vc-space-1)` on `.vc-stack--xs`; `var(--vc-space-2)` on `.vc-stack--sm`; `var(--vc-space-8)` on `.vc-stack--lg`; `var(--vc-space-12)` on `.vc-stack--xl` | `.vc-stack` |
| `--vc-step-fill` | `0` | — | `.vc-step` |
| `--vc-sticky-top` | `0px` | `0px` on `.vc-screen__body`; `inherit` on `.vc-screen__body` under `@media (max-width: 999.98px), (max-height: 599.98px)`; `var(--vc-band-height)` on `:root:has(.vc-header)`; `0px` on `.vc-table-wrap` | `.vc-table` |
| `--vc-table-height` | `24rem` | — | `.vc-table-wrap` |

### Blocks

Every class `dist/vici.css` styles, 150 blocks with their parts (`__`) and variants (`--`), the states written onto them (attributes, `.is-` classes and the states of controls, on the block, on a part or variant, or on an element in it), and a section of the docs that shows its markup. One class is left out: `.vc-js`, which `vici.js` sets on `<html>` while it runs, so its rules apply only with the script.

| Block | Parts | Variants | States | Shown on |
| --- | --- | --- | --- | --- |
| `.vc-accordion` | `__content` | `--boxed` | `details[open]` | [Content](components/content.html#accordion) |
| `.vc-alert` | `__actions`, `__body`, `__title` | `--banner`, `--danger`, `--feature`, `--neutral`, `--success`, `--warning` | — | [Feedback](components/feedback.html#alert) |
| `.vc-align-center` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-align-end` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-attention` | — | — | — | [Actions](components/actions.html#attention) |
| `.vc-avatar` | — | `--2xl`, `--lg`, `--more`, `--sm`, `--solid`, `--xl`, `--xs` | — | [Content](components/content.html#avatar) |
| `.vc-avatar-group` | — | — | — | [Content](components/content.html#avatar-group) |
| `.vc-avatar-wrap` | — | — | — | [Content](components/content.html#avatar) |
| `.vc-badge` | — | `--danger`, `--dot`, `--feature`, `--info`, `--lg`, `--neutral`, `--soft`, `--success`, `--warning` | — | [Content](components/content.html#badge) |
| `.vc-badge-anchor` | — | — | — | [Content](components/content.html#badge) |
| `.vc-balance` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-band` | — | — | — | [Navigation](components/navigation.html#band) |
| `.vc-bars` | `__axis`, `__bar`, `__label`, `__row`, `__track`, `__value` | — | `__row.is-point` | [Exhibits](components/exhibits.html#bars) |
| `.vc-border` | — | — | — | [Form](guidelines/form.html#shadow) |
| `.vc-breadcrumb` | — | — | `[aria-current='page']` | [Navigation](components/navigation.html#breadcrumb) |
| `.vc-button` | `__check` | `--block`, `--danger`, `--ghost`, `--lg`, `--outline`, `--secondary`, `--sm`, `--toggle` | `:disabled`, `[aria-busy='true']`, `[aria-disabled='true']`, `[aria-pressed='true']` | [Actions](components/actions.html#button) |
| `.vc-button-group` | — | — | — | [Actions](components/actions.html#full-width-and-groups) |
| `.vc-byline` | `__icon`, `__links`, `__name`, `__person` | — | — | [Byline and profile links](brand/profile-links.html#byline) |
| `.vc-callout` | `__body`, `__cell`, `__title` | `--ai`, `--caution`, `--note`, `--tip` | — | [Feedback](components/feedback.html#callout) |
| `.vc-caption` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-card` | `__body`, `__footer`, `__header`, `__link`, `__media`, `__meta`, `__title` | `--flat`, `--interactive` | — | [Content](components/content.html#card) |
| `.vc-carousel` | `__controls`, `__dots`, `__slide`, `__track` | — | `button[aria-current='true']` | [Navigation](components/navigation.html#carousel) |
| `.vc-center` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-chart` | `__axis`, `__grid`, `__plot`, `__source`, `__subtitle`, `__title` | — | — | [Data display](components/data.html#chart-frame) |
| `.vc-checkbox` | — | — | `[aria-invalid='true']`, `input:checked`, `input:disabled`, `input:indeterminate`, `input[aria-invalid='true']` | [Forms](components/forms.html#checkbox) |
| `.vc-chip` | `__check` | `--sm` | `:disabled`, `[aria-invalid='true']`, `[aria-pressed='true']`, `[aria-selected='true']`, `input:checked`, `input:disabled`, `input[aria-invalid='true']` | [Forms](components/forms.html#chip) |
| `.vc-chip-group` | — | — | — | [Forms](components/forms.html#chip) |
| `.vc-claim` | — | — | — | [Exhibits](components/exhibits.html#claim) |
| `.vc-cluster` | — | `--between`, `--end`, `--lg`, `--sm`, `--start` | — | [Content](components/content.html#tag) |
| `.vc-code` | `__header` | — | — | [Content](components/content.html#code-block) |
| `.vc-container` | — | `--narrow`, `--prose`, `--wide` | — | [Navigation](components/navigation.html#footer) |
| `.vc-count` | — | — | — | [Data display](components/data.html#count) |
| `.vc-dialog` | `__body`, `__footer`, `__header`, `__title` | `--drawer`, `--lg`, `--sm` | `--drawer[open]`, `[data-vc-close]`, `[open]` | [Overlays](components/overlays.html#dialog) |
| `.vc-display` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-divider` | — | `--vertical` | — | [Content](components/content.html#divider) |
| `.vc-dropzone` | `__body`, `__browse`, `__error`, `__file`, `__files`, `__hint`, `__input`, `__meta`, `__name`, `__notice`, `__target`, `__title` | — | `[aria-disabled='true']`, `[data-dragging]`, `__file[data-state='refused']`, `__file[data-state='warning']`, `__files:empty` | [Forms](components/forms.html#drop-zone) |
| `.vc-empty` | `__art`, `__text`, `__title` | — | — | [Feedback](components/feedback.html#empty-state) |
| `.vc-exhibit` | `__no`, `__source` | — | `tr.is-point` | [Exhibits](components/exhibits.html#exhibit) |
| `.vc-field` | — | — | — | [Forms](components/forms.html#field) |
| `.vc-fieldset` | — | `--inline` | — | [Forms](components/forms.html#checkbox) |
| `.vc-figures` | — | — | — | [Build a prototype](start/prototypes.html#agent-brief) |
| `.vc-flow` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-footer` | `__bottom`, `__grid`, `__title` | `--brand` | — | [Navigation](components/navigation.html#footer) |
| `.vc-framework` | `__area`, `__empty`, `__head`, `__items`, `__legend`, `__letter`, `__question`, `__state`, `__states`, `__title` | `--3`, `--compact`, `__area--compact`, `__state--source`, `__state--status` | `[data-mark='added']`, `[data-mark='addressed']`, `[data-mark='ai']`, `[data-mark='challenged']`, `[data-mark='entered']`, `[data-mark='pressure']`, `[data-mark='removed']`, `[data-mark='watch']`, `__area[aria-current='true']`, `__area[data-status='addressed']`, `__area[data-status='pressure']`, `__area[data-status='watch']`, `__area[data-status]` | [Framework view](components/framework.html#areas) |
| `.vc-grid` | — | `--2`, `--3`, `--4` | — | [Layout & spacing](guidelines/layout.html#containers-and-breakpoints) |
| `.vc-grid-12` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-guide` | `__body`, `__chapter`, `__chapters`, `__count`, `__footer`, `__lead`, `__path`, `__rail`, `__say`, `__time` | — | `[data-vc-pointer]`, `__chapter[hidden]` | [How it works guide](components/guide.html) |
| `.vc-h1` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-h2` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-h3` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-h4` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-h5` | — | — | — | [Typography](guidelines/typography.html#text-styles) |
| `.vc-h6` | — | — | — | [Writing](guidelines/writing.html#voice) |
| `.vc-header` | `__actions`, `__brand`, `__inner`, `__nav`, `__toggle` | — | `[data-open]`, `a[aria-current='page']`, `a[aria-current='true']`, `a[aria-current]` | [Navigation](components/navigation.html#band) |
| `.vc-help` | — | `--error`, `--success` | — | [Forms](components/forms.html#field) |
| `.vc-hide` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-hide-desktop` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-hide-mobile` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-horizon` | `__empty`, `__label`, `__lane`, `__lanes`, `__markers`, `__span` | — | — | [Data display](components/data.html#horizon) |
| `.vc-icon` | — | `--lg`, `--sm`, `--xl`, `--xs`, and `--<name>` for each icon below | — | [Iconography](guidelines/icons.html#the-set) |
| `.vc-icon-button` | — | `--floating`, `--lg`, `--outline`, `--sm`, `--soft`, `--solid` | `:disabled`, `[aria-disabled='true']` | [Actions](components/actions.html#icon-button) |
| `.vc-input` | — | `--lg`, `--sm` | `:disabled`, `:read-only`, `[aria-invalid='true']`, `[list]` | [Forms](components/forms.html#field) |
| `.vc-input-group` | `__addon` | — | — | [Forms](components/forms.html#field) |
| `.vc-item` | `__body`, `__mark`, `__state`, `__states`, `__summary`, `__text`, `__was` | `__state--source`, `__state--status` | `[aria-current='true']`, `[data-source='added']`, `[data-source='ai']`, `[data-status='addressed']`, `[data-status='challenged']`, `[data-status='removed']`, `__mark:empty` | [Framework view](components/framework.html#areas) |
| `.vc-label` | `__hint`, `__required` | — | — | [Forms](components/forms.html#field) |
| `.vc-lead` | — | — | — | [Typography](guidelines/typography.html) |
| `.vc-legend` | — | — | — | [Data display](components/data.html#legend) |
| `.vc-link` | — | `--quiet` | — | [Actions](components/actions.html#link) |
| `.vc-list` | — | `--check`, `--plain`, `--ring` | — | [Content](components/content.html#list) |
| `.vc-list-group` | — | — | — | [Content](components/content.html#list-group) |
| `.vc-list-item` | `__text` | — | — | [Content](components/content.html#list-group) |
| `.vc-live` | `__ack`, `__advanced`, `__body`, `__cap`, `__current`, `__estimate`, `__footer`, `__key-row`, `__masked`, `__part`, `__setting`, `__value`, `__warning` | — | `__advanced[open]`, `__current[hidden]` | [Overlays](components/overlays.html#live-run) |
| `.vc-mark` | — | — | `[data-vc-draw]` | [Exhibits](components/exhibits.html#mark) |
| `.vc-medium` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-menu` | `__divider`, `__item`, `__label` | `__item--danger` | `:popover-open`, `__item:disabled`, `__item[aria-checked='true']`, `__item[aria-disabled='true']` | [Overlays](components/overlays.html#menu) |
| `.vc-mono` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-nowrap` | — | — | — | [Build a prototype](start/prototypes.html#three-things) |
| `.vc-num` | — | — | — | [How it works guide](components/guide.html) |
| `.vc-pagination` | `__gap`, `__page`, `__step` | — | `__page[aria-current='page']`, `__step[aria-disabled='true']` | [Navigation](components/navigation.html#pagination) |
| `.vc-platform-mark` | — | — | — | [Byline and profile links](brand/profile-links.html#byline) |
| `.vc-popover` | — | — | `:popover-open` | [Overlays](components/overlays.html#popover) |
| `.vc-presence` | — | `--away`, `--busy`, `--online` | — | [Content](components/content.html#avatar) |
| `.vc-progress` | `__bar` | `--danger`, `--indeterminate`, `--lg`, `--sm`, `--success`, `--warning` | — | [Feedback](components/feedback.html#progress-bar) |
| `.vc-progress-field` | `__value` | — | — | [Feedback](components/feedback.html#progress-bar) |
| `.vc-prose` | — | — | — | [Typography](guidelines/typography.html#line-length-and-rhythm) |
| `.vc-radio` | — | — | `[aria-invalid='true']`, `input:checked`, `input:disabled`, `input[aria-invalid='true']` | [Forms](components/forms.html#radio) |
| `.vc-rating` | `__cell` | `--readonly`, `--sm`, `__cell--on` | `input:checked` | [Forms](components/forms.html#rating) |
| `.vc-report` | `__brand`, `__cover`, `__footer`, `__heading`, `__keep`, `__meta`, `__page`, `__subtitle`, `__title` | — | — | [Report](components/report.html#pages) |
| `.vc-report-file` | — | — | — | [Report](components/report.html#file) |
| `.vc-ring` | `__cell`, `__cells`, `__centre`, `__name`, `__note`, `__state` | — | `__cell[aria-current='true']`, `__cell[aria-pressed='true']`, `__cell[data-status='addressed']`, `__cell[data-status='pressure']`, `__cell[data-status='watch']`, `__cell[data-status]` | [Framework view](components/framework.html#ring) |
| `.vc-risk` | `__axis`, `__cell`, `__grid`, `__key`, `__marker`, `__numbers`, `__plot`, `__score`, `__tick` | `__axis--impact`, `__axis--likelihood`, `__marker--lg`, `__marker--residual`, `__marker--sm` | `[data-band='critical']`, `[data-band='high']`, `[data-band='medium']`, `[data-size='lg']`, `[data-size='sm']`, `[data-size]`, `__cell[data-band='critical']`, `__cell[data-band='high']`, `__cell[data-band='medium']`, `__marker[aria-current='true']`, `__numbers[open]` | [Data display](components/data.html#risk-matrix) |
| `.vc-screen` | `__body`, `__foot`, `__head`, `__main` | — | — | [Layout & spacing](guidelines/layout.html#screen) |
| `.vc-section` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-segmented` | — | — | `input:checked`, `input:disabled` | [Actions](components/actions.html#segmented-control) |
| `.vc-select` | — | `--lg`, `--sm` | `:disabled`, `[aria-invalid='true']`, `[multiple]`, `[size]` | [Forms](components/forms.html#select) |
| `.vc-semibold` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-shadow-lg` | — | — | — | [Form](guidelines/form.html#shadow) |
| `.vc-sidenav` | `__title` | — | `a[aria-current='page']`, `details[open]` | [Navigation](components/navigation.html#side-navigation) |
| `.vc-skeleton` | — | `--block`, `--title` | — | [Feedback](components/feedback.html#skeleton) |
| `.vc-skeleton-lines` | — | — | — | [Feedback](components/feedback.html#skeleton) |
| `.vc-skip-link` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-slider` | — | — | `:disabled` | [Forms](components/forms.html#slider) |
| `.vc-slider-field` | — | — | — | [Forms](components/forms.html#slider) |
| `.vc-span-1` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-10` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-11` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-12` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-2` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-3` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-4` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-5` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-6` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-7` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-8` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-span-9` | — | — | — | [Layout & spacing](guidelines/layout.html#grid-responsive-columns) |
| `.vc-sparkline` | `__area`, `__line`, `__marker` | — | — | [Data display](components/data.html#sparkline) |
| `.vc-spinner` | — | `--lg`, `--sm`, `--xl` | — | [Feedback](components/feedback.html#spinner) |
| `.vc-split` | — | — | — | [Layout & spacing](guidelines/layout.html#split-side-and-main) |
| `.vc-stack` | — | `--lg`, `--sm`, `--xl`, `--xs` | — | [Data display](components/data.html#count) |
| `.vc-stat` | `__also`, `__delta`, `__label`, `__note`, `__unit`, `__value`, `__was` | `__delta--down`, `__delta--up`, `__unit--before` | — | [Exhibits](components/exhibits.html#key-figures) |
| `.vc-step` | `__button`, `__hint`, `__label`, `__marker` | `--current`, `--done` | — | [Navigation](components/navigation.html#band) |
| `.vc-stepper` | — | `--vertical` | — | [Navigation](components/navigation.html#stepper) |
| `.vc-surface` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-surface-inverse` | — | — | — | [Theming](start/theming.html#theme-islands) |
| `.vc-surface-subtle` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-switch` | — | — | `[aria-invalid='true']`, `input:checked`, `input:disabled`, `input[aria-invalid='true']` | [Forms](components/forms.html#switch) |
| `.vc-table` | `__select`, `__sort` | `--compact`, `--striped` | `[aria-sort='ascending']`, `[aria-sort='descending']`, `[data-type='number']`, `input[type='checkbox']:checked`, `tr[aria-selected='true']` | [Data display](components/data.html#table) |
| `.vc-table-toolbar` | — | — | `[hidden]` | [Data display](components/data.html#row-selection-and-bulk-actions) |
| `.vc-table-wrap` | — | `--scroll` | — | [Data display](components/data.html#table) |
| `.vc-tabs` | `__list`, `__panel` | `--capsule` | `[role='tab'][aria-selected='true']` | [Navigation](components/navigation.html#tabs) |
| `.vc-tabular` | — | — | — | [Colour](guidelines/colour.html#status-separation) |
| `.vc-tag` | `__remove` | `--accent`, `--danger`, `--feature`, `--info`, `--lg`, `--sm`, `--solid`, `--success`, `--warning` | — | [Content](components/content.html#tag) |
| `.vc-text-accent` | — | — | — | [Iconography](guidelines/icons.html#as-a-class-recommended) |
| `.vc-text-lg` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-text-md` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-text-muted` | — | — | — | [Build a prototype](start/prototypes.html#page-structure) |
| `.vc-text-sm` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-text-subtle` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-text-xs` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-textarea` | — | — | `:disabled`, `:read-only`, `[aria-invalid='true']` | [Forms](components/forms.html#textarea) |
| `.vc-timeline` | `__date`, `__text`, `__title` | `__item--current`, `__item--done` | `li.is-point` | [Content](components/content.html#timeline) |
| `.vc-toast` | `__body`, `__title` | `--danger`, `--feature`, `--info`, `--success`, `--warning` | `[data-leaving]` | [Feedback](components/feedback.html#toast) |
| `.vc-toast-region` | — | — | — | [Feedback](components/feedback.html#toast-markup) |
| `.vc-tooltip` | — | `--bottom` | `[popover]:popover-open` | [Overlays](components/overlays.html#tooltip) |
| `.vc-tooltip-anchor` | — | — | `[data-dismissed]` | [Overlays](components/overlays.html#tooltip) |
| `.vc-truncate` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-turn` | `__text`, `__title` | — | — | [Layout & spacing](guidelines/layout.html#the-screen) |
| `.vc-visually-hidden` | — | — | — | [Forms](components/forms.html#chip) |
| `.vc-when-dark` | — | — | — | [Theming](start/theming.html#light-dark-or-automatic) |
| `.vc-when-light` | — | — | — | [Theming](start/theming.html#light-dark-or-automatic) |

### Breakpoints

Every width and height `dist/vici.css` queries, 14 media and container queries, with the blocks whose rules hold under each; Layout says what changes at the main ones.

| Query | Blocks |
| --- | --- |
| `@media (max-width: 359px)` | `.vc-header` |
| `@media (max-width: 479px)` | `.vc-bars`, `.vc-pagination` |
| `@container (max-width: 33.25rem)` | `.vc-ring` |
| `@media (max-width: 599px)` | `.vc-report` |
| `@media (max-width: 600px)` | `.vc-guide` |
| `@media (max-width: 639px)` | `.vc-grid`, `.vc-toast-region` |
| `@media (max-width: 767px)` | `.vc-header`, `.vc-hide-mobile`, `.vc-horizon` |
| `@media (max-width: 47.99em)` | `.vc-figures` |
| `@media (min-width: 768px)` | `.vc-hide-desktop`, `.vc-span-1`, `.vc-span-10`, `.vc-span-11`, `.vc-span-12`, `.vc-span-2`, `.vc-span-3`, `.vc-span-4`, `.vc-span-5`, `.vc-span-6`, `.vc-span-7`, `.vc-span-8`, `.vc-span-9` |
| `@media (max-height: 880px)` | `.vc-dialog`, `.vc-live` |
| `@media (max-width: 899px)` | `.vc-guide`, `.vc-step`, `.vc-stepper` |
| `@media (max-width: 999.98px), (max-height: 599.98px)` | `.vc-screen` |
| `@media (max-width: 1023px)` | `.vc-grid` |
| `@media (min-width: 1200px)` | `.vc-screen` |

### Icons

The 86 icons, each `.vc-icon--<name>` beside `.vc-icon`, `--vc-svg-<name>` and `#vc-<name>` in `dist/vici-icons.svg`: `accessibility`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `bell`, `book`, `briefcase`, `building`, `calendar`, `camera`, `chart-bar`, `chart-line`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `clock`, `close`, `code`, `copy`, `cube`, `download`, `drop`, `edit`, `error`, `external`, `eye-off`, `eye`, `factory`, `filter`, `flag`, `globe`, `grid`, `grip`, `gripper`, `hand`, `help`, `home`, `info`, `key`, `layers`, `layout`, `link`, `list`, `lock`, `mail`, `megaphone`, `memo`, `menu`, `minus`, `moon`, `more`, `pallet`, `pause`, `pin`, `play`, `plus`, `pulse`, `radar`, `receipt`, `refresh`, `scale`, `search`, `settings`, `shield`, `sort`, `sparkle`, `square`, `stop`, `success`, `sun`, `swap`, `timetable`, `tote`, `trash`, `trend-down`, `trend-up`, `truck`, `type`, `upload`, `user`, `users`, `warning`, `zap`.
