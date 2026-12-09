<!-- Written by scripts/build.mjs from src/docs/pages/start/starters.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/starters.html -->

# Starters

Five whole pages in `starters/`, each ending with the byline, and each prototype or demo opening with its How it works guide. Copy one, open it beside your copy of Vici and replace its content, as [Getting started](start-getting-started.md) shows.

On this page: [What to keep and what to replace](#keep-and-replace) · [What each starter holds](#each-starter)

**Exhibit 1: Five starters; a prototype screen starts from the app starter**

| Starter | For | Opens with |
| --- | --- | --- |
| [App](starter-app.html) | A prototype screen: an agent's run, its decisions and the key figures they move | How the prototype works |
| [Dashboard](starter-dashboard.html) | A demo of figures and charts | How the demo works |
| [Blank](starter-blank.html) | A prototype you lay out yourself, under a strict content security policy | How the prototype works |
| [Landing](starter-landing.html) | A personal website | No guide |
| [Deck](starter-deck.html) | A deck to present, read and print | No guide |

Source: `starters/`. Copy gives a starter with its links into `vici/`.

<a id="keep-and-replace"></a>
## What to keep and what to replace

A starter's sample content is there to be replaced. Its frame signs the page and lets it explain itself, so it stays:

**In every starter**

| Keep | Replace |
| --- | --- |
| The byline at the end of the page | The name, the claim, the key figures, the exhibits and their sources |
| In a prototype or a demo, the guide's chapters in their order: what it does, how it works, how to present it | The words of each chapter, for your case |
| In a prototype or a demo, SIMULATION or LIVE in the band | The run's steps and their names |
| The links into `vici/` | The favicon and the icon beside the name, as the prototype's card on Victor's website has them |

The guide's words follow the standard on [How it works guide](components-guide.md), and a prototype adds what [Build a prototype](start-prototypes.md) asks for. A German prototype writes every word in German, “Abbildung” and “Quelle” included; each starter is tested in English and in German at 1280 × 720 and 1024 × 768, so the band keeps one row and the decision bar and the byline stay in view.

<a id="each-starter"></a>
## What each starter holds

### App

A prototype screen where an agent works and a person decides, on [`vc-screen`](guidelines-layout.md#screen), with Freight audit, a sample on synthetic invoices, as its content. Its band carries SIMULATION, the run's steps and How it works; under it stand the claim with its figure and the key figures, then two exhibits: where the money is, and the agent's flags with what it compared, what it suggests and how sure it is. Chips filter the flags, Review opens a case, and Approve moves it to Disputed and can be undone; the decision bar disputes the claim's figure in one step. Each decision moves the key figures and draws the highlighter across them, and the figures open what they count. It opens with How the prototype works. Start here for a prototype.

### Dashboard

A demo of figures on the same sample: the claim, the key figures and four exhibits, a line, bars, a table and a sequence, each with one point and its source. The exhibits scroll while the claim and the byline stay in view. It opens with How the demo works.

### Blank

The band, one claim, an empty exhibit, the guide's chapters with what to write in each, and the byline, on `vc-screen`. Comments in its markup show where key figures, the run's steps and the decision bar go. It carries a strict content security policy and no inline script or style, so a prototype built on it runs under the same policy unchanged; keep your own styles and scripts in files. It opens with How the prototype works.

### Landing

A personal website, the template for Victor's own: the merlot cover with the claim and two actions beside Exhibit 1 of the work, then topics, experience and a way to get in touch, and the byline. Its example text stays an example to replace. A website doesn't open with a guide.

### Deck

A presentation, Vici in twelve slides: a title on the merlot ground, ten slides of one claim each with at most two exhibits, and a close with the byline, one slide for each layout. On a screen of at least 1280 × 720 it shows one slide at a time on a 16:9 stage, and the arrow keys, Page Down, Space or a clicker bring in each build and each slide; smaller, or with `V`, it reads as a page. It prints one A4 landscape sheet a slide. Its layout and its small script stay in the page. Like a website, it doesn't open with a guide; [Build a presentation](start-presentations.md) sets out the rest.
