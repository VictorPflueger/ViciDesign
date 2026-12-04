<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/form.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/form.html -->

# Form

Every box in Vici is square and every line is a rule. Only what floats above the page casts a shadow: a dialog, a menu, a popover, a toast.

On this page: [Square corners](#corners) · [Rules](#rules) · [Surfaces](#surfaces) · [The one shadow](#shadow) · [Layers](#layers) · [Coming from 1.x](#from-1x)

<a id="corners"></a>
## Square corners

A box has square corners, whatever it holds: buttons, fields, cards, tags, badges, avatars, dialogs and the bars of a chart. The radius tokens are still there, so CSS written for 1.x keeps working, and every one of them is 0.

```html
<button type="button" class="vc-button">Approve</button>
<button type="button" class="vc-button vc-button--secondary">Review</button>
<span class="vc-tag">Logistics</span>
<span class="vc-badge">7</span>
<label class="vc-radio"><input type="radio" name="form-round" checked> Radio</label>
<label class="vc-switch"><input type="checkbox" role="switch" checked> Switch</label>
<span class="vc-spinner" role="status" aria-label="Loading"></span>
```

**The radius tokens**

| Tokens | Value | For |
| --- | --- | --- |
| `--vc-radius-none` `-xs` `-sm` `-md` `-lg` `-xl` | 0px | Every box |
| `--vc-radius-round` | 50% | The four round parts, and nothing else |

The build holds every box to it: `scripts/check-shape.mjs` reads the sources in `npm run check`, and `scripts/check-render.mjs` measures every rendered box and pseudo-element in `npm run check:render`. A rounded corner, a round clip or mask, or a circle drawn in SVG fails either.

### What may be round

Four parts stay round, because their shape carries their meaning:

**The round parts**

| Part | Why it stays round |
| --- | --- |
| The radio's dot | A round dot says “one of these”, the checkbox's square tick “any of these”. |
| The switch's knob | It slides along a square track to the side that is on. |
| The spinner | A ring with a turning arc is the one cue that work is under way. |
| The ring's orbit | A hairline circle round the ring's subject, with its six stations as squares on it (see [Framework view](components-framework.md)). |

Everything else is square, also where other systems draw a dot: bullets are small squares in the text colour, status dots, legend keys, step markers and the risk matrix's markers are squares, and no icon has a round line (see [Iconography](guidelines-icons.md)). Other brands' logos keep their own shape, round or not; they aren't Vici's to redraw.

### Shapes carry meaning

A square marker stands for something: a step, a state, a person or a risk. Don't add squares as ornament, such as a row of icons in squares above three short blurbs, or a square behind a heading. If taking a square away loses no information, take it away.

## Rules

Vici draws structure with rules, in a few fixed weights, each with a job:

**The rules and what each one draws**

| Rule | What it draws |
| --- | --- |
| Hairline | Between table rows and between key figures; the ticks of a bar chart `--vc-stroke-thin` in `--vc-border-subtle` |
| Rule | The edge of a card or a dialog; `<hr>` `--vc-stroke-thin` in `--vc-border` |
| Strong rule | The edge of a field, a chip or an outline button, at 3:1 or more `--vc-stroke-thin` in `--vc-border-strong` |
| Ink rule | Under an exhibit's caption and a table's header, over a table's total and the decision bar `--vc-exhibit-rule` in `--vc-text` |
| State rule | A field with an error, the top of a callout, the state of a framework area `--vc-stroke-thick` in a status colour |
| Marker | Under the band's current step or section, under the selected tab `--vc-tracker-mark` in `--vc-marker` |
| Focus | The outline round whatever has the keyboard's focus, 2 px away from it `--vc-stroke-focus` in `--vc-focus` |

A rule's colour says how much it matters: the hairline separates, the ink rule opens what follows, the marker and the state rule say where you are or what is wrong. Give a side that needs a line one rule; a border and a shadow together say the same thing twice.

## Surfaces

A page is flat paper. A card is a rule round a white surface, and a panel that needs to stand apart takes the subtle ground. Components never set a colour of their own for a ground: they read these tokens, which each theme defines.

**The grounds, from the page up**

| Ground | Token | Light | Dark | For |
| --- | --- | --- | --- | --- |
| Paper | `--vc-bg` | `#ffffff` | `#13060b` | The page |
| Surface | `--vc-surface` | `#ffffff` | `#13060b` | Cards, fields and panels, edged by a rule |
| Subtle | `--vc-bg-subtle` | `#faf5f5` | `#250010` | The decision bar, hover, a section that stands apart |
| Sunken | `--vc-bg-sunken` | `#f3eceb` | `#090103` | Code blocks, inline code, neutral tags |
| Raised | `--vc-surface-raised` | `#ffffff` | `#2d0617` | Menus, dialogs and toasts, lifted by the shadow |

Grounds are flat. Vici has no soft gradients, glows or blurred backdrops: they make a page look generated and lower the contrast of what sits on them. `scripts/check-shape.mjs` fails on a gradient whose colours blend, a blur filter and a glow. The highlighter is the one gradient that colours words, a hard-edged band (see [Colour](guidelines-colour.md#the-two-roses)); the other hard-edged gradients only draw lines, such as a bar chart's ticks.

<a id="shadow"></a>
## The one shadow

Nothing on the page casts a shadow: not a card, an exhibit, a table or the band. A printed report's sheet has a hairline edge instead. What floats above the page casts one shadow, tinted with merlot, in two depths:

`--vc-shadow-lg`

`--vc-shadow-xl`

**The two depths of the shadow**

| Token | Depth | Floats |
| --- | --- | --- |
| `--vc-shadow-lg` | Float | Menus, popovers, toasts, the floating icon button and the phone's open menu |
| `--vc-shadow-xl` | Overlay | Dialogs, drawers and the How it works guide |

In the dark theme the shadow deepens to the night's black. `.vc-shadow-lg` lifts an element of your own; `.vc-border` gives a box the rule instead.

Do

**Card**A rule round a white surface

Edge a card with its rule. It stays crisp in both themes and in print.

Don't

**Card**A shadow on the page

Don't lift a card, a panel or an exhibit that stays where it is. A shadow says it floats.

## Layers

What floats stacks in a fixed order. Use the named layers instead of numbers of your own, so a menu never opens under the band and a toast never hides under a dialog.

| Layer | z-index |
| --- | --- |
| `--vc-z-base` | 0 |
| `--vc-z-raised` | 10 |
| `--vc-z-sticky` | 100 |
| `--vc-z-header` | 200 |
| `--vc-z-dropdown` | 300 |
| `--vc-z-overlay` | 400 |
| `--vc-z-modal` | 500 |
| `--vc-z-toast` | 600 |
| `--vc-z-tooltip` | 700 |

<a id="from-1x"></a>
## Coming from 1.x

Vici 1.x was built on the hexagon, with hex capsules for pills, honeycomb layouts and two smaller shadows. 2.0 drops them all. A 1.x page keeps working after a copy of the new `dist/`, with square shapes: each component's base class still styles its element.

**The 1.x shapes and what replaces them**

| 1.x | 2.0 |
| --- | --- |
| `vc-hex`, `vc-hex-ring`, `vc-hex-img`, `vc-capsule`, `vc-cell`, `vc-tile`, `vc-rounded` | The component itself (`vc-badge`, `vc-avatar`, `vc-tag`) or a plain box |
| `vc-honeycomb`, `vc-bg-honeycomb` | `vc-grid` |
| `vc-progress-hex` | `vc-progress` |
| `vc-shadow-sm`, `vc-shadow-md` | `vc-border` |

[Move from 1.x](start-migration.md#names) names every class and custom property 2.0 renames or removes, with what takes its place, and says how a page moves.
