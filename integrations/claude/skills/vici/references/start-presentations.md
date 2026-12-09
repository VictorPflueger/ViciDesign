<!-- Written by scripts/build.mjs from src/docs/pages/start/presentations.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/presentations.html -->

# Build a presentation

A presentation built with Vici is one web page. You present it one slide at a time with the arrow keys or a clicker, people read it as a page on any screen, and it prints as a handout. This page says how one is built and how it is checked; the [deck starter](starter-deck.html), twelve slides about Vici, shows every rule at work.

On this page: [What a presentation is](#what) · [Two views](#views) · [Anatomy](#anatomy) · [Layouts](#layouts) · [Keys and builds](#keys) · [Interaction](#interaction) · [Motion](#motion) · [Printing](#printing) · [Words](#words) · [Start one](#start) · [Check one](#check) · [Deliver it](#deliver)

<a id="what"></a>
## What a presentation is

A presentation is a single HTML page beside its `vici/` folder. It opens from disk, works offline and loads nothing from another host. It replaces the slide file: the same page is the read-ahead, the deck on the projector and the PDF left behind.

It is a page to read, so it takes the website's row in [the starters](start-starters.md): it ends with the [byline](brand-profile-links.md) and has no How it works guide and no key figures. Three neighbours look alike and are built differently:

**A presentation and the surfaces next to it**

| When the page | It is | Build it with |
| --- | --- | --- |
| Makes a case in slides for a room or a reader | A presentation | The deck starter and this page |
| Has a what-if that moves key figures | A showcase | The app or dashboard starter, with the guide, two to four key figures and SIMULATION or LIVE in the band ([Build a prototype](start-prototypes.md)) |
| Is the document a prototype's run ends in | A report | The [report](components-report.md), printed from its prototype |
| Lets an agent work and a person decide | A prototype | The app starter ([Build a prototype](start-prototypes.md)) |

<a id="views"></a>
## Two views

One page holds the deck, and the script shows it in one of two views:

**The deck's views**

| View | What it shows | When |
| --- | --- | --- |
| Slides | One slide at a time on a 16:9 stage that fills the window, letterboxed on another shape | A window of at least 1280 × 720 px |
| Read | The slides one under the other, a screen high each on a desk, one column on a phone | A smaller window, a zoom past that size, `?view=read` in the address, or without the script |

`V` or the band's book button switches between them where slides fit. On the stage the page is 80 rem wide and 45 rem high and the root size follows the window (`font-size: min(1.25vw, 2.2222vh)`), so a slide looks the same at 1280 × 720 as at 1920 × 1080, with crisp text and no scaled image. Below 1280 × 720 the stage would push text under Vici's 13 px floor, so the read view takes over; a reader who zooms to 200 % lands there too, and the text grows as WCAG's Resize text asks.

## Anatomy

A presentation reads as a consulting deck, one claim a slide:

1. **The title**, on the merlot ground (`.vc-band`): the title claim in the serif with its figure under the highlighter, one sentence on what the deck covers, and how to present it and print it.
2. **The slides**, one claim each: the claim in the serif with its figure under the highlighter, a one-line account under it, and at most two numbered [exhibits](components-exhibits.md) (“Exhibit 4.1”, slide and place), each over an ink rule with its source line under it. Every figure comes from a source the line names. The slide's number stands at its foot.
3. **The close**, with the ask in the serif and the one filled button, the action the room takes next.
4. **The byline** under the close: on the stage it shows with the last slide.

Each slide is a `section.deck-slide` with `role="group"` and `aria-roledescription="slide"`, named by its claim. On the stage the slides that aren't showing are hidden and inert, and a polite live region names each slide as a key brings it in, “Slide 4 of 12” and its claim.

On the stage a column of dots runs down the right edge, one for each slide and square like every mark in Vici, so the room sees how far the talk has come and how much is left: the slides already shown are filled, the current one is larger and the ones to come are open squares. Each dot is a link to its slide, named in a tooltip as the contents name it. The script builds the dots from the slides and the contents, so a deck with more slides gets more dots; at 2.5 rem each, up to 16 fit the stage. The read view has no dots, since its scroll bar does that job, and print leaves them out.

The miniature shows slide 4 of a deck on the stage, its count in the band, the rule along the band's foot a third of the way across and the dots down its right edge, three filled and the fourth larger:

```html
<header class="vc-header" style="position:relative">
  <div class="vc-header__inner" style="padding-inline:var(--vc-space-4); column-gap:var(--vc-space-3)">
    <span class="vc-header__brand"><span class="vc-icon vc-icon--megaphone" aria-hidden="true"></span>Freight audit review</span>
    <div class="vc-header__actions"><span class="vc-text-sm" style="color:var(--vc-on-band-muted)">Slide 4 of 12</span></div>
  </div>
  <span aria-hidden="true" style="position:absolute; left:0; bottom:0; width:33%; height:3px; background:var(--vc-highlight)"></span>
</header>
<section style="position:relative; display:flex; flex-direction:column; gap:var(--vc-space-5); padding:var(--vc-space-6) var(--vc-space-12) var(--vc-space-6) var(--vc-space-6)" aria-label="Slide 4">
  <span aria-hidden="true" style="position:absolute; right:var(--vc-space-4); top:50%; translate:0 -50%; display:flex; flex-direction:column; align-items:center; gap:var(--vc-space-3)"><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:var(--vc-text-muted)"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:var(--vc-text-muted)"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:var(--vc-text-muted)"></span><span style="width:14px; height:14px; box-sizing:border-box; border:2px solid var(--vc-text); background:var(--vc-text)"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span><span style="width:10px; height:10px; box-sizing:border-box; border:2px solid var(--vc-text-muted); background:transparent"></span></span>
  <div>
    <h3 class="vc-claim">Fuel surcharges make up <mark>€21,300</mark> of the overcharges.</h3>
    <p class="vc-text-muted" style="margin:var(--vc-space-3) 0 0">An audit of 312 synthetic carrier invoices against their contracts found €48,200 charged too much.</p>
  </div>
  <figure class="vc-exhibit" style="margin:0">
    <figcaption><span class="vc-exhibit__no">Exhibit 4.1</span> Overcharges by kind of charge, in euros</figcaption>
    <div class="vc-bars" style="--vc-bars-ticks: 3" role="img" aria-label="Overcharges: fuel surcharge €21,300, waiting time €14,900, extra services €8,400">
      <div class="vc-bars__row is-point"><span class="vc-bars__label">Fuel surcharge</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 71"></span></span><span class="vc-bars__value">€21,300</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Waiting time</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 49.7"></span></span><span class="vc-bars__value">€14,900</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Extra services</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 28"></span></span><span class="vc-bars__value">€8,400</span></div>
      <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>10,000</span><span>20,000</span><span>30,000</span></div>
    </div>
    <p class="vc-exhibit__source">Source: the sample's 312 synthetic invoices and the four carrier contracts they are checked against.</p>
  </figure>
  <p class="vc-text-sm vc-text-muted" style="margin:0">4 of 12</p>
</section>
```

## Layouts

A slide takes one of nine layouts, named in `data-layout`, and the deck starter has one slide of each:

**The layouts, the most each one holds, and its slide in the deck starter**

| Layout | Holds | Slide |
| --- | --- | --- |
| `title` | The title claim, one sentence, how to present it, on the merlot ground | 1 |
| `two-exhibits` | A claim and two exhibits side by side, the wider one first | 2 |
| `cards` | A claim and up to three cards that turn over | 5 |
| `exhibit` | A claim and one exhibit across the slide | 7 |
| `timeline` | A claim and up to four dated steps | 9 |
| `code` | A claim and up to ten lines of code | 10 |
| `quote` | One sentence from a named source, set large | 11 |
| `statement` | A claim alone, for a turn in the story | None |
| `close` | The ask and one filled button, the byline under it | 12 |

A slide that holds more is two slides. Keep a list to five items and a table to eight rows; on the stage a slide never scrolls, and the deck check fails one that runs past it.

<a id="keys"></a>
## Keys and builds

A presenter moves with these keys. A clicker sends the same keys, so it needs no setting:

**The deck's keys**

| Keys | Move |
| --- | --- |
| `→` `↓` `Page Down` `Space` | The slide's next build, then the next slide |
| `←` `↑` `Page Up` `Shift`+`Space` | Back one build, then the slide before with all its builds in |
| `Home` `End` | The title and the close |
| `T` | The contents: every slide's name, a link to it, and these keys |
| `V` | Slides or read |
| `F` | Full screen |

On the stage, a turn of the wheel or a swipe moves one step; the deck then holds until the wheel has rested for 600 ms, so a trackpad's long glide turns one slide, not five. In the read view the wheel scrolls the page as usual and the keys jump a slide under the band. The band's arrows do what the keys do, its count and the rule along its foot say where the room is, and the address holds the slide's id, so `deck.html#checks` opens on that slide.

A build is a part of a slide that waits for the next key: mark it `data-build`. Keep to five builds on a slide, each a part the presenter talks to, such as the next item of a list or the exhibit that proves the claim. In the read view and on paper every build is in.

While the focus is on a control (a button, a link, a tab, a radio, a field or a summary) or a dialog is open, its keys stay its own: the arrow keys move between tabs, Space turns a card. A key with `Ctrl`, `Alt` or `Cmd` is the browser's.

## Interaction

A slide responds to a click or a key, never to the scroll. Choose from Vici's own components:

**Interaction patterns for a slide**

| Pattern | Component | In the deck starter |
| --- | --- | --- |
| Ask the room, then show the answer | A card that turns over: a button with `aria-pressed`, its front and back | Slide 5's three lessons |
| Switch an exhibit's view | [Tabs](components-navigation.md#tabs) or a [segmented control](components-actions.md#segmented-control) | Slide 8's places; slide 7's light and dark themes |
| The full table | A [dialog](components-overlays.md) or a drawer (`vc-dialog--drawer`) | Slide 4's 44 changes; slide 2's 151 blocks |
| A count that opens what it counts | A [count](components-data.md#count) (`vc-count`) | Slides 2 and 4 |
| Code to copy | A [code block](components-content.md#code-block) with its copy button | Slide 10 |

Whatever opens stays on its slide: a card turns in place, or a dialog opens over the stage, and the keys wait until it closes.

## Motion

A slide moves only when the presenter does, with [Vici's own motion](guidelines-motion.md):

- A slide comes in with a fade of 200 ms, and its claim's highlighter is drawn across the figure, the one motion that is Vici's own.
- A build comes in from half a rem below in 250 ms on the entering curve; a bar in it grows from the axis, each row 40 ms after the one above.
- A card turns over in 250 ms.

Nothing moves on its own: no count-up, no page-load or scroll animation, no parallax, no autoplay, timer or countdown, as [Presenting step by step](components-guide.md#no-auto-advance) sets out for every page built with Vici. Opening the deck shows the first slide still. Under reduced motion every slide, build and card is simply there and the highlighter is already drawn.

## Printing

Printed, each slide is one A4 landscape sheet, the title and the close included, in the light theme, without the band, with every build in and both sides of each card. The sheet is laid out as the stage is, at a root size that makes its 80 rem the sheet's 265 mm. The sides keep the [report's](components-report.md#printing) 16 mm; the top and the foot are 11 mm each, so a slide has 186 mm of height:

```css
@page deck { size: A4 landscape; margin: 11mm 16mm; }
@media print {
  :root { font-size: 3.3125mm !important; }
  .vc-header { display: none !important; }
  main { page: deck; }
  .deck-slide { height: 186mm !important; break-after: page; }
}
```

The print rules carry `!important` because the stage's own rules are more specific. The script sets the light theme on `beforeprint` and gives the reader's theme back on `afterprint`. On paper the highlighter is drawn in opaque stops, over the ground's own colour, because some PDF viewers fill a gradient's transparent stops with a solid colour.

Every deck leaves as two files, the page and its PDF, as [Deliver it](#deliver) sets out.

## Words

A deck keeps [Vici's writing rules](guidelines-writing.md): British English or German throughout, a unit with every number, every short form written out where it first appears, sentence case, no dashes as punctuation, and a source line that names its source and links it where the reader can open it. A claim is a sentence that could be wrong, not a topic: “Fuel surcharges make up €21,300 of the overcharges”, not “Overcharges”. Write it whole in the serif, with no label above it.

A slide's figures come from its source, never rounded up to look tidy. Leave out what makes a generated deck look generated: a row of stat tiles in place of an exhibit, an accent bar or a small label in capitals on every block, a gradient, a glow or an emoji. Notes for the presenter go in an `aside.deck-notes` on the slide; they never show on the stage or on paper.

<a id="start"></a>
## Start one

Copy the deck starter beside a `vici/` folder, as [Getting started](start-getting-started.md) sets one up, and replace its slides with your own:

1. Copy the deck from [the starters](start-starters.md), or ask the vici skill for a presentation: it copies `references/starter-deck.html`.
2. Keep the title, the close, the band and the script; replace the claims, the exhibits and the contents' names, one for each slide, and the count in the band.
3. Delete what your deck doesn't use, such as slide 7's theme switch, the cards and the dialogs.

<a id="check"></a>
## Check one

Run the vici skill's page check with `--website`, since a presentation has no guide. It checks the byline, the writing, the exhibits, the counts and the short forms, among others, and ends with PAGE OK:

```sh
node <skill>/scripts/check-page.mjs index.html --website
```

Replace `<skill>` with the vici skill's folder. In Vici's repository, `scripts/check-deck.mjs` holds the deck starter to the rules a script can see in a browser: each key brings in one build or one slide and leaves controls alone, hidden slides are inert, a burst of wheel turns moves one step, the fragment opens its slide, nothing changes in 30 seconds without input, every slide fits the stage from 1280 × 720 to 1920 × 1080, and printing gives one sheet a slide.

Then present it once, at the size of the room's screen, from the title to the close with the keys alone.

<a id="deliver"></a>
## Deliver it

Deliver every presentation as two files, always together: the deck as one HTML file and its PDF handout. The HTML file is for presenting and reading on a screen, with its keys, builds and cards. The PDF is what people keep, print and forward. Hand over both in the same message, with a link where the deck is published.

`scripts/deck-files.mjs` in Vici's repository writes both from the deck beside its `vici/` folder. The HTML file carries Vici inside it: the stylesheet with its fonts, the scripts, the favicon and the images. So it opens from a download or an attachment, offline, with no folder beside it. The PDF is printed from that file in the light theme, one A4 landscape sheet a slide, and the script fails when the sheets and the slides differ. It ends with FILES OK:

```sh
node ../ViciDesign/scripts/deck-files.mjs index.html
```

It writes `index.single.html` and `index.pdf` beside the deck; a folder after the deck's name writes them there. Some mail filters block an HTML attachment: then send a link to the deck on GitHub Pages or in a private Claude artifact, with the PDF attached. A deck that a client must edit in PowerPoint is a different job: agree it before you start, since no route from HTML to an editable PPTX file keeps the layout.
