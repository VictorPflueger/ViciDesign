<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/principles.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/principles.html -->

# Concept & principles

Vici makes every screen read like a page of a consultant's deck: one claim, one exhibit that proves it, the point marked and everything else grey, and a source line underneath.

On this page: [The idea: a consulting exhibit](#the-idea) · [The world: paper, merlot and one rose](#the-world) · [Principles](#principles) · [Writing in Vici](#writing-in-vici)

<a id="the-idea"></a>
## The idea: a consulting exhibit

Victor's prototypes are shown in meetings. A partner puts one on a projector in a lit room and presents it to a client's leadership; later someone opens the same link alone, on a laptop or a phone. A page of a consultant's deck is made for exactly that room: an action title that says what is true, one exhibit that proves it, the point picked out, and where the figures come from. Vici builds a prototype's screen the same way.

Across the room, the viewer reads the claim and its marked figure, sees the one exhibit that proves it and trusts it, because its source sits underneath. The claim and the exhibit come from step 4 of an agent's run in Victor's prototype Duty Radar. [Exhibits and charts](guidelines-data-viz.md) sets out how to build an exhibit.

<a id="the-world"></a>
## The world: paper, merlot and one rose

A Vici screen is white paper written in merlot `#250010`, the colour of Vertex, Victor's logo. The same merlot fills the band across the top of every screen. One pale rose, the highlighter, marks the point; a deeper rose, Vertex's goal node, marks where you are; warm greys carry everything else. Claims and figures are set in Source Serif 4, the interface in Source Sans 3 and code in Source Code Pro. Corners are square, lines are hairline rules, and only what floats casts a shadow. See [Colour](guidelines-colour.md), [Typography](guidelines-typography.md) and [Form](guidelines-form.md).

## Principles

### One claim per screen

A screen says one thing, in a sentence, as its title: the claim, set in the serif with its figure under the highlighter. A topic is not a claim. “Relief by option” names a subject; “Merging the two reports saves businesses up to €1.51m a year” says what is true. See [Claims and captions](guidelines-writing.md#claims-and-captions).

### One point per exhibit

An exhibit is grey, and the one figure that proves the claim is the point: its bar in merlot, or its row under the highlighter. Colour marks the point and nothing else, so a chart starts grey and its author colours the point. `npm run check` fails an exhibit that marks two.

### Every figure says where it comes from

Every exhibit has a source line under it, and every number carries its unit. A figure comes from the data the prototype runs on; never invent one.

### Square and ruled

Every box is square, apart from four parts whose shape carries their meaning, and structure comes from rules rather than boxes. Depth is for what floats: a page, a card or an exhibit casts no shadow. See [Form](guidelines-form.md).

### Data first

Nothing may compete with the numbers. Figures that line up use tabular figures, a chart compares at most six categories in colour, and labels sit on the data where there is room.

### Zero friction

Vici has to be faster than doing without it. Plain HTML is styled, a component is a class, and no build step stands between an idea and a working page. A copy of Vici in the page's `vici/` folder works offline and loads nothing from another server.

### Accessible by default

WCAG 2.2 AA is the floor, and the build checks what it can: contrast in both themes, text of 13 px or more, targets of 40 px. Focus is always visible, everything works by keyboard, motion stops when the reader asks for less, and Windows contrast themes keep every control and every mark. See [Accessibility](guidelines-accessibility.md).

### Every surface is signed

Every prototype, demo and website made with Vici, the personal site included, carries the byline: “Built by”, Victor's portrait and name linking to LinkedIn, and a globe linking to his website. The build fails when a docs page or a starter has none. See [Byline and profile links](brand-profile-links.md#every-surface).

### Every prototype explains itself

Every prototype, demo, challenge and showcase opens with a How it works guide: what it does, how it works and how to present it, in a few short chapters. Someone who only gets the link still understands what they are looking at. See [How it works guide](components-guide.md).

### Every prototype shows what it is worth

Every prototype, demo, challenge and showcase shows two to four key figures at the top, usually top right, so a client sees at once what the case delivers: money gained, lost or saved, lead time, time from detection to decision, session cost, people affected, performance against a benchmark or a score. A decision that moves a figure draws the highlighter across it, through `Vici.figure()`. The guide's How it works chapter explains each figure in a table row: what it measures and its value. The build fails when a starter's guide leaves a key figure out. See [Key figures](components-guide.md#key-figures) and [Build a prototype](start-prototypes.md#key-figures).

<a id="ai"></a>
### Every live run says it is an AI

A prototype that can start a live run with a model, on the visitor's own key or anyone else's, says so in fixed words wherever that run is possible: “You are interacting with an AI system” (“Sie interagieren mit einem KI-System” in German), in the AI notice's tag beside the control that starts the run and while it runs. Nothing the agent prepares leaves the page without a person's approval. A replay that calls no model needs no notice. Prototypes check it with `aiNoticeProblems(html)` from `scripts/lib/ai.mjs`, which flags a page whose content security policy connects to a model's API, or that marks a control with `data-vc-live`, and never says it.

```html
<span class="vc-tag vc-tag--feature"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>You are interacting with an AI system</span>
```

## Writing in Vici

Interface text keeps the same restraint as the visuals: plain words, sentence case, verbs on buttons and errors that say what to do next. The rules, with the patterns Vici leaves out, are on [Writing](guidelines-writing.md).
