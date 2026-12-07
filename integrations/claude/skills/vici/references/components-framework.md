<!-- Written by scripts/build.mjs from src/docs/pages/components/framework.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/framework.html -->

# Framework view

A strategy framework laid out as areas, with what a team wrote in each. When agents complete, challenge and answer it, every item shows its state with a mark and a word, never with colour alone.

On this page: [Areas and items](#areas) · [States](#states) · [Areas with a state](#area-states) · [A ring around a centre](#ring) · [Pointing at items](#pointing) · [Tight spaces](#compact) · [Check it](#check)

<a id="areas"></a>
## Areas and items

`.vc-framework` is a grid of `.vc-framework__area` sections. Each area has a title, the question it answers and a list of items. Two columns suit a SWOT, `.vc-framework--3` a PESTEL; a canvas sets its own `grid-template-areas` on the grid. An area with nothing in it yet shows its question and a `.vc-framework__empty` line instead of a blank box.

An item is a `details` element. Its summary shows the mark, the text and the state words; opened, it shows the whole text and its notes, such as where an AI item comes from and how sure the agent is. No script is needed, and the keyboard opens it like any other `details`.

```html
<div class="vc-framework">
  <section class="vc-framework__area" aria-labelledby="fw-s">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-s"><span class="vc-framework__letter" aria-hidden="true">S</span>Strengths</h3>
      <p class="vc-framework__question">What do we do better than rivals, as customers see it?</p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="entered"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"></span><span class="vc-item__text">Drives for packaging lines, built to order</span><span class="vc-item__states"><span class="vc-item__state vc-visually-hidden">Entered</span></span></summary><div class="vc-item__body"><p>Entered by the team.</p></div></details></li>
      <li><details class="vc-item" data-source="entered" data-status="challenged"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span><span class="vc-item__text">Quality</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Unsupported</span></span></summary><div class="vc-item__body"><p>Nothing measures it: no failure rate, no warranty cost, no customer score.</p></div></details></li>
      <li><details class="vc-item" data-source="ai"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--sparkle"></span></span><span class="vc-item__text">A large installed base of drives in customers' plants</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--source">AI</span></span></summary><div class="vc-item__body"><p>Basis: the team's note on spare-parts sales. Confidence: medium.</p></div></details></li>
    </ul>
  </section>
  <section class="vc-framework__area" aria-labelledby="fw-w">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-w"><span class="vc-framework__letter" aria-hidden="true">W</span>Weaknesses</h3>
      <p class="vc-framework__question">Where do we fall short, and who notices?</p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="entered" data-status="challenged"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span><span class="vc-item__text">Too few service technicians</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Misfiled</span></span></summary><div class="vc-item__body"><p>The shortage comes from the labour market, outside the company: a threat, not a weakness.</p></div></details></li>
      <li><details class="vc-item" data-source="entered" data-status="addressed"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span><span class="vc-item__text">Service software from 2014</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Addressed</span></span></summary><div class="vc-item__body"><p>Rating <s class="vc-item__was">1</s> 2 after the strategy "Remote service first".</p></div></details></li>
    </ul>
  </section>
  <section class="vc-framework__area" aria-labelledby="fw-o">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-o"><span class="vc-framework__letter" aria-hidden="true">O</span>Opportunities</h3>
      <p class="vc-framework__question">Which developments outside the company could we use?</p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="added"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--plus"></span></span><span class="vc-item__text">Customers who pay for uptime rather than parts</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--source">Added</span></span></summary><div class="vc-item__body"><p>Nobody listed it; the challenge added it.</p></div></details></li>
    </ul>
  </section>
  <section class="vc-framework__area" aria-labelledby="fw-t">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-t"><span class="vc-framework__letter" aria-hidden="true">T</span>Threats</h3>
      <p class="vc-framework__question">Which developments outside the company could hurt us?</p>
    </header>
    <p class="vc-framework__empty">Nothing here yet. The agents fill it, and you keep or remove what they add.</p>
  </section>
</div>
```

## States

An item has a source and, once challenged or answered, a status. Its mark shows the status if there is one, otherwise the source; its words name both. What the AI wrote or the challenge added keeps the AI notice's quiet tint across its row; a challenged item has the danger frame all round, as a field in error does; an addressed one takes the success colour in its mark; and what a chosen answer removes turns quiet and struck through.

**Item states**

| State | Markup | Mark | Word |
| --- | --- | --- | --- |
| Entered | `data-source="entered"` | A small ink square | In the legend, and for screen readers in a `.vc-visually-hidden` word |
| Written by the AI | `data-source="ai"` | Sparkle; the row in the AI notice's tint | "AI" |
| Added by the challenge | `data-source="added"` | Plus; the row in the AI notice's tint | "Added" |
| Challenged | `data-status="challenged"` | Warning; the danger frame all round | The fault in words, such as "Misfiled" or "Not distinctive" |
| Addressed | `data-status="addressed"` | Check, in the success colour | "Addressed", or the tool's own word for it, such as "Adapted"; the old value struck through beside the new one in the notes |
| Removed | `data-status="removed"` | Minus, grey, the text struck through | "Removed"; it shows where the change is compared and is gone from the framework after the change |

A chosen answer that rewords an item keeps the old wording in the item's text, struck through above the new: `<span class="vc-item__text"><s class="vc-item__was">Old wording</s> New wording</span>`, with the item addressed.

Put a legend near the grid, so a room that reads it from a distance learns the marks once.

```html
<ul class="vc-framework__legend">
  <li data-mark="entered"><span class="vc-item__mark" aria-hidden="true"></span>Entered by the team</li>
  <li data-mark="ai"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--sparkle"></span></span>Written by the AI</li>
  <li data-mark="added"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--plus"></span></span>Added by the challenge</li>
  <li data-mark="challenged"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span>Challenged</li>
  <li data-mark="addressed"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span>Addressed</li>
  <li data-mark="removed"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--minus"></span></span>Removed</li>
</ul>
```

<a id="area-states"></a>
## Areas with a state

A canvas judges whole blocks as well as items: a block whose issues reach the medium band or worse is under pressure, one with low issues only is on watch, and one a chosen answer changed is addressed. `data-status="pressure"`, `"watch"` or `"addressed"` on the `.vc-framework__area` widens the area's ink hairline and gives it the danger, warning or success colour, and a tag in `.vc-framework__states` under the title carries the mark and the words, such as "2 issues · high", so the state never rests on colour alone. `data-source="ai"` says the AI completed the area, with the AI tag beside it.

```html
<div class="vc-framework vc-framework--3">
  <section class="vc-framework__area" data-status="pressure" aria-labelledby="fw-costs">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-costs">Cost structure</h3>
      <p class="vc-framework__states"><span class="vc-tag vc-tag--sm vc-framework__state vc-framework__state--status"><span class="vc-icon vc-icon--warning" aria-hidden="true"></span>2 issues · high</span></p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="entered"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"></span><span class="vc-item__text">Bunker fuel bought on the spot market</span><span class="vc-item__states"><span class="vc-item__state vc-visually-hidden">Entered</span></span></summary></details></li>
    </ul>
  </section>
  <section class="vc-framework__area" data-status="watch" aria-labelledby="fw-channels">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-channels">Channels</h3>
      <p class="vc-framework__states"><span class="vc-tag vc-tag--sm vc-framework__state vc-framework__state--status"><span class="vc-icon vc-icon--eye" aria-hidden="true"></span>1 issue · low</span></p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="entered"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"></span><span class="vc-item__text">Sales offices in four ports</span><span class="vc-item__states"><span class="vc-item__state vc-visually-hidden">Entered</span></span></summary></details></li>
    </ul>
  </section>
  <section class="vc-framework__area" data-status="addressed" data-source="ai" aria-labelledby="fw-revenue">
    <header class="vc-framework__head">
      <h3 class="vc-framework__title" id="fw-revenue">Revenue streams</h3>
      <p class="vc-framework__states"><span class="vc-tag vc-tag--sm vc-framework__state vc-framework__state--source"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>AI</span><span class="vc-tag vc-tag--sm vc-framework__state vc-framework__state--status"><span class="vc-icon vc-icon--check" aria-hidden="true"></span>Adapted</span></p>
    </header>
    <ul class="vc-framework__items">
      <li><details class="vc-item" data-source="entered" data-status="addressed"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span><span class="vc-item__text"><s class="vc-item__was">Freight rates fixed for a year</s> Freight rates with a fuel and emissions clause</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Adapted</span></span></summary><div class="vc-item__body"><p>Changed by the answer you chose.</p></div></details></li>
      <li><details class="vc-item" data-source="ai" data-status="addressed"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span><span class="vc-item__text">Emissions statement per container, sold to shippers</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--source">AI</span><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Adapted</span></span></summary><div class="vc-item__body"><p>Added by the answer you chose.</p></div></details></li>
      <li><details class="vc-item" data-source="ai" data-status="removed"><summary class="vc-item__summary"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--minus"></span></span><span class="vc-item__text">Spot bookings through the sales offices</span><span class="vc-item__states"><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--source">AI</span><span class="vc-tag vc-tag--sm vc-item__state vc-item__state--status">Removed</span></span></summary><div class="vc-item__body"><p>Removed by the answer you chose.</p></div></details></li>
    </ul>
  </section>
</div>
```

The legend names the block states as it names the item states, with the same marks.

```html
<ul class="vc-framework__legend">
  <li data-mark="pressure"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span>Under pressure</li>
  <li data-mark="watch"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--eye"></span></span>Watch</li>
  <li data-mark="addressed"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span>Adapted</li>
</ul>
```

<a id="ring"></a>
## A ring around a centre

A PESTEL looks at one company from six sides. `.vc-ring` puts the company in the centre and the six areas around it as stations on a hairline orbit, the one drawn circle in Vici: each station a square joined by a leader to its words, three down each side, clockwise from the top right, so the room sees at a glance which sides are under pressure. A station takes the states of an area with the same marks and words: `data-status="pressure"`, `"watch"` or `"addressed"` fills its square in the danger, warning or success colour, and `.vc-ring__state` carries the mark and the word. A station with nothing to report shows its name and a note, such as how many factors it holds.

The order of the markup is the layout: the centre first, then the six stations clockwise from the top right, so a page under a strict security policy needs no style attribute. When a list beside the ring shows one area at a time, the stations are buttons and `aria-pressed="true"` marks the one shown; its name stands under the highlighter. `--vc-ring-size` sets the orbit's diameter (16 rem unless set); where the orbit and both columns of words don't fit, the ring becomes a list. The figure's caption names the ring and holds the legend.

```html
<figure class="vc-ring">
  <ol class="vc-ring__cells">
    <li><p class="vc-ring__centre"><span class="vc-ring__name">Auental Energie</span><span class="vc-ring__note">Municipal utility</span></p></li>
    <li><button type="button" class="vc-ring__cell" data-status="watch" aria-pressed="false"><span class="vc-ring__name">Political</span><span class="vc-ring__note">2 factors</span><span class="vc-ring__state"><span class="vc-icon vc-icon--eye" aria-hidden="true"></span>Watch</span></button></li>
    <li><button type="button" class="vc-ring__cell" data-status="pressure" aria-pressed="true"><span class="vc-ring__name">Economic</span><span class="vc-ring__note">3 factors</span><span class="vc-ring__state"><span class="vc-icon vc-icon--warning" aria-hidden="true"></span>Under pressure</span></button></li>
    <li><button type="button" class="vc-ring__cell" aria-pressed="false"><span class="vc-ring__name">Social</span><span class="vc-ring__note">1 factor</span></button></li>
    <li><button type="button" class="vc-ring__cell" data-status="addressed" aria-pressed="false"><span class="vc-ring__name">Technological</span><span class="vc-ring__note">2 factors</span><span class="vc-ring__state"><span class="vc-icon vc-icon--check" aria-hidden="true"></span>Addressed</span></button></li>
    <li><button type="button" class="vc-ring__cell" data-status="pressure" aria-pressed="false"><span class="vc-ring__name">Environmental</span><span class="vc-ring__note">2 factors</span><span class="vc-ring__state"><span class="vc-icon vc-icon--warning" aria-hidden="true"></span>Under pressure</span></button></li>
    <li><button type="button" class="vc-ring__cell" aria-pressed="false"><span class="vc-ring__name">Legal</span><span class="vc-ring__note">2 factors</span></button></li>
  </ol>
  <figcaption>
    <p>The six dimensions of PESTEL around the company</p>
    <ul class="vc-framework__legend">
    <li data-mark="pressure"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span>Under pressure</li>
    <li data-mark="watch"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--eye"></span></span>Watch</li>
    <li data-mark="addressed"><span class="vc-item__mark" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span>Addressed</li>
    </ul>
  </figcaption>
</figure>
```

**Station states**

| State | Markup | Square | Mark and word |
| --- | --- | --- | --- |
| Nothing to report | no `data-status` | Paper, grey edge | None; the name and a note |
| Under pressure | `data-status="pressure"` | Filled in the danger colour | Warning, "Under pressure" |
| On watch | `data-status="watch"` | Filled in the warning colour | Eye, "Watch" |
| Addressed | `data-status="addressed"` | Filled in the success colour | Check, "Addressed" or the tool's own word |
| Shown in the list | `aria-pressed="true"` on a button station | Its name under the highlighter | The state's own mark and word stay |

<a id="pointing"></a>
## Pointing at items

When a card elsewhere on the screen is selected, such as an issue or a strategy, set `aria-current="true"` on the items it concerns, or on a whole area. An item is then the current row and carries the highlighter; an area's rule becomes the rose mark, as the band marks the section on show. The room sees which items the card is about.

<a id="compact"></a>
## Tight spaces

At 1280 × 720 a framework of four areas leaves little height for each item. `.vc-framework--compact` shows every closed item's first line only; opening it shows the rest. The state words stay visible either way. Where one area alone is short of room, such as a canvas block whose neighbours have space to spare, `.vc-framework__area--compact` on that area does the same for its items only, so it shows more of them before it has to hide any.

<a id="check"></a>
## Check it

`frameworkProblems(html)` from `scripts/lib/framework.mjs` returns an empty list when every item has a mark and a state word, every item the AI wrote or the challenge added says so, every challenged item names its fault, every removed item says so, every area has a title, and every area with a state carries a tag with a mark and words for it. `ringProblems(html)` from `scripts/lib/ring.mjs` does the same for a ring: it has a name, its centre comes first, six named cells follow, and every cell with a state carries a mark and a word for it. Prototypes run both on each screen's markup; `npm run check` runs them with a self-test on this page.
