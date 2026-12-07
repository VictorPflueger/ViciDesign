<!-- Written by scripts/build.mjs from src/docs/pages/components/navigation.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/navigation.html -->

# Navigation

The parts that say where you are: the merlot band across the top of every screen, the pages beside the content, tabs within it, and the steps of a run. The current place always shows twice, in a mark and in `aria-current`.

On this page: [Band](#band) · [Side navigation](#side-navigation) · [Footer](#footer) · [Tabs](#tabs) · [Breadcrumb](#breadcrumb) · [Pagination](#pagination) · [Stepper](#stepper) · [Carousel](#carousel)

## Band

The merlot strip at the top of every screen, 60 px high and merlot in both themes. `.vc-header` is the band with a brand, sections and actions; every part inside it takes the dark theme's colours, so it reads on the merlot without rules of its own. The current section carries the rose mark along the band's bottom edge.

```html
<header class="vc-header" style="position:relative">
  <div class="vc-header__inner">
    <a class="vc-header__brand" href="#band"><span class="vc-icon vc-icon--grid" aria-hidden="true"></span>Vici</a>
    <nav class="vc-header__nav" aria-label="The prototype's sections">
      <a href="#band">Start</a>
      <a href="#band">Guidelines</a>
      <a href="#band" aria-current="page">Components</a>
      <a href="#band">Brand</a>
    </nav>
    <div class="vc-header__actions">
      <button type="button" class="vc-icon-button" aria-label="Search"><span class="vc-icon vc-icon--search" aria-hidden="true"></span></button>
      <button type="button" class="vc-icon-button vc-header__toggle" aria-expanded="false" aria-label="Menu"><span class="vc-icon vc-icon--menu" aria-hidden="true"></span></button>
    </div>
  </div>
</header>
```

On a phone the sections fold behind the menu button, `.vc-header__toggle`, which `vici.js` opens and closes; the script marks the page with `vc-js` on `<html>`, and without it the sections stay in the band.

On a prototype screen the band carries the run instead of sections: the tool's name, the mode it runs in, the tracker and the controls of the session. The tracker is a [stepper](#stepper) on the band that shows each step by its number and name, the current one under the rose mark.

```html
<header class="vc-header" style="position:relative">
  <div class="vc-header__inner">
    <span class="vc-header__brand"><span class="vc-icon vc-icon--filter" aria-hidden="true"></span>Duty Radar</span>
    <span class="vc-tag vc-tag--lg">SIMULATION</span>
    <ol class="vc-stepper" aria-label="The run">
      <li class="vc-step"><span class="vc-step__marker">1</span><span class="vc-step__label">The target</span></li>
      <li class="vc-step"><span class="vc-step__marker">2</span><span class="vc-step__label">It reads</span></li>
      <li class="vc-step"><span class="vc-step__marker">3</span><span class="vc-step__label">Asked twice</span></li>
      <li class="vc-step vc-step--current" aria-current="step"><span class="vc-step__marker">4</span><span class="vc-step__label">It prices</span></li>
      <li class="vc-step"><span class="vc-step__marker">5</span><span class="vc-step__label">You decide</span></li>
    </ol>
    <div class="vc-header__actions">
      <button type="button" class="vc-button vc-button--secondary vc-button--sm"><span class="vc-icon vc-icon--info" aria-hidden="true"></span>How it works</button>
    </div>
  </div>
</header>
```

`.vc-band` is the bare strip, for a cover or a page without sections; the same rules apply to what you put in it.

## Side navigation

The pages of the current section, beside the content: the section's name in the serif over an ink rule, its pages as rows between hairlines, and the page on show under the highlighter. A group can fold away in a native `<details>`.

```html
<nav class="vc-sidenav" aria-label="Components, an example" style="max-width:16rem">
  <div>
    <p class="vc-sidenav__title">Components</p>
    <ul>
      <li><a href="#side-navigation">Exhibits</a></li>
      <li><a href="#side-navigation">Actions</a></li>
      <li><a href="#side-navigation" aria-current="page">Navigation</a></li>
      <li>
        <details open>
          <summary>Prototypes</summary>
          <ul>
            <li><a href="#side-navigation">How it works guide</a></li>
            <li><a href="#side-navigation">Report</a></li>
          </ul>
        </details>
      </li>
    </ul>
  </div>
</nav>
```

## Footer

`.vc-footer` sits on the subtle grey; `--brand` sets it on the band's merlot in both themes. The byline goes at its end, as on every page (see [Byline](brand-profile-links.md#byline)).

```html
<footer class="vc-footer vc-footer--brand">
  <div class="vc-container">
    <div class="vc-footer__grid">
      <div><p class="vc-footer__title">Vici</p><p style="margin:0">The design system of Victor's prototypes</p></div>
      <div><p class="vc-footer__title">Docs</p><ul><li><a href="#footer">Start</a></li><li><a href="#footer">Components</a></li></ul></div>
      <div><p class="vc-footer__title">Elsewhere</p><ul><li><a href="#footer">LinkedIn</a></li></ul></div>
    </div>
    <div class="vc-footer__bottom"><span>© 2026</span><span>Built with Vici</span></div>
  </div>
</footer>
```

## Tabs

Tabs switch between views of the same subject; the tab on show carries the rose mark under its name. `vici.js` handles the choice and the keyboard (the arrow keys, `Home` and `End`) and shows only the panel on show.

```html
<div class="vc-tabs">
  <div class="vc-tabs__list" role="tablist" aria-label="The run">
    <button type="button" role="tab" id="tab-a" aria-controls="panel-a" aria-selected="true">Exhibits</button>
    <button type="button" role="tab" id="tab-b" aria-controls="panel-b" aria-selected="false">Duties <span class="vc-badge vc-badge--soft">745</span></button>
    <button type="button" role="tab" id="tab-c" aria-controls="panel-c" aria-selected="false">Sources</button>
  </div>
  <div class="vc-tabs__panel" role="tabpanel" id="panel-a" aria-labelledby="tab-a" tabindex="0"><p style="margin:0">Exhibit 4.1 and 4.2 prove the claim.</p></div>
  <div class="vc-tabs__panel" role="tabpanel" id="panel-b" aria-labelledby="tab-b" tabindex="0" hidden><p style="margin:0">Every duty the agent found, with its sentence.</p></div>
  <div class="vc-tabs__panel" role="tabpanel" id="panel-c" aria-labelledby="tab-c" tabindex="0" hidden><p style="margin:0">What is real, sourced, counted, assumed and simulated.</p></div>
</div>
```

### Filled tabs

`.vc-tabs--capsule` fills the tab on show with ink, for a few short options side by side.

```html
<div class="vc-tabs vc-tabs--capsule">
  <div class="vc-tabs__list" role="tablist" aria-label="Option">
    <button type="button" role="tab" id="ctab-a" aria-controls="cpanel-a" aria-selected="true">Merge</button>
    <button type="button" role="tab" id="ctab-b" aria-controls="cpanel-b" aria-selected="false">Register lookup</button>
    <button type="button" role="tab" id="ctab-c" aria-controls="cpanel-c" aria-selected="false">Keep both</button>
  </div>
  <div class="vc-tabs__panel" role="tabpanel" id="cpanel-a" aria-labelledby="ctab-a" tabindex="0"><p style="margin:0">Both reports ask for the same items.</p></div>
  <div class="vc-tabs__panel" role="tabpanel" id="cpanel-b" aria-labelledby="ctab-b" tabindex="0" hidden><p style="margin:0">The register holds the data.</p></div>
  <div class="vc-tabs__panel" role="tabpanel" id="cpanel-c" aria-labelledby="ctab-c" tabindex="0" hidden><p style="margin:0">Both reports stay as they are.</p></div>
</div>
```

## Breadcrumb

The path to the page on show, for a site deeper than two levels. The last item is the page itself, with `aria-current="page"` and no link.

```html
<nav class="vc-breadcrumb" aria-label="Breadcrumb">
  <ol>
    <li><a href="#breadcrumb">Vici</a></li>
    <li><a href="#breadcrumb">Components</a></li>
    <li><span aria-current="page">Navigation</span></li>
  </ol>
</nav>
```

## Pagination

Pages are square cells, and the page on show fills with ink. Keep the first and the last page in view and fold the middle into a gap. On the first or the last page, drop the `href` of the step that leads nowhere and add `role="link" aria-disabled="true"`: it stays in view but can't be pressed.

```html
<nav class="vc-pagination" aria-label="Pages of duties">
  <ul>
    <li><a class="vc-pagination__step" href="#pagination" aria-label="Previous page"><span class="vc-icon vc-icon--chevron-left" aria-hidden="true"></span></a></li>
    <li><a class="vc-pagination__page" href="#pagination">1</a></li>
    <li><span class="vc-pagination__gap" aria-hidden="true">…</span></li>
    <li><a class="vc-pagination__page" href="#pagination">6</a></li>
    <li><a class="vc-pagination__page" href="#pagination" aria-current="page">7</a></li>
    <li><a class="vc-pagination__page" href="#pagination">8</a></li>
    <li><span class="vc-pagination__gap" aria-hidden="true">…</span></li>
    <li><a class="vc-pagination__page" href="#pagination">30</a></li>
    <li><a class="vc-pagination__step" href="#pagination" aria-label="Next page"><span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></a></li>
  </ul>
</nav>
```

## Stepper

Progress through a fixed sequence, in square markers: a done step is filled with ink and carries a tick, the current one is the highlighter inside an ink edge, and a step to come is a grey outline. `--vc-step-fill`, from 0 to 1 on the current step, fills the way to the next one, as a run moves through its step. On the band the stepper becomes the tracker (see [Band](#band)).

```html
<ol class="vc-stepper" aria-label="The run">
  <li class="vc-step vc-step--done"><span class="vc-step__marker">1<span class="vc-visually-hidden"> (done)</span></span><span class="vc-step__label">The target</span></li>
  <li class="vc-step vc-step--done"><span class="vc-step__marker">2<span class="vc-visually-hidden"> (done)</span></span><span class="vc-step__label">It reads</span></li>
  <li class="vc-step vc-step--done"><span class="vc-step__marker">3<span class="vc-visually-hidden"> (done)</span></span><span class="vc-step__label">Asked twice</span></li>
  <li class="vc-step vc-step--current" aria-current="step" style="--vc-step-fill: 0.4"><span class="vc-step__marker">4</span><span class="vc-step__label">It prices<span class="vc-step__hint">Three options</span></span></li>
  <li class="vc-step"><span class="vc-step__marker">5</span><span class="vc-step__label">You decide</span></li>
</ol>
```

`--vertical` stacks the steps, with a hint under each name.

```html
<ol class="vc-stepper vc-stepper--vertical" aria-label="Checking a change to Vici">
  <li class="vc-step vc-step--done"><span class="vc-step__marker">1<span class="vc-visually-hidden"> (done)</span></span><span class="vc-step__label">Build<span class="vc-step__hint">node scripts/build.mjs</span></span></li>
  <li class="vc-step vc-step--current" aria-current="step"><span class="vc-step__marker">2</span><span class="vc-step__label">Check<span class="vc-step__hint">npm run check, 24 checks</span></span></li>
  <li class="vc-step"><span class="vc-step__marker">3</span><span class="vc-step__label">Render<span class="vc-step__hint">npm run check:render</span></span></li>
</ol>
```

## Carousel

A scroll-snap track with previous and next buttons and a bar for each slide. It moves by touch, by trackpad and with the arrow keys on the focused track; `vici.js` draws the bars and keeps them in step. Slides out of view become inert, so the focus can't land in a hidden slide. Each bar is a button named “Show slide 1 of 3”; for another language, set the name on the carousel in `data-vc-carousel-dot`, such as “Folie {n} von {total} zeigen”.

```html
<section class="vc-carousel" aria-roledescription="carousel" aria-label="Principles" data-vc-carousel>
  <div class="vc-carousel__track" tabindex="0">
    <article class="vc-carousel__slide" aria-roledescription="slide" aria-label="1 of 3"><div class="vc-card"><div class="vc-card__body"><h3 class="vc-card__title">One claim per screen</h3><p>Each screen says one thing, with its figure under the highlighter.</p></div></div></article>
    <article class="vc-carousel__slide" aria-roledescription="slide" aria-label="2 of 3"><div class="vc-card"><div class="vc-card__body"><h3 class="vc-card__title">Grey with one point</h3><p>The datum that proves the claim takes the colour; the rest stays grey.</p></div></div></article>
    <article class="vc-carousel__slide" aria-roledescription="slide" aria-label="3 of 3"><div class="vc-card"><div class="vc-card__body"><h3 class="vc-card__title">Signed and explained</h3><p>Every screen ends with the byline and opens with How it works.</p></div></div></article>
  </div>
  <div class="vc-carousel__controls">
    <button type="button" class="vc-icon-button vc-icon-button--sm" data-vc-prev aria-label="Previous slide"><span class="vc-icon vc-icon--chevron-left" aria-hidden="true"></span></button>
    <div class="vc-carousel__dots"></div>
    <button type="button" class="vc-icon-button vc-icon-button--sm" data-vc-next aria-label="Next slide"><span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></button>
  </div>
</section>
```
