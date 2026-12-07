Vici is Victor Pflüger's personal design system for the agentic-AI prototypes, demos and websites he builds as a consultant for data science and AI. Partners put them on a projector in a lit room and present them to a client; later someone opens the same link alone, on a laptop or a phone. Every Vici screen is therefore built like a page of a consultant's deck: one claim as its title, one exhibit that proves it, the point marked and everything else grey, and a source line underneath. Only Victor and the AI agents working for him build with it. Vici belongs to Victor, not to his employer, so it uses no magenta and nothing from Detecon's or Telekom's corporate design.

## Start here

- Style a page with `components/bundle.css` and the three families in `fonts/`. The stylesheet is Vici's own (`dist/vici.css`) less its eight `@font-face` rules, so declare the faces as `tokens.json` lists them under `type.fonts`, each file with its weight and character range. Vici styles plain HTML as it stands, and each component is a class. Every class starts with `vc-`, and every token here is a custom property of the same name: the token `vc-text` is `--vc-text`.
- Set the theme with `data-theme="light"` or `data-theme="dark"` on `<html>`; without it the page follows the system. The band, the header and the brand footer stay merlot in both themes. `js/vici-theme.js` in the head applies a saved choice before the first paint.
- Add `js/vici.js` (deferred) for what needs a script: `Vici.figure()`, the How it works guide, tabs, toggles, menus, toasts and copy buttons. Everything renders without it.
- Read a component's card before using it. Its guidelines give the markup first, as the docs do, and its preview is a static rendering in which nothing runs.
- To build a whole prototype, follow [the agent brief](docs/04-agent-brief.md) and start from one of the four [starters](docs/02-starters.md).
- Never invent a figure, a quote or a client. A figure comes from the data the prototype runs on; the example data in Vici's docs comes from Victor's public prototypes, chiefly Duty Radar.

## What every surface keeps

| Part | The rule |
| --- | --- |
| The byline | “Built by”, Victor Pflüger's square portrait and name linking to LinkedIn, and a globe linking to his website, both links with `rel="author"`. It sits at the end of a page, in the footer, at the bottom of a sidebar, or in the strip under the band of a single-screen app, and never inside the guide or a dialog. See the Byline card. |
| The How it works guide | Every prototype, demo, challenge and showcase opens with it, titled “How the prototype works” (“So funktioniert der Prototyp”), “How the demo works”, “How the challenge works” or “How the showcase works”. Its chapters say what the thing does, then how it works, then how to present it, three to eight in all. It opens once per tab; `?guide=0` keeps it closed and `?guide=present` opens the presenting chapter. Websites and these docs have none. See the HowItWorksGuide card. |
| Key figures | A prototype shows two to four key figures at the top right, so a client sees at once what the case is worth. A decision that moves one draws the highlighter across it through `Vici.figure()`. See the KeyFigures card. |
| The AI notice | A page that can start a live run with a model says “You are interacting with an AI system” (“Sie interagieren mit einem KI-System”) beside the control and while it runs, in the AI notice's tag (`vc-tag--feature` with the sparkle icon). A replay that calls no model needs none. |
| Victor's marks | Use Vertex, the wordmarks, the monograms and the portrait as their files are, never redrawn, recoloured or cropped. See Logos and marks below. |

## Content fundamentals

Write like a colleague explaining work they did: plain words, short sentences and the specific thing. If a sentence would fit any product, rewrite it until it fits only this one. “Shows the 128 invoices the agent couldn't match” says something; “Turn your invoices into insight” doesn't.

- The docs are in British English (colour, licence, grey). A prototype speaks its audience's language, British English or German, from the guide to the error messages. A German page sets `lang="de"` and writes every word in German, the built-in ones included.
- Address the reader as “you”, in the active voice: “The agent matched 342 invoices”. Contractions are fine.
- Headings, buttons, tabs and table heads are in sentence case. A button starts with a verb (“Export CSV”); a place is a noun (“Reports”). “How it works” is the one fixed label, because it opens the guide everywhere.
- A screen built as an exhibit has three kinds of words, each with one job:

| Part | Its job | Example |
| --- | --- | --- |
| Claim | What is true, in one sentence with its figure, on two lines at most; the words that carry the figure go in `<mark>` | Merging the two reports saves businesses up to €1.51m a year. |
| Caption | What the exhibit shows and in which unit, after its number (“Abbildung” in German) | Exhibit 4.1 Net relief a year by option, in € million |
| Source | Where the figures come from and as of when, after “Source:” (“Quelle:”) | Source: the federal compliance-cost method (Destatis guide, February 2026) |

