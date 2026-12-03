<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/layout.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/layout.html -->

# Layout & spacing

A Vici screen reads from top to bottom like a page of a deck: the claim, the exhibits that prove it, then the decision. Everything sits on a 4 px grid, and four layout primitives place it.

On this page: [A screen, top to bottom](#the-screen) · [Spacing scale](#spacing-scale) · [Containers and breakpoints](#containers-and-breakpoints) · [Layout primitives](#layout-primitives) · [Utility classes](#utility-classes) · [Density](#density)

<a id="the-screen"></a>
## A screen, top to bottom

Every prototype's screen keeps one order, so a partner who has presented one finds their way around the next:

1. The band, 60 px of merlot (`--vc-band-height`): the prototype's name, SIMULATION or LIVE, the run's steps with the current one marked, How it works and the theme.
2. The claim on the left with one sentence of account under it, and two to four key figures on the right.
3. The exhibits: two side by side at 7:5 on a desk, one above the other on a phone.
4. The decision bar, `.vc-turn`, wherever the story waits for a person.
5. The byline, in a strip at the foot of the screen.

**Duty Radar's screen at step 4, measured at 1280 × 720 and drawn to scale.**

At 1280 × 720, a projector's resolution, the claim, the key figures, both exhibits with their source lines, the decision bar and the byline are all in view; on a shorter screen the decision bar and the byline stay in view while the exhibits scroll. [`vc-screen`](#screen) lays a screen out this way, and [Build a prototype](start-prototypes.md#page-structure) says what goes into each part.

A docs page follows the same band. Below it, the section's pages run down the left, the article takes up to 54 rem (62 rem on a wide page, such as Colour), and from 1200 px On this page lists the article's sections on the right.

## Spacing scale

A token's number is its multiple of 4 px: `--vc-space-4` is 16 px. `--vc-space-hair`, 2 px, is for the finest gaps. Small steps keep related things together, large steps separate sections.

`--vc-space-0`0px

`--vc-space-hair`2px

`--vc-space-1`4px

`--vc-space-2`8px

`--vc-space-3`12px

`--vc-space-4`16px

`--vc-space-5`20px

`--vc-space-6`24px

`--vc-space-8`32px

`--vc-space-10`40px

`--vc-space-12`48px

`--vc-space-16`64px

`--vc-space-20`80px

`--vc-space-24`96px

`--vc-space-32`128px

**Which step for which gap**

| Steps | Use |
| --- | --- |
| `1`–`2` | Icon to label, inside chips and tags |
| `3`–`4` | Between controls in a group, the padding of compact parts |
| `5`–`6` | The padding of a card, the gaps of a grid |
| `8`–`12` | Between groups within a section |
| `16`–`32` | Between the sections of a page |

## Containers and breakpoints

**Containers (`.vc-container`)**

| Modifier | Widest |
| --- | --- |
| `--prose` | 50ch |
| `--narrow` | 760px |
| (none) | 1160px |
| `--wide` | 1400px |

**Breakpoints (min-width)**

| Name | From |
| --- | --- |
| `sm` | 480px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

Containers add side gutters that grow with the window, from 16 to 40 px (`--vc-gutter`); the band and the decision bar use the same gutters, so their content lines up with the page's. Custom properties can't be read inside media queries, so the breakpoints are values to copy; `dist/tokens.json` and the Tailwind theme carry them too.

Some parts change their layout below a width of their own. Below 480 px a bar's label stands above its track. Below 900 px the guide's list of chapters becomes a strip of numbered squares. On a phone, the run's steps scroll inside the band with the current one in view, and a wide table scrolls inside `.vc-table-wrap`. Every page reflows at 320 px without scrolling sideways.

## Layout primitives

### Stack: vertical rhythm

```html
<div class="vc-stack" style="--vc-stack-gap: var(--vc-space-3)">
  <div class="vc-skeleton" style="height:2.5rem"></div>
  <div class="vc-skeleton" style="height:2.5rem"></div>
  <div class="vc-skeleton" style="height:2.5rem"></div>
</div>
```

### Cluster: things in a row that wrap

```html
<div class="vc-cluster">
  <span class="vc-tag">Procurement</span>
  <span class="vc-tag">Supply chain</span>
  <span class="vc-tag">Agentic AI</span>
  <span class="vc-tag">Operations</span>
  <span class="vc-tag">Power BI</span>
</div>
```

### Grid: responsive columns

`.vc-grid` fits as many columns as there is room for, none narrower than `--vc-grid-min`. `.vc-grid--2`, `--3` and `--4` fix the number of columns and collapse on small screens. `.vc-grid-12` gives a 12-column grid from 768 px, where `.vc-span-1` to `.vc-span-12` set how many columns a child takes; below 768 px every child takes the full width.

```html
<div class="vc-grid-12 doc-span-grid">
  <div class="vc-span-12">12</div>
  <div class="vc-span-6">6</div><div class="vc-span-6">6</div>
  <div class="vc-span-4">4</div><div class="vc-span-8">8</div>
  <div class="vc-span-3">3</div><div class="vc-span-9">9</div>
  <div class="vc-span-2">2</div><div class="vc-span-10">10</div>
  <div class="vc-span-5">5</div><div class="vc-span-7">7</div>
  <div class="vc-span-11">11</div><div class="vc-span-1">1</div>
</div>
```

`.vc-section` gives a band of the page its space above and below (`--vc-section-space`), `.vc-flow` spaces running content by `--vc-flow-space` without a flex box, and `.vc-center` centres anything in both directions.

```html
<div class="vc-grid" style="--vc-grid-min: 9rem; --vc-grid-gap: var(--vc-space-3)">
  <div class="vc-card vc-card--flat"><div class="vc-card__body">One</div></div>
  <div class="vc-card vc-card--flat"><div class="vc-card__body">Two</div></div>
  <div class="vc-card vc-card--flat"><div class="vc-card__body">Three</div></div>
  <div class="vc-card vc-card--flat"><div class="vc-card__body">Four</div></div>
</div>
```

### Split: side and main

`.vc-split` puts a side pane (`--vc-split-side`, 18 rem unless you set it) beside a main pane that takes the rest, and stacks them when the main pane would get too narrow. No media query needed.

```html
<div class="vc-split" style="--vc-split-side: 12rem; --vc-split-gap: var(--vc-space-4)">
  <div class="vc-card vc-card--flat"><div class="vc-card__body">Side</div></div>
  <div class="vc-card"><div class="vc-card__body">The main pane takes the remaining width and wraps below the side pane on narrow screens.</div></div>
</div>
```

<a id="screen"></a>
### Screen: a prototype on one screen

`.vc-screen` lays out a prototype's single screen in the order above: the band, then `.vc-screen__main` with the claim and its key figures in `.vc-screen__head`, the exhibits in `.vc-screen__body` and the decision bar, then the byline in `.vc-screen__foot`. On a desk the screen is as high as the window, and only the exhibits scroll, inside the body, which `vici.js` makes reachable by keyboard while it scrolls. From 1200 px two exhibits stand side by side at 7:5, and `--vc-screen-split` sets another split, such as `minmax(0, 5fr) minmax(0, 7fr)`; narrower, where bars would have no room, they stand one above the other. A lone exhibit takes the body's width. Narrower than 1000 px or lower than 600 px the screen flows as a page, and the foot comes last. The app, dashboard and blank starters are built on it; put the class on `<body>`.

```html
<div class="vc-screen" style="height: 32rem">
  <div class="vc-header" style="position: relative">
    <div class="vc-header__inner">
      <span class="vc-header__brand"><span class="vc-icon vc-icon--truck" aria-hidden="true"></span>Freight audit</span>
      <span class="vc-tag vc-tag--lg">SIMULATION</span>
    </div>
  </div>
  <div class="vc-screen__main">
    <div class="vc-screen__head">
      <div>
        <h4 class="vc-claim">Fuel surcharges are <mark>€21,300</mark>.</h4>
        <p>An AI agent checked 312 synthetic carrier invoices against their contracts.</p>
      </div>
      <div class="vc-figures">
        <div class="vc-stat" data-vc-kpi="Money recovered"><span class="vc-stat__label">Money recovered</span><span class="vc-stat__value">€12,400</span><span class="vc-stat__note">of €48,200 flagged</span></div>
      </div>
    </div>
    <div class="vc-screen__body">
      <figure class="vc-exhibit">
        <figcaption><span class="vc-exhibit__no">Exhibit 3.1</span>Overcharges flagged by kind of charge, in euros</figcaption>
        <div class="vc-bars" style="--vc-bars-ticks: 3" role="img" aria-label="Overcharges flagged: fuel surcharge €21,300, waiting time €14,900, extra services €8,400, rates above the contract €3,600">
          <div class="vc-bars__row is-point"><span class="vc-bars__label">Fuel surcharge</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 71"></span></span><span class="vc-bars__value">€21,300</span></div>
          <div class="vc-bars__row"><span class="vc-bars__label">Waiting time</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 49.7"></span></span><span class="vc-bars__value">€14,900</span></div>
          <div class="vc-bars__row"><span class="vc-bars__label">Extra services</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 28"></span></span><span class="vc-bars__value">€8,400</span></div>
          <div class="vc-bars__row"><span class="vc-bars__label">Rate above the contract</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 12"></span></span><span class="vc-bars__value">€3,600</span></div>
          <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>10,000</span><span>20,000</span><span>30,000</span></div>
        </div>
        <p class="vc-exhibit__source">Source: the sample's 312 synthetic invoices and the four carrier contracts they are checked against.</p>
      </figure>
    </div>
    <div class="vc-turn" role="region" aria-label="Your turn">
      <p class="vc-turn__text"><strong class="vc-turn__title">Your turn</strong>Dispute the fuel surcharges?</p>
      <button type="button" class="vc-button">Dispute €21,300</button>
    </div>
  </div>
  <div class="vc-screen__foot">
    <p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <a class="vc-byline__person" href="https://www.linkedin.com/in/victorpflueger" rel="author">
    <span class="vc-avatar vc-avatar--xs"><img src="{{root}}assets/brand/portrait-96.jpg" alt="" width="96" height="96"></span>
    <span class="vc-byline__name">Victor Pflüger</span>
    <img class="vc-platform-mark" src="{{root}}assets/marks/linkedin.png" alt="" width="840" height="779">
    <span class="vc-visually-hidden"> on LinkedIn</span>
  </a>
  <span class="vc-tooltip-anchor">
    <a class="vc-byline__icon" href="https://victorpflueger.github.io/VIP/index.html" rel="author" aria-label="Victor Pflüger's website"><span class="vc-icon vc-icon--globe" aria-hidden="true"></span></a>
    <span class="vc-tooltip" aria-hidden="true">Website</span>
  </span>
</p>
    <span>Sample data</span>
  </div>
</div>
```

## Utility classes

Single-purpose classes for when a component would be too much. They sit in the last cascade layer, so they win over the components' styles.

**The utility classes**

| Classes | Effect |
| --- | --- |
| `.vc-display` `.vc-h1`…`.vc-h6` `.vc-lead` `.vc-caption` | Text styles on any element (see [Typography](guidelines-typography.md#text-styles)) |
| `.vc-text-xs` `.vc-text-sm` `.vc-text-md` `.vc-text-lg` | A size from the type scale |
| `.vc-text-muted` `.vc-text-subtle` `.vc-text-accent` | Secondary, tertiary and accent text |
| `.vc-mono` `.vc-tabular` `.vc-medium` `.vc-semibold` | Monospace, tabular figures, weights |
| `.vc-balance` `.vc-truncate` `.vc-nowrap` `.vc-align-center` `.vc-align-end` | Balanced wrapping, one line with an ellipsis, no wrapping, alignment |
| `.vc-mark` | The highlighter, on words that aren't a `<mark>` |
| `.vc-prose` | Long-form text: line length, rhythm, square bullets |
| `.vc-surface` `.vc-surface-subtle` | The surface or the subtle ground |
| `.vc-surface-inverse` | A section in the other theme: dark on a light page, light on a dark one (see [Theming](start-theming.md#theme-islands)) |
| `.vc-border` `.vc-shadow-lg` | A rule round a box; the shadow of what floats (see [Form](guidelines-form.md#shadow)) |
| `.vc-hide` `.vc-hide-mobile` `.vc-hide-desktop` | Hide always, below 768 px, or from 768 px |
| `.vc-when-light` `.vc-when-dark` | Show only in one page theme, such as the moon and the sun of a theme toggle |
| `.vc-visually-hidden` `.vc-skip-link` | Text for screen readers only; a skip link that appears on focus |

## Density

Parts default to a comfortable density: 40 px controls and 20 px of padding in a card. For a screen full of data, use the small size of a control (the `--sm` modifiers, 32 px), `.vc-table--compact` and a grid gap of `--vc-space-3`. Nothing clickable on a touch screen goes below 32 px, and 44 px is the comfortable minimum for a finger.

At the default size every target takes at least 40 px each way, also where the control draws smaller: a segmented option's radio covers the control's padding around it, a switch's label reaches above and below its track, a slider's box is centred on its thumb, and the summary that opens a chart's numbers and the live-run dialog's acknowledgement reach above and below their line. Each gives the extra space back to the layout. `scripts/check-targets.mjs` measures them.
