<!-- Written by scripts/build.mjs from src/docs/pages/components/content.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/content.html -->

# Content

The parts that hold and label information: ruled panels that group it, square tags and badges that classify and count, avatars that name people, and a timeline for what happened when. None has a ground of colour of its own.

On this page: [Card](#card) · [Accordion](#accordion) · [List](#list) · [Divider](#divider) · [Tag](#tag) · [Badge](#badge) · [Avatar](#avatar) · [Timeline](#timeline) · [Code block](#code-block)

## Card

A card groups what belongs to one subject in a ruled panel with square corners. To make the whole card a link, add `.vc-card--interactive` and put `.vc-card__link` on the title's link: it stretches over the card but stays one link with one name for a screen reader, and other links and buttons in the card sit above it and keep working.

```html
<div class="vc-grid" style="--vc-grid-min: 15rem">
  <article class="vc-card vc-card--interactive">
    <div class="vc-card__body">
      <h3 class="vc-card__title"><a class="vc-card__link" href="#card">Duty Radar</a></h3>
      <p class="vc-card__meta">Find, cluster and price duties.</p>
    </div>
    <div class="vc-card__footer"><span class="vc-tag vc-tag--sm">Prototype</span><span class="vc-tag vc-tag--sm">Public sector</span></div>
  </article>
  <article class="vc-card vc-card--interactive">
    <div class="vc-card__body">
      <h3 class="vc-card__title"><a class="vc-card__link" href="#card">Repack Pilot</a></h3>
      <p class="vc-card__meta">Physical AI repacking showcase.</p>
    </div>
    <div class="vc-card__footer"><span class="vc-tag vc-tag--sm">Showcase</span><span class="vc-tag vc-tag--sm">Logistics</span></div>
  </article>
  <article class="vc-card vc-card--flat">
    <div class="vc-card__header"><h3 class="vc-card__title">Prototype Ideator</h3><button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="More about Prototype Ideator"><span class="vc-icon vc-icon--more" aria-hidden="true"></span></button></div>
    <div class="vc-card__body"><p class="vc-card__meta">From documents to agentic-AI prototypes worth building.</p></div>
  </article>
</div>
```

Parts: `__media`, `__header`, `__body`, `__title`, `__meta`, `__footer`, `__link`. Variants: `--interactive` and `--flat`, a card without its frame for a grid of many. A card is never the exhibit itself: a figure that proves a claim goes in an [exhibit](components-exhibits.md#exhibit).

## Accordion

Built on native `<details>`, so it opens without a script and with the keyboard. Give the items the same `name` and only one opens at a time. `.vc-accordion--boxed` puts each item in its own ruled panel.

```html
<div class="vc-accordion">
  <details name="sources" open>
    <summary>Real</summary>
    <div class="vc-accordion__content"><p>The law texts and § citations, and the monthly reports under § 4 HdlDlStatG.</p></div>
  </details>
  <details name="sources">
    <summary>Sourced</summary>
    <div class="vc-accordion__content"><p>€38.60 an hour for businesses, €44.40 for the federal administration and 10&nbsp;minutes a report, from the Destatis guide on compliance cost (February 2026).</p></div>
  </details>
  <details name="sources">
    <summary>Assumed</summary>
    <div class="vc-accordion__content"><p>That all 22,217 file both, as the law doesn't say how many do.</p></div>
  </details>
</div>
```

## List

A plain `<ul>` already gets square bullets in the text colour. `.vc-list` does the same for a list that carries classes, `--ring` outlines the squares for a quieter list, `--check` sets ticks for what is included, and `--plain` drops the bullets.

```html
<ul class="vc-list">
  <li>The byline at the end of every page</li>
  <li>The How it works guide</li>
  <li>Light and dark themes</li>
</ul>
<ul class="vc-list vc-list--ring">
  <li>Grey with one point</li>
  <li>A source under every exhibit</li>
</ul>
<ul class="vc-list vc-list--check">
  <li>Self-hosted fonts</li>
  <li>No build step</li>
  <li>No third-party requests</li>
</ul>
```

### List group

Rows between hairlines, each a link or a plain row, with a main line and a quieter second line in `.vc-list-item__text`.

```html
<ul class="vc-list-group" style="max-width:32rem">
  <li><a class="vc-list-item" href="#list-group"><span class="vc-list-item__text"><span>SWOT Challenger</span><span>Strategy · Strengths, weaknesses, opportunities and threats, put to the test</span></span><span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></a></li>
  <li><a class="vc-list-item" href="#list-group"><span class="vc-list-item__text"><span>Timetable Translator</span><span>Rail · Two timetables, one truth</span></span><span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></a></li>
  <li><div class="vc-list-item"><span class="vc-icon vc-icon--clock" aria-hidden="true"></span><span class="vc-list-item__text"><span>Navigator</span><span>Supply chain · Supply Chain Disruption Navigator</span></span><span class="vc-badge vc-badge--soft">1</span></div></li>
</ul>
```

## Divider

A hairline between groups. With words in it, it labels what follows; `--vertical` stands between items on one line.

```html
<hr class="vc-divider">
<div class="vc-divider" role="separator">or start from a starter</div>
<p style="margin:0">Light <span class="vc-divider vc-divider--vertical" role="separator"></span> Dark <span class="vc-divider vc-divider--vertical" role="separator"></span> System</p>
```

## Tag

Tags label and classify, and are never pressed; a filter is a [chip](components-forms.md#chip). A status tag takes its tone and an icon, so its meaning never rests on colour. Categories stay neutral: a prototype's group is a grey tag, as colour is kept for status and for the point.

```html
<div class="vc-stack vc-stack--sm">
  <div class="vc-cluster vc-cluster--sm">
    <span class="vc-tag vc-tag--info"><span class="vc-icon vc-icon--info" aria-hidden="true"></span>Simulated</span>
    <span class="vc-tag vc-tag--success"><span class="vc-icon vc-icon--check" aria-hidden="true"></span>Approved</span>
    <span class="vc-tag vc-tag--warning"><span class="vc-icon vc-icon--clock" aria-hidden="true"></span>Assumed</span>
    <span class="vc-tag vc-tag--danger"><span class="vc-icon vc-icon--close" aria-hidden="true"></span>Refused</span>
    <span class="vc-tag vc-tag--feature"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>Written by the AI</span>
  </div>
  <div class="vc-cluster vc-cluster--sm">
    <span class="vc-tag">Procurement</span>
    <span class="vc-tag">Strategy</span>
    <span class="vc-tag">Public sector</span>
    <span class="vc-tag vc-tag--accent">Accent</span>
    <span class="vc-tag vc-tag--solid">Solid</span>
  </div>
  <div class="vc-cluster vc-cluster--sm">
    <span class="vc-tag vc-tag--sm">Small</span>
    <span class="vc-tag">Medium</span>
    <span class="vc-tag vc-tag--lg">Large</span>
    <span class="vc-tag">Rail <button type="button" class="vc-icon-button vc-tag__remove" data-vc-dismiss=".vc-tag" aria-label="Remove the tag Rail"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button></span>
  </div>
</div>
```

## Badge

A badge counts, or shows a state as a dot: a small square that widens with its number. On an icon, `.vc-badge-anchor` sets it on the corner with a gap in the page's colour around it.

```html
<span class="vc-badge">3</span>
<span class="vc-badge">128</span>
<span class="vc-badge vc-badge--soft">12</span>
<span class="vc-badge vc-badge--neutral">2</span>
<span class="vc-badge vc-badge--info">4</span>
<span class="vc-badge vc-badge--success">✓</span>
<span class="vc-badge vc-badge--warning">!</span>
<span class="vc-badge vc-badge--danger">9+</span>
<span class="vc-badge vc-badge--feature">AI</span>
<span class="vc-badge vc-badge--lg">24</span>
<span class="vc-badge vc-badge--dot vc-badge--success" role="img" aria-label="Online"></span>
<span class="vc-badge-anchor">
  <button type="button" class="vc-icon-button vc-icon-button--soft" aria-label="Notifications, 5 unread"><span class="vc-icon vc-icon--bell" aria-hidden="true"></span></button>
  <span class="vc-badge vc-badge--danger" aria-hidden="true">5</span>
</span>
```

## Avatar

A square with a photo or initials, in neutral grey, and the person's name beside it wherever there is room: a room reads names, not initials. Sizes run from `--xs` to `--2xl`; for any other size, such as a portrait on a cover, set `--vc-avatar-size`. `--solid` fills it with ink.

```html
<span class="vc-avatar vc-avatar--xs">VP</span>
<span class="vc-avatar vc-avatar--sm">VP</span>
<span class="vc-avatar">VP</span>
<span class="vc-avatar vc-avatar--lg">VP</span>
<span class="vc-avatar vc-avatar--xl vc-avatar--solid">VP</span>
<span class="vc-avatar vc-avatar--xl"><img src="vici/assets/brand/portrait.jpg" alt="Portrait of Victor Pflüger" width="640" height="640"></span>
```

For a photo, put an `<img>` inside; it fills the square:

```html
<span class="vc-avatar vc-avatar--lg"><img src="portrait.jpg" alt="Victor Pflüger"></span>
```

`.vc-presence` in a `.vc-avatar-wrap` adds a state in a small square on the corner, told apart by its fill as well as its colour: filled for online, half-filled for away, a bar for busy, an outline for offline. Give it `role="img"` and the state as its name.

```html
<span class="vc-avatar-wrap"><span class="vc-avatar vc-avatar--lg">VP</span><span class="vc-presence vc-presence--online" role="img" aria-label="Online"></span></span>
<span class="vc-avatar-wrap"><span class="vc-avatar vc-avatar--lg">VP</span><span class="vc-presence vc-presence--away" role="img" aria-label="Away"></span></span>
<span class="vc-avatar-wrap"><span class="vc-avatar vc-avatar--lg">VP</span><span class="vc-presence vc-presence--busy" role="img" aria-label="Busy"></span></span>
<span class="vc-avatar-wrap"><span class="vc-avatar vc-avatar--lg">VP</span><span class="vc-presence" role="img" aria-label="Offline"></span></span>
```

### Avatar group

Avatars in a row that overlap by a quarter, each ringed in the page's colour; `--more` counts the rest. Give the group a name.

```html
<div class="vc-avatar-group" aria-label="Who reviewed the run">
  <span class="vc-avatar vc-avatar--solid">VP</span>
  <span class="vc-avatar vc-avatar--more">+2</span>
</div>
```

## Timeline

A rail with square markers for phases, runs and audit trails: a done step's marker is filled with ink, the current one is rose inside an ink edge, and what is still to come is an outline. The date is a quiet figure before the step's title.

```html
<ol class="vc-timeline" style="max-width:34rem">
  <li class="vc-timeline__item--done"><span class="vc-timeline__date">3 December 2026</span><p class="vc-timeline__title">Direction</p><p class="vc-timeline__text">Victor chose Exhibit at Stop 1.</p></li>
  <li class="vc-timeline__item--done"><span class="vc-timeline__date">3 December 2026</span><p class="vc-timeline__title">Build the system</p><p class="vc-timeline__text">Tasks 0 to 11: tokens, components and checks.</p></li>
  <li class="vc-timeline__item--current"><span class="vc-timeline__date">Now</span><p class="vc-timeline__title">Docs and starters</p><p class="vc-timeline__text">Tasks 12 to 19, this page among them.</p></li>
  <li><span class="vc-timeline__date">Next</span><p class="vc-timeline__title">Make Vici travel</p></li>
</ol>
```

## Code block

`.vc-code` frames a command or a file with a header that names it and a copy button; `data-vc-copy` copies the element it points at. For a moment the button is named “Copied” or “Copy failed”; for another language, set those names with `data-vc-copy-done` and `data-vc-copy-failed`. Inline `<code>` and `<kbd>` need no class.

```html
<div class="vc-code">
  <div class="vc-code__header"><span>terminal</span><button type="button" class="vc-icon-button vc-icon-button--sm" data-vc-copy="#code-sample" data-vc-label="Copy command" aria-label="Copy command"><span class="vc-icon vc-icon--copy" aria-hidden="true"></span></button></div>
  <pre><code id="code-sample">node scripts/build.mjs &amp;&amp; npm run check</code></pre>
</div>
<p style="margin:0">Press <kbd>/</kbd> to search the docs, or write <code>inline code</code> in a sentence.</p>
```