- Every number carries its unit, with a no-break space between them: “745 duties”, “€1.51m a year”, “72.8 %”. Use the minus sign (−3.2 %) and the multiplication sign (640 × 640 px). Columns of figures, counters and anything that updates use tabular figures.
- A screen says names where the data has record ids: “the Cisco agreement”, not “RA-CISCO”. Write out a short form the room can't expand where it first appears.
- Mark what a model wrote with the AI's mark, the info colour and the sparkle, so readers know which content is generated.
- Hover only adds. A projector and a touch screen show no hover, so nothing a person needs lives only in a tooltip or a `title`.
- Leave out what makes a page look generated: an eyebrow or kicker above a heading, fragments joined with middle dots, numbered headings that aren't steps, list items that open with a bold label and a colon, dashes as all-purpose punctuation, exclamation marks, and the stock words the Writing page lists with plainer ones beside them. Vici's `writingProblems(html)` (in `scripts/lib/writing.mjs` of the repository) finds the ones it can. [Writing](docs/06-writing.md) has the full rules.

## Visual foundations

White paper, one merlot ink, one pale rose highlighter, one deeper rose marker and warm, merlot-tinted greys. Corners are square, structure comes from hairline rules, and only what floats casts a shadow. Both themes pass WCAG 2.2 AA on every pair the system defines, and Vici's build checks it.

### Colour

| Token | Use it for |
| --- | --- |
| `vc-text` | All body text and headings: merlot `#250010` on paper, paper-white at night |
| `vc-bg`, `vc-surface` | The page and every card or panel: white paper, `#13060b` at night |
| `vc-bg-subtle` | The decision bar's ground, hover fills, card media |
| `vc-band`, `vc-on-band`, `vc-on-band-muted` | The 60 px band across the top, merlot in both themes, with its current step in full and the others muted |
| `vc-accent`, `vc-on-accent` | The one filled (primary) button: ink fill by day, paper fill at night |
| `vc-point`, `vc-data-point` | An exhibit's point: its bar and its value. Everything else is `vc-data-rest` grey |
| `vc-highlight` | The highlighter, behind the words that carry a claim's figure, a key figure a decision moved, an exhibit's point row, the current chapter or page |
| `vc-marker` | Vertex's goal node, `#c77d74` in both themes: the 3 px mark under the current step, a selected tab's underline, the attention outline |
| `vc-text-muted`, `vc-text-subtle` | Ledes and labels; source lines, placeholders and axis numbers |
| `vc-border-subtle`, `vc-border`, `vc-border-strong` | Hairlines between rows, the edges of cards and dialogs, the edges of controls |
| `vc-text-link`, `vc-focus` | Links, and the 2 px focus outline offset 2 px |
| `vc-info-*`, `vc-success-*`, `vc-warning-*`, `vc-danger-*`, `vc-neutral-*` | Status, in quiet tints with a ground (`-bg`), words (`-text`) and a solid; a status always has a word as well as its colour |

- One point per exhibit: one bar in `vc-data-point`, or one row under `vc-highlight`. A chart starts grey and its author colours the point.
- The two roses do different jobs: `vc-highlight` sits behind words and rows, and `vc-marker` is a mark. Neither fills a button, a card or a panel.
- Categories a reader must tell apart take `vc-data-1` to `vc-data-6`, six colour-blind-safe series in that order; beyond six, use a table or small multiples. `vc-seq-*` and `vc-div-*` are the sequential and diverging palettes.
- Take every colour from a token, white included. Selected text inverts the ink, so a selection never reads as the highlighter.
- At night the page is merlot-black paper (`vc-bg` is night 1), the primary button turns paper-white with ink words, the point turns rose, and the band and the marker keep their light values.

### Type

Three faces, all self-hosted under the SIL Open Font Licence: Source Serif 4 for claims, headings and key figures; Source Sans 3 for the interface, exhibits, tables and body text; Source Code Pro for code. The type styles name the roles:

| Style | Where |
| --- | --- |
| `display` | `h1` and a docs page's title |
| `claim` | A prototype screen's action title (`.vc-claim`), 30 characters a line and two lines at most |
| `headline`, `title` | `h2` and `h3`, in the serif |
| `key-figure` | The serif numeral of a key figure, tabular, its unit in the sans beside it |
| `body` | Running text, 75 characters a line at most |
| `caption` | An exhibit's caption, its number muted |
| `label` | Buttons, key-figure labels, table cells |
| `note` | A key figure's qualifier, a bar's note, axis numbers: 14 px, as a projector needs |
| `source` | The source line under an exhibit, the one line allowed past 75 characters |
| `code` | Code and keyboard keys |

