<!-- Written by scripts/build.mjs from src/docs/pages/components/report.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/report.html -->

# Report

The document a run ends in. On screen its pages are landscape sheets of paper; printed or saved as PDF they run on A4 landscape, as a deck, and every page carries the prototype's footer: what made it, where to find it, who built it and the page number.

On this page: [Pages](#pages) · [Printing and PDF](#printing) · [A file of its own](#file) · [What goes in it](#content) · [Check](#check)

## Pages

`.vc-report` is a column of `.vc-report__page` sections. The first is the cover, `.vc-report__cover`: the prototype at the top in `.vc-report__brand`, the title and one sentence in `.vc-report__heading`, and the facts of the run at the foot in `.vc-report__meta`. Each page after it starts a new sheet when printed, and a long page runs on over as many sheets as it needs.

A report names its language with `lang` and carries `data-theme="light"`, so its sheets stay light in the dark theme too, lying on the page's own dark background: it ends on paper. The title, `.vc-report__title`, is the report's one top heading. In a file of its own it is the `h1` and every page opens with an `h2`; inside a page that shows more, it sits one level below the heading around it, as in the example, where the title is an `h3` and the pages open with an `h4`.

```html
<article class="vc-report" id="demo-report" lang="en-GB" data-theme="light" data-vc-footer-start="Created with PESTEL Challenger&#10;https://victorpflueger.github.io/PESTEL-challenger/" data-vc-footer-end="Built by Victor Pflüger · page " data-vc-footer-of=" of ">
  <section class="vc-report__page vc-report__cover" aria-labelledby="demo-report-title">
    <p class="vc-report__brand"><span class="vc-icon vc-icon--radar" aria-hidden="true"></span>PESTEL Challenger</p>
    <div class="vc-report__heading">
      <h3 class="vc-report__title" id="demo-report-title">Kestrel Valves: the outside forces, challenged</h3>
      <p class="vc-report__subtitle">Six dimensions rated, three under pressure, and what the team will do about each.</p>
      <p class="vc-cluster vc-cluster--sm"><span class="vc-tag vc-tag--feature"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>AI-generated analysis for discussion</span><span class="vc-tag">Fictional company, illustrative figures</span></p>
    </div>
    <dl class="vc-report__meta">
      <dt>Date</dt><dd>24 November 2026</dd>
      <dt>Mode</dt><dd>Simulation, three recorded agents</dd>
      <dt>Sector</dt><dd>Industrial valves, Germany</dd>
      <dt>Language</dt><dd>English</dd>
    </dl>
  </section>
  <section class="vc-report__page" aria-labelledby="demo-report-summary">
    <h4 id="demo-report-summary">The chosen responses cut what is at stake to <mark>€1.1&nbsp;m a year</mark></h4>
    <p>Three of six dimensions are under pressure. The largest threat is the carbon price on castings: about €1.9&nbsp;million a year at stake, of which the chosen responses leave €0.6&nbsp;million.</p>
    <figure class="vc-exhibit">
      <figcaption><span class="vc-exhibit__no">Exhibit 1</span>Before and after the responses, estimated</figcaption>
      <table class="vc-table">
        <thead><tr><th scope="col">Figure</th><th scope="col" class="vc-num">Before</th><th scope="col" class="vc-num">After</th></tr></thead>
        <tbody>
          <tr class="is-point"><th scope="row">At stake a year</th><td class="vc-num">€3.4&nbsp;m</td><td class="vc-num">€1.1&nbsp;m</td></tr>
          <tr><th scope="row">Dimensions under pressure</th><td class="vc-num">3 of 6</td><td class="vc-num">1 of 6</td></tr>
          <tr><th scope="row">Readiness</th><td class="vc-num">41 of 100</td><td class="vc-num">68 of 100</td></tr>
        </tbody>
      </table>
      <p class="vc-exhibit__source">Source: the agents' estimates from the inputs on the cover, for a fictional company; code computed every total.</p>
    </figure>
  </section>
  <section class="vc-report__page" aria-labelledby="demo-report-about">
    <h4 id="demo-report-about">About this report</h4>
    <p>Public information only: never enter confidential, personal or otherwise protected data. The figures are estimates the agents made from the inputs above; code computed every score and total.</p>
    <p>Created with PESTEL Challenger, <a href="https://victorpflueger.github.io/PESTEL-challenger/">victorpflueger.github.io/PESTEL-challenger</a>.</p>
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
  </section>
  <footer class="vc-report__footer"><span>Created with PESTEL Challenger · https://victorpflueger.github.io/PESTEL-challenger/</span><span>Built by Victor Pflüger</span></footer>
</article>
```

<a id="printing"></a>
## Printing and PDF

A report prints alone, whatever else the page shows. `Vici.report.print(report)` copies it into a container at the end of `body` marked `data-vc-print`, which the print styles show instead of the page, opens the browser's print dialog and takes the copy away afterwards. A button with `data-vc-report-print="<report id>"` does the same without a script of its own. Saving as PDF is the print dialog's own choice, so the button says what the person gets, such as “Save as PDF”. In print the page takes the light colour scheme, so in the dark theme the margins print white too, with the background graphics on.

Someone who presses Ctrl+P instead should get the report too. `Vici.report.prepare(report)` makes the copy without printing and returns the function that removes it:

```js
let undo = null;
addEventListener('beforeprint', () => { if (report.isConnected) undo = Vici.report.prepare(report); });
addEventListener('afterprint', () => { if (undo) undo(); undo = null; });
```

The pages run on A4 landscape with margins of 14 mm at the top, 16 mm at the sides and 18 mm at the foot. The footer's words live on the report, in its own language, and Vici writes them into the page's margin boxes:

**The footer's words, as attributes of the report**

| Attribute | Where it prints | Example |
| --- | --- | --- |
| `data-vc-footer-start` | Bottom left; a line break starts a second line | Created with PESTEL Challenger, then the address on its own line |
| `data-vc-footer-end` | Bottom right, before the page number | “Built by Victor Pflüger · page ”, in German “Erstellt von Victor Pflüger · Seite ” |
| `data-vc-footer-of` | Between the page number and the count | “ of ”, in German “ von ” |
| `data-vc-notice` | Top of every page, in merlot | “Stopped at the budget cap: this report is incomplete.” |

Chrome and Edge print margin boxes from version 131, so there the footer carries the page number as “page 2 of 5”. Firefox and Safari have none: there `.vc-report__footer`, the report's last element, stands fixed at the foot of the page instead, without page numbers, and a browser that repeats fixed elements on every printed page, as Firefox does, prints it on each. Give it the same words, so no browser prints a page without its footer. CSS learns of margin boxes through `@supports at-rule(@bottom-left)`, which Chrome answers from version 148; for versions 131 to 147, `Vici.report.prepare()` marks the copy `data-vc-margin-boxes` itself, so those print one footer too.

The notice is for a report that must say something on every page, such as a run that stopped before it was done.

<a id="file"></a>
## A file of its own

`Vici.report.html(report, { title })` returns the report as an HTML file that opens anywhere, offline, and prints with the same footer. The file holds the report's markup with absolute links, the title as its `h1` and every other heading moved up as far, its pictures as data, the page's style rules that reach the report and the footer's words. Headings look the same at any level, so the file reads as the page did. It holds no script and a policy that loads nothing, so it can travel by email. Web fonts stay out: a page under a strict policy cannot read their files, so the file names Source Sans 3 and falls back to the reader's own fonts. Without a script it cannot mark itself for Chrome 131 to 147, which print its fixed footer beside the margin boxes. The file's `<body>` is `.vc-report-file`: the page's ground with room around the sheets on screen, none in print.

```js
const file = new Blob([Vici.report.html(report)], { type: 'text/html' });
const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: 'report.html' });
link.click();
URL.revokeObjectURL(link.href);
```

<a id="content"></a>
## What goes in it

- The cover says what the report is about, when it was made, whether the run was simulated or live and in which language, and which model and setting a live run used.
- What the AI wrote, suggested or estimated keeps its AI tag, and every estimate says what it rests on. A simulated company says it is fictional on the cover.
- Where people can type or upload, the report repeats “Public information only: never enter confidential, personal or otherwise protected data.”
- A fact about the world shows its source and the date it was read. A run without research says once that the model's knowledge ends at its training cutoff.
- Nothing needs a pointer: no buttons or fields, no tooltips that hold facts, no closed `details`, since closed content would not print. A chart has its numbers in a table beside it.
- The last page ends with the byline, as [Byline anywhere](brand-profile-links.md#byline-anywhere) sets out.

## Check

`reportProblems(html)` from `scripts/lib/report.mjs` returns the rules a report breaks: no language, no light theme, a first page that is not a cover, a title that is not the one top heading, a page that opens at the wrong level, a script, a button or field, a closed `details`, no fixed footer naming Victor Pflüger, no byline on the last page, or a picture without a name. `scripts/check-report.mjs` proves it on planted mistakes and holds this page to it. `scripts/check-report-print.mjs`, part of the render checks, prints the example in Chromium and reads the PDF: it fails when a page lacks the footer, the page number or the notice, or prints the footer twice, and it opens the file from `Vici.report.html()` without a network and fails when it asks for anything or loses the report's look.
