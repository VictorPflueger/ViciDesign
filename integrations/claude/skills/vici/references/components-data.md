<!-- Written by scripts/build.mjs from src/docs/pages/components/data.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/data.html -->

# Data display

The parts for numbers that aren't an exhibit yet: ruled tables with figures on tabular digits, counts that open what they count, sparklines, legends and the frame around a chart you draw. They follow the exhibit's rule of grey with one point. The claim, the key figures and the bars are on [Exhibits](components-exhibits.md).

On this page: [Table](#table) · [Sparkline](#sparkline) · [A count that opens what it counts](#count) · [Legend](#legend) · [Chart frame](#chart-frame) · [Risk matrix](#risk-matrix) · [Horizon strip](#horizon)

## Table

Tables are ruled, not boxed: the header in sentence case over an ink rule, rows between hairlines, a total under an ink rule. Wrap a table in `.vc-table-wrap` so it scrolls sideways on a small screen instead of breaking the layout; while it scrolls, `vici.js` makes it focusable and names it after the table's caption, so the keyboard can scroll it too. Mark numeric columns with `.vc-num`: it right-aligns them and sets tabular figures, so the digits line up. Only number cells set them, as tabular figures also give a hyphen a figure's width. Add `data-vc-sortable` and a `.vc-table__sort` button in each sortable header, and `vici.js` sorts the rows and sets `aria-sort`; a cell can carry a `data-value` for exact sorting.

```html
<div class="vc-table-wrap">
  <table class="vc-table" data-vc-sortable>
    <caption>Gates met after Tasks 11 to 15 of Vici 2.0's rebuild, of 53</caption>
    <thead>
      <tr>
        <th scope="col" class="vc-num" aria-sort="ascending"><button type="button" class="vc-table__sort">Task</button></th>
        <th scope="col">What it built</th>
        <th scope="col" class="vc-num"><button type="button" class="vc-table__sort">Gates met</button></th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="vc-num">11</td><td>Specimens on the system, DESIGN.md</td><td class="vc-num">28</td></tr>
      <tr><td class="vc-num">12</td><td>The docs shell</td><td class="vc-num">30</td></tr>
      <tr><td class="vc-num">13</td><td>Home and changelog</td><td class="vc-num">30</td></tr>
      <tr><td class="vc-num">14</td><td>Start</td><td class="vc-num">31</td></tr>
      <tr><td class="vc-num">15</td><td>Guidelines</td><td class="vc-num">31</td></tr>
    </tbody>
    <tfoot>
      <tr><th scope="row" colspan="2">Gates in the ledger</th><td class="vc-num">53</td></tr>
    </tfoot>
  </table>
</div>
```

### Compact and striped

`--compact` tightens the rows and `--striped` tints every other one. `.vc-table-wrap--scroll` limits the height to `--vc-table-height` and keeps the header in view.

```html
<div class="vc-table-wrap vc-table-wrap--scroll" style="--vc-table-height: 13rem">
  <table class="vc-table vc-table--compact vc-table--striped">
    <caption>The prototypes on the VIP site, 3 December 2026</caption>
    <thead><tr><th scope="col">Prototype</th><th scope="col">Group</th><th scope="col">Kind</th></tr></thead>
    <tbody>
      <tr><td>Rebate Hunter</td><td>Procurement</td><td>Prototype</td></tr>
      <tr><td>Price Variance Agent</td><td>Procurement</td><td>Prototype</td></tr>
      <tr><td>Data Quality Agent</td><td>Procurement</td><td>Prototype</td></tr>
      <tr><td>Business Model Canvas Challenger</td><td>Strategy</td><td>Prototype</td></tr>
      <tr><td>SWOT Challenger</td><td>Strategy</td><td>Prototype</td></tr>
      <tr><td>PESTEL Challenger</td><td>Strategy</td><td>Prototype</td></tr>
      <tr><td>Duty Radar</td><td>Public sector</td><td>Prototype</td></tr>
      <tr><td>Sovereignty Assessment</td><td>Public sector</td><td>Prototype</td></tr>
      <tr><td>Timetable Translator</td><td>Rail</td><td>Prototype</td></tr>
      <tr><td>Dispatch Lab</td><td>Rail</td><td>Prototype</td></tr>
      <tr><td>Navigator</td><td>Supply chain</td><td>Prototype</td></tr>
      <tr><td>Repack Pilot</td><td>Logistics</td><td>Showcase</td></tr>
      <tr><td>Prototype Ideator</td><td>Innovation</td><td>Prototype</td></tr>
    </tbody>
  </table>
</div>
```

### Row selection and bulk actions

Put a checkbox in the first cell of each row. The row tint follows the checkbox, so the state is visible and announced. With `data-vc-select="#toolbar-id"` on the table, `vici.js` keeps a select-all checkbox in the header (checked, mixed or empty) and a `.vc-table-toolbar` with the count in sync. The toolbar stays hidden while nothing is selected, and a polite live region announces “2 of 3 selected” (change the wording with `data-vc-select-status="{n} von {total} ausgewählt"` and `data-vc-select-none`). Don't rely on `aria-selected` in a plain table: it only has a meaning in a grid widget.

```html
<div class="vc-table-toolbar" id="prototype-actions" hidden>
  <span><strong data-vc-count>0</strong> selected</span>
  <button type="button" class="vc-button vc-button--sm vc-button--secondary"><span class="vc-icon vc-icon--download" aria-hidden="true"></span>Export</button>
  <button type="button" class="vc-button vc-button--sm vc-button--ghost">Compare</button>
</div>
<div class="vc-table-wrap">
  <table class="vc-table vc-table--compact" data-vc-select="#prototype-actions">
    <thead><tr><th scope="col" class="vc-table__select"><label class="vc-checkbox"><input type="checkbox" aria-label="Select all prototypes"></label></th><th scope="col">Prototype</th><th scope="col">Group</th></tr></thead>
    <tbody>
      <tr><td class="vc-table__select"><label class="vc-checkbox"><input type="checkbox" aria-label="Select SWOT Challenger"></label></td><td>SWOT Challenger</td><td>Strategy</td></tr>
      <tr><td class="vc-table__select"><label class="vc-checkbox"><input type="checkbox" checked aria-label="Select PESTEL Challenger"></label></td><td>PESTEL Challenger</td><td>Strategy</td></tr>
      <tr><td class="vc-table__select"><label class="vc-checkbox"><input type="checkbox" aria-label="Select Business Model Canvas Challenger"></label></td><td>Business Model Canvas Challenger</td><td>Strategy</td></tr>
    </tbody>
  </table>
</div>
```

## Sparkline

A word-sized line under a key figure that shows where it came from: the line and its faint ground in the rest's grey, and the latest reading a square in the point colour. It is an image without words, so hide it from screen readers and say the trend in the figure's note. Set `--vc-series` to give one a colour of its own.

```html
<article class="vc-stat" style="max-width:16rem">
  <p class="vc-stat__label">Gates met</p>
  <p class="vc-stat__value">31<span class="vc-stat__unit">of 53</span></p>
  <p class="vc-stat__note">up from 24 after Task 4</p>
  <svg class="vc-sparkline" viewBox="0 0 200 44" aria-hidden="true"><path class="vc-sparkline__area" d="M4 40 L21.5 40 L38.9 34.9 L56.4 34.9 L73.8 34.9 L91.3 34.9 L108.7 34.9 L126.2 19.4 L143.6 9.1 L161.1 9.1 L178.5 4 L196 4 L196 44 L4 44 Z"/><path class="vc-sparkline__line" d="M4 40 L21.5 40 L38.9 34.9 L56.4 34.9 L73.8 34.9 L91.3 34.9 L108.7 34.9 L126.2 19.4 L143.6 9.1 L161.1 9.1 L178.5 4 L196 4"/><rect class="vc-sparkline__marker" x="192.5" y="0.5" width="7" height="7"/></svg>
</article>
```

<a id="count"></a>
## A count that opens what it counts

A number that stands for a set of things on the screen, such as 5 duties or 48 clusters, opens that set. A click, `Enter` or `Space` shows the list beside the content, and `Esc` closes it and puts the focus back on the count. Whoever reads “48 clusters” can then check all 48 without asking.

```html
<div class="vc-stack">
  <p>The agent read 3 laws and kept <button type="button" class="vc-count" data-vc-open="count-duties" aria-haspopup="dialog">5&nbsp;duties</button>, 2 of them reporting duties.</p>
  <div class="vc-grid" style="--vc-grid-min: 13rem; max-width: 30rem">
    <button type="button" class="vc-stat" data-vc-open="count-reporting" aria-haspopup="dialog">
      <span class="vc-stat__label">Reporting duties</span>
      <span class="vc-stat__value">2</span>
      <span class="vc-stat__note">of 5 duties</span>
    </button>
  </div>
</div>
<dialog class="vc-dialog vc-dialog--drawer" id="count-duties" aria-labelledby="count-duties-title">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="count-duties-title">5 duties</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close the duties"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-dialog__body">
    <ol class="vc-stack">
      <li>Report the month's turnover to the statistics office</li>
      <li>Report the persons employed at the end of the month</li>
      <li>Keep the time records of every employee for two years</li>
      <li>Register the packaging before it goes on sale</li>
      <li>Keep the register entry up to date</li>
    </ol>
  </div>
</dialog>
<dialog class="vc-dialog vc-dialog--drawer" id="count-reporting" aria-labelledby="count-reporting-title">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="count-reporting-title">2 reporting duties</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close the reporting duties"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-dialog__body">
    <ol class="vc-stack">
      <li>Report the month's turnover to the statistics office</li>
      <li>Report the persons employed at the end of the month</li>
    </ol>
  </div>
</dialog>
```

- The count is a `<button type="button" class="vc-count">` whose text is the number with its unit, “5 duties”. A keyboard reaches it, its name says what opens, and `aria-haspopup="dialog"` tells a screen reader that a dialog opens. A stat card that opens what it counts is itself the button, `button.vc-stat`, with spans for its parts.
- What opens is that set and nothing else: as many things as the count says, under a title that repeats the count. A list too long for one screen gets filters, each with its own count.
- A figure that isn't a set, such as a price or a share, opens where it comes from instead: its inputs, their sources and the arithmetic.
- Pointing at a count may mark where its things are on the screen, but the mark only adds: the list itself opens on a click or a key.
- `countProblems(html)` from `scripts/lib/counts.mjs` reports a count that isn't a button, holds no number or opens nothing on the page. `scripts/check-dialog-render.mjs` opens the count above with `Enter`, counts what its list holds and closes it with `Esc`.

## Legend

Square keys in the order of the six colour-blind-safe series; from the seventh on, a key takes the rest's grey, and beyond six series a table or small multiples say more (see [Palettes](guidelines-data-viz.md#palettes)). `--vc-series` gives a key any colour.

```html
<ul class="vc-legend">
  <li>Procurement</li>
  <li>Strategy</li>
  <li>Public sector</li>
  <li>Rail</li>
  <li>Supply chain</li>
  <li>Logistics</li>
  <li>Innovation</li>
</ul>
```

## Chart frame

`.vc-chart` is a `<figure>` with a title, a subtitle, the chart, a legend and a source line, unboxed; inside an exhibit, the exhibit gives the caption, the rule and the source. Vici includes no charting library: draw with SVG, D3, Observable Plot or Vega-Lite, grey with one point, and take the colours from the `--vc-data-*` tokens. Which form to choose is on [Exhibits and charts](guidelines-data-viz.md#forms).

**Gates met while Vici 2.0 was rebuilt Of 53, after the evidence run of each task, Tasks 4 to 15**

Source: the evidence runs in `history/rework/GATES.md`, 3 December 2026.

### Anatomy

The frame around a chart you draw yourself. Give the SVG a `width` and `height`, the size you drew it at, and wrap it in `.vc-chart__plot`: the chart keeps that size, so its labels keep theirs, and in a narrower column the plot scrolls sideways (with `vici.js` it also takes the focus, so the keyboard can scroll it). Label the bars directly, and draw them square.

```html
<figure class="vc-chart">
  <figcaption>
    <p class="vc-chart__title">Net relief a year by option</p>
    <p class="vc-chart__subtitle">In € million</p>
  </figcaption>
  <div class="vc-chart__plot">
    <svg viewBox="0 0 560 104" width="560" height="104" role="img" aria-label="Bar chart: merge up to 1.51, register lookup up to 1.45, keep both 0, in € million.">
      <line class="vc-chart__grid" x1="128" x2="128" y1="0" y2="104"/>
      <text class="vc-chart__axis" x="120" y="23" text-anchor="end">Merge</text>
      <rect x="128" y="8" width="242" height="22" style="fill: var(--vc-data-point)"/>
      <text class="vc-chart__axis" x="378" y="23" style="fill: var(--vc-point); font-weight: 600">€1.51m</text>
      <text class="vc-chart__axis" x="120" y="57" text-anchor="end">Register lookup</text>
      <rect x="128" y="42" width="232" height="22" style="fill: var(--vc-data-rest)"/>
      <text class="vc-chart__axis" x="368" y="57" style="fill: var(--vc-text)">€1.45m</text>
      <text class="vc-chart__axis" x="120" y="91" text-anchor="end">Keep both</text>
      <text class="vc-chart__axis" x="136" y="91" style="fill: var(--vc-text)">€0</text>
    </svg>
  </div>
  <p class="vc-chart__source">Source: Duty Radar, step 4, after the federal compliance-cost method (Destatis guide, February 2026).</p>
</figure>
```

## Risk matrix

Issues placed by how much they would hurt and how likely they are, both from 1 to 5: impact up, likelihood across. A cell's band follows impact times likelihood: low from 1 to 4, medium from 5 to 9, high from 10 to 15, critical from 16 to 25. Every cell shows its score in the corner and the key names the bands in words, so the bands never rest on colour alone. The bands use the status colours because the data really is good or bad.

Each issue is a numbered ink square in its cell. What is left of an issue after an answer is the same marker, hollow, in its new cell, and a marker a card points at stands under the highlighter (`aria-current="true"`). The numbers sit in a table one click away, as every chart in Vici offers them.

Where a marker's size tells what the issue puts at stake, as a canvas's expected euros a year do, it takes `vc-risk__marker--sm` or `vc-risk__marker--lg` either side of the default: three steps the prototype draws from its own figures, such as thirds of the largest. The key names each size used in words and the table carries the figures, so a size never stands for a number on its own.

```html
<figure class="vc-risk" aria-labelledby="rm-title">
  <figcaption>
    <p class="vc-chart__title" id="rm-title">Five issues by impact and likelihood</p>
    <p class="vc-chart__subtitle">Impact and likelihood from 1 to 5; each cell shows its score, impact times likelihood</p>
  </figcaption>
  <div class="vc-risk__plot">
    <p class="vc-risk__axis vc-risk__axis--impact">Impact</p>
    <div class="vc-risk__grid">
      <span class="vc-risk__tick">5</span>
      <div class="vc-risk__cell" data-impact="5" data-likelihood="1" data-band="medium"><span class="vc-risk__score">5</span></div>
      <div class="vc-risk__cell" data-impact="5" data-likelihood="2" data-band="high"><span class="vc-risk__score">10</span></div>
      <div class="vc-risk__cell" data-impact="5" data-likelihood="3" data-band="high"><span class="vc-risk__score">15</span><span class="vc-risk__marker vc-risk__marker--lg" data-impact="5" data-likelihood="3" aria-label="Issue 5: A sea route closes">5</span></div>
      <div class="vc-risk__cell" data-impact="5" data-likelihood="4" data-band="critical"><span class="vc-risk__score">20</span></div>
      <div class="vc-risk__cell" data-impact="5" data-likelihood="5" data-band="critical"><span class="vc-risk__score">25</span></div>
      <span class="vc-risk__tick">4</span>
      <div class="vc-risk__cell" data-impact="4" data-likelihood="1" data-band="low"><span class="vc-risk__score">4</span></div>
      <div class="vc-risk__cell" data-impact="4" data-likelihood="2" data-band="medium"><span class="vc-risk__score">8</span><span class="vc-risk__marker" data-impact="4" data-likelihood="2" aria-label="Issue 3: A key customer leaves">3</span><span class="vc-risk__marker vc-risk__marker--residual vc-risk__marker--sm" data-impact="4" data-likelihood="2" aria-label="Issue 1 after the answer">1</span></div>
      <div class="vc-risk__cell" data-impact="4" data-likelihood="3" data-band="high"><span class="vc-risk__score">12</span></div>
      <div class="vc-risk__cell" data-impact="4" data-likelihood="4" data-band="critical"><span class="vc-risk__score">16</span><span class="vc-risk__marker vc-risk__marker--lg" data-impact="4" data-likelihood="4" aria-label="Issue 1: Freight rates fall">1</span></div>
      <div class="vc-risk__cell" data-impact="4" data-likelihood="5" data-band="critical"><span class="vc-risk__score">20</span></div>
      <span class="vc-risk__tick">3</span>
      <div class="vc-risk__cell" data-impact="3" data-likelihood="1" data-band="low"><span class="vc-risk__score">3</span></div>
      <div class="vc-risk__cell" data-impact="3" data-likelihood="2" data-band="medium"><span class="vc-risk__score">6</span></div>
      <div class="vc-risk__cell" data-impact="3" data-likelihood="3" data-band="medium"><span class="vc-risk__score">9</span></div>
      <div class="vc-risk__cell" data-impact="3" data-likelihood="4" data-band="high"><span class="vc-risk__score">12</span><span class="vc-risk__marker" data-impact="3" data-likelihood="4" aria-label="Issue 2: Emission allowances">2</span></div>
      <div class="vc-risk__cell" data-impact="3" data-likelihood="5" data-band="high"><span class="vc-risk__score">15</span></div>
      <span class="vc-risk__tick">2</span>
      <div class="vc-risk__cell" data-impact="2" data-likelihood="1" data-band="low"><span class="vc-risk__score">2</span></div>
      <div class="vc-risk__cell" data-impact="2" data-likelihood="2" data-band="low"><span class="vc-risk__score">4</span><span class="vc-risk__marker vc-risk__marker--sm" data-impact="2" data-likelihood="2" aria-label="Issue 4: Port fees rise">4</span></div>
      <div class="vc-risk__cell" data-impact="2" data-likelihood="3" data-band="medium"><span class="vc-risk__score">6</span></div>
      <div class="vc-risk__cell" data-impact="2" data-likelihood="4" data-band="medium"><span class="vc-risk__score">8</span></div>
      <div class="vc-risk__cell" data-impact="2" data-likelihood="5" data-band="high"><span class="vc-risk__score">10</span></div>
      <span class="vc-risk__tick">1</span>
      <div class="vc-risk__cell" data-impact="1" data-likelihood="1" data-band="low"><span class="vc-risk__score">1</span></div>
      <div class="vc-risk__cell" data-impact="1" data-likelihood="2" data-band="low"><span class="vc-risk__score">2</span></div>
      <div class="vc-risk__cell" data-impact="1" data-likelihood="3" data-band="low"><span class="vc-risk__score">3</span></div>
      <div class="vc-risk__cell" data-impact="1" data-likelihood="4" data-band="low"><span class="vc-risk__score">4</span></div>
      <div class="vc-risk__cell" data-impact="1" data-likelihood="5" data-band="medium"><span class="vc-risk__score">5</span></div>
      <span class="vc-risk__tick" aria-hidden="true"></span>
      <span class="vc-risk__tick">1</span>
      <span class="vc-risk__tick">2</span>
      <span class="vc-risk__tick">3</span>
      <span class="vc-risk__tick">4</span>
      <span class="vc-risk__tick">5</span>
    </div>
    <p class="vc-risk__axis vc-risk__axis--likelihood">Likelihood</p>
  </div>
  <ul class="vc-risk__key">
    <li data-band="low">Low, 1 to 4</li>
    <li data-band="medium">Medium, 5 to 9</li>
    <li data-band="high">High, 10 to 15</li>
    <li data-band="critical">Critical, 16 to 25</li>
    <li data-size="sm">Smaller: less at stake</li>
    <li data-size="lg">Larger: more at stake</li>
  </ul>
  <details class="vc-risk__numbers">
    <summary>Show the numbers</summary>
    <div class="vc-table-wrap">
      <table class="vc-table vc-table--compact">
        <thead><tr><th scope="col">Issue</th><th scope="col">Impact</th><th scope="col">Likelihood</th><th scope="col">Score</th><th scope="col">Band</th><th scope="col">At stake a year</th></tr></thead>
        <tbody>
          <tr><th scope="row">1. Freight rates fall</th><td>4</td><td>4</td><td>16</td><td>Critical</td><td>€2.8m</td></tr>
          <tr><th scope="row">2. Emission allowances</th><td>3</td><td>4</td><td>12</td><td>High</td><td>€1.4m</td></tr>
          <tr><th scope="row">3. A key customer leaves</th><td>4</td><td>2</td><td>8</td><td>Medium</td><td>€1.2m</td></tr>
          <tr><th scope="row">4. Port fees rise</th><td>2</td><td>2</td><td>4</td><td>Low</td><td>€300k</td></tr>
          <tr><th scope="row">5. A sea route closes</th><td>5</td><td>3</td><td>15</td><td>High</td><td>€2.5m</td></tr>
          <tr><th scope="row">1. After the answer</th><td>4</td><td>2</td><td>8</td><td>Medium</td><td>€600k</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Markup

The grid places everything in the order of the markup, so a page under a strict security policy needs no style attribute: row by row from impact 5 at the top, a tick and five cells each, then an empty corner and the five likelihood ticks. Every cell carries `data-impact`, `data-likelihood` and `data-band`, and every marker its own `data-impact` and `data-likelihood`, so a test can hold each marker to its cell.

`riskMatrixProblems(html)` from `scripts/lib/risk.mjs` returns an empty list when a matrix has its 25 cells, each in the band its score gives and showing that score, every marker in the cell its impact and likelihood name, a key that names all four bands and a table of the numbers. `band(score)` from the same file gives a score's band.

<a id="horizon"></a>
## Horizon strip

When the issues of a risk matrix arrive, in lanes for spans of time from left to right. Each lane names its span in words, and the issues sit in it as the same numbered markers as on the matrix, so the room follows one issue across both views. A lane with no issue says so, and an arrow under the lanes shows which way time runs. It is one compact row, so it fits under a matrix on a laptop screen.

Here a marker is an image named in words: `role="img"` and an `aria-label` with its number and the issue, such as "Issue 2: Emission allowances". What is left of an issue after an answer is the same hollow marker as on the matrix. The table one click away gives each issue's span with the figures behind it.

```html
<figure class="vc-horizon" aria-labelledby="hz-title">
  <figcaption>
    <p class="vc-chart__title" id="hz-title">When the five issues arrive</p>
    <p class="vc-chart__subtitle">Each issue in the span of years in which it starts to cost money</p>
  </figcaption>
  <ol class="vc-horizon__lanes">
    <li class="vc-horizon__lane">
      <p class="vc-horizon__label">Now<span class="vc-horizon__span">within a year</span></p>
      <ul class="vc-horizon__markers">
        <li><span class="vc-risk__marker" role="img" aria-label="Issue 1: Freight rates fall">1</span></li>
        <li><span class="vc-risk__marker" role="img" aria-label="Issue 2: Emission allowances">2</span></li>
      </ul>
    </li>
    <li class="vc-horizon__lane">
      <p class="vc-horizon__label">Soon<span class="vc-horizon__span">in one to three years</span></p>
      <ul class="vc-horizon__markers">
        <li><span class="vc-risk__marker" role="img" aria-label="Issue 3: A key customer leaves">3</span></li>
        <li><span class="vc-risk__marker" role="img" aria-label="Issue 4: Port fees rise">4</span></li>
        <li><span class="vc-risk__marker" role="img" aria-label="Issue 5: A sea route closes">5</span></li>
      </ul>
    </li>
    <li class="vc-horizon__lane">
      <p class="vc-horizon__label">Later<span class="vc-horizon__span">after three years</span></p>
      <p class="vc-horizon__empty">None</p>
    </li>
  </ol>
  <details class="vc-risk__numbers">
    <summary>Show the numbers</summary>
    <div class="vc-table-wrap">
      <table class="vc-table vc-table--compact">
        <thead><tr><th scope="col">Issue</th><th scope="col">When</th><th scope="col">Score</th><th scope="col">Band</th></tr></thead>
        <tbody>
          <tr><th scope="row">1. Freight rates fall</th><td>Now</td><td>16</td><td>Critical</td></tr>
          <tr><th scope="row">2. Emission allowances</th><td>Now</td><td>12</td><td>High</td></tr>
          <tr><th scope="row">3. A key customer leaves</th><td>Soon</td><td>8</td><td>Medium</td></tr>
          <tr><th scope="row">4. Port fees rise</th><td>Soon</td><td>4</td><td>Low</td></tr>
          <tr><th scope="row">5. A sea route closes</th><td>Soon</td><td>15</td><td>High</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Markup

The lanes are an ordered list, earliest first: two to six `.vc-horizon__lane` items, each with a `.vc-horizon__label` and either a list of markers in `.vc-horizon__markers` or a `.vc-horizon__empty` line. The lanes share the width equally and need no style attribute. Each lane puts its name over its markers, and on a phone the years go under the name.

`horizonProblems(html)` from `scripts/lib/horizon.mjs` returns an empty list when a strip has a name, two to six lanes that name their span, a word in every empty lane, every marker an image named in words with its number and in one lane only, a key for any sized markers and a table of the numbers.