- Nothing visible is smaller than 13 px (`vc-font-size-xs`), on any page, in either theme.
- The serif is for claims, headings and figures; a control, a label or a table cell is never set in it.
- No stylesheet sets capitals or tracks letters out: labels, captions, table heads and a divider's label are in sentence case. An avatar's initials are the one exception.

### Form, space and depth

- Every corner is square: the radius tokens are all `0px` (`vc-radius-none`). `vc-radius-round` is for the radio's dot, the switch's knob and the spinner alone, plus the hairline orbit of the framework ring.
- Rules are 1 px (`vc-stroke-thin`), state rules 2 px (`vc-stroke-thick`), the tracker's mark 3 px (`vc-tracker-mark`) and focus 2 px (`vc-stroke-focus`).
- Space on the 4 px grid: `vc-space-1` is 4 px, `vc-space-4` 16 px, `vc-space-hair` 2 px. Columns are `vc-container-prose` (50ch), `vc-container-narrow` (760 px), `vc-container-content` (1160 px) and `vc-container-wide` (1400 px).
- Every control and link a person acts on is at least 40 px (`vc-control-md`); small controls are 32 px, large 48 px.
- The page is flat: pages, cards, exhibits, tables and the band cast no shadow, and a card is a 1 px `vc-border` round white paper. Only what floats lifts: menus, popovers and toasts with `vc-shadow-lg`, dialogs and the guide with `vc-shadow-xl`. Use no soft gradients or glows; the highlighter's hard-edged band is the one gradient that colours words.

### Layout

A prototype screen (`vc-screen`, the Screen card) reads top to bottom like a deck page: the 60 px band with the product's name, SIMULATION or LIVE and the run's steps; the claim with one sentence of account on the left and the key figures on the right; the exhibits, two side by side at 7:5 from 1200 px and stacked below; the decision bar (“Your turn”); and the byline in the strip at the foot. At 1280 × 720, a projector's resolution, all of it is in view. On a shorter screen the band, the decision bar and the byline stay while the exhibits scroll, and narrower than 1000 px or lower than 600 px the screen flows as a page. A screen has one filled button, in the decision bar; rows decide with secondary and ghost buttons.

### Motion

Interface transitions show state only, in 70 ms (`vc-duration-instant`), 150 ms (`vc-duration-quick`), 200 ms (`vc-duration-base`) or 250 ms (`vc-duration-slow`) on `vc-ease-standard`, entrances on `vc-ease-enter` and exits on `vc-ease-exit`. Vici's one motion of its own is the highlighter drawing left to right across a figure a decision changed, in 400 ms (`vc-highlight-duration`). A transition moves paint and transform only, never width, height or an offset. Nothing bounces, and under reduced motion every change appears at once.

### States and focus

Focus is a 2 px `vc-focus` outline offset 2 px, always visible. A pressed or checked control fills with ink; in a choice among buttons the pressed one also shows a check. A disabled control fades and turns the pointer away. Every state shows in shape or light as well as hue, so Windows contrast themes and colour-blind readers keep it.

## The exhibit

The consulting exhibit is built from six parts, and each has a card:

| Card | What it is |
| --- | --- |
| Claim | The action title in the serif, with its figure in `<mark>` |
| Highlighter | The hard-edged rose band behind `mark` and `.vc-mark` |
| KeyFigures | Two to four figures in a row between hairlines: label, serif numeral with its unit, qualifier |
| Exhibit | `figure.vc-exhibit`: a numbered caption over an ink rule, the figure, and a source line under it |
| Bars | Grey bars with the one point in merlot, values in the serif, an axis of tabular tick numbers |
| DecisionBar | “Your turn”: an ink rule, the blush ground, a serif title, the ask and the one primary action |

Every exhibit has a number in its caption, a source line and at most one point; Vici's `exhibitProblems(html)` fails one that hasn't. A German page writes “Abbildung” and “Quelle”. [Exhibits and charts](docs/13-exhibits-and-charts.md) sets out how to choose the form and draw it.

## Iconography

