<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/colour.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/colour.html -->

# Colour

White paper, merlot ink, warm greys for everything that is not the point, and one rose highlighter for the point. The build measures every pair of colour and ground against WCAG 2.2 AA in both themes.

On this page: [The base colour](#the-base-colour) · [The highlighter and the marker](#the-two-roses) · [Palette](#palette) · [Colour coding](#colour-coding) · [Proportions](#proportions) · [Semantic tokens](#semantic-tokens) · [Contrast](#contrast) · [The dark theme](#the-dark-theme)

## The base colour

Merlot 950, Vertex's colour

#250010

oklch(0.172 0.070 357) · rgb(37 0 16)

A near-black wine, the colour Vertex is drawn in. It does three jobs:

- It is the ink of the light theme: every word, heading and icon, at 19.3:1 on white paper.
- It is the band, the 60 px strip across the top of every screen and docs page, merlot in both themes.
- It fills the one primary action and every pressed or checked control.

Its ramp is anchored on five steps: 950 `#250010` the ink, 800 `#5c1230` the point, 700 `#8f2f42` links and focus, 500 `#c77d74` the marker and 200 `#f3cfc9` the highlighter. The steps between are interpolated in OKLCH.

<a id="the-two-roses"></a>
## The highlighter and the marker

Two roses come from Vertex's goal node, and each has one job.

- The highlighter (`--vc-highlight`, `#f3cfc9`) sits behind words and rows: the figure in a claim, a key figure a decision changed, the row that is an exhibit's point, the page on show in a side navigation, the chapter on show in the guide. Put the words in `<mark>` or `.vc-mark`.
- The marker (`--vc-marker`, `#c77d74` in both themes) draws marks: the 3 px line under the band's current step, the underline of the selected tab, the outline round the action a person takes next, the current point on a timeline.

```html
<p style="margin:0">Merging the two reports saves businesses <mark>up to €1.51m a year</mark>.</p>
<button type="button" class="vc-button vc-attention">Approve the merge</button>
```

Neither rose fills a button, a card or a panel: a pressed control fills with ink. The highlighter is a hard-edged band behind the line, drawn as a background gradient, the one gradient in Vici that colours words. It prints, and in a Windows contrast theme it becomes the system's mark colour. In the dark theme it deepens to `#622b31` behind light words.

## Palette

Every family is a ramp from 50, the lightest, to 950, the darkest, computed in OKLCH by `scripts/palette.mjs`. Merlot carries the brand, the four status families carry meaning, neutral is a warm grey tinted with merlot, and night holds the dark theme's grounds. Click a swatch to copy its value.

### Merlot

Ink and band, the point, links, the marker (500) and the highlighter (200)

50 `#fef4f3`, 100 `#fbe8e5`, 200 `#f3cfc9`, 300 `#f2bdb8`, 400 `#dd9d96`, 500 `#c77d74`, 600 `#ab5558`, 700 `#8f2f42`, 800 `#5c1230`, 900 `#3d051e`, 950 `#250010`

### Red

Danger, errors, destructive actions, negative trends

50 `#fff5f3`, 100 `#ffe8e3`, 200 `#ffd6cd`, 300 `#fcc0b4`, 400 `#efa295`, 500 `#d88071`, 600 `#b95d50`, 700 `#954238`, 800 `#6f2e28`, 900 `#4b1e19`, 950 `#2f110e`

### Amber

Warnings, attention, pending; a data series

50 `#fcf7ee`, 100 `#f9ecd8`, 200 `#f3ddbd`, 300 `#eacb9e`, 400 `#dbb177`, 500 `#c3914a`, 600 `#a56f1a`, 700 `#835300`, 800 `#623c00`, 900 `#422700`, 950 `#291601`

### Green

Success, positive, done; a data series

50 `#f2faf4`, 100 `#e2f3e6`, 200 `#cde9d4`, 300 `#b4dcbf`, 400 `#94c8a3`, 500 `#6eac82`, 600 `#488d61`, 700 `#2d6e47`, 800 `#1e5133`, 900 `#123621`, 950 `#092113`

### Blue

Information, neutral notices; a data series

50 `#f2f8ff`, 100 `#e1f0ff`, 200 `#cae4ff`, 300 `#b1d4fa`, 400 `#90bdee`, 500 `#6ba0d8`, 600 `#477fbb`, 700 `#2f6197`, 800 `#214771`, 900 `#152f4c`, 950 `#0b1c2f`

### Neutral

Paper neutrals: white paper, rules, muted text, the grey of the data

0 `#ffffff`, 50 `#faf5f5`, 100 `#f3eceb`, 200 `#e7ddda`, 300 `#d6c9c6`, 400 `#b2a4a3`, 500 `#8e7f80`, 600 `#716163`, 700 `#5b4b4e`, 800 `#453438`, 900 `#301f24`, 950 `#1e0e14`

### Night

Dark-theme grounds: night.1 is dark paper (#13060b), night.2 the band (#250010)

0 `#090103`, 1 `#13060b`, 2 `#250010`, 3 `#2d0617`, 4 `#350f1f`, 5 `#3f1927`, 6 `#4d2834`, 7 `#67444e`, 8 `#937178`

Tints for the dark theme's highlighter and status grounds

highlight `#622b31`, info `#152b46`, success `#12311f`, warning `#3d2401`, danger `#451c18`

## Colour coding

Colour means something in Vici, so each colour has one job and appears only where that job is.

| Tone | Family | Meaning | Light | Dark |
| --- | --- | --- | --- | --- |
| `info` | Blue | Information, neutral system notices | Text 8.2:1Solid | Text 11.0:1Solid |
| `success` | Green | Success, positive results, completion | Text 8.0:1Solid | Text 10.9:1Solid |
| `warning` | Amber | Warnings, pending states, needs attention | Text 8.3:1Solid | Text 10.9:1Solid |
| `danger` | Red | Errors, destructive actions, negative trends | Text 8.5:1Solid | Text 7.2:1Solid |
| `neutral` | Neutral | Default, inactive, archived | Text 10.0:1Solid | Text 12.7:1Solid |

- Merlot writes the words, fills the band and fills the one primary action in a view.
- The point colour (`--vc-point`: merlot 800, rose in the dark theme) marks the one figure an exhibit is about.
- Blue carries neutral information, and with the sparkle it marks what an AI generated.
- Red is for errors, destructive actions and figures that went the wrong way, and for nothing else.
- Amber marks warnings and what is pending, and fills rating cells.
- Green marks success, completion and figures that went the right way.

Do

Approved Rejected Pending

Pair a status colour with an icon and a word. The meaning has to survive greyscale, colour blindness and a projector.

Don't

Don't let colour alone tell the story. Three coloured dots mean nothing to a reader who can't tell them apart.

Do

Procurement Logistics Finance

Name a category in words, in a neutral tag. Where an exhibit compares categories, its series colours tell them apart.

Don't

Marketing Sales

Don't give a category a status colour. A red “Marketing” reads as an error.

<a id="status-separation"></a>
### Status colours stay apart

Danger has to read as danger at a glance, so nothing else may look like it, and the point must never look like an error. The build measures how far apart colours are in OKLab (ΔOK) and fails when danger comes too close to merlot, to the point or to another status colour, in either theme. Danger and success also differ in lightness, so they stay apart for people who can't tell red from green; the red-green values are measured on simulated protanopia and deuteranopia.

**Exhibit 1:How far apart the status colours stay, in ΔOK, light and dark**

| Pair | At least | Light | Dark |
| --- | --- | --- | --- |
| `accent-text` `danger-solid` | 0.10 | 0.172 | 0.162 |
| `accent` `danger-solid` | 0.10 | 0.321 | 0.303 |
| `danger-solid` `success-solid` | 0.08 | 0.242 Red-green: 0.118 | 0.257 Red-green: 0.214 |
| `danger-solid` `warning-solid` | 0.08 | 0.381 | 0.186 |
| `danger-solid` `info-solid` | 0.08 | 0.202 | 0.236 |
| `warning-solid` `success-solid` | 0.08 | 0.563 | 0.087 |
| `info-solid` `success-solid` | 0.08 | 0.222 | 0.096 |
| `surface-selected` `danger-bg` | 0.04 | 0.067 | 0.084 |
| `point` `danger-text` | 0.06 | 0.084 | 0.069 |
| Lightness of `danger-solid` and `success-solid` | 0.08 | 0.186 | 0.217 |

Source: the tokens, measured by the build in OKLab with `scripts/lib/separation.mjs`, red-green under simulated protanopia and deuteranopia; `npm run check` fails below the least distance.

When two colours come too close, move one along its own ramp, lighter or darker, rather than changing its hue: a family keeps its meaning only while it keeps its colour.

## Proportions

A Vici screen is mostly paper. Merlot writes the words, fills the band and the one primary action; greys draw the rules and every bar that is not the point; the point is marked once per exhibit, its bar in merlot or its words under the rose highlighter. A status colour appears only where there is a status to report. Grounds are flat: no soft gradients, glows or blurred backdrops (see [Form](guidelines-form.md#surfaces)).

## Semantic tokens

Components never read a ramp directly. They read semantic tokens, which point to different steps in each theme, and so should the CSS you write.

### Surfaces

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-bg` | Page canvas | `#ffffff` | `#13060b` |
| `--vc-bg-subtle` | Alternate sections, sidebars, table headers | `#faf5f5` | `#250010` |
| `--vc-bg-sunken` | Wells and code blocks | `#f3eceb` | `#090103` |
| `--vc-surface` | Cards, inputs, panels | `#ffffff` | `#13060b` |
| `--vc-surface-raised` | Menus, dialogs, toasts | `#ffffff` | `#2d0617` |
| `--vc-surface-hover` | Hover state of neutral items | `#faf5f5` | `#350f1f` |
| `--vc-surface-pressed` | Pressed state of neutral items | `#f3eceb` | `#3f1927` |
| `--vc-surface-selected` | Selected rows and items | `#f3cfc9` | `#622b31` |
| `--vc-surface-inverse` | Tooltips and inverted chips | `#250010` | `#f3eceb` |
| `--vc-scrim` | Dialog backdrop (used at 55%) | `#250010` | `#090103` |

### Text

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-text` | Body text and headings | `#250010` | `#faf5f5` |
| `--vc-text-muted` | Secondary text, labels | `#5b4b4e` | `#d6c9c6` |
| `--vc-text-subtle` | Placeholders, meta text | `#716163` | `#b2a4a3` |
| `--vc-text-disabled` | Disabled text (exempt from contrast rules) | `#b2a4a3` | `#716163` |
| `--vc-text-inverse` | Text on inverse surfaces | `#faf5f5` | `#250010` |
| `--vc-text-link` | Links | `#8f2f42` | `#f3cfc9` |
| `--vc-text-link-hover` | Links on hover | `#250010` | `#faf5f5` |

### Borders & focus

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-border-subtle` | Dividers, card outlines | `#e7ddda` | `#3f1927` |
| `--vc-border` | Default borders | `#d6c9c6` | `#4d2834` |
| `--vc-border-strong` | Input outlines, unchecked controls (≥ 3:1) | `#8e7f80` | `#937178` |
| `--vc-focus` | Focus rings (≥ 3:1 on every surface) | `#8f2f42` | `#f2bdb8` |

### Accent

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-accent` | Primary actions, checked controls | `#250010` | `#faf5f5` |
| `--vc-accent-hover` | Primary hover | `#5c1230` | `#f3cfc9` |
| `--vc-accent-pressed` | Primary pressed | `#3d051e` | `#f2bdb8` |
| `--vc-on-accent` | Text and icons on accent | `#ffffff` | `#250010` |
| `--vc-accent-text` | Brand-coloured text and icons | `#5c1230` | `#f2bdb8` |

### Exhibit

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-band` | The merlot band: the tracker and the docs header | `#250010` | `#250010` |
| `--vc-band-hover` | Hover on the band | `#3d051e` | `#350f1f` |
| `--vc-on-band` | Text and icons on the band | `#faf5f5` | `#faf5f5` |
| `--vc-on-band-muted` | Quieter text on the band | `#d6c9c6` | `#d6c9c6` |
| `--vc-point` | The one marked datum in an exhibit, and its value | `#5c1230` | `#f2bdb8` |
| `--vc-highlight` | The highlighter on words and the current row | `#f3cfc9` | `#622b31` |
| `--vc-marker` | Vertex's goal node: the tracker's underline | `#c77d74` | `#c77d74` |

### Component helpers

| Token | Use | Light | Dark |
| --- | --- | --- | --- |
| `--vc-rating` | Filled rating cells | `#a56f1a` | `#eacb9e` |
| `--vc-knob` | Switch knob | `#ffffff` | `#f3eceb` |
| `--vc-track` | Progress and slider tracks | `#e7ddda` | `#3f1927` |
| `--vc-chart-grid` | Chart gridlines | `#e7ddda` | `#3f1927` |
| `--vc-chart-axis` | Chart axis labels | `#716163` | `#b2a4a3` |
| `--vc-shadow-color` | Tint of all shadows | `#250010` | `#090103` |

## Contrast

Text needs 4.5:1 against its ground; large text and the edges of controls, focus rings and chart marks need 3:1. Body text reaches 7:1 (AAA) in both themes.

**Exhibit 2:Contrast of 17 pairs of colour and ground, light and dark**

| Foreground on background | Light | Dark |
| --- | --- | --- |
| `text` on `bg` | Aa 19.33:1 AAA | Aa 18.37:1 AAA |
| `text` on `surface` | Aa 19.33:1 AAA | Aa 18.37:1 AAA |
| `text-muted` on `bg` | Aa 8.20:1 AAA | Aa 12.31:1 AAA |
| `text-muted` on `bg-subtle` | Aa 7.59:1 AAA | Aa 12.00:1 AAA |
| `text-subtle` on `surface` | Aa 5.85:1 AA | Aa 8.25:1 AAA |
| `text-link` on `bg` | Aa 7.91:1 AAA | Aa 13.77:1 AAA |
| `on-accent` on `accent` | Aa 19.33:1 AAA | Aa 17.90:1 AAA |
| `text` on `highlight` | Aa 13.42:1 AAA | Aa 10.18:1 AAA |
| `on-band` on `band` | Aa 17.90:1 AAA | Aa 17.90:1 AAA |
| `point` on `bg` | Aa 13.26:1 AAA | Aa 12.04:1 AAA |
| `accent-text` on `surface` | Aa 13.26:1 AAA | Aa 12.04:1 AAA |
| `info-text` on `info-bg` | Aa 8.22:1 AAA | Aa 10.95:1 AAA |
| `success-text` on `success-bg` | Aa 7.98:1 AAA | Aa 10.91:1 AAA |
| `warning-text` on `warning-bg` | Aa 8.32:1 AAA | Aa 10.95:1 AAA |
| `danger-text` on `danger-bg` | Aa 8.54:1 AAA | Aa 7.17:1 AAA |
| `border-strong` on `surface` | 3.82:1 UI ≥ 3:1 | 4.60:1 UI ≥ 3:1 |
| `focus` on `bg` | 7.91:1 UI ≥ 3:1 | 12.04:1 UI ≥ 3:1 |

Source: the tokens in `src/tokens/tokens.json`, measured by the build; `scripts/check-tokens.mjs` fails `npm run check` when a pair falls below its minimum.

## The dark theme

In the dark theme the paper turns merlot-black, `#13060b`, and the words light, while the band keeps its merlot, so the top of a screen looks the same at night. The point and the links turn rose, the highlighter deepens behind light words, and the primary button inverts to a light fill with merlot words. Status grounds turn dark with light words, so an alert stays calm instead of glaring, and the shadow deepens to the night's black.

```html
<button class="vc-button">Primary</button>
<button class="vc-button vc-button--secondary">Secondary</button>
<span class="vc-tag vc-tag--info">Info</span>
<span class="vc-tag vc-tag--warning">Pending</span>
<span>A <mark>marked</mark> figure</span>
```
