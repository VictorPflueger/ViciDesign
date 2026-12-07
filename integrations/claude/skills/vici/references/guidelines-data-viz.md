<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/data-viz.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/data-viz.html -->

# Exhibits and charts

An exhibit proves one claim. It has a number and a caption, one point and everything else grey, and a source line underneath.

On this page: [The exhibit](#the-exhibit) · [Grey with one point](#one-point) · [Choose the form](#forms) · [Palettes](#palettes) · [Rules](#rules) · [Outside the browser](#outside-the-browser)

## The exhibit

An exhibit is a `<figure class="vc-exhibit">`: a caption with its number over an ink rule, the figure itself, and a source line under it. The claim above it says what it proves.

```html
<div class="vc-stack vc-stack--lg">
<h3 class="vc-claim">Merging the two reports saves businesses <mark>up to €1.51m a year</mark>.</h3>
<figure class="vc-exhibit">
  <figcaption><span class="vc-exhibit__no">Exhibit 1</span>Net relief a year by option, in € million</figcaption>
  <div class="vc-bars" style="--vc-bars-ticks: 4">
    <div class="vc-bars__row is-point"><span class="vc-bars__label">Merge<small>Both ask for the same items</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 94.4"></span></span><span class="vc-bars__value">€1.51m</span></div>
    <div class="vc-bars__row"><span class="vc-bars__label">Register lookup<small>The register holds the data</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 90.6"></span></span><span class="vc-bars__value">€1.45m</span></div>
    <div class="vc-bars__row"><span class="vc-bars__label">Keep both<small>Both reports stay as they are</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 0"></span></span><span class="vc-bars__value">€0</span></div>
    <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>0.4</span><span>0.8</span><span>1.2</span><span>1.6</span></div>
  </div>
  <p class="vc-exhibit__source">Source: Duty Radar, step 4, after the federal compliance-cost method (Destatis guide, February 2026): €38.60 an hour, 10 minutes a report, 12 reports a year, for at most 22,217 businesses, all assumed to file both (public counts for 2025).</p>
</figure>
</div>
```

- The caption opens with the exhibit's number in `.vc-exhibit__no`, then says what the exhibit shows and in which unit. On a screen with steps, number by step: Exhibit 4.1 and 4.2 on step 4. A German page writes “Abbildung”.
- The figure is bars (`.vc-bars`) to compare a few values, a table to give exact ones, or a chart you draw in SVG.
- The source line, `.vc-exhibit__source`, starts with “Source:” and says where the figures come from and as of when.
- `npm run check` holds every exhibit on the docs and the starters to these parts and to one point at most. A prototype's own tests run the same rule: `exhibitProblems(html)` from `scripts/lib/exhibit.mjs` lists what an exhibit lacks.

Bars are rows of HTML. Each row holds a label with an optional note in `<small>`, a track whose bar is `--value` per cent of it long (0 to 100), and the value. The track's hairlines mark the ticks, three intervals unless `--vc-bars-ticks` sets another number, and `.vc-bars__axis` gives each tick its number. Below 480 px a label stands above its track.

<a id="one-point"></a>
## Grey with one point

Every bar starts grey (`--vc-data-rest`). The one that proves the claim is the point: `.is-point` on its row draws its bar in `--vc-data-point` and its value in `--vc-point`. In a table, `.is-point` on a row puts the row under the highlighter. The claim's marked figure and the exhibit's point are the same figure, so the viewer finds the proof at once, and the key figures above never contradict it.

```html
<figure class="vc-exhibit">
  <figcaption><span class="vc-exhibit__no">Exhibit 2</span>The three options and their net relief a year</figcaption>
  <div class="vc-table-wrap"><table class="vc-table">
    <thead><tr><th scope="col">Option</th><th scope="col">What it rests on</th><th scope="col" class="vc-num">Net relief a year</th></tr></thead>
    <tbody>
      <tr class="is-point"><th scope="row">Merge</th><td>Both reports ask for the same items</td><td class="vc-num">€1.51m</td></tr>
      <tr><th scope="row">Register lookup</th><td>The register holds the data</td><td class="vc-num">€1.45m</td></tr>
      <tr><th scope="row">Keep both</th><td>Both reports stay as they are</td><td class="vc-num">€0</td></tr>
    </tbody>
  </table></div>
  <p class="vc-exhibit__source">Source: Duty Radar, step 4, as Exhibit 1.</p>
</figure>
```

Colour the point and nothing else. An exhibit with two points makes the room choose between them, and `npm run check` fails it.

<a id="forms"></a>
## Choose the form

The question an exhibit answers decides its form:

**Which form answers which question**

| Question | Form | How |
| --- | --- | --- |
| How do a few things compare? | Bars | Sorted by value unless their order means something, starting at zero, the point in merlot |
| What exactly are the values? | A table | Numbers right-aligned in tabular figures, the point's row under the highlighter |
| How did something change over time? | A line chart in SVG | The point's line in `--vc-data-point`, the others in `--vc-data-rest`, each line named at its end |
| In what order does it happen, and where does the time go? | A sequence | A `.vc-timeline` in the exhibit, each step's time where a timeline has its date; `.is-point` puts the point step's square and time in merlot |
| What share of a whole? | Bars of shares | Never a pie or a donut: angles are hard to compare |
| How do several categories change? | Small multiples | One small chart per category on one scale, instead of a seventh colour |
| What does one number say? | A key figure | `.vc-stat`: a label above, the figure with its unit, and below it what it counts or assumes |

Vici has no charting library. For a chart that isn't bars, draw SVG with the tokens: `--vc-data-rest` and `--vc-data-point` for the data, `--vc-chart-grid` for hairline gridlines behind it, and `--vc-chart-axis` for axis numbers at 14 px in tabular figures. Draw the chart at the size it is shown, so its text stays at that size, and give the SVG `role="img"` with an `aria-label` that states the finding.

## Palettes

Most exhibits need two colours, the rest and the point. Where a chart has to tell categories apart, six series stay apart under every common kind of colour blindness; beyond six, use a table or small multiples. The sequential and diverging ramps colour a scale, such as a heat map.

### Point and rest, light theme

pointrest

### Point and rest, dark theme

pointrest

### Categorical, light theme

123456

### Categorical, dark theme

123456

### Sequential, light theme

1234567

### Sequential, dark theme

1234567

### Diverging, light theme

1234567

### Diverging, dark theme

1234567

**Exhibit 3:Smallest distance between any two of the six series, in ΔOK, by kind of colour vision**

| Theme | Normal | Protanopia | Deuteranopia | Tritanopia |
| --- | --- | --- | --- | --- |
| Light | 0.116 | 0.110 | 0.101 | 0.084 |
| Dark | 0.109 | 0.105 | 0.101 | 0.113 |

Source: the tokens, measured by the build under simulated protanopia, deuteranopia and tritanopia; `scripts/check-tokens.mjs` fails `npm run check` when two series come too close.

**The chart palettes**

| Palette | Tokens | Use |
| --- | --- | --- |
| Point and rest | `--vc-data-point` `--vc-data-rest` | Every exhibit: the point in merlot, rose at night, and the rest grey |
| Categorical | `--vc-data-1`…`6` | Categories a reader must tell apart, always in this order: merlot, blue, amber, green, rose and grey |
| Sequential | `--vc-seq-1`…`7` | One merlot ramp from pale to ink, for a scale from low to high |
| Diverging | `--vc-div-1`…`7` | Blue below the middle, merlot above it and a quiet neutral at the middle |

The value of every colour in both themes is on [Tokens](start-tokens.md#all-tokens).

## Rules

Do

Start bars at zero, sort them by value unless their order means something, and give the unit in the caption.

Don't

Don't draw a pie or a donut. Angles are hard to compare, and a pie is round where Vici is square: use bars.

Do

Name lines and bars where they are. A legend (`.vc-legend`, with square keys) makes the eye travel; use one only where names don't fit.

Don't

Don't use a status colour for a series. A red line reads as bad news, so use red only when the data is.

- Show a change's direction in its shape as well as its colour: a key figure's change is a square tint with an arrow (`.vc-stat__delta--up`, `.vc-stat__delta--down`).
- Offer the numbers as a table too. A chart sums them up; it doesn't replace them for a reader who can't see it.
- An exhibit keeps its colours in print, even without background graphics: `.vc-exhibit`, `.vc-bars` and `.vc-figures` set `print-color-adjust: exact`. A [report](components-report.md) prints as a deck on A4 landscape.

<a id="two-scales"></a>
### Two scales meet once, in words

Where a level from 0 to 4 stands beside a score from 0 to 100, one line under them says how one becomes the other, at the size of the text around it: “Level 4 is 100 points; a layer scores 25 times its blocks' weighted mean level.” Without it a room reads the 4 and the 100 as two verdicts. Say it once, where both scales show, not in a tooltip or only in the guide.

<a id="unknowns"></a>
### An unknown never looks like a finding

A value that missing information sets is marked provisional, in words and in its mark, and the legend keeps it apart from the values the evidence sets. Sovereignty Assessment caps a building block at level 2 when no source names its maker: that 2 reads “level 2, provisional, maker not determined”, its figure carries a dashed rule, and its legend has a key of its own, “provisional: at most level 2”, beside the evidenced 2. A check that couldn't run on a part says “can't be checked” for that part, never “passed”: “0 % of 2 checked; 3 can't be checked, operator not determined”.

- Mark the value with `data-vc-provisional`: on a key figure (`vc-stat`) its value gets a dashed rule, on a legend item (`vc-legend`) an empty square with a dashed edge. Colour alone never marks it.
- Say it in words: “provisional” (“vorläufig”) in the value or its note, and what is missing.
- Mark a part a check couldn't run on with `data-vc-check="unchecked"`, and say “can't be checked” (“nicht prüfbar”) and why.
- `provisionalProblems(html)` from `scripts/lib/provisional.mjs` reports a provisional value without its word, a legend beside provisional values without their key, and an unchecked part that reads as passed; the vici skill's `check-page.mjs` runs it on every page.

Weakest essential block

Level 2 of 4, provisional

Software platform under ELSTER · maker not determined

- Level 2: made outside the EU, not open source
- provisional: maker or operator not determined, at most level 2

## Outside the browser

The same palettes ship as Power BI themes, a Python module for matplotlib and plotly, a Streamlit theme and `dist/tokens.json`. Each draws grey first: Power BI's bar and column charts start grey until you colour the point, and Python's `colors(n, point=i)` gives grey bars with one in the point colour. See [Integrations](start-integrations.md).