Vici has its own set of 86 icons, in `assets/Icons/`. Each is drawn on a 24 px grid with one 1.6 stroke in `currentColor`, flat ends and mitred corners, straight segments only, every point on the half-pixel grid inside 2 to 22. Round subjects are squares (the search lens, a head, the clock face), and arrowheads and chevrons open at a right angle. In a page, use the stylesheet's mask: `<span class="vc-icon vc-icon--search" aria-hidden="true"></span>` draws the icon in the text colour at 20 px (`--xs` 14, `--sm` 16, `--lg` 24, `--xl` 32). An icon sits beside a word or, in an icon button, carries an `aria-label` and a tooltip of the same name. Use no emoji, and no decorative grids of icons over blurbs. See [Iconography](docs/12-iconography.md).

## Logos and marks

| Place | File |
| --- | --- |
| A title slide, a document, an image | `assets/Logos/vertex/lockup.svg` on paper, `vertex/lockup-dark.svg` on merlot |
| The symbol on its own | `vertex/color.svg` on paper, `vertex/dark.svg` on merlot, `vertex/mono.svg` in one ink |
| An app icon | `vertex/tile.svg` |
| A browser tab | `favicon.svg` |
| The name without the symbol | `wordmark/color.svg`, `wordmark/dark.svg` or `wordmark/mono.svg` |
| The band of a website | Vertex drawn inline beside the name (`.vc-header__brand`), its strokes in the band's text colour and its goal node `#c77d74` |

Vertex is a V drawn as a path through three hexagonal nodes, from a solid start through a checkpoint to a rose goal. The hexagons belong to the marks; Vici's own shapes are square. The five monograms in `assets/Monograms/` are options, none chosen yet, so leave them out until Victor picks one. LinkedIn's and GitHub's marks in `assets/Marks/` belong to their owners: use them unchanged, and only to link to Victor's own profiles. See [Logo](docs/18-logo.md) and [Byline and profile links](docs/19-byline-and-profile-links.md).

## Do and don't

Do:

- Give every screen one claim in the serif and put its figure in `<mark>`.
- Caption every exhibit with a number over an ink rule and put a source line under it.
- Draw bars grey (`vc-data-rest`) and the one point in `vc-data-point`.
- Keep the 60 px merlot band at the top of a prototype screen and a docs page, with the 3 px rose marker under the current step or section.
- Use tabular figures wherever numbers line up, and give every number its unit.
- Keep text at 13 px or more and targets at 40 px or more.
- End every surface with the byline, and open every prototype with its guide.

Don't:

- Build a dashboard of equal tiles, or the AI-product screen of dark sidebar, violet sparkle and glass cards.
- Mark two points in one exhibit, or colour a chart's categories when grey with one point says it.
- Round a box, or put a shadow on anything that doesn't float above the page.
- Add a soft gradient or a glow, or fill a button, card or panel with the highlighter or the marker.
- Set controls, labels or table cells in the serif, or set capitals and letter-spacing in a stylesheet.
- Use magenta or anything from Detecon's or Telekom's corporate design.
- Redraw, recolour or crop Vertex, the wordmarks, the monograms or the portrait.

## Not synced

Built from VictorPflueger/ViciDesign at {{ref}}. Left out on purpose: the 1.x compatibility names the build still emits as aliases until 2.0.0 (the coral, honey, sage, fjord, apricot, teal and lilac ramps, `--vc-feature-*`, `--vc-accent-soft*`, `--vc-on-accent-soft`, `--vc-data-7`, `--vc-data-8`, `--vc-data-pastel-*`, `--vc-night-accent`, `--vc-night-feature`, `--vc-font-size-2xs` and `--vc-ease-bounce`, all listed in `src/tokens/renamed.json`), the font stacks `--vc-font-display`, `--vc-font-text` and `--vc-font-mono` (here the `display`, `text` and `mono` families), and two values that are not tokens a page sets: `--vc-select-chevron` (a drawn image) and `--vc-platform-mark-filter` (a filter). The stylesheet still declares every one of them, so pages render as they do from the repository. The one thing taken out of it is its eight `@font-face` rules: the page declares the same faces from `tokens.json`, and inside the static previews the stylesheet's relative font paths don't resolve. Vici has no component library to run: it is plain HTML and CSS, so each card's preview is a static rendering of the docs' own example, with overlays drawn open, and `js/vici.js` ships for pages but doesn't run in previews. The icon sprite (`dist/vici-icons.svg`) and the Power BI, Streamlit, Python and Tailwind integrations stay in the repository.
