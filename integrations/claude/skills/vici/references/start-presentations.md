<!-- Written by scripts/build.mjs from src/docs/pages/start/presentations.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/presentations.html -->

# Build a presentation

A presentation built with Vici is one web page. People read it by scrolling, you present it page by page with the arrow keys or a clicker, and it prints as a handout. This page says how one is built and how it is checked; the [deck starter](starter-deck.html), a deck about Vici, shows every rule at work.

On this page: [What a presentation is](#what) · [Anatomy](#anatomy) · [The tracker and the keys](#tracker) · [Sizes](#sizes) · [Interaction](#interaction) · [Motion](#motion) · [Printing and sharing](#printing) · [Words](#words) · [Start one](#start) · [Check one](#check)

<a id="what"></a>
## What a presentation is

A presentation is a single HTML page beside its `vici/` folder. It opens from disk, works offline and loads nothing from another host. It replaces the slide file: the same page is the read-ahead, the deck on the projector and the PDF left behind.

It is a page to read, so it takes the website's row in [the starters](start-starters.md): it ends with the [byline](brand-profile-links.md) and has no How it works guide and no key figures. Three neighbours look alike and are built differently:

**A presentation and the surfaces next to it**

| When the page | It is | Build it with |
| --- | --- | --- |
| Makes a case in pages for a reader or a room | A presentation | The deck starter and this page |
| Has a what-if that moves key figures | A showcase | The app or dashboard starter, with the guide, two to four key figures and SIMULATION or LIVE in the band ([Build a prototype](start-prototypes.md)) |
| Is the document a prototype's run ends in | A report | The [report](components-report.md), printed from its prototype |
| Lets an agent work and a person decide | A prototype | The app starter ([Build a prototype](start-prototypes.md)) |

## Anatomy

A presentation reads as a consulting deck, one claim a page:

1. **The cover**, on the merlot ground (`.vc-band`): the title claim in the serif with its figure under the highlighter, one sentence on what the deck covers, and how to present it and print it.
2. **The deck pages**, one claim each: the claim in the serif with its figure under the highlighter, a one-sentence account under it, and at most two numbered [exhibits](components-exhibits.md) (“Exhibit 3.1”, page and place), each over an ink rule with its source line under it. Every figure comes from a source the line names.
3. **The close**, on the merlot ground again: the ask, one action the reader takes next.
4. **The byline** at the end of the page, after the close.

The miniature shows page 3 of a deck in view, its step marked in the band:

```html
<header class="vc-header" style="position:relative">
  <div class="vc-header__inner" style="padding-inline:var(--vc-space-4); column-gap:var(--vc-space-3)">
    <span class="vc-header__brand"><span class="vc-icon vc-icon--megaphone" aria-hidden="true"></span>Freight audit review</span>
    <ol class="vc-stepper" aria-label="Deck pages"><li class="vc-step"><span class="vc-step__marker">1</span><span class="vc-step__label">Cover</span></li><li class="vc-step"><span class="vc-step__marker">2</span><span class="vc-step__label">Scale</span></li><li class="vc-step vc-step--current" aria-current="step"><span class="vc-step__marker">3</span><span class="vc-step__label">Cause</span></li><li class="vc-step"><span class="vc-step__marker">4</span><span class="vc-step__label">Ask</span></li></ol>
  </div>
</header>
<section style="display:flex; flex-direction:column; gap:var(--vc-space-5); padding:var(--vc-space-6)" aria-label="Deck page 3">
  <div>
    <h3 class="vc-claim">Fuel surcharges make up <mark>€21,300</mark> of the overcharges.</h3>
    <p class="vc-text-muted" style="margin:var(--vc-space-3) 0 0">An audit of 312 synthetic carrier invoices against their contracts found €48,200 charged too much.</p>
  </div>
  <figure class="vc-exhibit" style="margin:0">
    <figcaption><span class="vc-exhibit__no">Exhibit 3.1</span> Overcharges by kind of charge, in euros</figcaption>
    <div class="vc-bars" style="--vc-bars-ticks: 3" role="img" aria-label="Overcharges: fuel surcharge €21,300, waiting time €14,900, extra services €8,400">
      <div class="vc-bars__row is-point"><span class="vc-bars__label">Fuel surcharge</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 71"></span></span><span class="vc-bars__value">€21,300</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Waiting time</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 49.7"></span></span><span class="vc-bars__value">€14,900</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Extra services</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 28"></span></span><span class="vc-bars__value">€8,400</span></div>
      <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>10,000</span><span>20,000</span><span>30,000</span></div>
    </div>
    <p class="vc-exhibit__source">Source: the sample's 312 synthetic invoices and the four carrier contracts they are checked against.</p>
  </figure>
  <div class="vc-accordion">
    <details>
      <summary>Source and method</summary>
      <div class="vc-accordion__content"><p>Each invoice line is compared with the rate its contract sets; a line above it counts as an overcharge in full.</p></div>
    </details>
  </div>
</section>
```

<a id="tracker"></a>
## The tracker and the keys

The band lists the deck pages as numbered steps, the band's [stepper](components-navigation.md#stepper) as the deck's tracker. Each step is a link to its page:

```html
<ol class="vc-stepper deck-tracker" aria-label="Deck pages">
  <li class="vc-step vc-step--current"><a class="vc-step__button" href="#cover" aria-current="step"><span class="vc-step__marker">1</span><span class="vc-step__label">Promise</span></a></li>
  <li class="vc-step"><a class="vc-step__button" href="#inventory"><span class="vc-step__marker">2</span><span class="vc-step__label">Inventory</span></a></li>
</ol>
```

The deck starter's script, about 70 lines at the end of the page, does the rest:

- The page in view carries the rose mark (`vc-step--current` and `aria-current="step"`) and follows the scroll: it is the last page whose top has passed a line a third of the way down the window.
- A click on a step jumps to its page and puts the focus there, so the keys go on from it.
- The address's fragment follows the page in view through `history.replaceState`, so a link such as `deck.html#themes` opens that page, and the browser's history gains no entry for each page.
- Every jump is instant.

A presenter moves with these keys. A clicker sends the same keys, so it needs no setting:

**The deck's keys**

| Keys | Move |
| --- | --- |
| `↓` `→` `Page Down` `Space` | Forward one deck page |
| `↑` `←` `Page Up` `Shift`+`Space` | Back one deck page |
| `Home` `End` | The first page, the cover, and the last, the close |

While the focus is on a control (a button, a link, a tab, a radio, a field or a summary) or a dialog is open, its keys stay its own: the arrow keys move between tabs, Space presses the button. A key with `Ctrl`, `Alt` or `Cmd` is the browser's.

## Sizes

At 1920 × 1080 and 1280 × 720, a deck page fills the window under the band with nothing cut off, so presenting shows one page a screen. From 1600 px wide and 900 px high the whole deck grows by a quarter, so a page on a projector fills the screen rather than its top half. Narrower than 1000 px or lower than 600 px, a page flows as one column and may run taller than the screen.

There is no fixed 16:9 stage. A stage scaled to fit the window shrinks its text with it: in Vici's own test of a slide skill, text reached about 4 px on a phone, under Vici's 13 px floor. A deck page keeps its text size and reflows instead, down to 320 px.

## Interaction

A page responds to a click or a key, never to the scroll. Choose from Vici's own components:

**Interaction patterns for a deck page**

| Pattern | Component | In the deck starter |
| --- | --- | --- |
| Switch an exhibit's view | [Tabs](components-navigation.md#tabs) or a [segmented control](components-actions.md#segmented-control) | Page 7's places; page 6's light and dark themes |
| Open the breakdown behind a figure | A [boxed accordion](components-content.md#accordion), one group each | Page 5's checks by group |
| “Source and method” under an exhibit | An [accordion](components-content.md#accordion), closed | Page 3 |
| The full table | A [dialog](components-overlays.md) or a drawer (`vc-dialog--drawer`) | Page 4's 44 changes; page 2's 151 blocks |
| A count that opens what it counts | A [count](components-data.md#count) (`vc-count`) | Pages 2 and 4 |

Whatever opens stays on its page: the deck page grows, or a dialog opens over it, and the keys wait until it closes.

## Motion

A presentation moves with [Vici's own motion](guidelines-motion.md) only: a dialog, a drawer or an accordion opening. It has no scroll-triggered reveal, parallax, count-up, page-load animation, scroll snapping, smooth scrolling, autoplay, timer or countdown. Nothing changes without a key, a click or a clicker, as [Presenting step by step](components-guide.md#no-auto-advance) sets out for every page built with Vici.

<a id="printing"></a>
## Printing and sharing

Printed, each deck page is one A4 landscape sheet, the cover and the close included, in the light theme, without the band; the byline ends the last sheet and each sheet carries its page number. The sides keep the [report's](components-report.md#printing) 16 mm; the top and the foot are 11 mm each, so a deck page has 186 mm of height for its claim and two exhibits:

```css
@page deck { size: A4 landscape; margin: 11mm 16mm; }
@media print {
  .vc-header { display: none !important; }
  main { page: deck; }
  .deck-page { height: 186mm; break-after: page; }
}
```

The script sets the light theme on `beforeprint` and gives the reader's theme back on `afterprint`. On paper the highlighter is drawn in opaque stops, over the ground's own colour, because some PDF viewers fill a gradient's transparent stops with a solid colour.

Share a link, to the page on GitHub Pages or in a private Claude artifact, and the PDF. Don't send the HTML file as an attachment: some mail filters block it, and without its `vici/` folder it has no styles.

## Words

A deck keeps [Vici's writing rules](guidelines-writing.md): British English or German throughout, a unit with every number, every short form written out where it first appears, sentence case, no dashes as punctuation, and a source line that names its source and links it where the reader can open it, as the deck starter links each file in Vici's repository. A claim is a sentence that could be wrong, not a topic: “Fuel surcharges make up €21,300 of the overcharges”, not “Overcharges”.

<a id="start"></a>
## Start one

Copy the deck starter beside a `vici/` folder, as [Getting started](start-getting-started.md) sets one up, and replace its pages with your own:

1. Copy the deck from [the starters](start-starters.md), or ask the vici skill for a presentation: it copies `references/starter-deck.html`.
2. Keep the cover, the close, the tracker and the script; replace the claims, the exhibits and the steps' names, one step for each page.
3. Delete what your deck doesn't use, such as page 6's theme switch and the dialogs.

<a id="check"></a>
## Check one

Run the vici skill's page check with `--website`, since a presentation has no guide. It checks the byline, the writing, the exhibits, the counts and the short forms, among others, and ends with PAGE OK:

```sh
node <skill>/scripts/check-page.mjs index.html --website
```

Replace `<skill>` with the vici skill's folder. In Vici's repository, `scripts/check-deck.mjs` holds the deck starter to the rules a script can see in a browser: each key moves one page and leaves controls alone, the tracker marks the page in view, the fragment opens its page, nothing changes in 30 seconds without input, and printing gives one sheet a page.

Then present it once, at the size of the room's screen, from the cover to the close with the keys alone.
