<!-- Written by scripts/build.mjs from src/docs/pages/components/guide.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/guide.html -->

# How it works guide

Every prototype, demo, challenge and showcase opens with a short guide, its standard talk track: what it does, how it works and how to present it. Someone who only gets the link still understands it.

On this page: [Title](#title-pattern) · [Chapters](#chapters) · [Copy rules](#copy-rules) · [Content format](#content-format) · [Behaviour](#behaviour) · [Opening](#opening) · [The presenting chapter](#presenting) · [Key figures](#key-figures) · [Presenting step by step](#steps) · [Check](#check)

```html
<button type="button" class="vc-button vc-button--secondary" data-vc-guide-open="guide-example"><span class="vc-icon vc-icon--info" aria-hidden="true"></span>How it works</button>
<dialog class="vc-dialog vc-guide" id="guide-example" aria-labelledby="guide-example-title" data-vc-guide data-vc-guide-count="{n} of {total}">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="guide-example-title">How the prototype works</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-guide__chapters">
    <section class="vc-guide__chapter" data-vc-chapter="what" data-vc-nav="What it does">
      <h3>Shows the 128 invoices the agent couldn't match</h3>
      <p class="vc-guide__lead">Atlas is a sample prototype. Every morning an agent matches supplier invoices to their orders and leaves the rest for a person, who works through them on this page.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>This morning's run</caption>
        <tbody>
          <tr><th scope="row">Invoices checked</th><td class="vc-num">470</td></tr>
          <tr><th scope="row">Matched by the agent</th><td class="vc-num">342 (72.8&nbsp;%)</td></tr>
          <tr><th scope="row">Left for a person</th><td class="vc-num">128</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="how" data-vc-nav="How it works">
      <h3>Three figures show what the agent took off your desk</h3>
      <p class="vc-guide__lead">The agent compares each invoice with its purchase order and matches it, or leaves it here for a person with a reason. The three figures at the top say how this morning went.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Key figures</caption>
        <thead><tr><th scope="col">Figure</th><th scope="col">What it measures</th><th scope="col" class="vc-num">This morning</th></tr></thead>
        <tbody>
          <tr><th scope="row">Open exceptions</th><td>Invoices the agent left for a person</td><td class="vc-num">128</td></tr>
          <tr><th scope="row">Auto-resolved</th><td>Share of invoices the agent matched without help</td><td class="vc-num">72.8&nbsp;%</td></tr>
          <tr><th scope="row">Value at risk</th><td>The amount on the open invoices</td><td class="vc-num">€&nbsp;418k</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="reasons" data-vc-nav="Why invoices stop">
      <h3>Three reasons send an invoice to a person</h3>
      <p class="vc-guide__lead">The agent compares each invoice with its purchase order. When the price, the quantity or the order itself doesn't match, the invoice lands here with that reason.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Reasons</caption>
        <tbody>
          <tr><th scope="row">Price mismatch</th><td>The invoice charges more than the order agreed.</td></tr>
          <tr><th scope="row">Quantity</th><td>The invoice bills a different quantity than the order.</td></tr>
          <tr><th scope="row">Missing PO</th><td>No purchase order matches the invoice.</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="present" data-vc-nav="How to present">
      <h3>Show it in five minutes</h3>
      <p class="vc-guide__lead">Four steps, five minutes in all. Start on the exception list.</p>
      <ol class="vc-guide__path">
        <li><strong>Open the exception list.</strong> “Each morning the agent leaves only these for a person.” <span class="vc-guide__time">1 min</span></li>
        <li><strong>Read the AI notice.</strong> “The sparkle marks what the agent did: it matched 342 invoices without help.” <span class="vc-guide__time">1 min</span></li>
        <li><strong>Filter by Price mismatch.</strong> “Here a person decides whether a price difference is acceptable.” <span class="vc-guide__time">1 min</span></li>
        <li><strong>Open New rule.</strong> “A rule lets the agent settle this kind of difference by itself next time.” <span class="vc-guide__time">2 min</span></li>
      </ol>
    </section>
  </div>
  <footer class="vc-dialog__footer vc-guide__footer">
    <span class="vc-guide__count"></span>
    <button type="button" class="vc-button vc-button--ghost" data-vc-guide-back><span class="vc-icon vc-icon--chevron-left" aria-hidden="true"></span>Back</button>
    <button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Start">Next<span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></button>
  </footer>
</dialog>
```

This is the guide of the [app starter](starter-app.html). On a prototype it opens by itself; on this page the button opens it.

<a id="title-pattern"></a>
## Title

The title says what kind of thing the guide explains. The words are fixed, so every guide is recognisable at a glance.

**Guide titles**

| Kind | English | German |
| --- | --- | --- |
| Prototype | How the prototype works | So funktioniert der Prototyp |
| Demo | How the demo works | So funktioniert die Demo |
| Challenge | How the challenge works | So funktioniert die Challenge |
| Showcase | How the showcase works | So funktioniert der Showcase |

The header button that reopens the guide reads “How it works” (“So funktioniert's” in German), with the info icon and visible text. Pages that are none of these four kinds, such as the personal site, these docs and the landing starter, have no guide.

## Chapters

A guide has three to eight chapters, and four to six read best. The first two and the last are fixed; the chapters between them are yours. Each chapter has a short label in the rail, the list of chapters beside the content.

**Chapter order**

| Position | Chapter id | Rail label | Answers |
| --- | --- | --- | --- |
| First | `what` | What it does | What it is, who it is for and which question it answers |
| Second | `how` | How it works | Inputs, logic and outputs, and the key figures: a table with one row per figure, what it measures and its value. See [Key figures](#key-figures) |
| Between | Your own | Up to five words | Optional: what is simulated and what is real, results, how to read the page, limits. “How” can run over several chapters. |
| Last | `present` | How to present | The presenter's path, described under [The presenting chapter](#presenting) |

## Copy rules

- The heading is one claim in sentence case, at most 60 characters, and specific to the product: a number or a noun from the prototype. No questions and no colon kickers.
- The lead is one or two sentences, at most 40 words.
- The body is one figure, table or short list of at most five items.
- Numbers come from the prototype's own data. An app that computes its figures fills them in when it receives `vc:guidechange`.
- No eyebrow and no “Chapter 2 of 5” label: the rail and the footer already say where you are.
- Plain words in British English or German, following the [Writing](guidelines-writing.md) rules.

## Content format

The guide is HTML in the page: a `vc-dialog` with one section per chapter. It needs no inline script, works under a strict content security policy, and the build can read it. `vici.js` builds the rail from the sections. Its markup comes before the byline, which ends the page; `guideProblems()` fails a guide that comes after it.

```html
<button type="button" class="vc-button vc-button--secondary" data-vc-guide-open="guide">
  <span class="vc-icon vc-icon--info" aria-hidden="true"></span>How it works
</button>

<dialog class="vc-dialog vc-guide" id="guide" aria-labelledby="guide-title"
        data-vc-guide data-vc-guide-auto data-vc-guide-count="{n} of {total}">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="guide-title">How the prototype works</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close">…</button>
  </header>
  <div class="vc-guide__chapters">
    <section class="vc-guide__chapter" data-vc-chapter="what" data-vc-nav="What it does">
      <h3>One claim, at most 60 characters</h3>
      <p class="vc-guide__lead">One or two sentences.</p>
      <!-- one figure, table or short list -->
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="how" data-vc-nav="How it works">…</section>
    <section class="vc-guide__chapter" data-vc-chapter="present" data-vc-nav="How to present">
      <h3>Show it in five minutes</h3>
      <p class="vc-guide__lead">Four steps, five minutes in all.</p>
      <ol class="vc-guide__path">
        <li><strong>Open the exception list.</strong> “The sentence to say.” <span class="vc-guide__time">1 min</span></li>
      </ol>
    </section>
  </div>
  <footer class="vc-dialog__footer vc-guide__footer">
    <span class="vc-guide__count"></span>
    <button type="button" class="vc-button vc-button--ghost" data-vc-guide-back>Back</button>
    <button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Start">Next</button>
  </footer>
</dialog>
```

Every visible word is in the markup, so a German prototype writes its own. These attributes do the work:

**Guide attributes**

| Attribute | On | Does |
| --- | --- | --- |
| `data-vc-guide` | Dialog | Makes the dialog a guide |
| `data-vc-guide-auto` | Dialog | Opens it by itself; see [Opening](#opening) |
| `data-vc-guide-count` | Dialog | The footer count, with `{n}` and `{total}`; “{n} of {total}” by default |
| `data-vc-guide-rail` | Dialog | The accessible name of the rail, the list of chapters; “Chapters” by default |
| `data-vc-chapter` | Section | The chapter id: `what`, `how`, `present` or your own |
| `data-vc-nav` | Section | The chapter's label in the rail |
| `data-vc-guide-back`, `data-vc-guide-next` | Footer buttons | Move to the previous or next chapter |
| `data-vc-guide-done` | Next button | Its label on the last chapter, where it closes the guide; “Start” by default |
| `data-vc-guide-open` | Any button | Opens the guide with that id |
| `data-vc-guide-chapter` | The same button | Opens it at a chapter, by id or number |

From a script, `Vici.guide.open('guide', 'present')` opens a guide at a chapter and `Vici.guide.show('guide', 2)` moves an open guide to another one. The dialog fires `vc:guidechange` with the chapter's `id` and `index`, and `vc:guideclose` with its `returnValue`.

### In German

A German prototype writes every word in German, the built-in ones included: the count, the rail's name and the buttons. `lang="de"` on the dialog tells screen readers to switch language.

```html
<button type="button" class="vc-button vc-button--secondary" data-vc-guide-open="guide-example-de" lang="de"><span class="vc-icon vc-icon--info" aria-hidden="true"></span>So funktioniert's</button>
<dialog class="vc-dialog vc-guide" id="guide-example-de" lang="de" aria-labelledby="guide-example-de-title" data-vc-guide data-vc-guide-count="{n} von {total}" data-vc-guide-rail="Kapitel">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="guide-example-de-title">So funktioniert der Prototyp</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Schließen"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-guide__chapters">
    <section class="vc-guide__chapter" data-vc-chapter="what" data-vc-nav="Was er zeigt">
      <h3>128 Rechnungen, die der Agent nicht zuordnen konnte</h3>
      <p class="vc-guide__lead">Atlas ist ein Beispielprototyp. Jeden Morgen ordnet ein Agent Lieferantenrechnungen ihren Bestellungen zu und lässt den Rest für eine Person, die ihn auf dieser Seite abarbeitet.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Der Lauf von heute Morgen</caption>
        <tbody>
          <tr><th scope="row">Geprüfte Rechnungen</th><td class="vc-num">470</td></tr>
          <tr><th scope="row">Vom Agenten zugeordnet</th><td class="vc-num">342 (72,8&nbsp;%)</td></tr>
          <tr><th scope="row">Für eine Person übrig</th><td class="vc-num">128</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="how" data-vc-nav="So funktioniert's">
      <h3>Drei Kennzahlen zeigen, was der Agent Ihnen abnimmt</h3>
      <p class="vc-guide__lead">Der Agent vergleicht jede Rechnung mit ihrer Bestellung und ordnet sie zu oder lässt sie mit einem Grund für eine Person hier. Die drei Kennzahlen oben zeigen, wie der Morgen lief.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Kennzahlen</caption>
        <thead><tr><th scope="col">Kennzahl</th><th scope="col">Was sie misst</th><th scope="col" class="vc-num">Heute Morgen</th></tr></thead>
        <tbody>
          <tr><th scope="row">Offene Ausnahmen</th><td>Rechnungen, die der Agent einer Person überlässt</td><td class="vc-num">128</td></tr>
          <tr><th scope="row">Automatisch erledigt</th><td>Anteil der Rechnungen, die der Agent allein zugeordnet hat</td><td class="vc-num">72,8&nbsp;%</td></tr>
          <tr><th scope="row">Gefährdeter Betrag</th><td>Der Betrag der offenen Rechnungen</td><td class="vc-num">418&nbsp;Tsd.&nbsp;€</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="reasons" data-vc-nav="Warum Rechnungen hängen">
      <h3>Drei Gründe schicken eine Rechnung zu einer Person</h3>
      <p class="vc-guide__lead">Der Agent vergleicht jede Rechnung mit ihrer Bestellung. Passen Preis, Menge oder die Bestellung selbst nicht, landet die Rechnung mit diesem Grund hier.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Gründe</caption>
        <tbody>
          <tr><th scope="row">Preisabweichung</th><td>Die Rechnung verlangt mehr als vereinbart.</td></tr>
          <tr><th scope="row">Menge</th><td>Die Rechnung berechnet eine andere Menge als bestellt.</td></tr>
          <tr><th scope="row">Bestellung fehlt</th><td>Keine Bestellung passt zur Rechnung.</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="present" data-vc-nav="Präsentieren">
      <h3>In fünf Minuten vorführen</h3>
      <p class="vc-guide__lead">Vier Schritte, fünf Minuten insgesamt, beginnend mit der Ausnahmeliste.</p>
      <ol class="vc-guide__path">
        <li><strong>Die Ausnahmeliste öffnen.</strong> „Jeden Morgen lässt der Agent nur diese Rechnungen für eine Person übrig.“ <span class="vc-guide__time">1 min</span></li>
        <li><strong>Den KI-Hinweis lesen.</strong> „Der blaue Hinweis zeigt, was der Agent getan hat: Er hat 342 Rechnungen allein zugeordnet.“ <span class="vc-guide__time">1 min</span></li>
        <li><strong>Nach Preisabweichung filtern.</strong> „Hier entscheidet eine Person, ob eine Preisdifferenz in Ordnung ist.“ <span class="vc-guide__time">1 min</span></li>
        <li><strong>Neue Regel öffnen.</strong> „Mit einer Regel klärt der Agent diese Art Abweichung beim nächsten Mal selbst.“ <span class="vc-guide__time">2 min</span></li>
      </ol>
    </section>
  </div>
  <footer class="vc-dialog__footer vc-guide__footer">
    <span class="vc-guide__count"></span>
    <button type="button" class="vc-button vc-button--ghost" data-vc-guide-back><span class="vc-icon vc-icon--chevron-left" aria-hidden="true"></span>Zurück</button>
    <button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Starten">Weiter<span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></button>
  </footer>
</dialog>
```

### Two languages

A prototype with an EN | DE switch carries one guide per language, each written out in full. The check accepts such a page when every guide follows the whole standard and these rules hold:

- Each dialog has its own id and says its language in `lang`, and no two share one. Its title is in that language.
- Each guide has `data-vc-guide-auto` and its own header button. The page shows only the button of the language on screen.
- A key figure carries its name in each language: `data-vc-kpi` in English and `data-vc-kpi-de` in German. Each guide's How it works chapter gives it a row under the name in its own language.
- A plain script at the end of the body, which runs before the deferred `vici.js`, takes `data-vc-guide-auto` off the other language's guide, so the guide that opens by itself is in the page's language.
- The two guides are one guide in two languages, so it opens once per tab, whichever language the visitor switches to: the script notes the page's guide as seen once the other one has opened (see [Opening](#opening)).

```html
<button … data-vc-guide-open="guide-en" lang="en">…How it works</button>
<button … data-vc-guide-open="guide-de" lang="de" hidden>…So funktioniert's</button>
<article class="vc-stat" data-vc-kpi="Relief a year" data-vc-kpi-de="Entlastung pro Jahr">…</article>

<dialog class="vc-dialog vc-guide" id="guide-en" lang="en-GB" data-vc-guide data-vc-guide-auto …>…</dialog>
<dialog class="vc-dialog vc-guide" id="guide-de" lang="de" data-vc-guide data-vc-guide-auto …>…</dialog>
<script src="js/lang.js"></script>

// js/lang.js: lang is the page's language (?lang=, then the visitor's last choice, else English)
['en', 'de'].forEach(function (l) {
  if (l !== lang) document.getElementById('guide-' + l).removeAttribute('data-vc-guide-auto');
  document.querySelector('[data-vc-guide-open="guide-' + l + '"]').hidden = l !== lang;
});
var seen = function (l) { return 'vc-guide:' + location.pathname + '#guide-' + l; };
try {
  if (sessionStorage.getItem(seen(lang === 'de' ? 'en' : 'de'))) sessionStorage.setItem(seen(lang), '1');
} catch (e) { /* storage blocked: the guide opens */ }
```

The switch itself shows the other button and leaves the open state alone. Duty Radar, Victor's bureaucracy relief prototype, works this way.

## Behaviour

- The guide is a modal dialog: Escape and the close button close it, focus stays inside, and closing returns focus to whatever opened it.
- When it opens, focus goes to Next. On every change of chapter, focus moves to the new chapter's heading, so a screen reader reads each chapter once. There is no live region.
- From 900 px the rail lists the chapters as rows, the chapter on show under the highlighter. Below that it shrinks to a strip of numbered squares, and at 600 px and below the guide fills the screen.
- The rail's items are buttons, and the current one has `aria-current="step"`.
- The footer shows the count in tabular figures, Back, which is disabled on the first chapter, and Next. On the last chapter Next closes the guide.
- Chapters change without animation, and the rail's squares keep their outlines in Windows contrast themes.
- With scripting off, the guide stands in the page where its markup sits: its title on the band, then every chapter in order, without the close button, the count, Back and Next.

## Opening

- With `data-vc-guide-auto`, the guide opens by itself the first time a prototype loads in a browser tab, and not again when that tab reloads. `vici.js` notes it in the tab's session storage under `vc-guide:`, the page's path, `#` and the guide's id. If the browser blocks storage, it opens on every load.
- `?guide=0` in the address keeps it closed, for a presenter who has already explained the prototype.
- `?guide=present` opens it at the presenting chapter. Any chapter id or number works the same way.
- The header button reopens it at the first chapter.

<a id="presenting"></a>
## The presenting chapter

The last chapter is a script for whoever shows the prototype, Victor or anyone he sends the link to.

- It holds three to seven steps in an `ol.vc-guide__path`.
- Each step names the control or view to show, in bold, then one sentence to say, in quotation marks, then its time in `.vc-guide__time`, such as “1 min”.
- When the sentence holds markup, such as figures a script fills in, it goes in one `span.vc-guide__say`, so the path keeps it whole.
- The lead gives the total time, and the steps add up to it.
- If the prototype has a demo script, this chapter condenses it.
- The last button closes the guide, so the page behind it should already show the first step. Its label comes from `data-vc-guide-done`.

## Key figures

A prototype shows two to four key figures at the top of the page, usually top right, so a customer sees at once what the case delivers: money gained, lost or saved, lead time, time from detection to decision, session cost (measured in a live run; in a simulated one, what a live run would cost, beside the replay's own €0), people affected, performance against a benchmark or a score. Each is a `vc-stat` tile that carries its name in `data-vc-kpi`, and on a page in two languages its German name in `data-vc-kpi-de` as well. [Build a prototype](start-prototypes.md#key-figures) has an example of each.

- The How it works chapter explains every key figure in a table, one row each: the figure's name as on its tile, what it measures and its value. Where the numbers come from and what is simulated go in a chapter of their own, such as “What is real”.
- The presenting path points at the figures when they move, so the talk track says what each one shows.
- The figures answer first: before anything runs, they show what the case puts at stake, such as “€10,293 at stake a year”, rather than a row of zeros. Where only a run can compute them, the page runs the case once in the background. A figure that counts what the run does starts from a value that makes sense, such as “0 of 23”. Name each figure for what it shows on the first screen: a tile called “Cost avoided” reads zero until something is avoided.
- A figure computed from part of the data says so in its value, not only in its note, so nobody reads it as final: “77 on 5 of 6 layers”, “4 of 12 checked”. A figure that needs all the data shows “…” until it is in, and its note says what it waits for.
- Session cost in a simulation never reads as money spent. The label says what the figure is, “A live run would cost”, over the estimate, “≈ €0.52”, and the note says the replay is free, “this replay: €0”. Under the label “Session cost” even “≈ €0.52 for a live run” reads as money spent at first glance, and “€0.52” over “estimated” looks like money gone. A live run shows what it cost under “Session cost”, the figure's name in `data-vc-kpi` and the guide. `guideProblems(html)` reports a cost figure that says it is estimated or simulated without naming a live run and the replay's €0.
- A key figure never contradicts the screen. A figure that covers part of the data on purpose, such as a weakest critical link that counts only the blocks a service can't run without, names that part in `data-vc-part` and says in a `vc-stat__also` line under its value what lies lower outside it: Sovereignty Assessment's tile reads “Level 4 of 4” for FIT-Connect and, under it, “Lowest overall: Java SDK distribution through Maven Central, not critical”, where the stage shows that block at 0. `guideProblems(html)` reports a tile with `data-vc-part` and no such line. See [Stat card](components-exhibits.md#stat-also).
<a id="figure-names"></a>
- A key figure's name means one thing to a stranger. Name the part a figure covers in words without an everyday second meaning, and name its parts on the tile: Sovereignty Assessment's “weakest critical link” read as a contradiction, because “critical” reads as “at risk” and a block at 0 stood beside “Level 4 of 4”. Renamed “Weakest essential block”, its tile says “all 5 essential blocks at level 4” and names the lower blocks under it with their levels. No check: whether a word has a second meaning takes reading.
<a id="what-if"></a>
- A what-if shows its arithmetic: from the change to every figure it moves, and what the sum leaves out. One click or Enter on the result opens it, never a hover. Sovereignty Assessment's action for the d-you wallet reads “+8” on its card and opens on: the store block from 0 to 2, the access layer from 0 to 25, the overall (100 + 100 + 25) ÷ 3 = 75 from 66.7, and the three layers without evidence that the mean leaves out. A room that sees “+8” with half the layers missing asks how; the arithmetic answers before anyone asks.
- When a decision moves a figure, the tile keeps its old value, struck through in `s.vc-stat__was` before the new one, so the room sees the change happen; `Vici.figure()` keeps it as it sets each new value. The note says what moved it. See [Stat card](components-exhibits.md#key-figures).

```html
<article class="vc-stat" data-vc-kpi="Labour per 1,000 units">
  <p class="vc-stat__label">Labour per 1,000 units</p>
  <p class="vc-stat__value">€32.49</p>
  <p class="vc-stat__delta">€89.50 by hand: −64&nbsp;%</p>
</article>

<!-- in the How it works chapter -->
<table class="vc-table vc-table--compact">
  <caption>Key figures</caption>
  <thead><tr><th scope="col">Figure</th><th scope="col">What it measures</th><th scope="col" class="vc-num">Tonight</th></tr></thead>
  <tbody>
    <tr><th scope="row">Labour per 1,000 units</th><td>Labour cost of repacking, by hand and with the cell</td><td class="vc-num">€32.49</td></tr>
  </tbody>
</table>
```

<a id="steps"></a>
## Presenting step by step

A prototype that tells a story in steps lets the presenter, or a visitor alone, set the pace: the page never moves on to the next step by itself. The Data Quality Agent shows the pattern: the start and five steps, one screen each, with four key figures top right.

- The steps sit in a `vc-stepper` bar between Back and Next. A click on a step, the arrow keys and a presentation clicker, which sends the arrow keys, move between them. A step the run has not reached is disabled.
- Each step shows at once, or plays out in seconds as the agent works on that step and stops at its end, saying so in the bar, as in Navigator; a click on a step or a link always shows it at once. A simulated run may work ahead in the background, so the next step is ready the moment the person asks for it, but it opens only when they do; a slow timed replay leaves the room watching a progress bar.
<a id="no-auto-advance"></a>
- **Nothing moves on by itself.** No step, section, chapter or slide opens without a click, a key or a clicker. So there is no Play, Pause or Replay button that walks the steps, no autoplay, no countdown to the next step such as `Next in 10 s`, no bar that fills as the page waits to move on and no timer that presses Next. A visitor who looks away comes back to the screen they left, a presenter never races the page while talking, and the room never wonders whether to wait or click. Where the story runs on between two steps, as Repack Pilot's night does from one clock time to the next, the step ends on its moment and the bar's primary action names the next one, such as “Next: 02:00, the second wave”. `autoAdvanceProblems()` in `scripts/lib/advance.mjs`, which the vici skill's `check-page.mjs` runs on every page and its own scripts, reports a `Play` or `Pause` button, the pause icon, `Playing` in the bar, a countdown such as `in ${left} s`, and code or markup named for autoplay or auto-advance.
- Where a person acts, the step says so in the bar, such as “Your decision”, and its marker turns merlot. Next cannot pass an open decision.
- Whatever the page waits for, it asks for where the eye is: a bar right under what just happened says in words what to do next, such as “Your move” or “Your decision”, and holds the one primary action, which draws attention until it is pressed. Its sentence says what pressing the action changes, in the visitor's words rather than the data's: Repack Pilot's bar says “Confirm the agent's entry and the world model knows this barcode from now on”, where the button alone says “Confirm entry”. The bar stays in view however long the step grows, and it never covers what it asks about: where the page asks for a decision, every option, doing nothing included, shows in full above the bar at 1280 × 720. A Next button alone is easily overlooked, and a visitor without a presenter won't know they have to press it. A first screen that waits for the person to start the run is their turn like any other: its “Your turn” bar holds the start button as the one primary action.
- Where the run starts by itself when the guide closes, the button for a live run with a model says so, such as “Run it live”, and stands after the steps with the AI notice beside it, as in Navigator. A Start button before the steps invites a visitor to start what is already running.
- Where the action is part of the work area, such as one of several options or drafts, a merlot `vc-callout` headed “Your turn” stands right above it and says in one sentence what to do, and Next steps aside until the person has acted.
- The primary action names where it leads, such as “Next: find the cause”, so a visitor knows what pressing it shows; the bar's own Next stays secondary. `vc-attention` draws the eye to it once: a rose outline closes in around the button and settles there until it is pressed; under reduced motion the outline is simply there. Where the page waits for a decision, the ring starts at once; where Next is all that is left, after a few seconds without a click or a key.
- Each step answers one question in its title, in plain words and with its figure: “Paying early cost €3,482 last year”. Once the person has decided, the title states the result: Duty Radar's last step turns from “You decide what goes into the dossier” to “Approved: businesses save €4.07m a year”.
- The address follows the presenter, such as `?case=early-pay&step=4`, so a link opens the same screen. A link to a later step runs the steps before it at once and opens on that step.
- Each step change moves the focus to the step's title, so a screen reader announces it. A title that only a screen reader sees stays hidden while it has the focus, so the buttons under the pointer do not move.

<a id="two-panels"></a>
### Two panels say what they are

Where a screen pairs a stage with a story, the result on one side and the agent's work on the other, each panel carries a label of its own, and one sentence says once, at the first step, how the two relate. Sovereignty Assessment's reviewer asked what the right-hand side showed: its panels now read “Result” and “What the agent does”, and Understand says “Left, the result with its sources; right, what the agent did for it and what you do next.” Mark each panel with `data-vc-panel`, put its label in `vc-panel-label`, and the sentence in an element with `data-vc-relation`. `panelProblems(html)` from `scripts/lib/panels.mjs` reports a panel without its label, two with the same one, and a relation said never or twice; the vici skill's `check-page.mjs` runs it where a page has panels.

Result

BundID: who makes and runs each part, with its sources.

Left, the result with its sources; right, what the agent did for it and what you do next.

What the agent does

Its words, the decision log and your turn.

```html
<div class="doc-turn">
  <div class="vc-callout">
    <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--hand"></span></span>
    <div class="vc-callout__body"><p class="vc-callout__title">Your turn</p><p>Approve one way to close the gap, or accept the gap with a reason.</p></div>
  </div>
  <p class="doc-turn__actions"><button type="button" class="vc-button vc-attention">Approve</button><button type="button" class="vc-button vc-button--outline">Accept the gap</button></p>
</div>
```

The key figures move with the story. They show the stake from the first screen; the decision strikes the old value through and shows the result beside it, such as €10,293 becoming €0 left a year, and a clock that runs from detection to decision stops there. Its note then says so, such as “stopped at your decision”: “until your decision” reads as a countdown.

The talk track quotes the figures on screen, never a copy of them. Each figure in the presenting chapter is a `span` with a `data-fig` name that the page fills from the same results its tiles show, so the script cannot drift from the demo. It says a figure as its tile does, with the part of the data it rests on: “77 on 5 of 6 layers”, not “77 of 100”.

```html
<li><strong>Calculate.</strong> <span class="vc-guide__say">“Paying early cost <span data-fig="lead.past">€3,482</span> last year.”</span> <span class="vc-guide__time">0.5&nbsp;min</span></li>
```

## Check

`npm run check` reads the guides of the app, dashboard and blank starters and fails when one breaks these rules: the title, the order and number of chapters, one heading, lead and body in each, the length limits, a path of three to seven timed steps with a sentence to say, a header button with visible text, and a How it works chapter with a row for every key figure marked `data-vc-kpi`, saying what it measures and its value. A page in two languages passes with one guide per language that keeps the rules under [Two languages](#two-languages). `npm run check:render` opens each starter in a browser and tests the behaviour and opening rules above.

A prototype checks its own guide the same way. `guideProblems(html)` from `scripts/lib/guide.mjs` returns the rules a page breaks, none when it follows them, and `node scripts/check-guide-render.mjs http://localhost:8000/` runs the browser test against a prototype served over http.
