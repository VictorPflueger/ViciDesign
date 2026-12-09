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
  code-inline:
    fontFamily: "Source Code Pro, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "max(0.875em, 0.8125rem)"
    fontWeight: 400
    lineHeight: 1.25
  code-block:
    fontFamily: "Source Code Pro, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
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

Every Vici screen is a consulting exhibit: one claim as its title, the exhibits that prove it, each with its point marked and everything else grey, a source line underneath. A partner presents it on a projector in a lit room; the viewer reads the claim and its marked figure from across the room, sees the exhibit that proves it, and trusts it because its source sits underneath. The system refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

The world is white paper and merlot ink. The merlot of Vertex, Victor's logo, is the ink of every word and the band across the top of every surface; a pale rose highlighter marks the one figure or row that is the point, and the page or chapter on show; warm, merlot-tinted greys carry everything that is not. Claims and figures are set in Source Serif 4, interface and exhibits in Source Sans 3, code in Source Code Pro. Corners are square, rules are hairlines, and an exhibit stands under a numbered caption over an ink rule. Density is that of a deck page, not a dashboard: one claim, two to four key figures, two exhibits at most in a first viewport, then the decision.

Night is merlot-black paper with the band still merlot and the point turned rose. Both themes pass WCAG 2.2 AA on every pairing of words, marks and grounds the tokens are made for, and `npm run check` checks it (Checks, below).

