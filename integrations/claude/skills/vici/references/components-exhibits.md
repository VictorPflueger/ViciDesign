<!-- Written by scripts/build.mjs from src/docs/pages/components/exhibits.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/exhibits.html -->

# Exhibits

A Vici screen makes one claim and proves it. The claim carries its figure under the highlighter, the key figures say what is at stake, numbered exhibits show where the figure comes from, and the decision bar asks a person to decide. Every example on this page is Duty Radar at step 4, where it prices three ways to handle two reports.

On this page: [Claim](#claim) · [The highlighter](#mark) · [Key figures](#key-figures) · [Exhibit](#exhibit) · [Bars](#bars) · [Decision bar](#decision-bar)

## Claim

The screen's action title: one sentence in the serif that says what the screen shows, with its figure and its unit. Make it the screen's main heading. It wraps balanced, 30 characters wide at most, and the words that carry the figure go in `<mark>`.

```html
<h2 class="vc-claim">Merging the two reports saves businesses <mark>up to €1.51m a year</mark>.</h2>
```

- One claim per screen. A screen that needs two claims is two screens.
- Before a decision the claim says what is at stake; after it, the result the person chose.
- Write a sentence that could be wrong: a figure, its unit and a verb. [Claims and captions](guidelines-writing.md#claims-and-captions) has the rules for the words.

<a id="mark"></a>
## The highlighter

A hard-edged band of highlighter rose behind the figure and the words that carry it, from the figure alone to six words, never a whole sentence. `<mark>` draws it in running text, and `.vc-mark` on an element that has to stay what it is, such as a link to the exhibit behind a figure. It is the one gradient Vici draws; it prints, and under Windows contrast themes it takes the system's Mark colour.

```html
<p>Register lookup nets businesses <mark>€1.85m a year</mark> against the administration's €0.39m of lookups, plus €0.25m once.</p>
<p><a class="vc-mark" href="#bars">Exhibit 4.1</a> compares the three options.</p>
```

When a figure changes, `Vici.figure()` sets the new text and draws the stroke again, left to right in 400 ms. Under reduced motion the mark is simply there. [Motion](guidelines-motion.md#the-highlighter) shows it live. It takes a key figure, its value or any element, by itself or by its id, and keeps the figure's unit and a value a page has struck through in front (`s.vc-stat__was`, under [Key figures](#key-figures)). A claim's own mark, given an id, takes the new words and draws again.

```js
Vici.figure('relief', '€1.45m');                  // the new figure, marked
Vici.figure('relief', '€1.45m', { mark: false });  // the new figure, without a mark
Vici.figure('claim-figure', 'up to €1.45m a year'); // a claim's <mark id="claim-figure">, drawn again
```

## Key figures

Two to four figures in a row under the claim, kept apart by hairlines: `.vc-figures` around one `.vc-stat` for each. A key figure has a label, its value in the serif with the unit beside it, and a note that says what it counts or what it assumes. A figure that counts things on the screen is a button that opens them; [Count](components-data.md#count) shows how.

```html
<div class="vc-figures">
  <article class="vc-stat">
    <p class="vc-stat__label">Asked twice</p>
    <p class="vc-stat__value">203<span class="vc-stat__unit">of 745</span></p>
    <p class="vc-stat__note">duties in clusters</p>
  </article>
  <article class="vc-stat">
    <p class="vc-stat__label">Relief at stake a year</p>
    <p class="vc-stat__value"><span class="vc-stat__unit vc-stat__unit--before">up to</span>€1.51m</p>
    <p class="vc-stat__note">assumed: 22,217 file both</p>
  </article>
  <article class="vc-stat">
    <p class="vc-stat__label">Reporting duties cut</p>
    <p class="vc-stat__value">0<span class="vc-stat__unit">of 107</span></p>
    <p class="vc-stat__note">a third of 320</p>
  </article>
</div>
```

The parts of a key figure:

| Part | What it holds |
| --- | --- |
| `.vc-stat__label` | What the figure is, in a few words |
| `.vc-stat__value` | The number, in the serif with tabular figures |
| `.vc-stat__unit`, `--before` | Its unit or its base beside it, in the text face; `--before` puts it in front, as in “up to” |
| `s.vc-stat__was` | The value before a decision moved it, struck through, with an arrow to the new value |
| `.vc-stat__delta`, `--up`, `--down` | A change since the last reading, in a square tint with an arrow; `--up` means good and `--down` bad, whichever way the number moved |
| `.vc-stat__note` | What it counts or what it assumes |
| `.vc-stat__also`, `data-vc-part` | What a figure that covers part of the data leaves out |

When a decision moves a figure during a demo, the figure keeps where it came from: the old value struck through before the new one, and the note says what moved it.

```html
<article class="vc-stat">
  <p class="vc-stat__label">Unexplained a year</p>
  <p class="vc-stat__value"><s class="vc-stat__was">€14,146</s>€1,644</p>
  <p class="vc-stat__note">€12,501 a year approved</p>
</article>
```

<a id="stat-also"></a>
A figure that covers part of the data on purpose never contradicts the screen. The weakest critical link counts only the blocks a service can't run without; when a block outside that part sits lower, a `p.vc-stat__also` line under the value says so in words, and the figure names the part it covers in `data-vc-part`. Whoever sees level 4 on the figure and level 0 further down then reads why, instead of doubting both.

```html
<article class="vc-stat" data-vc-part="critical blocks">
  <p class="vc-stat__label">Weakest critical link</p>
  <p class="vc-stat__value">Level 4<span class="vc-stat__unit">of 4</span></p>
  <p class="vc-stat__note">Data centre and 4 more at this level</p>
  <p class="vc-stat__also">Lowest overall: SDK distribution, level 0, not critical</p>
</article>
```

## Exhibit

The proof: a `figure.vc-exhibit` with a numbered caption over an ink rule, the figure itself (a table, bars or a chart), and a line under it that names the source. Number exhibits by step, so Exhibit 4.1 is the first on step 4; in German the caption says Abbildung.

```html
<figure class="vc-exhibit">
  <figcaption><span class="vc-exhibit__no">Exhibit 1</span>One run on 31 laws</figcaption>
  <div class="vc-table-wrap">
    <table class="vc-table vc-table--compact">
      <tbody>
        <tr><th scope="row">Read</th><td>31 laws, 778 sections, 4,904 sentences</td></tr>
        <tr><th scope="row">Found</th><td>745 duties, 320 of them reporting duties</td></tr>
        <tr class="is-point"><th scope="row">Asked twice</th><td>203 duties in 48 clusters</td></tr>
        <tr><th scope="row">Priced</th><td>Two monthly reports: up to €3.70m a year for businesses</td></tr>
        <tr><th scope="row">Decided</th><td>By a person, with a reason. Nothing is sent.</td></tr>
      </tbody>
    </table>
  </div>
  <p class="vc-exhibit__source">Source: the agent's run, a replay of release 1.0.0's run R1 in which no model is called.</p>
</figure>
```

In a table, the row that is the point carries the highlighter across its cells: `tr.is-point`. An exhibit has one point at most, and every exhibit names its source. `npm run check` fails on an exhibit without a number or a source line, or with two points.

## Bars

A bar chart in HTML rows of label, track and value. The bars are grey; the row that is the point draws its bar and its value in the point colour. `--value` sets a bar's length from 0 to 100, `--vc-bars-ticks` the number of intervals on the track (three unless set), and `.vc-bars__axis` numbers the ticks, one number more than intervals. Give the rows `role="img"` and a label that reads the chart out.

```html
<figure class="vc-exhibit">
  <figcaption><span class="vc-exhibit__no">Exhibit 4.1</span>Net relief a year by option, in € million</figcaption>
  <div class="vc-bars" style="--vc-bars-ticks: 4" role="img" aria-label="Net relief a year: merge up to 1.51, register lookup up to 1.45, keep both 0, in € million">
    <div class="vc-bars__row is-point"><span class="vc-bars__label">Merge<small>Both ask for the same items</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 94.4"></span></span><span class="vc-bars__value">€1.51m</span></div>
    <div class="vc-bars__row"><span class="vc-bars__label">Register lookup<small>The register holds the data</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 90.6"></span></span><span class="vc-bars__value">€1.45m</span></div>
    <div class="vc-bars__row"><span class="vc-bars__label">Keep both<small>Both reports stay as they are</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 0"></span></span><span class="vc-bars__value">€0</span></div>
    <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>0.4</span><span>0.8</span><span>1.2</span><span>1.6</span></div>
  </div>
  <p class="vc-exhibit__source">Source: Duty Radar, step 4, after the federal compliance-cost method (Destatis guide, February 2026): €38.60 an hour, 10 minutes a report, 12 reports a year, for at most 22,217 businesses, all assumed to file both (public counts for 2025).</p>
</figure>
```

- The axis starts at zero, and every bar shows its value.
- Sort the rows by value unless their order means something, such as the steps of a run.
- On a phone the label moves above its bar.
- For more than one series, or a series over time, choose the form on [Exhibits and charts](guidelines-data-viz.md#forms).

## Decision bar

Where the run waits for a person: `.vc-turn`, a region named “Your turn” (“Du bist dran”), with the ask in one sentence of 75 characters at most, so it stays one line on a projector, the one primary action and its alternatives. A decision shows in the button that made it, pressed and with its check, and it moves the key figures. The bar stays in view while the exhibits scroll.

```html
<div class="vc-turn" role="region" aria-label="Your turn">
  <p class="vc-turn__text"><strong class="vc-turn__title">Your turn</strong>Decide what goes into the dossier. Only your decision moves the key figures.</p>
  <button type="button" class="vc-button" aria-pressed="false"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Approve merge</button>
  <button type="button" class="vc-button vc-button--secondary" aria-pressed="false"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Approve register lookup</button>
  <button type="button" class="vc-button vc-button--secondary" aria-pressed="false"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Keep both</button>
</div>
```

- Name the region “Your turn”, so a screen reader can jump to it.
- One primary action. The others are secondary, and keeping things as they are is always one of them.
- Only a person decides. After the decision the pressed button keeps its check, the claim states the result, and Undo is within reach.
