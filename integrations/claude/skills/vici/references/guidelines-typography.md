<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/typography.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/typography.html -->

# Typography

Three open-source faces with one job each: Source Serif 4 states the claim and its figures, Source Sans 3 carries everything a person reads to work the screen, and Source Code Pro sets code. All three ship with Vici under the SIL Open Font License.

On this page: [Typefaces](#typefaces) · [Which face for what](#which-face) · [Type scale](#type-scale) · [Text styles](#text-styles) · [Numbers](#numbers) · [Line length and rhythm](#line-length-and-rhythm) · [Typesetting German](#typesetting-german)

## Typefaces

### Source Serif 4

Claims, headings and figures. Its optical size axis draws large sizes finer and small sizes sturdier, so a claim and a key figure stay crisp on a phone and on a projector.

Weight 200–900, optical size 8–60, `--vc-font-display`

### Source Sans 3

Body text, labels, buttons, tables, captions and source lines. It stays open and clear at the small sizes of an interface, and has tabular figures for columns of numbers.

Weight 200–900, with italics, `--vc-font-text`

### Source Code Pro

Code, class and token names, file names, keys and hex values. It tells 0 from O and 1 from l and I at a glance.

Weight 200–900, `--vc-font-mono`

The fonts load from `assets/fonts/` beside the stylesheet, as WOFF2 files with their licences. Latin and Latin Extended are split by `unicode-range`, so a German page downloads one file per face: umlauts and ß are in the Latin subset. To swap a face, override `--vc-font-display`, `--vc-font-text` or `--vc-font-mono`.

<a id="which-face"></a>
## Which face for what

The serif sets what a screen states, the sans what a person operates. On a screen read from across a room, the claim and its figures have to stand apart from the controls around them.

**What each face sets**

| Face | Sets | Never sets |
| --- | --- | --- |
| Source Serif 4 | The claim, headings `h1`–`h3`, key figures, the values of bars, quotations, the titles of cards, callouts and the decision bar | Controls, labels, table cells and body text |
| Source Sans 3 | Body text, headings `h4`–`h6`, buttons, labels, tables, exhibit captions and source lines | The claim and key figures |
| Source Code Pro | Code, class and token names, file names, keys and hex values | Words that aren't code, or a look of being technical |

## Type scale

The smallest size, `xs` at 13 px, is the floor: no visible text on a page or a starter is smaller, and `npm run check:render` fails on any that is. Notes under a figure and the numbers on an axis sit at 14 px, because a projector in a lit room needs them. Sizes up to `2xl` are fixed; from `3xl` they are fluid and grow with the window between the two values given, so a heading never overflows on a phone. The 1.x size `--vc-font-size-2xs` becomes `--vc-font-size-xs`.

`--vc-font-size-xs`The floor: no visible text is smaller (13 px). Source lines, footnotes, tags.

Every figure carries its unit: 745 duties

`--vc-font-size-sm`14px: UI default, tables

Every figure carries its unit: 745 duties

`--vc-font-size-md`16px: body

Every figure carries its unit: 745 duties

`--vc-font-size-lg`18px: lead paragraphs

Every figure carries its unit: 745 duties

`--vc-font-size-xl`21px: H5

Every figure carries its unit: 745 duties

`--vc-font-size-2xl`25px: H4

Every figure carries its unit: 745 duties

`--vc-font-size-3xl`26→31px: H3

One claim per screen

`--vc-font-size-4xl`31→39px: H2

One claim per screen

`--vc-font-size-5xl`38→49px: H1

One claim per screen

`--vc-font-size-6xl`46→62px: display

€1.51m a year

`--vc-font-size-7xl`52→78px: hero display

€1.51m a year

## Text styles

The elements `h1`–`h6` are styled without classes. The same styles also exist as classes (`.vc-h1`…`.vc-h6`, `.vc-display`, `.vc-lead`, `.vc-caption`), so the size you see can differ from the document's outline. The specimen below uses the classes.

```html
<p class="vc-display" style="margin:0 0 var(--vc-space-4)">Display</p>
<p class="vc-h1">Heading 1 in Source Serif 4</p>
<p class="vc-h2">Heading 2 in Source Serif 4</p>
<p class="vc-h3">Heading 3 in Source Serif 4</p>
<p class="vc-h4">Heading 4 in Source Sans 3</p>
<p class="vc-h5">Heading 5 in Source Sans 3</p>
<p class="vc-h6">Heading 6 in Source Sans 3</p>
<p class="vc-lead">A lead introduces a page. It is a step larger and in the muted text colour.</p>
<p>Body text is Source Sans 3 at 16&nbsp;px on a line height of 1.5. Use <strong>semibold for emphasis</strong>, <em>italics for titles and terms</em>, <a href="#text-styles">links in claret</a>, <mark>the highlighter for the point</mark>, <code>inline code</code> and <kbd>Ctrl</kbd> + <kbd>K</kbd> for keys.</p>
<p class="vc-caption">A caption, 13&nbsp;px and muted, for a note under a figure or a timestamp.</p>
```

The claim (`.vc-claim`) is the serif at `--vc-claim-size`, 28 to 40 px, and is at most 30ch wide; a key figure's numeral is the serif at `--vc-figure-size`, 28 to 36 px. Both are on [Exhibits and charts](guidelines-data-viz.md).

<a id="capitals"></a>
### When to use capitals

Write every heading and label in sentence case, table headers included. CSS sets one short label in capitals: the initials in an avatar. Write them as a name has them and let the style add the capitals, so a screen reader doesn't take them for an abbreviation and spell them out. A divider's label stays as written, in sentence case. The one other place for capitals is a status word that has to read from across a room, such as SIMULATION or LIVE on the band of a prototype that is being presented.

## Numbers

Figures that line up use **tabular figures**: every digit is equally wide, so columns align and values don't jitter while they update. Number cells (`.vc-num`), key figures, the values and axis of bars and the numbers of exhibits switch them on; elsewhere add `.vc-tabular`.

```html
<div class="vc-stack vc-stack--xs">
  <span class="vc-caption">Proportional (default)</span>
  <span style="font-size:1.25rem">€1,111,111<br>€9,807,420<br>€4,040,404</span>
</div>
<div class="vc-stack vc-stack--xs">
  <span class="vc-caption">Tabular (.vc-tabular)</span>
  <span class="vc-tabular" style="font-size:1.25rem">€1,111,111<br>€9,807,420<br>€4,040,404</span>
</div>
```

- Right-align numbers in tables, and align the column's heading with them.
- Use the same number of decimals in a column.
- Follow the page's language for separators: German pages write `1.234,5`, English pages `1,234.5`. See [Numbers and units](guidelines-writing.md#numbers-and-units).

## Line length and rhythm

- Keep reading text between 55 and 75 characters a line. `.vc-prose` and `--vc-container-prose` (50ch) do it for you. A claim is at most 30ch wide, a source line 90ch and the ask in the decision bar 75ch, so the bar stays one line high on a projector.
- Body text sits on a line height of 1.5, leads and long prose on 1.65, headings on 1.08 to 1.18 and the claim on 1.12. Larger text needs less leading.
- Headings tighten their letter-spacing as they grow (`--vc-tracking-display`, `--vc-tracking-heading`); all other text keeps `--vc-tracking-normal`, a status word in capitals included.
- Headings and claims use `text-wrap: balance` and paragraphs `text-wrap: pretty`, so lines break evenly without manual line breaks.

## Typesetting German

For pages in German, a few details make the difference between translated and properly set:

- Set `lang="de"` on `<html>`. Screen readers then pronounce the text correctly, and `hyphens: auto` can break long compounds such as *Datenschutzgrundverordnung*.
- Use German quotation marks „…“ and ‚…‘, real dashes (– for ranges and parenthetical asides), and a non-breaking space between number and unit: `20&nbsp;%`, `5&nbsp;GB`.
- The faces include ß and the capital ẞ for words in capitals.

Do

Merging saves €1.51m a year

Set the claim and its figures in the serif, short and large.

Don't

A label or a table cell set in the serif reads like a footnote.

Don't set controls, labels, table cells or body text in the serif. That is the sans's job.