This file describes Vici 2.0.0 for whoever builds a page with it: Victor, the agents working for him, and tools that read a design contract, such as Impeccable, the design skill whose documenter wrote this file in its DESIGN.md format (front matter that a tool reads, then prose; [Checks](#checks) describes the front matter). **What it covers:** what a page author, or a tool that reads the file, needs: the tokens, the named rules, each part's look, states and markup, what a page writes itself, what `vici.js` does to a page ([Using Vici](#using-vici), [The script](#the-script)), and what the checks a page runs fail ([Checks](#checks)). How `vici.js` and the repository's own checks do their work stays in their sources, `src/js/vici.js` and `scripts/`. The [Reference](#reference) at its end, written by the build, lists every custom property in both themes, every knob, every class with its parts, variants and states, and the icons. The markup of each component, code first, is on its docs page: [Exhibits](components/exhibits.html), [Actions](components/actions.html), [Forms](components/forms.html), [Content](components/content.html), [Data display](components/data.html), [Navigation](components/navigation.html), [Feedback](components/feedback.html), [Overlays](components/overlays.html), [How it works guide](components/guide.html), [Framework view and ring](components/framework.html) and [Report](components/report.html); [Layout](guidelines/layout.html) has the page's frame.

**Key Characteristics:**
- One claim per screen, in the serif, with the words that carry its number under the highlighter.
- One point per exhibit: the point in merlot or under the highlighter, the rest grey.
- Every exhibit numbered ("Exhibit 4.1") over an ink rule, with a source line under it.
- A 60 px merlot band with the deck's tracker: a 3 px rose mark under the current step.
- Square corners and hairline rules; depth only on things that float.
- One motion that is Vici's own: the highlighter drawing across a figure a decision changed. The rest of the motion shows state.

### Terms

- **Vertex:** Victor's logo, a merlot mark with one rose node, its goal node, in `#c77d74` in its colour file (its dark files, the app tile and the favicon draw the node `#f4b9bb`); the rose marker takes that colour. The **wordmarks** and the five **monograms** are his other marks. All are files in `assets/logo/`, used as they are.
- **Surface:** a page Vici builds: a prototype, demo, challenge or showcase (one screen where an agent works and a person decides), a docs page, a website, a presentation (a deck of slides, one claim each, presented one slide at a time on a 16:9 stage, read as a page and printed one A4 landscape sheet a slide; a presentation with a what-if that moves key figures is a showcase), and a report, the document a prototype's run ends in, part of that prototype's page. Challenge and showcase are the names Victor's site gives two kinds of prototype; to Vici they are prototypes with guide titles of their own. In the tokens, `surface` is also the colour of a panel's ground; the context says which.
- **Starter:** one of the five pages a surface starts from, in `starters/`: the app (a prototype), the dashboard (a demo of figures, a screen of exhibits with one point each, not the dashboard of equal tiles the system refuses), the blank (a prototype under a strict security policy), the landing (a website) and the deck (a presentation).
- **Run:** what a prototype's agent does from its first step to its last, shown in the band as the run's **steps**, the deck's **tracker**.
- **The claim, the key figures, the exhibit, the point:** the screen's title sentence, the two to four figures beside it, a numbered figure with its source, and the one figure or row that proves the claim.
- **The decision bar,** also called the "Your turn" bar (`.vc-turn`): where a person decides, with the screen's one filled button.
- **The merlot ground:** a section that carries `.vc-band`, so it takes the band's merlot and night tokens and grows from the band's 60 px with what it holds; the landing starter sets its cover and its closing section on it, with its own CSS for their layout. Besides `.vc-band` and `.vc-header`, four blocks paint the band's merlot: the brand footer (`.vc-footer--brand`), the guide's header (`.vc-guide > .vc-dialog__header`), the printed report's cover brand (`.vc-report__cover > .vc-report__brand`) and, with the script, the header's navigation when it opens as a panel on a phone (`.vc-header__nav`). No other block takes the band's merlot; in the light theme the ink, the same `#250010`, also fills controls and marks, such as a primary button, a solid tag, a checked chip or the tooltip.
- **Night and dark:** the dark theme, called night in this file and `dark` in the markup and the script (`data-theme="dark"`). **A theme island** is an element with `data-theme` whose content takes that theme whatever the page's (Using Vici, Themes).
- **The scripts:** `vici-theme.js` sets the reader's theme before the page is drawn; `vici.js`, which is optional, runs the components (The script, below).
- **A layer:** one of the stylesheet's cascade layers (Using Vici). How high a box stands over the page is its z-index (the sticky header's is 200), and its depth its shadow (Elevation & Depth).
- **The guide:** the How it works guide, a dialog every prototype opens with (How it works guide, below).
- **The AI notice and the AI callout:** the tag "You are interacting with an AI system" beside a control that starts a live model run, and a callout (`.vc-callout--ai`) around what the AI wrote; both in the info colours with a sparkle icon. A page marks such a control, or the part it starts, with `data-vc-live` (no value), so the AI notice check asks for the notice even where its security policy names no model's host; `vici.js` doesn't read it.
- **The framework view, the ring, the risk matrix, the horizon strip, the drop zone, the live-run dialog and the report:** the prototypes' own parts: areas of a framework as ruled cells, six stations on a hairline orbit, risks scored on a 5 × 5 grid, lanes of what is coming, a field files are dropped on, the dialog before a run with a model, and the document a run ends in, printed as a deck on A4 landscape.
- **A mark and the marker:** the highlighter (`highlight`) sits behind words as a band, a mark; the marker (`marker`) is the 3 px rose line, tab underline or outline. Elsewhere both words keep their everyday senses, and the context tells them apart: a marker is also a symbol on a chart or a grid (the risk matrix's numbered ink square, a stepper's or a timeline's step, a sparkline's last reading, the horizon strip's issues), and a mark a logo or an icon (Victor's marks, a platform's logo, the AI's sparkle, the framework's item marks, a legend's key).
- **A knob:** a custom property a page sets on a component to change it, such as `--vc-grid-min`. The switch's round **knob** is its thumb.
- **A card points at:** a prototype's own script ties a card or a row on the screen to the part of a figure it concerns. While the card is selected, the script sets `aria-current="true"` on that framework area or item, ring station or risk marker, and clears it when the selection moves; a station that is itself a toggle button may carry `aria-pressed="true"` instead. `vici.js` sets `aria-current` only on a carousel's dot and the guide's rail, so this is always the page's script; the stylesheet draws the result, the rose marker or the highlighter, as each part below says.
- **Rule and hairline:** a rule is a 1 px line in `border` (card, dialog and accordion edges, a report sheet's edge, `<hr>`); a hairline is the quieter 1 px line in `border-subtle` (table rows, the dividers between key figures, a chart's ticks); a strong rule is in `border-strong`. The role table under Colors gives each.

## Colors

White paper, one merlot ink, one pale rose highlighter, one deeper rose marker and warm greys; status colours stay in quiet tints and never decorate. Each name below groups roles that share a value in the light theme, Band Words aside, which names the band's two word colours; at night some of them part, as the Night theme and the Reference give. The front matter carries 28 of the light theme's 87 colour roles, the main ones (the Reference's 91 also count its two shadows, the select's chevron and the platform mark's filter); the headings marked "prose only" give values the front matter doesn't hold, and the Reference gives every role in both themes.

### Primary
- **Vertex Merlot** (`text`, `accent`, `band`): the ink. All body text and headings, the primary button's fill, the exhibit caption's rule, the table header's rule, and the band. The band is merlot in both themes; the build gives it the night tokens so every control on it reads as on a dark island.
- **Deep Merlot** (`point`, `data-point`, `accent-hover`): the point. The bar that is the point, its value, and the primary button on hover. Merlot 800 on paper. At night the point and the data point turn rose `#f2bdb8` and the primary's hover `#f3cfc9`.
- **Claret Link** (`text-link`, `focus`): links and the 2 px focus outline, offset 2 px. A link is underlined 1 px at 45 % of its colour, 0.2 em below the text; on hover its words turn `text-link-hover` (`#250010` on paper, `#faf5f5` at night) and its underline 2 px in full colour, both in 150 ms.

### Secondary
- **Highlighter Rose** (`highlight`): the highlighter. Behind the words that carry the claim's figure, behind a key figure a decision changed, across the row that is an exhibit's point, across the current chapter in the guide's rail and the current page in a side navigation, under a selected table row (`surface-selected`); inside an ink edge, the current step's square in a stepper, the guide rail's current square on a narrow screen and a risk marker a card points at; behind the name of a pressed or current ring station and across a framework item a card points at. Merlot 200 on paper; `#622b31` at night.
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
- **Band Words** (`on-band`, `on-band-muted`): two values, the band's current step and brand in full (`on-band`), the other steps muted (`on-band-muted`).
- **The rest:** `scrim` (`#250010`, `#090103` at night) dims the page behind a dialog at 55 %; `text-inverse` (`#faf5f5`, `#250010` at night) is the words on `surface-inverse`, the tooltip's ink ground; `text-disabled` (`#b2a4a3`, `#716163` at night) is a disabled field's words, exempt from contrast as WCAG allows; `accent-text` (`#5c1230`, `#f2bdb8` at night) is an accent's words on paper; `rating`, `knob`, `track` and `platform-mark` colour the rating's filled squares, the switch's knob, a control's empty track and a platform's logo. The Reference has each value in both themes.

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
Paper `#13060b`, subtle paper `#250010`, sunken `#090103`, raised surface `#2d0617`, hover `#350f1f`, pressed `#3f1927`, selected and highlighter `#622b31`. Text `#faf5f5`, muted `#d6c9c6`, subtle `#b2a4a3`; links `#f3cfc9`; focus `#f2bdb8`. Hairline `#3f1927`, rule `#4d2834`, strong rule `#937178`. The primary action inverts: fill `#faf5f5` with words `#250010`, hover `#f3cfc9`, pressed `#f2bdb8`. Disabled words `#716163`; the inverse surface `#f3eceb` with words `#250010`; the band's hover `#350f1f`, which shows in both themes, as the band is a night island (the light theme's `#3d051e` never reaches it). The point and data point are rose `#f2bdb8`, the rest `#716163`. The band and the marker keep their light values.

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

**The Two Roses Rule.** The pale highlighter (`highlight`) sits behind words and rows; the deeper marker (`marker`) is a mark: the tracker's 3 px line, a tab's underline, an outline, the current square on a timeline. Neither fills a button, a card or a panel. The highlighter fills two shapes only: a row (a table's point or selected row, the current row of a side navigation or the guide's rail, and a framework item a card points at carry it across their width) and a current square inside an ink edge (a stepper's current step, the guide rail's current square below 900 px and a risk marker a card points at).

**The Inverted Selection Rule.** Selected text inverts the ink (paper on merlot), so a selection never reads as the highlighter.

## Typography

**Display Font:** Source Serif 4 (with Georgia, Cambria, Times New Roman, serif)
**Body Font:** Source Sans 3 (with ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif)
**Mono Font:** Source Code Pro (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace), for code, keys (`kbd`), sample output (`samp`), ids set with `.vc-mono` and the live-run dialog's masked key; labels are the body font.

**Character:** A deck's pairing: the serif states the claim and the numbers that prove it, the sans carries everything a person reads to operate the screen. All three faces are self-hosted under the SIL Open Font Licence: variable WOFF2 files covering weights 200 to 900, in Latin and Latin Extended subsets that the browser picks by `unicode-range`, with `font-display: swap`; Source Sans 3 also has its italic. The stylesheet loads them from `../assets/fonts/`, beside `dist/`.

### Hierarchy
- **Display** (600, `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)`, 1.08, −0.028em): `h1`, a docs page title, and the section heads of a long page (the landing starter's parts). The ramp's next step, 6xl (`clamp(2.875rem, 2rem + 3.6vw, 3.875rem)`), is for the one closing line on the merlot ground at the end of such a page; `.vc-display` sets 7xl at 1.02.
- **Claim** (600, `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`, 1.12, at most 30ch, balanced): a prototype screen's action title; about 38 px at 1280 px, two lines at most. Its figure goes in `<mark>`.
- **Headline** (600, `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)`, 1.12, −0.028em): `h2`, serif.
- **Title** (600, `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)`, 1.18, −0.016em): `h3`, serif. Card titles and the decision bar's title are serif at 1.3125 rem, callout titles at 1.125 rem.
- **Key figure** (600, `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)`, 1.05, tabular lining figures): the serif numeral of a key figure; its unit in the sans at 1 rem, muted; label above at 0.875 rem 600, qualifier below.
- **Body** (400, 1 rem, 1.5): Source Sans 3, running text at 75 characters a line at most (the ask in the decision bar, a printed report's paragraphs). `h4` to `h6` are the sans at 600: 1.5625 rem at 1.28 with −0.016em, 1.3125 rem at 1.34, 1.125 rem at 1.4. Headings take a 12 px margin below and balanced lines; paragraphs and other blocks a 16 px margin below.
- **Lede** (`.vc-lead`, 400, 1.125 rem, 1.65, `text-muted`): the sentence under a page's title.
- **Caption** (600, 1 rem, 1.3): an exhibit's caption, `figure.vc-exhibit > figcaption`, its number muted and tabular. The class `.vc-caption` is something else: a small muted line under a figure or a demo, 0.8125 rem at 400 and 1.45 in `text-muted`.
- **Label** (600, 0.875 rem): buttons and key-figure labels; a table's header words at 0.8125 rem 600, muted, in sentence case.
- **Source** (400, 0.8125 rem, 1.45, `text-subtle`, up to 90ch): the source line under an exhibit; the one line of text allowed past 75 characters, because it is one line of small type.
- **Note** (400, 0.875 rem, 1.4): a key figure's qualifier, a bar's note under its label, the bars' axis numbers and a timeline's dates and text, in `text-subtle` or `text-muted`.
- **Code:** inline `code` at `max(0.875em, 0.8125rem)`, line height 1.25, on the sunken ground with a hairline edge; a `pre` block at 0.875 rem and 1.6.
- **Quotation:** a `blockquote` is the serif at 1.125 rem under a 1 px rule in `border-strong`, the one place the serif sets running text.

The size scale: xs 0.8125, sm 0.875, md 1, lg 1.125, xl 1.3125, 2xl 1.5625 rem, then the fluid steps 3xl (`h3`), 4xl (`h2`), 5xl (`h1`), 6xl and 7xl (up to `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)`). Two titles leave the ramp. A printed report's title is `clamp(2rem, 1.4rem + 2.4vw, 3rem)` at 1.08, 24ch wide. A long page's cover claim on the merlot ground is set like a deck's title slide at `clamp(2.25rem, 0.25rem + 6vw, 6rem)` (up to 96 px), line height 1.04, at most 11 characters a line, so it stands as a block beside the exhibit next to it; the landing starter's own stylesheet sets it, not `dist/vici.css`.

### Named Rules
**The 13 px Floor Rule.** No visible text under 13 px (0.8125 rem) on any page: on Vici's own docs pages and starters `check-render` measures every one in both themes at 1280 px and on phones at 375 and 320 px, and a page of its own is looked at, as no check a page runs measures it. Key-figure notes, bar notes and the bars' axis numbers sit at 14 px, because a projector in a lit room needs it; a chart's axis and the risk matrix's scale are 13 px. Print is measured in points: a printed report's footer is 8 pt in the page's margins.

**The Tabular Figures Rule.** Figures that line up are tabular: key figures, bar values, axis numbers, exhibit numbers, number cells (`.vc-num`, or a cell with `data-type="number"`). Every number carries its unit.

**The Serif Claims Rule.** The serif is for claims, headings, figures and quotations; the interface never sets a control, label or table cell in it.

**The Sentence Case Rule.** No stylesheet of Vici's (`src/css`) sets text in capitals or small capitals, or tracks letters past 0.03em: labels, captions, table heads and a divider's label are the text face a step smaller, in sentence case. An avatar's initials are the one exception, because they are capitals by nature. `check-craft` enforces it.

## Layout

A screen reads top to bottom as a deck page: the 60 px band; the claim and its one-sentence account on the left with the key figures on the right; the exhibits (two side by side, 7:5 unless the screen sets its own split); the decision bar; the byline in the screen's foot. At 1280 × 720 the claim, the key figures, both exhibits with their source lines, the decision bar and the byline are all in view.

**The screen** (`.vc-screen` on `<body>`) is the frame every single-screen prototype uses: the band; then `.vc-screen__main`, which holds the head (`.vc-screen__head`: claim and account left, key figures right, over a hairline), the body (`.vc-screen__body`, where the exhibits stand) and the decision bar as its third row; then the foot (`.vc-screen__foot`, a `<footer>` with the byline, 0.875 rem, muted, a hairline above it). On a desk the screen is exactly as high as the window: the band, the head, the decision bar and the foot stay in view while the exhibits scroll inside the body. From 1200 px two exhibits stand side by side at 7:5; a screen sets its own split with `--vc-screen-split`, a `grid-template-columns` track list (`minmax(0, 7fr) minmax(0, 5fr)` unless set). Narrower, where bars would have no room, they stack. A lone exhibit takes the body's whole width, and an exhibit still to be made fills the body with its empty state in the middle. Narrower than 1000 px or lower than 600 px the screen flows as an ordinary page and the foot comes last.

**Sticky heads:** a table's head sticks at the band's foot (`--vc-sticky-top`, which the stylesheet sets to the band's 60 px on a page with a `.vc-header`) and at the top of a screen's body or a wrapper that scrolls. A table inside `.vc-table-wrap` never sticks at the band's foot: the wrapper is the box that scrolls, and it sets `--vc-sticky-top` to 0, so its head sticks at the wrapper's top when the wrapper scrolls downwards (`.vc-table-wrap--scroll`).

- **Gutter:** `clamp(1rem, 4vw, 2.5rem)` on the band, containers and the decision bar (`--vc-gutter`).
- **Containers:** prose 50ch, narrow 760 px, content 1160 px, wide 1400 px.
- **Spacing:** a 4 px base (4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px) and a 2 px hair.
- **Breakpoints:** the scale 480, 768, 1024, 1280 and 1536 px, and the components' own: the screen's 1000 px (page flow), 600 px height and 1200 px (exhibits side by side); 900 px, below which the guide's rail becomes a strip of 40 px numbered squares; 600 px, at and below which the guide fills the screen; 1024 px, below which `.vc-grid--3` and `--4` take two columns, and 640 px, below which `.vc-grid--2` to `--4` take one; 768 px, from which a `.vc-grid-12`'s `.vc-span-1` to `.vc-span-12` apply (narrower, each child spans all twelve columns) and below which the header's sections fold behind its menu button, when the script runs; 48 em, below which key figures stand two to a row; 480 px, below which a bar's label stands above its track and pagination's cells shrink to 32 px; 360 px, below which the header's gaps tighten; 640 px, below which toasts take the window's width; 768 px, below which `.vc-hide-mobile` hides its content and a horizon lane's span moves under its label, and from which `.vc-hide-desktop` hides its; 600 px, below which a printed report's page on screen grows with its content and its facts become a list; a window 880 px high or lower, where the live-run dialog may take 94 % of the height and tightens its spacing; and a ring narrower than 33.25 rem, which becomes a list (a container query). The Reference's Breakpoints table lists every query with the blocks under it. Wide tables scroll inside `.vc-table-wrap`. Pages reflow at 320 px.
- **The band's steps** take the room the band's brand and actions leave and scroll sideways inside the band where they don't fit (a phone, or long German step names on a narrow desk); the script keeps the current step in view. They never wrap the band's actions onto a second row. In a `.vc-header`, whose row wraps, steps left with less than 10 rem move to a row of their own; a bare `.vc-band` keeps one row.
- **Key figures** sit in a row kept apart by hairlines, each at least 9 rem wide. On a phone (below 48 em) they stand two to a row, and the first of each row has no hairline before it, so it lines up with the claim.
- **Widths:** a box is never `100vw` wide (on a desk the scrollbar is part of the viewport, so it makes the page scroll sideways); a fixed or top-layer box takes 100 % instead.
- **Docs** use a left side navigation, the page column and an "On this page" list, the docs' own layout (`src/docs/`), not part of `dist/`; a page opens with its title, a lede and numbered exhibits.
- **Layout classes:** `.vc-container` centres the content width (1160 px; `--narrow` 760 px, `--wide` 1400 px, `--prose` 50ch) between two gutters; `.vc-section` puts `--vc-section-space` above and below; `.vc-stack` stacks its children `--vc-stack-gap` apart (16 px; `--xs` 4, `--sm` 8, `--lg` 32, `--xl` 48 px), `.vc-flow` puts `--vc-flow-space` (1 em) between them without changing their layout, and `.vc-cluster` wraps a row of them `--vc-cluster-gap` apart (12 px; `--sm` 8, `--lg` 24 px), centred on their middles; `.vc-split` sets a side of `--vc-split-side` (18 rem) beside a main part at least `--vc-split-min` (55 %) wide, wrapping to one column where both don't fit; `.vc-grid` and `.vc-grid-12` are the grids under Breakpoints; `.vc-center` centres its one child; `.vc-prose` sets running text 50ch wide at the relaxed leading, with room above its headings and round its figures; `.vc-skip-link` is the first link of a page, an ink button that shows at the top left only while it has focus. `.vc-cluster--between` spreads a row to both ends, `--end` pushes it to the end and `--start` aligns its items to their tops; a plain `.vc-grid` lays its items in as many columns of at least `--vc-grid-min` (16 rem) as fit, `--vc-grid-gap` (24 px) apart, as `.vc-grid-12` keeps that gap; `.vc-split` sets its two parts `--vc-split-gap` (32 px) apart.
- **Utilities:** a heading's look on another element (`.vc-h1` to `.vc-h6`); text sizes (`.vc-text-xs` to `-lg`) and colours (`.vc-text-muted`, `-subtle`, `-accent`); weights (`.vc-medium`, `.vc-semibold`); `.vc-tabular` and `.vc-mono` figures and code; `.vc-nowrap`, `.vc-truncate` (one line ended by an ellipsis) and `.vc-balance`; `.vc-align-center` and `-end`; grounds and edges (`.vc-surface`, `.vc-surface-subtle`, `.vc-border`, and `.vc-shadow-lg` for a page's own floating element); and `.vc-hide`, `.vc-hide-mobile`, `.vc-hide-desktop` and `.vc-visually-hidden`, which hides a thing from sight and leaves it to screen readers. Layout & spacing's Utility classes has the full list. `.vc-platform-mark` is a platform's logo beside its name: an inline SVG logo is an 18 px square (1.125 rem, the size GitHub asks for its mark) filled in the `platform-mark` colour; an image logo (`img.vc-platform-mark`) is at least 21 px high (`max(21px, 1.3125rem)`), at its own width, and keeps the black of its file, which `--vc-platform-mark-filter` turns white in the dark theme. Under forced colours an SVG logo takes the text colour and an image logo stands on a white square.
- **Targets:** a control is 40 px high by default (`control-md`), 48 px large (`control-lg`) and 32 px small (`control-sm`), and the small size is for dense, data-heavy screens only. A link in running text is as tall as its line. Smaller than 40 px, an open item for a later release: the close buttons of alerts, toasts and dialogs, a tag's remove button, the rating's squares, the footer's links, a small chip (26 px), the box of a checkbox and the ring of a radio (their label takes the click as well), an input group's button, a table's sort buttons, breadcrumb links, a framework item's summary and the drop zone's remove button (32 px), and pagination on a phone (32 px).

## Elevation & Depth

Flat by default. Pages, cards, exhibits, tables and the band carry no shadow; structure comes from hairline rules, an ink rule under captions and table headers, and the blush ground of the decision bar. Only what floats above the page lifts, with a soft merlot-tinted shadow: dialogs and the guide, menus and popovers, toasts, the floating icon button and the open mobile navigation. At night the same shadows are cast in night-black, each layer's opacity 2.6 times the light one's, at most 0.7.

### Shadow Vocabulary
- **Float** (`--vc-shadow-lg`; light `0px 14px 32px -8px rgb(37 0 16 / 0.2), 0px 4px 10px -4px rgb(37 0 16 / 0.08)`; night `0px 14px 32px -8px rgb(9 1 3 / 0.52), 0px 4px 10px -4px rgb(9 1 3 / 0.208)`): menus, popovers, toasts, the floating icon button, the open mobile navigation.
- **Overlay** (`--vc-shadow-xl`; light `0px 28px 60px -12px rgb(37 0 16 / 0.3), 0px 8px 18px -8px rgb(37 0 16 / 0.12)`; night `0px 28px 60px -12px rgb(9 1 3 / 0.7), 0px 8px 18px -8px rgb(9 1 3 / 0.312)`): dialogs, the How it works guide.
- **Backdrop:** behind a modal dialog, `color-mix(in oklab, var(--vc-scrim) 55%, transparent)`, never blurred; it fades in over 200 ms on the standard easing.

### Named Rules
**The Paper Rule.** Nothing on the page casts a shadow. A sheet of the printed report has a rule for its edge, not a shadow; a card is a 1 px rule round a white surface. The utility `.vc-shadow-lg` is for a page's own floating element only.

## Shapes

Every corner is square: the radius scale is 0 throughout. Rules are 1 px (`stroke-thin`), state rules 2 px (`stroke-thick`), the tracker's mark 3 px, focus 2 px. List bullets are small squares in the text colour, a nested list's in `border-strong`; numbered markers, the risk matrix's markers, the ring's stations, the rating and avatars are squares. Round (50 %) survives only where a control's meaning depends on it: the radio (its ring and its dot), the switch's knob, the spinner, and the ring's hairline orbit. A sparkline's 2 px line keeps round joins and caps, so a sharp turn in the data doesn't end in a spike.

Icons: 86 glyphs on a 24 px grid, one 1.6 stroke in `currentColor`, butt caps and mitred joins, straight segments only, every point on the half-pixel grid inside 2–22. Round subjects are drawn as squares (the search lens, a head, the clock face); arrowheads and chevrons open at a right angle. Fourteen of them also hold small filled squares: accessibility, calendar, camera, eye, eye-off, grip, help, info, list, more, radar, sparkle, truck and warning. `check-icons` enforces it. An icon is `<span class="vc-icon vc-icon--check" aria-hidden="true"></span>` with the icon's name after `vc-icon--`, a mask in the colour of its text, 1.25 rem unless `.vc-icon--xs`, `--sm`, `--lg` or `--xl` (0.875, 1, 1.5 and 2 rem) or `--vc-icon-size` sets it; `dist/vici-icons.svg` holds the same icons as symbols `#vc-<name>` for `<svg><use>`. The Reference lists the names.

### Named Rules
**The Square Rule.** No rounded boxes. If a shape could be round or square, it is square; `check-shape` keeps boxes square.

## Components

Controls are square and quiet; state shows in light as well as hue, by filling with ink. A focus ring is the 2 px `focus` outline at a 2 px offset, drawn inside the box where outside it would be cut off: navigation rows, tabs, list items, accordions, the guide's rail and a dialog's body. Under Windows contrast themes every state keeps a shape: the current row and the band's marks take the system's Highlight colour, and the stepper, timeline and presence keep their state in their fill.

### Base styles
Vici styles plain HTML before any class, in its base layer, most rules inside `:where()`; a page's own rule wins over every one of them by the layer, as a page's CSS outside Vici's layers comes after them all (Using Vici).

- **The page:** `html` keeps a heading reached by an anchor clear of a sticky header (`scroll-padding-top`, `--vc-scroll-offset`, 5 rem without it), colours plain checkboxes, radios and ranges in the accent (`accent-color`), draws scrollbars in the strong rule on a clear track, keeps the text size on a phone's rotation and sets tabs 4 wide; `body` has no margin, is at least the window's height (`100dvh`), takes the page's ground and ink and the text face at the md size, and breaks a word that would overflow. A theme island (`[data-theme]` inside the body) takes its theme's ink and ground.
- **Text:** `h1` to `h3` in the serif, `h4` to `h6` in the sans at 600, all balanced across their lines (sizes under Typography); paragraphs avoid a lone last word; `small` at the sm size; `strong` and `b` at 600; `sub` and `sup` at 0.75 em, never under the 13 px floor, without opening the line; `abbr[title]` underlined with dots and the help cursor, though the writing check refuses a `title` on anything but a control, so a checked page spells the word out instead. A link is `text-link`, underlined 1 px at 0.2 em, and on hover `text-link-hover` with a 2 px underline.
- **Lists:** indented 1.4 em, items 0.3 em apart; a list without a class (outside `nav`, `header`, `footer` and `menu`), or in `.vc-prose`, takes square bullets in the text colour, a nested one's in `border-strong`; an `ol`'s numbers are muted, in tabular figures; `dt` at 600, `dd` muted with 12 px under it.
- **Blocks:** `blockquote` in the serif under a 1 px strong rule; `hr` a 1 px rule (`border`) with 32 px above and below; `figcaption` at the sm size in `text-muted`, 8 px under its figure; images, SVG and video are blocks no wider than their column; a table is full width with collapsed borders and its heads aligned to the start; a cell with `.vc-num` or `data-type="number"` sets tabular figures.
- **Code:** `code` and `samp` in the mono face at 0.875 em and `kbd` at 0.8 em, never under 13 px; `pre` at the sm size (0.875 rem) on the sunken ground inside a hairline (`border-subtle`) with 16 px of padding above and below and 20 px beside, its `code` at the `pre`'s size; inline `code` on the sunken ground inside a hairline; `kbd` a key on the surface inside a rule (`border`) with a 2 px lower edge.
- **Form elements:** inherit the font and colour; a button shows the pointer, a disabled one `not-allowed`; a fieldset has no frame; a textarea resizes up and down. A plain radio keeps the browser's round ring and dot in the accent and fades to 0.45 when disabled; a plain range is a 4 px `track` with a 12 × 24 px square thumb in the accent; `progress` and `meter` are 0.5 rem tracks in `track`, up to 16 rem wide, a meter's value in the success solid, the warning words or the danger solid by its range, an indeterminate progress pulsing. On `.vc-input`, in the components layer as the multiple select is, a number, date or time sets tabular figures; a file input is the field with its button (`::file-selector-button`) on the blush ground behind a strong rule; a search field's clear button is the set's close icon in `text-muted`; a field with a `list` shows the select's chevron; a select with `multiple` or a `size` above 1 loses the chevron.
- **State:** `:focus-visible` draws the focus ring (Shapes); a selection inverts the ink; `[hidden]` hides, except `hidden="until-found"`.

### Buttons
- **Shape:** square (0 px), 40 px high at least, 1 px border; the words wrap rather than overflow (line height 1.2, balanced), with 8 px between an icon at 1.15 em and the words. Small: 32 px, 0.8125 rem, 12 px padding, 4 px gap. Large: 48 px, 1 rem, 24 px padding. `.vc-button--block` takes the full width.
- **Primary:** ink fill (`accent`), paper words, 0.875 rem 600, padding 4 px 16 px; hover deep merlot (`accent-hover`), active merlot 900 and a 1 px press.
- **Secondary:** transparent with a 1 px ink border; **Outline:** the strong rule's border; **Ghost:** nothing until hovered. Their hover is the blush ground (`surface-hover`), and pressed they sit on `surface-pressed`.
- **Danger:** the danger solid with its own words; hover mixes 86 % of the solid with the ink, pressed 76 % (in oklab).
- **Toggle:** `.vc-button--toggle` with `aria-pressed` written in its markup is pressed and released by `vici.js` on each click; a toggle without `aria-pressed` does nothing. A pressed button fills with ink; in a choice among buttons it also shows a check (`.vc-button__check`), and the page says in words what was chosen. Each toggle presses on its own: a page that allows one choice releases the others itself.
- **Busy:** with `aria-busy="true"` the button takes the progress cursor, and a `.vc-spinner` the page puts in it is 1 em, in the button's word colour.
- **Focus:** 2 px `focus` outline, 2 px offset. Background, border and word colour change in 150 ms (`quick`); the 1 px press moves in 70 ms (`instant`).
- **Disabled:** a disabled button, or one with `aria-disabled="true"`, fades to 45 % and takes no pointer events, so it ignores a click; `vici.js` leaves such a toggle as it is when the keyboard presses it.
- **One filled action:** a screen has one filled (primary) button, the bare `.vc-button` with no modifier, and it lives in the decision bar. Decisions on a row of a table use secondary (ink outline) and ghost buttons at the small size, so the bar's action stays the one filled shape on the screen.
- **Groups:** `.vc-button-group` sets buttons edge to edge, each overlapping the one before by 1 px, the focused one on top.
- **On the band:** a control's edge is a hairline mixed from the band's words into the merlot, `color-mix(in oklab, var(--vc-on-band) 32%, var(--vc-band))`.
- **Icon button** (`.vc-icon-button`, named by its `aria-label`): a 40 px square (`--sm` 32, `--lg` 48 px), its icon half its size, with a transparent 1 px edge that forced colours draw; hover the blush ground, pressed `surface-pressed`. `--soft` sits on the blush ground, `--outline` takes the strong rule, `--solid` fills with ink, and `--floating` is a 56 px ink square with the Float shadow; disabled, it fades to 45 %.
- **Segmented control** (`.vc-segmented`, labels each holding a radio and a `<span>`): a box with a strong-rule edge on `surface`, 4 px inside and 2 px between options; each option 32 px high, 0.875 rem 500 in `text-muted`, the blush ground on hover; the checked one fills with ink, its words at 600; a disabled one fades to 45 %.
- **Link** (`.vc-link`): semibold `text-link` without an underline until it is hovered, when it turns `text-link-hover` and underlines; an icon beside it at 1 em moves on hover (an arrow 0.18 em to the right, an external link 0.12 em up and 0.12 em to the right). `.vc-link--quiet` keeps the words' colour and weight and is always underlined. A link in running text is the underlined one under Claret Link.

### Chips
- **Style:** square, 32 px high (26 px with `.vc-chip--sm`), 1 px strong-rule border, transparent, 0.875 rem 500; hover the blush ground.
- **State:** a chip with `aria-pressed` written in its markup is pressed by `vici.js` like a toggle button; pressed or selected (`aria-pressed="true"`, `aria-selected="true"`, or the checked checkbox of a chip built as a label), it fills with ink; a pressed or checked chip hovers in `accent-hover`, a selected one keeps its fill; a label-built chip's checkbox becomes a check that fades and grows in, and a button chip shows its `.vc-chip__check` while pressed. `aria-invalid="true"`, on the chip, its checkbox or the group around it, gives a chip that isn't pressed the danger solid as its edge, the danger ground and the danger words; disabled, it fades. A row of filter chips narrows a table only through the page's own script, which reads which chips are pressed; `vici.js` presses the chip and nothing more.

### Cards / Containers
- **Corner Style:** square.
- **Background:** paper (`surface`).
- **Shadow Strategy:** none (The Paper Rule).
- **Border:** 1 px `border`; a header row (`.vc-card__header`) over a hairline, a body (`.vc-card__body`), a footer (`.vc-card__footer`) and 16:9 media (`.vc-card__media`) on the blush ground.
- **Internal Padding:** 20 px body, 16 px × 20 px header; title (`.vc-card__title`) in the serif at 1.3125 rem. `.vc-card__meta` is small muted words, such as a date; the footer is a wrapping row of actions with a hairline above it, 12 px × 20 px inside.
- **Variants:** `.vc-card--flat` on the blush ground without an edge; `.vc-card--interactive` makes the whole card one link through the `.vc-card__link` on its title, which stretches over it: on hover its edge darkens and its title is underlined, and it takes the focus ring when the link has focus.

### Inputs / Fields
- **Style:** square, 40 px high at least, 1 px `border-strong`, on `surface`, 0.875 rem, padding 0 12 px; `--sm` 32 px at 0.8125 rem, `--lg` 48 px at 1 rem with 16 px padding; placeholder in `text-subtle`; numbers and dates in tabular figures. A select draws the set's chevron in `text-muted`; a textarea is at least 6.5 rem high, its lines at 1.5.
- **Hover:** the border darkens to `text-muted`.
- **Focus:** 2 px `focus` outline, 2 px offset, the border `text-muted`.
- **Error:** `aria-invalid="true"` draws the danger solid as a 2 px edge (the border plus an inset 1 px); the help text below in the danger text.
- **Read-only and disabled:** a read-only field sits on the blush ground; a disabled field doesn't fade but takes the `border` edge, the blush ground and `text-disabled` words. A disabled checkbox, radio or switch fades its box and turns its label `text-disabled`; the switch's knob fades to 0.6.
- **Fields and their parts:** `.vc-field` stacks a `.vc-label` (0.875 rem 600, with a `__required` mark and a `__hint`), the control and a `.vc-help` (0.8125 rem in `text-muted`; `--error` in the danger words, `--success` in the success words), 8 px apart. `.vc-fieldset` stacks fields 12 px apart under a legend at 0.875 rem 600. `.vc-input-group` sets a 1.1 rem icon in `text-subtle` inside a field's start, a 28 px icon button inside its end, or an `__addon` of words beside it. `.vc-select` is a field with the set's chevron (`--sm`, `--lg`), `.vc-textarea` one at least 6.5 rem high; `.vc-slider-field` sets a slider beside its `<output>` (tabular, 600), `.vc-progress-field` a progress bar under its label and value; `.vc-chip-group` wraps chips 8 px apart. `.vc-fieldset--inline` lays its choices in a wrapping row, 12 px × 24 px apart, its legend across the top.

### Checkboxes, radios, switches, sliders and ratings
- **Checkbox** (`.vc-checkbox`, a label holding its input): an 18 px square with a 1.5 px strong-rule edge on `surface`, its label at 0.875 rem; hover darkens the edge to `text-muted`; checked or indeterminate (`data-vc-indeterminate` sets it), it fills with ink and shows a tick or a bar in paper that fades and grows in; `aria-invalid="true"` on the input or a group around it draws the edge in the danger solid.
- **Radio** (`.vc-radio`): round, a 20 px ring with a 1.5 px strong-rule edge on `surface`; checked, the ring turns ink with an ink dot inside it and a 4 px ring of paper between them; hover and invalid as the checkbox.
- **Switch** (`.vc-switch`): a square 44 × 24 px track in the strong rule with an 18 px round knob in the `knob` colour, 40 px tall with its label; hover darkens the track to `text-muted`; on, the track fills with ink (`accent-hover` on hover) and the knob moves to the far side in paper; invalid, the track is the danger solid.
- **Slider** (`input.vc-slider`): 40 px tall, a 6 px track in `track` filled with ink up to the middle of a square 14 × 24 px ink thumb; hover deepens the fill to `accent-hover`; focus rings the thumb (2 px of the page's ground, then 2 px of `focus`); disabled, it fades to 45 %. `vici.js` sets `--vc-slider-value` (0 to 1) as it moves and writes its value into each `<output>` whose `for` names it, as money with `data-vc-currency` on the output (The script).
- **Rating** (`.vc-rating`, a fieldset of radios and labels, or `__cell`s with `--readonly`): 24 px cells (`--sm` 16 px), each an 18 px square with a 1.5 px strong-rule edge, filled in the `rating` colour up to the value; while the pointer is over the cells, they fill up to the one under it.

### Navigation
- **Band / header:** the 60 px merlot band with the brand, the sections or the run's steps, and the actions (language, How it works, theme). `.vc-header` is the band at a page's top, sticky above the page (z-index 200), and on a page with one a table's head sticks at its foot; its row, `.vc-header__inner`, keeps its content within `--vc-header-max` (the wide container, 1400 px, unless set; a `vc-screen` sets the whole window), the row itself that plus a gutter on each side, and wraps onto a second row when its content doesn't fit, as at large text sizes. `.vc-band` is the bare strip, not sticky, its row unwrapped. The current section (`aria-current="page"` or `"true"` on its link; another value draws nothing) or step (`.vc-step--current` with `aria-current="step"`) takes the band's full words and the 3 px rose marker along the band's bottom edge; the others are muted. Below 768 px, with the script, the header's navigation folds behind its menu button (`.vc-header__toggle`), which the script opens and closes, and opens as a merlot panel under the band, its links 40 px high, the current one underlined in the 3 px rose marker (Without the script, under Using Vici).
- **Side navigation** (`.vc-sidenav`, a `__title` over lists of links, with `<details>` for a group) **and the guide's rail:** rows of 40 px between hairlines, their words in `text-muted` and in ink on the blush ground on hover; the page on show (`aria-current="page"` on its link) and the chapter on show (`aria-current="step"` on the rail's button, with `.vc-step--current` on its row, both set by `vici.js`) carry the highlighter across their row.
- **Tabs:** a `.vc-tabs__list` of `[role="tab"]` buttons over their panels; the selected tab (`aria-selected="true"`) in ink with the 3 px marker under it, the others in `text-muted`; `.vc-tabs--capsule` sets them as square cells, the selected one filled with ink. The list stands on a 1 px rule and scrolls sideways, without a scrollbar, when its tabs don't fit; a tab is 40 px high and takes the blush ground and the ink on hover.
- **Pagination:** square cells, `.vc-pagination__page` for each page and `.vc-pagination__step` for Back and Next, 40 px (32 px below 480 px); the current page (`aria-current="page"`) fills with ink, and a step that can't be taken (`aria-disabled="true"`) fades to 0.4.
- **Stepper** (`.vc-stepper` of `.vc-step`s, in a row or `--vertical`): off the band, each step is a 32 px square marker (`__marker`) with its number, a label (`__label`, 0.875 rem 500, `text-muted`) and an optional hint (`__hint`, 0.8125 rem, `text-subtle`), the steps joined by a 2 px rail in the rule's colour. A done step (`.vc-step--done`) fills its marker with ink and shows a tick, its rail ink; the current one (`.vc-step--current`) has the highlighter inside an ink edge and its label in ink at 600; a step's rail fills with ink towards the next step as far as `--vc-step-fill` (0 to 1) on the step says: how far the agent's work on that step has got, never a countdown, since nothing moves on to the next step by itself (`autoAdvanceProblems()` in `scripts/lib/advance.mjs`, under Checks). A step may be a `__button`. On the band the stepper is the run's tracker instead (above).
- **Breadcrumb** (`.vc-breadcrumb`, a `nav` around an `ol`): 0.875 rem, its links in `text-muted`, in ink and underlined on hover, a chevron in `text-subtle` between items; the current page (`aria-current="page"`) in ink at 600.
- **Carousel** (`[data-vc-carousel]` around a `.vc-carousel__track` of `__slide`s, `__controls` holding buttons with `data-vc-prev` and `data-vc-next`, and `__dots`): the track scrolls sideways a slide at a time, 16 px between slides, each `--vc-carousel-slide` wide (100 %); the script writes a 40 px button into `__dots` for each slide, drawn as a 24 px bar in the strong rule that turns ink and doubles in height on the slide on show.
- **Footer** (`.vc-footer`): a 1 px rule above, the page's ground, 0.875 rem words in `text-muted` and links that turn to ink and underline on hover; `__grid` sets its columns, each under a `__title` at 600 over a 1 px ink rule; `__bottom` is the last row, at 0.8125 rem with a hairline above it. `.vc-footer--brand` is on the band's merlot, a night island.

### Tables
- Rows of 12 px × 16 px between hairlines, 0.875 rem at 400; the header in muted 0.8125 rem 600 words over an ink rule, in sentence case, 8 px top and bottom, sticky on the paper at the band's foot (Layout, Sticky heads); a `tfoot` under an ink rule; hover the blush ground. A number cell (`.vc-num`, or `data-type="number"`) is right-aligned, tabular and unwrapped.
- **Selection:** a row is selected by `aria-selected="true"` on its `tr`, or by the checked checkbox in its first cell, and sits on `surface-selected`; with `data-vc-select` the script wires the select-all checkbox the page writes in the head's first cell, and adds the row count and its words.
- **The point:** an exhibit's point row is `tr.is-point`, under the highlighter.
- **Variants:** `.vc-table--striped`, `.vc-table--compact`; `.vc-table-wrap` scrolls a wide table sideways, `.vc-table-wrap--scroll` also downwards to `--vc-table-height` (24 rem), its head sticking to the wrapper's top. On a phone a table scrolls in its wrapper.
- **Toolbar** (`.vc-table-toolbar`): a row on the blush ground at 0.875 rem, 8 px × 12 px inside, with the count of selected rows in an element with `data-vc-count` and the actions on them; the table's `data-vc-select` names it, and the script hides it while no row is selected (The script).

### Tags and badges
- **Tags:** square, 24 px minimum, 0.8125 rem semibold (600), padding 0.15 em 0.5 rem; neutral by default (`neutral-bg`, its words in `neutral-text`), `.vc-tag--accent` an ink outline, for a tag that stands apart from the neutral ones without a fill, `.vc-tag--solid` ink solid for one that must stand out, the four status tints, and `.vc-tag--feature`, the AI's mark in the info colours; `--sm` and `--lg` sizes; `.vc-tag__remove` a button inside it, which removes the tag with `data-vc-dismiss`. The word carries the meaning, never the colour.
- **Badges:** square counts and dots, 20 px high, 0.8125 rem semibold (600), tabular; ink by default, `.vc-badge--neutral` in the neutral solid, `.vc-badge--soft` in the neutral tint, the four status solids (`--info`, `--success`, `--warning`, `--danger`) and `--feature` in the info solid; `--lg` 24 px, and `--dot` a 10 px square without a count; `.vc-badge-anchor` places a badge on the corner of what it counts. A badge in a `.vc-badge-anchor`, a count or a dot, stands in a 2 px ring of `--vc-badge-ring`, the page's ground unless the page sets the ground it sits on; a badge outside an anchor has none.

### Lists, avatars, accordions and code
- **Lists** (`.vc-list`): square bullets 0.34 em wide in the text colour, 0.4 em between items; `--ring` an outlined square, `--check` a tick in the success words. A plain `ul` in running text takes the same squares; a list with another class keeps the base's 1.4 em indent and 0.3 em between items, with the browser's own markers, until its CSS sets them, and a list that is a `vc-grid` or `vc-grid-12` has no indent, markers or gap between items. `.vc-list--plain` drops the bullets and the indent.
- **Avatar** (`.vc-avatar`): a square, `--vc-avatar-size` (40 px; `--xs` 24, `--sm` 32, `--lg` 56, `--xl` 80, `--2xl` 120 px), on the neutral ground with initials in its words at 600 and 36 % of its size (the one text CSS sets in capitals), or an image that fills it; `--solid` is ink with paper initials, `--more` an overflow count. `.vc-avatar-group` overlaps avatars of `--vc-avatar-group-size` (40 px), each in a 2 px ring of the page's ground (`--vc-avatar-ring`). A name stands beside an avatar.
- **Presence** (`.vc-presence`, in `.vc-avatar-wrap`): a 12 px square at the avatar's corner with a 2 px edge and a 2 px ring of the page's ground: offline the neutral edge alone, online filled in the success solid, away half filled in the warning words, busy a 2 px bar across in the danger solid.
- **Accordion** (`.vc-accordion` of `<details>`, each a `<summary>` and a `.vc-accordion__content`): rows between rules; a summary at least 40 px high, 12 px × 8 px inside, at 600, with a chevron that turns over while it is open, the blush ground on hover; the content in `text-muted`. `--boxed` sets each item in a ruled box on `surface`, 8 px apart.
- **Code block** (`.vc-code`, a `__header` over a `<pre>`): a ruled box on the sunken ground; its header a 40 px row with the file's name at 0.875 rem 600 and a copy button (`data-vc-copy`), over a rule.
- **Empty state** (`.vc-empty`): centred, up to 30 rem wide, 40 px × 24 px inside; a 56 px ruled square holding a 28 px icon in `text-muted` (`__art`), a `__title` in the serif at 1.3125 rem and a `__text` in `text-muted`; an exhibit still to be made fills a screen's body with one.
- **List group** (`.vc-list-group` of `.vc-list-item`s): a ruled box on `surface` whose rows are at least 40 px high, 12 px × 16 px inside, between hairlines, each with a 1.15 rem icon in `text-subtle`.

### Divider
- `.vc-divider`: a 1 px `border` rule, 24 px above and below (`--vertical` stands upright between items); a labelled divider carries its label between two rules in 0.8125 rem semibold `text-subtle`, in sentence case.

### Tooltip
- A square label in ink (`surface-inverse`, its words in `text-inverse` at 0.8125 rem 500), up to 16 rem wide, the `.vc-tooltip` a direct child of a `.vc-tooltip-anchor` beside the control it names, above it (below with `.vc-tooltip--bottom`), 8 px away. It opens at once on keyboard focus and after a moment on hover, so passing the pointer over a row of buttons does not flash their labels: 100 ms with `vici.js`, which lifts it into the top layer where the browser has popovers and places it 10 px from the control, flipped and kept in the window; 120 ms with the stylesheet alone. With the script it stays open while the pointer moves onto it, closes 150 ms after the pointer leaves, and closes at once on Escape or when the control is used. The control keeps its own name: the tooltip only adds, as hover can't be seen on a projector or a touch screen.

### Callouts
- No box: a 2 px rule above, a 1 px `border` rule below, an icon in a narrow cell, a serif title at 1.125 rem. The rule is ink without a tone; tip `success-solid`, note `info-solid`, caution `warning-text` (the warning solid is too pale for a rule), AI `info-solid` with the sparkle.

### Alerts, toasts and progress
- **Alert** (`.vc-alert`): a box ruled 1 px in its status's colour on the page's own ground, 12 px × 16 px inside, at 0.875 rem and 1.5: a 20 px icon in that colour, a `__body` with a `__title` at 600, `__actions` 12 px below, and a 28 px dismiss button, which closes the alert with `data-vc-dismiss`. The colour is the info solid unless a variant names another: `--success` and `--danger` their solid, `--warning` its words, `--neutral` the neutral solid, `--feature` the info solid. `--banner` keeps only the rule below and runs to the page's gutters.
- **Toast** (`.vc-toast`, made by `Vici.toast()`): a ruled box on the raised surface with the Float shadow, at 0.875 rem: a 20 px icon in its tone's colour, a title at 600, a message in `text-muted` and a 28 px close button. Toasts stack in a region (`.vc-toast-region`, which the script makes) fixed 16 px from the window's bottom right, 24 rem wide, and across the window below 640 px; the newest stands on top. The script writes each as an icon for its tone (`info`, `success`, `warning`, `error` for danger, `sparkle` for feature), a `.vc-toast__body` holding a `p.vc-toast__title` and a plain `p` for the message, and a small icon button (`.vc-icon-button--sm`) that closes it.
- **Progress bar** (`.vc-progress` holding a `__bar`): a 10 px track (`--sm` 6, `--lg` 14 px) in `track`, filled in ink as far as `--value` (0 to 100) says, or in the success solid, the warning words or the danger solid; `--indeterminate` moves a band along the track, and under reduced motion shows a still striped track at 0.6.
- **Spinner** (`.vc-spinner`): a round ring of `--vc-spinner-size` (24 px; `--sm` 16, `--lg` 40, `--xl` 64 px, and 1 em in a busy button), its track the spinner's colour at 18 % and a turning arc in full, the stroke 12 % of its size and at least 2 px; the colour is `accent-text`, the button's words inside a button.
- **Skeleton** (`.vc-skeleton`): a flat block on the sunken ground, one line high (0.9 em; `--title` 1.5 em high and 60 % wide, `--block` 16:9), that pulses; in `.vc-skeleton-lines` the last line is 72 % wide.

### Dialogs, menus and popovers
- **Dialog** (`dialog.vc-dialog`): `--vc-dialog-width` wide (34 rem; `--sm` 25, `--lg` 50 rem) and at most the window less 2 rem, at most 85 % of the window's height and 52 rem; a 1 px rule round the raised surface with the Overlay shadow; a `__header` with its `__title` in the serif at 1.5625 rem and a 32 px close button, a `__body` in `text-muted`, and a `__footer` of actions with a rule above it. A modal dialog has the backdrop (Elevation & Depth).
- **Drawer** (`dialog.vc-dialog.vc-dialog--drawer`): stands at the window's right edge, the window's height and `--vc-drawer-width` wide (26 rem), with a rule on its inner side, and slides in from that edge.
- **Menu** (`.vc-menu` with `popover`, opened by a button whose `popovertarget` names it): a ruled box on the raised surface with the Float shadow, 12 to 22 rem wide, 4 px inside; its `__item`s are 40 px rows at 0.875 rem with a 1.1 rem icon in `text-muted` and a shortcut (`kbd`) in `text-subtle`; the hovered or focused item sits on the blush ground, the focused one inside a 2 px focus ring; a checked item (`aria-checked="true"`, on `menuitemcheckbox` and `menuitemradio`) shows a tick; `--danger` items are in the danger words; a `__label` heads a group at 0.8125 rem 600 in `text-muted`, and a `__divider` is a hairline; a disabled item fades to 45 %.
- **Popover** (`.vc-popover` with `popover`): the menu's box, 16 px inside, at 0.875 rem, holding anything.

### Charts, legends, sparklines and counts
- **Chart** (`figure.vc-chart`): a `__title` at 1 rem 600 and a `__subtitle` in `text-muted`, the chart's SVG in the text face inside `__plot`, which scrolls sideways where the chart is drawn wider than its column, `__axis` labels at 0.8125 rem and a `__source` at 0.8125 rem in `text-subtle`. Inside an exhibit, the exhibit's caption and source line take the place of the title and the source.
- **Legend** (`.vc-legend`): a row of 12 px squares, each in its series' colour (`--vc-series`: the six series in order, the rest's grey from the seventh), with its words at 0.875 rem in `text-muted`.
- **Sparkline** (`svg.vc-sparkline`): a 2 px line in `--vc-series` (the rest's grey unless set), the area under it in the same colour at 12 %, and the last reading a `__marker` in the point colour with a 1.5 px edge of the surface.
- **Count** (`.vc-count`): a number that opens what it counts, a button set like the words around it, at 600 and underlined, on the blush ground while hovered.

### The Exhibit (signature)
- **Claim** (`.vc-claim` on the `h1`): the action title in the serif, up to 30ch; `<mark>` around its figure.
- **Key figures** (`.vc-figures` of `.vc-stat`): `.vc-stat__label`, the `.vc-stat__value` in serif numerals with its `.vc-stat__unit` (`.vc-stat__unit--before` for a unit in front, such as "up to"), and the qualifier `.vc-stat__note`; `.vc-stat__also` says what a partial figure leaves out, `.vc-stat__delta` its change, `--up` when the change is good and `--down` when it is bad, whichever way the number moved. A figure a decision moved may show its old value in front of the new one: the page's script writes it, once a value has moved, in an `<s class="vc-stat__was">` at the start of the value, the stylesheet draws it struck through with an arrow after it, and `Vici.figure()` keeps it and draws the highlighter on the new value. `data-vc-kpi="<name>"` marks a key figure and names it: the guide's how chapter explains it in the row whose `<th>` reads that name, and `data-vc-kpi-<lang>`, such as `data-vc-kpi-de`, names it in a guide of that language, the dialog's `lang` or, for a page's one guide, `<html lang>`: a German page whose figures carry `data-vc-kpi-de` names its rows by the German names. A key figure that opens what it counts is a `button.vc-stat`: its value underlines on hover, and its focus ring stands 4 px out.
- **Exhibit** (`figure.vc-exhibit`): a direct-child `figcaption` starting with its number in `.vc-exhibit__no` ("Exhibit 4.1", the first exhibit of the run's step 4; numbers are written by hand) over a 1 px ink rule, the figure, and `.vc-exhibit__source` under it. It prints with its colours (`print-color-adjust: exact`).
- **Bars** (`.vc-bars`): rows (`.vc-bars__row`) of a `.vc-bars__label` with an optional note, a `<small>` inside the label (0.875 rem), a 28 px `.vc-bars__track` holding a `.vc-bars__bar` whose length is `--value` (0 to 100) on the row, and the `.vc-bars__value` in the serif at 1.125 rem; grey bars, the point's row `.is-point` with its bar and value in `data-point` / `point`; `--vc-bars-ticks` counts the axis's intervals (3 unless set), so the track draws one hairline more and `.vc-bars__axis` holds one number more (0.875 rem, tabular), each centred on its hairline.
- **Sequence** (`.vc-timeline` inside `figure.vc-exhibit`): the steps of a run in order, each an `li` with a square on a 2 px rail and its `.vc-timeline__date`, `__title` and `__text`; the step that is the point (`.is-point`) has its square filled and its time set in the point colour, as the point's bar has. Outside an exhibit the timeline marks progress instead: `.vc-timeline__item--done` steps ink, the `--current` step's square rose.
- **Your turn** (`.vc-turn`, `role="region"`, named "Your turn"): an ink rule above, the blush ground (`bg-subtle`), a serif `.vc-turn__title` at 1.3125 rem, the ask in `.vc-turn__text` (`text-muted`, up to 75 characters), the one primary action and its alternatives as secondary buttons.

### The highlighter (signature)
A hard-edged band from 40 % to 88 % of the height of the marked text's own box behind `mark` or `.vc-mark`, drawn as a background gradient (an approved exception: the only gradient that colours words; no soft gradients or glows). It replaces the browser's own mark colour, so no yellow shows round it, and reaches 0.08 em past its words on each side. It prints, and under forced colours it becomes a Mark background. When a decision changes a figure, `Vici.figure()` draws it left to right in 400 ms on the enter easing; under reduced motion it is simply there.

### How it works guide
A `<dialog class="vc-dialog vc-guide" data-vc-guide>`, 64 rem wide and `min(85vh, 46rem)` high, the last element of the page's `<main>` (or right after it), and before the byline, which is all the guide check asks of its place. Its header is the merlot band at 60 px with the title at 1.3125 rem; `.vc-guide__chapters` holds one `section.vc-guide__chapter` per chapter, each with `data-vc-chapter` (`what`, `how`, `present` and the like), `data-vc-nav` (its name in the rail) and an `h3`, the heading the stylesheet sets as a chapter's; the footer holds the `.vc-guide__count`, Back (`data-vc-guide-back`) and Next (`data-vc-guide-next`). The script builds the 15 rem rail of chapters as 40 px rows between hairlines, the chapter on show under the highlighter and `aria-current="step"`, and shows one chapter at a time, up to 46 rem wide. A chapter's heading is its first `h2` or `h3`, which the script makes focusable (`tabindex="-1"`); its name in the rail is its `data-vc-nav`, else its heading's words, else its number. Back is disabled on the first chapter; Next on the last reads "Start", its words in place of its icon, and closes the guide with the value "done". Each change of chapter scrolls the chapters to their top and brings its rail button into view, and fires `vc:guidechange`, as the opening does. A guide without chapters never opens; opening a guide that is open only moves it to the chapter and the focus to Next; each opening starts without the value its last close left, so Escape reports "". The guide's own words come from three attributes: `data-vc-guide-count` ("{n} of {total}") and `data-vc-guide-rail` (the rail's name, "Chapters") on the dialog, and `data-vc-guide-done` ("Start") on the Next button. Focus goes to Next when it opens, to a chapter's heading when the chapter changes, and back to the button that opened it when it closes. At 600 px and below it fills the screen. A chapter's `.vc-guide__lead` is at the lg size in the ink, up to 40 rem wide; the presenting `ol.vc-guide__path` numbers its steps in 28 px ruled squares, each step's words and its `.vc-guide__say` in one column and its `.vc-guide__time` beside them in muted tabular figures (under them on a phone).

A guide with `data-vc-guide-auto` as well opens by itself once per browser tab, remembered in session storage under `vc-guide:` + the page's path + `#` + the dialog's id, with the value "1"; a reload doesn't reopen it, and where the browser blocks storage it opens on every load. For such a guide, `?guide=0` or `?guide=off` in the address keeps it closed; `?guide=present`, any chapter's `data-vc-chapter`, or its number from 1, opens it at that chapter (a number past the last opens the last, an unknown name the first), and any `?guide=` with a value leaves storage alone; an empty `?guide=` counts as none. A button with `data-vc-guide-open="<dialog id>"` opens it, with `data-vc-guide-chapter` at a chapter.

**What the guide check holds it to** (`guideProblems()` and `keyFigureProblems()` in `scripts/lib/guide.mjs`, which the vici skill's `check-page.mjs` runs on every prototype): the dialog carries `data-vc-guide`, `data-vc-guide-auto` and an id, and its title is the `h2` whose id the dialog's `aria-labelledby` names, reading "How the prototype works", "How the demo works", "How the challenge works" or "How the showcase works", or in German "So funktioniert der Prototyp", "die Demo", "die Challenge" or "der Showcase" (a page with a guide per language writes each title in its guide's `lang`); no `vc-eyebrow`, a kicker over a heading, inside it; 3 to 8 chapters, each with its `data-vc-chapter`, the first `what`, the second `how`, the last `present`; in each chapter a rail name (`data-vc-nav`) of at most five words, one `h3` of at most 60 characters, one `p` with the class `vc-guide__lead` of one or two sentences and at most 40 words, and at most one figure, table or list, a list of at most five items; a presenting chapter whose `ol.vc-guide__path` has 3 to 7 steps, each with its time in minutes in a `<span class="vc-guide__time">` ("2 min") and the sentence to say in quotation marks, written as the characters “…”, "…" or „…“; the footer's Back, Next and count (`<span class="vc-guide__count">`), the time's and the count's class attributes written exactly so; a header button with visible words that opens it; and its markup before the page's byline (a report's own byline doesn't count). Every key figure on the screen (`[data-vc-kpi]`) has a row in the how chapter's table: a `<tr>` whose `<th>` reads the figure's `data-vc-kpi` value (in a second language's guide its `data-vc-kpi-<lang>`), with at least two `<td>`, what it measures and its value; a figure that covers part of the data on purpose (`data-vc-part`) says under its value, in `.vc-stat__also`, what lies outside it. A prototype runs live, calling a model, or as a replay or a simulation that calls none, which its band says in words of the page's own, such as SIMULATION, that no check reads; a key figure whose name holds "cost" or "Kosten" and whose words say it is estimated, simulated or a replay (geschätzt, simuliert, Wiedergabe) says what a live run would cost ("live run", "Live-Lauf") and that this run costs nothing ("€0", "costs nothing", "free", "kostet nichts" or "kostenlos"), such as "≈ €0.38 for a live run; this replay: €0". On a page with a guide per language every guide carries `data-vc-guide-auto`, which `vici.js` opens: a plain script at the end of the body, which runs before the deferred `vici.js`, takes the attribute off the other language's guide, as [How it works guide](components/guide.html#two-languages) shows.

### Byline
`.vc-byline`: "Built by" with Victor's 24 px square portrait, his name (a 40 px target) and the profile links, at 0.875 rem in muted words; at the end of a page, or in a single screen's foot (`.vc-screen__foot`).

### The prototypes' parts
Each part's markup is on its docs page, code first. `vici.js` draws none of their states but the drop zone's file rows and its `data-dragging`: the page writes `data-status`, `data-source`, `data-band`, `data-impact`, `data-likelihood`, `data-state`, `aria-current` and `aria-pressed`, and each part's check (Checks) holds the markup to what its entry below lists.

- **Framework view** (`.vc-framework`, `--vc-framework-cols` columns, 2 or 3 with `--3`): each `__area` stands under a 1 px ink rule that its state widens to 2 px and colours (`data-status`: `pressure` the danger solid, `watch` the warning words, `addressed` the success solid), and that turns into the 3 px rose marker while a card points at the area (`aria-current="true"`); its `__title` is in the serif at 1.3125 rem beside its `__letter` in a 28 px ink-edged square, its `__question` in `text-muted` at 0.875 rem, its `__items` rows (`.vc-item`, at 0.875 rem) between hairlines. What the AI wrote keeps the AI notice's quiet tint, a challenged item has a danger frame all round, and an item a card points at carries the highlighter. An area's head (`.vc-framework__head`) holds its title and, under it, its state as a tag (`__state--status`, on the state's quiet ground in its words), never as colour alone; every item shows its state with a mark (`.vc-item__mark`) and a word: entered an ink square, AI, Added, challenged, Addressed, Removed, each in its status words. An area with nothing in it holds a `__empty` note in a dashed strong rule; `--compact` (or `__area--compact`) cuts closed items to one line; a `__legend` lists the marks at 13 px in `text-muted`, each entry naming the mark it explains in `data-mark` (`entered`, `ai`, `added`, `challenged`, `addressed`). An item's `__summary` row holds its `__mark`, its words in `__text` and its state words in `__state` (`--source` for where it came from, `--status` for its state), with a `__body` under it; a `__was` shows, struck through, the value or wording a decision replaced. The check holds it to: every area a `__title`, its `data-status` `pressure`, `watch`, `addressed` or none, with a status word that has an icon in a `__state--status` in its head, and `data-source="ai"` only on an area the AI completed, with a source word in a `__state--source` in its head; every item a `__text`, a `data-source` of `entered`, `ai` or `added`, a `data-status` of `challenged`, `addressed`, `removed` or none, a `__mark`, a word for its state, a source word on an AI's or an added item and a status word on an item with a status, a challenged one naming its fault.
- **Ring** (`figure.vc-ring`): a hairline circle `--vc-ring-size` across (16 rem, at least 10 rem) in the strong rule, with six `__cell` stations, three down each side at 30°, 90° and 150° from the top, clockwise from the top right; each a 14 px square on the orbit, filled by its state (`data-status` as the framework's), with a leader to its name. A pressed or current station (`aria-pressed`, `aria-current`) has its name under the highlighter, and the centre holds the subject's name in the serif at 1.125 rem. Narrower than 33.25 rem the ring becomes a list. The stylesheet places each station by its place in the markup (`:nth-child`), so the order is the contract: the centre first, then six cells clockwise from the top, each with a name; a station's `__state` (an icon and a word, 13 px 600, in its status words) and its `__note` (13 px, `text-muted`) stand under its name. The check holds it to: one `ol.vc-ring__cells` in the ring, named by a `figcaption`, `aria-label` or `aria-labelledby`; seven `li`, the first the centre (`.vc-ring__centre`), each with a `.vc-ring__cell` holding its `.vc-ring__name`; a cell that is a button has `type="button"`; a station's `data-status` is `pressure`, `watch`, `addressed` or none, with its word and icon in `__state`.
- **Risk matrix** (`.vc-risk`, impact up and likelihood across): a 5 × 5 `__grid` of flat square cells 2 px apart, tinted by `data-band` (`low` the success ground, `medium` the warning ground, `high` the danger ground, `critical` the danger border), each with its score at 0.8125 rem; a `__marker` is a 28 px numbered square (`--sm` 24, `--lg` 36 px) with a 2 px ink edge, ink before an answer, hollow (`--residual`) after it and under the highlighter while a card points at it; the axes' words at 0.8125 rem 600 in `text-muted`, in sentence case. The page sets each cell's band from impact × likelihood, both 1 to 5: low 1 to 4, medium 5 to 9, high 10 to 15, critical 16 to 25; the grid holds the 25 cells, each pair once, each showing its `__score` (13 px in `text-muted`, `text` on a critical cell), and every marker sits in the cell of its own impact and likelihood. The `__tick` numbers on the axes are 13 px in `text-muted`; the `__key` is a list whose entries name the four bands, each an `<li>` with `data-band` (`low`, `medium`, `high` or `critical`) and its words after a square on the band's ground, and any marker size used, an `<li>` with `data-size` (`sm` or `lg`) whose ink square is drawn in proportion to the markers' sizes (11, 14 and 18 px for markers of 24, 28 and 36 px); a `__numbers` disclosure holds the table of the numbers. The check holds it to: a caption or label; 25 `__cell`s, each with `data-impact` and `data-likelihood` from 1 to 5, each pair once, its `data-band` the band of their product, `low` written too, and its score shown; a marker's own `data-impact` and `data-likelihood`, where it has them, are its cell's; every marker in a cell, named in words or by an `aria-label`; a `__key` whose entries name in words each of the four bands, by `data-band`, and every marker size used, by `data-size`; and a table of the numbers.
- **Horizon strip** (`.vc-horizon`): flat lanes on the blush ground 2 px apart, each with a `__label` at 0.8125 rem 600 and its `__span` beside it (under it below 768 px), holding the markers of what is coming, over an arrow in the strong rule that points to the future. Its markers are the risk matrix's numbered issues, each in one lane only; two to six lanes, each naming its span in words, and a lane with no issue says so. The check holds it to: a name (a `figcaption`, `aria-label` or `aria-labelledby`); the lanes in one `ol.vc-horizon__lanes`, earliest first, each naming its span in `__label` and saying in `__empty` that it holds no issue; each marker numbered, `role="img"`, with an `aria-label` that holds its number; a `.vc-risk__key` naming any marker size used; and a table of the numbers.
- **Drop zone** (`.vc-dropzone`, a hidden file input and a `__target` label): a 136 px area with a 2 px dashed strong-rule edge on the blush ground, at 0.875 rem in `text-muted`: an icon, a `__title` at 1 rem 600, a `__browse` link and a `__hint`; hover or focus turns the edge to ink, and while files are dragged over it (`data-dragging`) the edge is solid ink on the pressed ground. `__files` (a list) holds each `__file` as a ruled row on `surface`: the script writes it as a memo icon, a `__body` with the `__name` at 600 and the `__meta`, its size at 0.8125 rem, and a small remove button named by `data-vc-dropzone-remove`. The size is in MB to one decimal from 1,048,576 bytes, else in KB rounded and at least 1, its number formatted for the nearest `lang` (the units stay MB and KB). A refused file (`data-state="refused"`) sits on the danger ground, its name struck through, with its `__error` in the danger words; one with a warning (`data-state="warning"`) on the warning ground. The page writes those states, a `__notice` (an icon and what may be uploaded, in `text-muted`) and any `__error`. A disabled zone (`aria-disabled="true"`) keeps its dashed edge in the rule colour (`border`) with disabled words and the not-allowed pointer, and ignores files dropped or chosen; a drag over it still sets `data-dragging`, so its edge turns solid on the pressed ground. Without a `__files` list the script lists nothing and only fires `vc:files`, though the check asks for the list. While a zone is on the page, a file dropped anywhere else is caught and goes nowhere, so the browser never opens it; `data-dragging` stays while files are over the zone, its children included; the file input is cleared after each choice, so the same file can be chosen again; after a remove the focus moves to the next file's remove button, else the previous file's, else the list itself. The check holds it to: `data-vc-dropzone` on the zone; one file input, `.vc-dropzone__input`, with the kinds of file in `accept`, in the tab order and hidden visually only; the `__target` a `<label for>` that input, with words; a `__notice`; a `ul.vc-dropzone__files` with `aria-live="polite"`; each file row named (`__name`), with a `<button type="button">` whose name says which file it removes, and a `data-state` of `refused` or `warning` only with its `__error`.
- **Live-run dialog** (`dialog.vc-dialog.vc-live`, 38 rem wide): the dialog before a run with a model, its parts 16 px apart: the key, its current state with the key masked in the mono face, an `__advanced` disclosure, the `__estimate` between two rules, the AI notice and the start button; in a window 880 px high or lower it may take 94 % of the height and tightens its spacing. Its parts come in a fixed order: the key (`.vc-live__key`, around a `__key-row` of the field and its show button), the setting (`__setting`, a segmented control), research (`.vc-live__research`) and Advanced where a prototype has them, the budget cap (`__cap`, a slider whose value is set, as `__value` is, at weight 600 in tabular figures), the acknowledgement (`__ack`, unticked in the markup), the estimate and the start button (`.vc-live__start`), disabled until the page's script enables it. Before the start, a `__warning` lists in a `<ul>` the items the page's script found in what the person entered that are usually private. The key is the person's own key to the model's service, which the page keeps in memory for the session; the acknowledgement is the person's tick that they understand what the run sends and costs. The check holds it to: a `<dialog>` named by `aria-labelledby` or `aria-label`, in no `<form>` and holding none; one each of the key, the setting, the cap, the acknowledgement, the estimate and the start, in that order, research and Advanced after the setting and before the cap; in the key part one password field with an id, `autocomplete="off"`, `spellcheck="false"`, `data-1p-ignore`, `data-lpignore="true"`, a `<label for>` and `aria-describedby` pointing to a note on where the key stays, a show button with `aria-pressed` and an `aria-label`, a link to where keys come from with `rel="noopener"`, and a `<button type="button">` with words, Forget key (`.vc-live__forget`); the setting's radios sharing one name with one checked, or a select, named by a legend or `aria-label`; the cap's one range or number input with `min`, `max` and a `value` between them, a `<label for>` and an `<output>` or a live region; the acknowledgement's one checkbox, unticked, with words that name what the person promises; a warning's `<ul>`; the estimate `aria-live="polite"`; and the start a primary `<button type="button">` with words, disabled in the markup, in the dialog's footer beside the AI notice.
- **Report** (`.vc-report` of `__page`s): on screen each page is a sheet in A4 landscape's proportions (297 : 210, up to 297 mm wide), edged with a rule, light in either theme (`data-theme="light"`); `.vc-report-file` is the `<body>` of the file `Vici.report.html()` makes; its `__cover` opens with the tool's name on the merlot band, a `__title` in the serif up to 3 rem and 24 characters wide, a `__subtitle` and the facts of the run in `__meta`, with an ink rule above them; every other page opens with its claim at the 3xl step and proves it with numbered exhibits, its paragraphs at most 75 characters wide. Below 600 px a page grows with its content. It prints as a deck (The script, The printed report). The page writes `lang` and `data-theme="light"` on the `.vc-report`, and the check holds it to: the `__cover` first and at least one more page, no page inside a page; the cover's `__title` its first heading and the report's one top heading, every later page opening one level below it; a complete byline on the last page; no script, no button, input, select or textarea and no closed `details`; a fixed `__footer` naming Victor; and every image with `alt`, every `svg` with `role="img"` and a name.

### Motion
Interface transitions show state only: 70 ms (`instant`: a button's press, a table row's hover), 150 ms (`quick`), 200 ms (`base`) and 250 ms (`slow`) on `cubic-bezier(0.32, 0.08, 0.24, 1)`, entrances on `cubic-bezier(0.12, 0.76, 0.32, 1)`, exits on `cubic-bezier(0.52, 0, 0.84, 0.36)`; 540 ms (`deliberate`) is left for a prototype's own large change. On entrance a dialog fades in as it rises 16 px over a backdrop that fades in (200 ms on the standard easing, Elevation & Depth), a drawer slides in from its edge and a toast rises 12 px, each in 250 ms on the enter easing, and a menu or popover fades in from 4 px above in 200 ms; a toast leaves by fading as it drops 8 px in 200 ms on the exit easing, and a dialog, menu or popover closes at once. A skeleton pulses; the spinner turns once in 900 ms; the attention outline (`.vc-attention`), 2 px at a 3 px offset, closes in from 14 px and transparent onto the next action once, in 600 ms; an accordion opens at once at its full height while its words fade in over 200 ms on the enter easing.

Under reduced motion every transition and animation runs in 0.01 ms, once, with three exceptions: the spinner keeps turning, slowly (2.4 s a turn), as the one sign that work goes on; the attention outline is shown settled; and an indeterminate progress bar becomes a still, striped, full track at 0.6, which says "working, amount unknown" where a frozen bar would read as a value.

**The Paint Only Rule.** A transition moves paint and transform only: colour, background, border colour, text decoration colour, opacity, visibility, shadow, `translate`, `scale`, `rotate`. Never width, height, an offset (`top`, `inset`) or `all`, which lay the page out again on every frame. `check-craft` enforces it.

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
- **Do** build a single-screen prototype on `vc-screen`: exhibits side by side from 1200 px, 7:5 unless the screen sets its own split, stacked below, the page flowing below 1000 px wide or 600 px high.
- **Do** keep a screen's one filled button in the decision bar; decide rows with secondary and ghost buttons.
- **Do** take every colour from a token, white included.

### Don't:
- **Don't** build a dashboard of equal tiles, or the SaaS AI screen of dark sidebar, violet sparkle and glass cards.
- **Don't** mark two points in one exhibit, or colour a chart's categories when grey with one point says it.
- **Don't** round a box; round is for the radio (its ring and its dot), the switch knob, the spinner and the ring's orbit only.
- **Don't** put a shadow on anything that does not float above the page.
- **Don't** add a soft gradient or a glow; the highlighter is the one gradient that colours words, and the build's other gradients are hard-edged drawing (tick hairlines, a slider's fill, a stepper's rail, a half-filled presence square, a busy presence's 2 px bar, the still progress bar's stripes).
- **Don't** fill a button, a card or a panel with the highlighter or the marker.
- **Don't** use magenta, the colour of Deutsche Telekom's brand, or anything else from the corporate design of Detecon or Deutsche Telekom, Victor's employer and its parent: Vici is Victor's own.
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
- **A security policy:** a page under a Content-Security-Policy lets in its own files and images from `data:` addresses, because every icon and the select's chevron are SVG masks in `data:` URLs: the policy needs `img-src 'self' data:`, as the blank starter's has, or the icons and the chevron don't draw. `data:` goes in `img-src` only; in `script-src`, `style-src` or `default-src` the policy check fails it (Checks). The policy refuses style attributes too, so a page under one sets a knob, a bar's `--value` or any other, in its own stylesheet or from its script: `el.style.setProperty('--value', '40')`.
- **Layers:** the stylesheet puts its rules in five cascade layers, `vici.tokens`, `vici.base`, `vici.layout`, `vici.components` and `vici.utilities`, in that order, so a page's own unlayered CSS wins over Vici whatever its specificity, but where Vici marks a rule `!important`: reduced motion, `[hidden]`, the hide, theme-only and visually hidden utilities, printing a report on its own, and the gap above an alert's actions. A few parts stand outside the layers: the eight `@font-face` rules, eight of the eleven `@keyframes`, and the printed report's rules (its `@page` with the margin boxes, the `@media screen` rule that hides the copy made for print, and the `@media print` rules that show that copy alone on light paper). A page's own unlayered rule meets these by specificity and order, as two unlayered rules do; the print rules that must hold are `!important`.
- **Browsers:** the evergreen ones from 2024 on: `:has()`, `color-mix()`, subgrid, container queries, `@starting-style`, `@media (scripting)`, `<dialog>` and the Popover API. Where one is missing, the component falls back to a plainer form.
- **Names:** a class starts with `vc-`, a part adds `__` and a variant `--` (`vc-stat__value`, `vc-button--secondary`); a state is an attribute (`aria-pressed`, `aria-current`, `aria-invalid`) or `.is-point`. A semantic custom property starts with `--vc-` and is named after its role (`--vc-text-muted`), never its value; a primitive is named after its ramp and step (`--vc-merlot-950`, `--vc-space-4`). A token's path in `src/tokens/tokens.json` gives its property: `color.merlot.950` is `--vc-merlot-950`, `theme.*.text-muted` `--vc-text-muted`, `font.family.display` `--vc-font-display`, `font.size.xs` `--vc-font-size-xs`, `font.weight.semibold` `--vc-weight-semibold`, `font.leading.*` `--vc-leading-*`, `easing.enter` `--vc-ease-enter`, `duration.quick` `--vc-duration-quick`, `shadow.lg` `--vc-shadow-lg`, and `component.band.height` `--vc-band-height`. A knob is a custom property a page sets on a component, such as `--vc-grid-min` on a `vc-grid`, and `--value` (0 to 100) sets a bar's or a progress bar's length. The Reference lists them all. The prefixes `vc-` and `--vc-` are Vici's: a page names its own classes and custom properties without them, or the page check reports each as a name this Vici doesn't have. Seven classes are read but not styled, so the Reference doesn't list them: `vc-logo` and `vc-wordmark` on the inline Vertex and wordmark the build writes into a page, `vc-byline__label` on the byline's "Built by", and the live-run dialog's `vc-live__key`, `vc-live__research`, `vc-live__forget` and `vc-live__start`, which its check finds by class; the page check passes them.
- **`dist/tokens.json`:** `version`; `color`, the primitives, each ramp a map from step to hex value; `light` and `dark`, flat maps from each semantic colour's name to its hex value, `shadow-color` among them; `font` (`family`, each a list of names; `weight` and `leading`, numbers; `size` and `tracking`, strings), `space`, `radius`, `control`, `stroke`, `duration`, `easing` (each four numbers of a cubic Bézier), `z` (numbers), `breakpoint`, `container`, `shadow` (each layer's `offsetX`, `offsetY`, `blur`, `spread` and `alpha`, without its colour, which the theme's `shadow-color` gives) and `component`, each component a map from its property to its value; a size or a duration is a string with its unit.
- **Themes:** a page's theme is, in this order, the choice its reader made with the theme button, kept in local storage under `vc-theme` (not kept where the browser blocks storage); then `data-vc-theme-default="light"` or `"dark"` on `<html>`, which `vici-theme.js` reads; then the operating system's, which the stylesheet follows on its own. `vici-theme.js` writes the first two as `data-theme` on `<html>`, over one written in the markup. A button with `data-vc-theme-toggle` switches between light and dark and keeps the choice, its `aria-pressed` true while dark is on; one with `data-vc-theme-set="light"`, `"dark"` or `"system"` sets that, and "system" forgets the choice and follows the operating system (on the next load a `data-vc-theme-default` applies again). `data-theme="dark"` or `"light"` on any element makes it a theme island: what is inside takes that theme and keeps its contrast. The band (`.vc-band`, `.vc-header`, the guide's header) and `.vc-footer--brand` are always night islands, merlot in both themes; `.vc-surface-inverse` takes the night tokens inside any element with `data-theme="light"`, `<html>` included, else the light tokens inside any element with `data-theme="dark"`, else the opposite of the system's theme. On the page's own ground that is the opposite of the page; inside an island it is the island's opposite only when no `data-theme="light"` stands above a dark island (on `<html data-theme="light">` it is night inside a dark island too), and inside the band it doesn't follow the band; `.vc-when-light` and `.vc-when-dark` show their content in one of the page's themes only, whatever an island around them says. With nothing stored and no `data-vc-theme-default`, a `data-theme` the markup writes on `<html>` stays and wins over the operating system. Without `vici-theme.js`, `vici.js` applies a stored choice only where `<html>` carries no `data-theme`, so a `data-theme` in the markup then wins over the reader's choice.
- **Without the script:** the stylesheet alone draws every component and every key figure and mark; native `<details>` accordions work; a tooltip opens on hover and focus; menus and popovers open as the browser's own popovers, in the middle of the window. With scripting off, `@media (scripting: none)`, the guide's chapters stand in the page where its markup is; with scripting on and `vici.js` missing, the guide stays closed and can't open. The script is needed for dialogs, tabs, placing a menu or popover under its button and its keys, the theme toggle and theme buttons, the header's menu below 768 px (without it the sections scroll sideways in the header), keeping the band's current step in view, sorting and selecting table rows, the carousel, a slider's fill, the drop zone's file list and its `vc:files` event, keyboard access and names for scrolling wrappers, toasts, copying, pressing chips and toggle buttons, `data-vc-open`, `data-vc-close` and `data-vc-dismiss`, `Vici.figure()`, opening the guide, and printing a report on its own.

## The script

`vici.js` wires up the components it finds when the page loads, and then `window.Vici` offers these calls:

- **`Vici.init(scope?)`** sets up the components inside `scope`, an element (the whole page without it), not `scope` itself; after a script inserts markup, pass an element that holds it. Calling it again is safe, but for one thing: it sets every `[data-vc-indeterminate]` checkbox in its scope back to mixed, so pass the new markup alone. What a click starts needs no call: dialogs, the guide's button, the theme buttons, copying, dismissing, printing a report, chips, toggles and the header's menu are handled from the document.
- **`Vici.toast(text | { title, message, tone, duration, closeLabel })`** shows a toast and returns its element, or `null` with neither a title nor a message. `tone` is `info` (unknown tones too), `success`, `warning`, `danger` or `feature`; a danger toast is `role="alert"`, the others `role="status"`. A string or a number is taken as the title. It stays 5000 ms unless `duration` says otherwise; 0, a negative number, `null`, NaN, Infinity or more than 2,147,483,647 ms keeps it until it is closed; hovering or focusing it pauses it, and it leaves 2 s after both end. While a modal dialog is open it appears inside the dialog, and when the dialog closes its toasts move to the page's region. The region is made on first use with `aria-live="polite"` and `aria-relevant="additions"`, and a new region's first toast joins it 60 ms later, so the element returned is not yet in the document. `closeLabel` names its close button ("Dismiss notification" without it). When a toast leaves with the focus inside it, the focus goes back to where it was when the toast appeared, or to the body.
- **`Vici.figure(el | id, text?, { mark } )`** sets a key figure (`.vc-stat` or `[data-vc-kpi]`), its value, or any element such as a claim's figure: `text` replaces the number and keeps its unit, or, left out, marks the figure as it stands; `{ mark: false }` sets it without a mark and takes away one it had. A marked key figure carries `data-vc-changed` while it is marked, and each call draws a new `<mark>`; a claim's own `<mark>`, passed itself, takes the new words and draws again, keeping its id, without `data-vc-changed`. It returns the `<mark>` it drew, or with `{ mark: false }` the Text node it set, and `null` when no element has the id. The old value, struck through, is the page's `<s class="vc-stat__was">`, which the page writes once a value has moved (Key figures) and `Vici.figure()` keeps in front.
- **`Vici.copy(text, button?)`** copies text and resolves to true or false (the Clipboard API, or the older copy command where that is missing or refuses). The button gets `data-vc-copied="true"` or `"false"` for 1.6 s and fires `vc:copy`. A button named by `aria-label` or `data-vc-label` says how it went meanwhile: its name becomes the copy words (The words it writes), then comes back. Give it `data-vc-label`, its own name, which the script writes into `aria-label` and restores from, so a second click within the 1.6 s can't leave it named "Copied"; a button named only by its visible words announces nothing. A button with `data-vc-copy` copies on a click: `"#id"` copies that element's text, anything else the attribute's own text, a `#` naming no element included.
- **`Vici.theme.get()`** returns the theme in force, `"light"` or `"dark"`; **`Vici.theme.set(theme)`** sets `"light"` or `"dark"`, anything else the system's.
- **`Vici.guide.open(dialog | id, chapter?)`** opens a guide as a modal dialog at a chapter and puts the focus on Next: `chapter` is a `data-vc-chapter` name, a number counted from 0, or a string of digits counted from 1, as in the address, and left out the first; **`Vici.guide.show(dialog | id, chapter)`** moves a guide to a chapter and focuses its heading, on a closed guide too: there it sets the chapter on show, the rail, the count, Back and Next and fires `vc:guidechange`, though the heading can't take the focus. Both take the id without `#` and do nothing for an unknown id or a guide without chapters; `open()` also does nothing in a browser without `showModal()`.
- **`Vici.report.prepare(report | id)`** takes a `.vc-report` or its id, with or without `#`, puts a copy of it where print shows it alone and returns a function that takes it away; anything that is no report gets a function that does nothing, and one copy stands at a time, so preparing another report takes the first copy away, while preparing a report whose copy still stands returns that copy's function without copying again: take the copy away before the report changes. **`Vici.report.print(report | id)`** does that around the browser's print dialog; given anything that is no report, it prints the page as it is. A button with `data-vc-report-print="<report id>"` prints that report, and does nothing when the id names no report. **`Vici.report.html(report | id, { title })`** returns, as a string, the report as an HTML file of its own, or `""` for anything that is no report: `<html>` takes the report's `lang`, else the page's, else `en`, and `data-theme="light"`, with the footer's words on its style; its `<body>` is `.vc-report-file`; its title is `title`, else the report's `.vc-report__title`, else the page's title; its policy is `default-src 'none'; style-src 'unsafe-inline'; img-src data:`. Each picture is redrawn through a canvas as data, a JPEG at 0.86 for a `.jpg` or `.jpeg` and a PNG otherwise, at most twice its drawn width (192 px on its longer side when it isn't drawn), without `srcset`, `sizes` or `loading`; a picture it can't read becomes its alt text, or goes. Scripts, `noscript`, templates and a `picture`'s `source`s are removed; every heading moves up as far as the title does, so the title is the `h1`; links become absolute, but those within the report (`#…`), which stay as written; and the page's style rules that reach the report are kept, without web fonts or `@import` rules, with any `</style` escaped, from every stylesheet the script may read: a stylesheet from another origin, such as Vici from a CDN, and in Chromium every stylesheet of a page opened from disk, is left out without a word, so export from a page served from its own origin. The file's head also carries a charset and a viewport line.
- **`Vici.version`** names the release, "2.0.0".


**What it drives:**

- **Menus and popovers:** a `.vc-menu` or `.vc-popover` with `popover`, opened by a button whose `popovertarget` names its id. The script places it 6 px under the button, 8 px inside the window's sides at least, above the button where there is no room below, and again when the page scrolls or the window changes size, and keeps the button's `aria-expanded` in step. A menu takes the focus on its first item; ArrowDown and ArrowUp move round its items, Home and End go to the first and the last, and Tab closes it. A click on a `menuitemcheckbox` turns its `aria-checked` over and leaves the menu open; one on a `menuitemradio` checks it and unchecks the menu's other radio items, and, like one on any other item, closes the menu and gives the focus back to its button.
- **Tabs:** in a `.vc-tabs`, each `[role="tab"]` names its panel in `aria-controls`. The script selects the tab whose markup says `aria-selected="true"`, or the first: `aria-selected` on every tab, a roving `tabindex` (0 on the selected tab, -1 on the others) and `hidden` on every panel but the selected one's. A click selects a tab; ArrowRight or ArrowDown, ArrowLeft or ArrowUp, Home and End select and focus the next, the previous (both wrapping round), the first and the last. `vc:tabchange` follows each choice.
- **Sorting:** in a table with `data-vc-sortable`, a `.vc-table__sort` button in a header cell sorts the table's first `tbody` by its column, ascending first and then the other way at each click; `aria-sort` goes on its header cell and leaves the others. A cell sorts by its `data-value`, or else its text, read as a number when, without spaces (thin and narrow no-break ones too), €, $, £ and %, it is digits with points and commas after an optional minus (`-`, `−` or `–`), commas being thousands separators, so a German decimal comma needs `data-value`, which is read the same way: a point for the decimal and no grouping (`data-value="1.5"`; `"1,5"` reads as 15); other text sorts lowercased in the browser's order, with the numbers inside it by value. The column is the button's place among all of the `thead`'s `th` cells, so a sortable table has one header row and no `colspan`; with `aria-sort="ascending"` already in the markup, the first click sorts descending.
- **Selection:** `data-vc-select="#toolbar"` on a table names its toolbar. The checkbox in the `thead` checks or clears every enabled row's checkbox and shows mixed while only some are checked; the toolbar is hidden while no row is selected, and each element with `data-vc-count` in it shows how many are; a polite live region after the table, or after its wrapper, says the count in the table's words (The words it writes).
- **Carousel:** in a `[data-vc-carousel]`, the buttons with `data-vc-prev` and `data-vc-next`, and ArrowLeft and ArrowRight on the track, scroll the `.vc-carousel__track` by a slide (at once under reduced motion); the slide on show is the one not `aria-hidden` and not `inert`, and its dot carries `aria-current="true"`.
- **Theme buttons:** every `data-vc-theme-toggle` carries `aria-pressed="true"` while dark is on, and every `data-vc-theme-set` while its value is the setting (`"system"` while none is set), kept in step when the theme or the system's preference changes.
- **The header's menu:** the `.vc-header__toggle` button turns `data-open` on its `.vc-header` and its own `aria-expanded` on and off; Escape closes it and gives the focus back to the button.
- **Slider:** on load and at each input, `--vc-slider-value` on a `.vc-slider` (its value's place between `min` and `max`, 0 to 1), and its value in each `<output>` whose `for` names the slider.
- **Scrolling regions:** a `.vc-table-wrap` or `.vc-chart__plot` that scrolls gets `tabindex="0"` and, when it has no role or label of its own, `role="region"` with a name from the caption of its table or the title of its chart, in it or around it (numbered when two share one); without a caption or title it gets the `tabindex` alone. A `pre`, a screen's body or the band's steps that scroll get only the `tabindex`. An element with a `tabindex` in its markup is left alone, a name is worked out once, and each loses what the script gave it when it no longer scrolls.

**The printed report:** `Vici.report.prepare()` copies the report into a direct child of `<body>` marked `data-vc-print`, which print shows alone and the screen hides, and writes the report's words onto `<html>`'s style as CSS strings: `data-vc-footer-start` as `--vc-report-footer-start` (a line break in it starts a second line, written `\A`), `data-vc-footer-end` as `--vc-report-footer-end`, `data-vc-footer-of` as `--vc-report-footer-of` and `data-vc-notice` as `--vc-report-notice`. The page prints on A4 landscape with margins of 14 mm above, 16 mm at the sides and 18 mm below: the notice at the top centre in merlot 800, 8 pt 600; the footer at 8 pt in neutral 700, its start on the left and on the right its end, the page number, its "of" and the count. Without the attributes the top and the bottom left stay empty, and the bottom right still reads the page and the count, "1 / 3". Where the browser prints no margin boxes (Chromium before 131, and the others), the report's own `.vc-report__footer`, which the page writes into the report's markup, stands on every page as a fixed line with a 0.5 pt rule above it, without page numbers; the script marks the print copy `data-vc-margin-boxes` where the browser prints margin boxes (it answers `CSS.supports('at-rule(@bottom-left)')`, or is Chrome or Chromium 131 or later), which hides that line, so Chromium 131 to 147, which prints margin boxes without saying so, shows one footer, not two. The pages keep their colours (`print-color-adjust: exact`), each starts a sheet, a heading stays with what follows it, and tables and figures don't break across sheets.

**What it writes into the page,** beside the states named above: `vc-js` on `<html>` once it runs; `data-theme` on `<html>` from a stored choice, or from `Vici.theme.set()`, which writes or clears the stored `vc-theme`; on a `<mark>` that `Vici.figure()` makes, `data-vc-draw` while it draws (removed at the animation's end, never set under reduced motion); `data-leaving` on a toast as it leaves; `popover="manual"` on each `.vc-tooltip` where the browser has the Popover API, and `data-dismissed` on a tooltip's anchor after Escape, a use of it or a click inside it, until the pointer moves off it or the focus leaves it; inline `left` and `top` on a menu, popover or tooltip it places; `data-dragging` on a drop zone while files are over it; `data-vc-copied` on a copy button for 1.6 s; `tabindex="0"` on a scrolling region, and a role and a name on a table's or a chart's (Scrolling regions, above); `tabindex="-1"` on each guide chapter's heading, and on the parent of a removed element (a dismissed alert or tag, a drop zone's file) when no neighbour can take the focus; on the guide, `data-vc-pointer` after a press of the pointer (removed at a key press, so the heading that takes the focus shows no ring after a click) and `data-vc-last="true"` or `"false"` on Next; the rail, a `nav.vc-guide__rail` named by `data-vc-guide-rail`, holding an `ol.vc-stepper.vc-stepper--vertical` of `li.vc-step`s, each a `button.vc-step__button` with a `.vc-step__marker` and a `.vc-step__label`, beside the chapters in a `.vc-guide__body`, with `vc-step--current` on the current chapter's `li` and `aria-current="step"` on its button; and for printing, a `<div data-vc-print>` at the end of `<body>` holding the report's copy, whose ids, and every `for`, `headers`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `aria-owns` and `href="#…"` that names them, end in `-print`.

**Events:** `vc:themechange` on the document when a theme button or `Vici.theme.set()` sets the theme, not when the system's preference changes or a stored choice applies at load (`detail.theme`, the theme in force, `"light"` or `"dark"`); `vc:tabchange` on a `.vc-tabs` when a tab is chosen and once when it is set up (`detail.tab`); `vc:copy` (`detail.text`, `detail.ok`), bubbling; `vc:files` on a drop zone (`detail.files`), bubbling and cancelable, so a page that lists files itself calls `preventDefault()`; `vc:guidechange` on a guide when it opens and at each change of chapter (`detail.id`, the chapter's `data-vc-chapter` or `null`; `detail.index`, counted from 0) and `vc:guideclose` (`detail.returnValue`: `"done"` after Next on the last chapter, `"backdrop"`, a close button's `data-vc-close`, or `""` after Escape or a close button without a value), both bubbling.

**Attributes it reads:** `data-vc-open="<dialog id>"` opens that dialog as a modal one (`showModal()`, with its backdrop), and `data-vc-close`, which names no dialog, closes the dialog it sits in, its value becoming the dialog's `returnValue` ("" without one); and `data-vc-dismissable="false"` keeps a dialog open on a click outside it (which closes one only when the press and the release both land outside); `data-vc-dismiss` removes the closest `.vc-alert`, `.vc-tag` or `.vc-toast` (or the closest match of its value): a toast leaves as it does when it times out, the focus going back to where it was before the toast appeared, and an alert or a tag goes at once, the focus moving to a neighbour; `data-vc-sortable` on a table sorts by a column's `.vc-table__sort` button, by a cell's `data-value` or else its text, as numbers when it reads as one (without €, $, £ and %); `data-vc-select="<selector>"` on a table adds selection and names its toolbar; `data-vc-carousel` with `data-vc-prev` and `data-vc-next`; `data-vc-dropzone` on a drop zone; `data-vc-indeterminate` on a checkbox; `data-vc-currency` on a slider's `<output for>`, where the script writes the slider's value as money in that currency (an ISO code such as `EUR`), formatted for the `lang` of the nearest element that has one; `data-vc-keep-open` on a `.vc-menu` itself, which keeps the whole menu open whichever item is clicked and leaves each item's `aria-checked` to the page; `data-vc-kpi` on a key figure; and the guide's (How it works guide, above).

**The words it writes** come from attributes on the page, so a German page names them in German; without them it writes English: a guide's `data-vc-guide-count` ("{n} of {total}") and `data-vc-guide-rail` ("Chapters") on the dialog, and `data-vc-guide-done` ("Start") on its Next button; a copy button's `data-vc-copy-done` ("Copied") and `data-vc-copy-failed` ("Copy failed"), its name coming back from `data-vc-label`; a carousel's `data-vc-carousel-dot` ("Show slide {n} of {total}"); a selectable table's `data-vc-select-none` ("No rows selected") and `data-vc-select-status` ("{n} of {total} selected"); a drop zone's `data-vc-dropzone-remove` ("Remove {name}"), which writes each file's size in the page's language; a report's `data-vc-footer-start`, `data-vc-footer-end`, `data-vc-footer-of` and `data-vc-notice`; and a toast's `closeLabel` option.

**When something is missing:** where storage is blocked, the theme choice isn't kept and an automatic guide opens on every load; without the Popover API a tooltip stays in the page; without `ResizeObserver` or `MutationObserver` the components that measure themselves keep their first layout.

## Checks

**The repository's checks.** The named rules above name checks of Vici's own repository, `scripts/check-*.mjs` in a clone (`check-shape`, `check-craft`, `check-icons`, `check-exhibit`, `check-render` and the rest, run by `npm run check` and `npm run check:render`), which hold Vici's stylesheet, its docs pages and its starters. None of them runs on a page built with Vici: a page runs the checks below, and is looked at for the rest, such as the 13 px floor and square corners.

**The checks a page runs.** The vici skill, the skill of Vici's Claude plugin that teaches an agent to build with it, sits in a clone's `integrations/claude/skills/vici/` (written from `src/skill/`); its `scripts/check-page.mjs` runs these functions from the clone's `scripts/lib/` on a page, and the author runs it: `node <clone>/integrations/claude/skills/vici/scripts/check-page.mjs <page.html> [--vici <clone>] [--website] [--storage-allow <file>[,<file>…]]`, from the page's folder, with the clone in `--vici`, else in `VICI_DIR`, else at `../ViciDesign`. It reads the page and its own linked files without their comments, prints a line for each check (`✓`, `✗` with its problems under it, or `?` when the clone can't run it), and ends on PAGE OK with status 0; a `✗` or a `?` fails the page with status 1, and a wrong call stops it with status 2. The skill's step 7 and the script's header give its options and lines in full. Each function takes the page's HTML as a string and returns its problems as a list of strings, empty when the page passes, so a prototype's own tests can import them; three take more: `unknownNameProblems(html, css)` (`scripts/lib/migration.mjs`), with the clone's `dist/vici.css` as `css`; `storageProblems(sources, { allow })` (`scripts/lib/storage.mjs`), with `sources` a plain object from each script's path to its text (an `.html` path stands for that page's inline scripts) and `allow` the paths that may use web storage; and `recordIdProblems(screen, ids, { min })` (`scripts/lib/ids.mjs`), with `screen` the text a screen shows or its HTML (anything with a tag is read as HTML), `ids` any list of the data's ids, each found as a whole token, and an id shorter than `min` characters, 3 unless set, left out. Running them needs Node.js 18 or later and a clone of the release; the guide's browser test, `node scripts/check-guide-render.mjs <folder> <page>` in the clone, with the page's folder and its file there (or the page's address), which the author runs too, as `check-page.mjs` doesn't, also needs Playwright with Chromium.

Beside the functions, `check-page.mjs` fails a page itself: when the page links a `vici/` folder whose `dist/tokens.json` names another release than the clone; when a file the page links, or a file imports, isn't there, one in `vici/` included; and when the page has no `data-vc-guide`, unless `--website` marks it a website, which also skips the guide and storage checks. The byline, writing, guide, exhibit and count checks read attributes written in double quotes only, the others single quotes too, so a page writes its attributes in double quotes.

- `bylineProblems()` (`scripts/lib/byline.mjs`): no `p.vc-byline` that says "Built by" (or "Erstellt von"), names Victor and links his LinkedIn and his website, at the addresses in `src/brand/profile.json`, both links `rel="author"` and the website link named (`aria-label`).
- `writingProblems()` (`scripts/lib/writing.mjs`), the rules of [Writing](guidelines/writing.html): an em dash used as punctuation; a stock word from `src/docs/banned-words.json`; a list item that opens with a bold label and a colon; a heading numbered like "1 · …"; a quote escaped with a backslash in visible text; the classes `vc-eyebrow` and `vc-bg-aurora`; and words shown on hover alone, a `title` on what is no control or `role="tooltip"` on what takes no focus.
- `guideProblems()` and `keyFigureProblems()` (`scripts/lib/guide.mjs`): the rules under How it works guide. `scripts/check-guide-render.mjs` drives the guide in a browser (it opens by itself, focus and keys, `?guide=0` and `?guide=present`, a phone) and fails on any error in the browser's console.
- `aiNoticeProblems()` (`scripts/lib/ai.mjs`): a page that can start a live run with a model, its policy reaching a model's host, `api.anthropic.com`, `api.openai.com`, `generativelanguage.googleapis.com`, `api.mistral.ai`, `api.cohere.com` or `openai.azure.com` (in `connect-src`, or `default-src` when that is unset), or an element carrying `data-vc-live`, without the words "You are interacting with an AI system" (or "Sie interagieren mit einem KI-System") in its visible text, outside `script`, `style`, `template`, `pre` and `code`.
- `exhibitProblems()` (`scripts/lib/exhibit.mjs`): an exhibit (`figure.vc-exhibit`; a `.vc-exhibit` on another element fails too) without a number in its caption or a source line, or with two points.
- `countProblems()` (`scripts/lib/counts.mjs`): a count (`.vc-count`, `button.vc-stat`) that is no button with `type="button"` (or a link to a place on the page), doesn't hold its number, or doesn't name what it opens on the page by `data-vc-open`, `aria-controls` or `href="#…"`, naming an element that is there.
- `autoAdvanceProblems()` (`scripts/lib/advance.mjs`), on every page and its own scripts: anything that moves on to the next step by itself (How it works guide, Presenting step by step): a button whose words are only Play, Pause or Resume (or Abspielen, Wiedergabe, Pausieren, Fortsetzen), the pause icon, "Playing" in the bar, a countdown to the next step such as `in ${left} s`, and code or markup named for autoplay or auto-advance; a `<video>` or `<audio>` element is left out.
- `storageProblems()` (`scripts/lib/storage.mjs`): a script of the page's own that uses IndexedDB, the Cache API or cookies, or local or session storage outside the files `--storage-allow` names, the one that keeps a prototype's language choice; a prototype keeps a key, the person's inputs and its results in memory only. Two more check a run, not the page: `storedKeyProblems({ local, session, databases, caches, cookie }, { prefix })` (`scripts/lib/storage.mjs`), the keys left after a run, given `local` and `session` as lists of each storage's keys, `databases` and `caches` as lists of the names `indexedDB.databases()` and `caches.keys()` give, and `cookie` as the page's `document.cookie`: only `vc-theme` and `<prefix>.lang` may stay in local storage and keys that start `vc-guide:` in session storage, and no database, cache or cookie, with `prefix` lower-case letters and digits that start with a letter, or the function throws; and `recordIdProblems()` (`scripts/lib/ids.mjs`), the ids of the prototype's own records, such as "vendor 10003", that reach the screen in place of names, ids under `min` characters (3) left out.
- `policyProblems()` (`scripts/lib/policy.mjs`), on a page with a security policy in a `<meta>` tag: a directive for scripts or styles (`script-src`, `style-src`, or `default-src` where one is unset), or `default-src` itself, that lets in `'unsafe-inline'`, `'unsafe-eval'`, `'unsafe-hashes'`, `*`, `data:`, `blob:`, `http:` or `https:`; scripts or styles that no directive covers; a second policy tag; an inline script but a data block (`application/json`, `application/ld+json` or `text/template`); a style element or attribute; an event handler in the markup; or a `javascript:` address.
- The parts' checks, on a page that holds the part: `riskMatrixProblems()` (`scripts/lib/risk.mjs`), `horizonProblems()` (`scripts/lib/horizon.mjs`), `frameworkProblems()` (`scripts/lib/framework.mjs`), `ringProblems()` (`scripts/lib/ring.mjs`), `liveDialogProblems()` (`scripts/lib/live.mjs`), `dropzoneProblems()` (`scripts/lib/dropzone.mjs`) and `reportProblems()` (`scripts/lib/report.mjs`), each holding the contract its part states under The prototypes' parts and on its docs page.
- `legacyNameProblems()` and `unknownNameProblems()` (`scripts/lib/migration.mjs`): a name from Vici 1.x, with what replaces it, and a `vc-` class, `--vc-` custom property or sprite id this Vici doesn't have, in the page's markup, styles and scripts, the page's own included (Names, under Using Vici); a name a script puts together while it runs isn't seen.

**The repository's own checks** hold the system to this file; how each works is in `scripts/` and the chains in `package.json`. `npm run check` runs those that read the sources and the built files, `npm run check:render` those that render the pages in Chromium, and `node scripts/build.mjs --check`, the second step of `npm run check`, fails when a generated file, the colours in this file's front matter or its Reference differ from what the sources make. `check-tokens`, the first step, measures the contrast a page relies on, in both themes. At 7:1: `text` on `bg`, `bg-subtle`, `surface`, `surface-raised`, `surface-hover`, `surface-selected` and `highlight`, and `on-band` on `band` and `band-hover`. At 4.5:1: `text-muted` on `bg`, `bg-subtle`, `surface`, `surface-raised` and `surface-hover`; `text-subtle` on `bg`, `surface` and `surface-raised`; `text-link` on `bg`, `bg-subtle`, `surface` and `surface-raised`; `text-link-hover` on `bg` and `surface`; `text-inverse` on `surface-inverse`; `on-accent` on `accent`, `accent-hover` and `accent-pressed`; `on-band-muted` on `band` and `band-hover`; `point` on `bg`, `bg-subtle`, `surface` and `highlight`; `accent-text` on `bg`, `surface` and `surface-raised`; `chart-axis` on `bg` and `surface`; and for each of info, success, warning, danger and neutral, its `-text` on its `-bg`, `bg` and `surface`, and its `-on-solid` on its `-solid`. At 3:1: `marker` on `band`; `data-point`, `data-rest`, `accent` and `rating` on `bg` and `surface`; `border-strong` on `bg`, `surface` and `surface-raised`; `focus` on `bg`, `bg-subtle`, `surface` and `surface-raised`; `knob` on `border-strong`; `platform-mark` on `bg`, `bg-subtle`, `surface`, `surface-raised` and `surface-hover`; `data-1` to `data-6` on `surface` and `bg`; and `seq-7` on `seq-1`. Disabled words are left out, as WCAG allows. No pair is measured on `bg-sunken` or `surface-pressed`; the rule `border` and the hairline `border-subtle` (1.61:1 and 1.33:1 on the light paper) separate rather than mark, so an edge a reader must find, such as a field's, is `border-strong`. The tokens are written in `src/tokens/tokens.json` (the ramps by `scripts/palette.mjs`), and `node scripts/build.mjs` makes `dist/` and the generated pages from them.

The front matter at the top of this file follows the DESIGN.md format that Impeccable's documenter writes and its tools read: 28 of the light theme's colours, each named after its semantic token, which the build checks against the tokens (it checks nothing else in the front matter); the type styles, `code-inline` and `code-block` among them; spacing and radius; and the components as `backgroundColor`, `textColor`, `typography`, `rounded`, `padding` and `height`, `{colors.accent}` naming a colour above. The components there are `button-primary`, `-secondary` and `-ghost` (`.vc-button` and its variants) with `button-primary-hover` and `button-secondary-hover`, `input` (`.vc-input`), `chip` and `chip-selected` (`.vc-chip`, pressed or selected), `band` (`.vc-header` and `.vc-band`), `claim` (`.vc-claim`), `key-figure` (`.vc-stat__value`), `exhibit-caption` (`.vc-exhibit > figcaption`), `exhibit-source` (`.vc-exhibit__source`), `bar-rest` and `bar-point` (`.vc-bars__bar`, and the point's row `.is-point`), `turn-bar` (`.vc-turn`) and `tag` (`.vc-tag`). The format has no key for an edge, so a tool that reads only the front matter can't tell `button-secondary` from `button-ghost`, or see the edges of `input` and `chip`; Components gives them.

## Reference

<!-- Written by scripts/build.mjs from what it builds out of src/tokens, src/css, src/docs and src/icons; change those sources, not this section. -->

What Vici ships, name by name, as the build writes it from the files a page links: every custom property, the knobs a page sets, every block with its parts, variants and states and the docs page that shows its markup, every breakpoint, and the 86 icons. The sections above say what each is for.

### Colours by theme

The 91 custom properties each theme sets, from `dist/vici-tokens.css`: the light theme on `:root` and `[data-theme='light']`; night when the system prefers dark and the page doesn't name light, and on `[data-theme='dark']`; the night values are also always those of the band (`.vc-band`, `.vc-header`), the brand footer and the guide's header, and `.vc-surface-inverse` takes one set or the other (Using Vici, Themes). Each value is resolved to its colour, with the primitive it reads in brackets.

| Property | Light | Night |
| --- | --- | --- |
| `--vc-bg` | `#ffffff` (`--vc-neutral-0`) | `#13060b` (`--vc-night-1`) |
| `--vc-bg-subtle` | `#faf5f5` (`--vc-neutral-50`) | `#250010` (`--vc-night-2`) |
| `--vc-bg-sunken` | `#f3eceb` (`--vc-neutral-100`) | `#090103` (`--vc-night-0`) |
| `--vc-surface` | `#ffffff` (`--vc-neutral-0`) | `#13060b` (`--vc-night-1`) |
| `--vc-surface-raised` | `#ffffff` (`--vc-neutral-0`) | `#2d0617` (`--vc-night-3`) |
| `--vc-surface-hover` | `#faf5f5` (`--vc-neutral-50`) | `#350f1f` (`--vc-night-4`) |
| `--vc-surface-pressed` | `#f3eceb` (`--vc-neutral-100`) | `#3f1927` (`--vc-night-5`) |
| `--vc-surface-selected` | `#f3cfc9` (`--vc-merlot-200`) | `#622b31` (`--vc-night-highlight`) |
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
| `--vc-highlight` | `#f3cfc9` (`--vc-merlot-200`) | `#622b31` (`--vc-night-highlight`) |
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
| `--vc-night-highlight` | `#622b31` |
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

Every class `dist/vici.css` styles, 151 blocks with their parts (`__`) and variants (`--`), the states written onto them (attributes, `.is-` classes and the states of controls, on the block, on a part or variant, or on an element in it), and a section of the docs that shows its markup. One class is left out: `.vc-js`, which `vici.js` sets on `<html>` while it runs, so its rules apply only with the script.

| Block | Parts | Variants | States | Shown on |
| --- | --- | --- | --- | --- |
| `.vc-accordion` | `__content` | `--boxed` | `details[open]` | [Content](components/content.html#accordion) |
| `.vc-alert` | `__actions`, `__body`, `__title` | `--banner`, `--danger`, `--feature`, `--neutral`, `--success`, `--warning` | — | [Feedback](components/feedback.html#alert) |
| `.vc-align-center` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-align-end` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-attention` | — | — | — | [Actions](components/actions.html#attention) |
| `.vc-avatar` | — | `--2xl`, `--lg`, `--more`, `--sm`, `--solid`, `--xl`, `--xs` | — | [Content](components/content.html#avatar) |
| `.vc-avatar-group` | — | — | — | [Content](components/content.html#avatar-group) |
| `.vc-avatar-wrap` | — | — | — | [Content](components/content.html#avatar) |
| `.vc-badge` | — | `--danger`, `--dot`, `--feature`, `--info`, `--lg`, `--neutral`, `--soft`, `--success`, `--warning` | — | [Content](components/content.html#badge) |
| `.vc-badge-anchor` | — | — | — | [Content](components/content.html#badge) |
| `.vc-balance` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-band` | — | — | — | [Navigation](components/navigation.html#band) |
| `.vc-bars` | `__axis`, `__bar`, `__label`, `__row`, `__track`, `__value` | — | `__row.is-point` | [Exhibits](components/exhibits.html#bars) |
| `.vc-border` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-breadcrumb` | — | — | `[aria-current='page']` | [Navigation](components/navigation.html#breadcrumb) |
| `.vc-button` | `__check` | `--block`, `--danger`, `--ghost`, `--lg`, `--outline`, `--secondary`, `--sm`, `--toggle` | `:disabled`, `[aria-busy='true']`, `[aria-disabled='true']`, `[aria-pressed='true']` | [Actions](components/actions.html#button) |
| `.vc-button-group` | — | — | — | [Actions](components/actions.html#full-width-and-groups) |
| `.vc-byline` | `__icon`, `__links`, `__name`, `__person` | — | — | [Byline and profile links](brand/profile-links.html#byline) |
| `.vc-callout` | `__body`, `__cell`, `__title` | `--ai`, `--caution`, `--note`, `--tip` | — | [Feedback](components/feedback.html#callout) |
| `.vc-caption` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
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
| `.vc-display` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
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
| `.vc-h1` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-h2` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-h3` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-h4` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-h5` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-h6` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-header` | `__actions`, `__brand`, `__inner`, `__nav`, `__toggle` | — | `[data-open]`, `a[aria-current='page']`, `a[aria-current='true']`, `a[aria-current]` | [Navigation](components/navigation.html#band) |
| `.vc-help` | — | `--error`, `--success` | — | [Forms](components/forms.html#field) |
| `.vc-hide` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-hide-desktop` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-hide-mobile` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-horizon` | `__empty`, `__label`, `__lane`, `__lanes`, `__markers`, `__span` | — | — | [Data display](components/data.html#horizon) |
| `.vc-icon` | — | `--lg`, `--sm`, `--xl`, `--xs`, and `--<name>` for each icon below | — | [Iconography](guidelines/icons.html#the-set) |
| `.vc-icon-button` | — | `--floating`, `--lg`, `--outline`, `--sm`, `--soft`, `--solid` | `:disabled`, `[aria-disabled='true']` | [Actions](components/actions.html#icon-button) |
| `.vc-input` | — | `--lg`, `--sm` | `:disabled`, `:read-only`, `[aria-invalid='true']`, `[list]` | [Forms](components/forms.html#field) |
| `.vc-input-group` | `__addon` | — | — | [Forms](components/forms.html#field) |
| `.vc-item` | `__body`, `__mark`, `__state`, `__states`, `__summary`, `__text`, `__was` | `__state--source`, `__state--status` | `[aria-current='true']`, `[data-source='added']`, `[data-source='ai']`, `[data-status='addressed']`, `[data-status='challenged']`, `[data-status='removed']`, `__mark:empty` | [Framework view](components/framework.html#areas) |
| `.vc-label` | `__hint`, `__required` | — | — | [Forms](components/forms.html#field) |
| `.vc-lead` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-legend` | — | — | `li[data-vc-provisional]` | [Data display](components/data.html#legend) |
| `.vc-link` | — | `--quiet` | — | [Actions](components/actions.html#link) |
| `.vc-list` | — | `--check`, `--plain`, `--ring` | — | [Content](components/content.html#list) |
| `.vc-list-group` | — | — | — | [Content](components/content.html#list-group) |
| `.vc-list-item` | `__text` | — | — | [Content](components/content.html#list-group) |
| `.vc-live` | `__ack`, `__advanced`, `__body`, `__cap`, `__current`, `__estimate`, `__footer`, `__key-row`, `__masked`, `__part`, `__setting`, `__value`, `__warning` | — | `__advanced[open]`, `__current[hidden]` | [Overlays](components/overlays.html#live-run) |
| `.vc-mark` | — | — | `[data-vc-draw]` | [Exhibits](components/exhibits.html#mark) |
| `.vc-medium` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-menu` | `__divider`, `__item`, `__label` | `__item--danger` | `:popover-open`, `__item:disabled`, `__item[aria-checked='true']`, `__item[aria-disabled='true']` | [Overlays](components/overlays.html#menu) |
| `.vc-mono` | — | — | — | [Layout & spacing](guidelines/layout.html#utility-classes) |
| `.vc-nowrap` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-num` | — | — | — | [How it works guide](components/guide.html) |
| `.vc-pagination` | `__gap`, `__page`, `__step` | — | `__page[aria-current='page']`, `__step[aria-disabled='true']` | [Navigation](components/navigation.html#pagination) |
| `.vc-panel-label` | — | — | — | [How it works guide](components/guide.html#two-panels) |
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
| `.vc-semibold` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-shadow-lg` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-sidenav` | `__title` | — | `a[aria-current='page']`, `details[open]` | [Navigation](components/navigation.html#side-navigation) |
| `.vc-skeleton` | — | `--block`, `--title` | — | [Feedback](components/feedback.html#skeleton) |
| `.vc-skeleton-lines` | — | — | — | [Feedback](components/feedback.html#skeleton) |
| `.vc-skip-link` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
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
| `.vc-stat` | `__also`, `__delta`, `__label`, `__note`, `__unit`, `__value`, `__was` | `__delta--down`, `__delta--up`, `__unit--before` | `[data-vc-provisional]` | [Exhibits](components/exhibits.html#key-figures) |
| `.vc-step` | `__button`, `__hint`, `__label`, `__marker` | `--current`, `--done` | — | [Navigation](components/navigation.html#band) |
| `.vc-stepper` | — | `--vertical` | — | [Navigation](components/navigation.html#stepper) |
| `.vc-surface` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-surface-inverse` | — | — | — | [Theming](start/theming.html#theme-islands) |
| `.vc-surface-subtle` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-switch` | — | — | `[aria-invalid='true']`, `input:checked`, `input:disabled`, `input[aria-invalid='true']` | [Forms](components/forms.html#switch) |
| `.vc-table` | `__select`, `__sort` | `--compact`, `--striped` | `[aria-sort='ascending']`, `[aria-sort='descending']`, `[data-type='number']`, `input[type='checkbox']:checked`, `tr[aria-selected='true']` | [Data display](components/data.html#table) |
| `.vc-table-toolbar` | — | — | `[hidden]` | [Data display](components/data.html#row-selection-and-bulk-actions) |
| `.vc-table-wrap` | — | `--scroll` | — | [Data display](components/data.html#table) |
| `.vc-tabs` | `__list`, `__panel` | `--capsule` | `[role='tab'][aria-selected='true']` | [Navigation](components/navigation.html#tabs) |
| `.vc-tabular` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-tag` | `__remove` | `--accent`, `--danger`, `--feature`, `--info`, `--lg`, `--sm`, `--solid`, `--success`, `--warning` | — | [Content](components/content.html#tag) |
| `.vc-text-accent` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-lg` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-md` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-muted` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-sm` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-subtle` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-text-xs` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-textarea` | — | — | `:disabled`, `:read-only`, `[aria-invalid='true']` | [Forms](components/forms.html#textarea) |
| `.vc-timeline` | `__date`, `__text`, `__title` | `__item--current`, `__item--done` | `li.is-point` | [Content](components/content.html#timeline) |
| `.vc-toast` | `__body`, `__title` | `--danger`, `--feature`, `--info`, `--success`, `--warning` | `[data-leaving]` | [Feedback](components/feedback.html#toast) |
| `.vc-toast-region` | — | — | — | [Feedback](components/feedback.html#toast-markup) |
| `.vc-tooltip` | — | `--bottom` | `[popover]:popover-open` | [Overlays](components/overlays.html#tooltip) |
| `.vc-tooltip-anchor` | — | — | `[data-dismissed]` | [Overlays](components/overlays.html#tooltip) |
| `.vc-truncate` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-turn` | `__text`, `__title` | — | — | [Layout & spacing](guidelines/layout.html#the-screen) |
| `.vc-visually-hidden` | — | — | — | [Forms](components/forms.html#chip) |
| `.vc-when-dark` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |
| `.vc-when-light` | — | — | — | [Utility classes](guidelines/layout.html#utility-classes) |

### Breakpoints

Every width and height `dist/vici.css` queries, 15 media and container queries, with the blocks whose rules hold under each; Layout says what changes at the main ones.

| Query | Blocks |
| --- | --- |
| `@container bars-axis (max-width: 11rem)` | `.vc-bars` |
| `@media (max-width: 359px)` | `.vc-header` |
| `@media (max-width: 479px)` | `.vc-bars`, `.vc-pagination` |
| `@container (max-width: 33.25rem)` | `.vc-ring` |
| `@media (max-width: 599px)` | `.vc-report` |
| `@media (max-width: 600px)` | `.vc-guide` |
| `@media (max-width: 639px)` | `.vc-grid`, `.vc-toast-region` |
| `@media (max-width: 767px)` | `.vc-header`, `.vc-hide-mobile`, `.vc-horizon` |
| `@media (max-width: 47.99em)` | `.vc-band`, `.vc-figures`, `.vc-header`, `.vc-step` |
| `@media (min-width: 768px)` | `.vc-hide-desktop`, `.vc-span-1`, `.vc-span-10`, `.vc-span-11`, `.vc-span-12`, `.vc-span-2`, `.vc-span-3`, `.vc-span-4`, `.vc-span-5`, `.vc-span-6`, `.vc-span-7`, `.vc-span-8`, `.vc-span-9` |
| `@media (max-height: 880px)` | `.vc-dialog`, `.vc-live` |
| `@media (max-width: 899px)` | `.vc-guide`, `.vc-step`, `.vc-stepper` |
| `@media (max-width: 999.98px), (max-height: 599.98px)` | `.vc-screen` |
| `@media (max-width: 1023px)` | `.vc-grid` |
| `@media (min-width: 1200px)` | `.vc-screen` |

### Icons

The 86 icons, each `.vc-icon--<name>` beside `.vc-icon`, `--vc-svg-<name>` and `#vc-<name>` in `dist/vici-icons.svg`: `accessibility`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `bell`, `book`, `briefcase`, `building`, `calendar`, `camera`, `chart-bar`, `chart-line`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `clock`, `close`, `code`, `copy`, `cube`, `download`, `drop`, `edit`, `error`, `external`, `eye-off`, `eye`, `factory`, `filter`, `flag`, `globe`, `grid`, `grip`, `gripper`, `hand`, `help`, `home`, `info`, `key`, `layers`, `layout`, `link`, `list`, `lock`, `mail`, `megaphone`, `memo`, `menu`, `minus`, `moon`, `more`, `pallet`, `pause`, `pin`, `play`, `plus`, `pulse`, `radar`, `receipt`, `refresh`, `scale`, `search`, `settings`, `shield`, `sort`, `sparkle`, `square`, `stop`, `success`, `sun`, `swap`, `timetable`, `tote`, `trash`, `trend-down`, `trend-up`, `truck`, `type`, `upload`, `user`, `users`, `warning`, `zap`.
