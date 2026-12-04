<!-- Written by scripts/build.mjs from src/docs/pages/start/migration.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/migration.html -->

# Move from 1.x

2.0 keeps 526 of 1.x’s 603 classes, so most of a page moves as it is. Replace its copy of Vici, then the 1.x names the checks find, each with what takes its place.

On this page: [Before you begin](#before-you-begin) · [Move the page](#move-the-page) · [Go back to 1.x](#roll-back) · [What looks different](#what-looks-different) · [Every name 2.0 renames or removes](#names)

## Before you begin

The steps run in a terminal, with git and Node.js 18 or later. They move one page whose folder holds its own copy of Vici in `vici/`, as [Get Vici](start-getting-started.md#get-vici) sets it up.

- Commit the page with its `vici/` folder, so the move is one change you can read through and undo. `git status` should list no file under `vici/` as untracked. Without git, copy the whole folder first.
- Put 2.0 in `../ViciDesign`, next to the page’s folder. It holds the new `dist/` and `assets/`, and the checks the steps run.

Without a clone there, make one at the release:

Terminal

```sh
git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
```

With a clone of 1.x there, fetch the release into it:

Terminal

```sh
git -C ../ViciDesign fetch --depth 1 origin tag v2.0.0
git -C ../ViciDesign checkout v2.0.0
```

The clone’s `package.json` then reads `"version": "2.0.0"`. A page that links Vici from jsDelivr has no `vici/` to replace: change the release in its three lines to `@v2.0.0`, as [From jsDelivr](start-getting-started.md#jsdelivr) shows, and start at step 2.

## Move the page

1. **Replace vici/**

   From the page’s folder, swap 1.x’s two folders for 2.0’s. A 1.x copy may hold only some of their files; the copy brings them whole.

   Terminal

   ```sh
   rm -rf vici/dist vici/assets
   cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```

   The three lines in the page’s head stay as they are, as 2.0’s files keep their names. A line that preloads a font from `vici/assets/fonts/` goes: 2.0 ships none of 1.x’s font files, and its stylesheet loads its own.
2. **List the 1.x names**

   Run Vici’s checks from the page’s folder, once for each HTML file. Add `--website` for a page without a How it works guide, such as a personal site, never for a prototype, demo, challenge or showcase, which keeps its guide.

   Terminal

   ```sh
   node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs index.html
   ```

   The first check lists every 1.x name the page still uses, in its markup and in the stylesheets and scripts it links beside it, with what takes its place:

   ```
   ✗ names from Vici 1.x:
       uses .vc-tile from 1.x: 2.0 removes it; use a vc-card in a vc-grid: the tile’s words in a vc-card__body, its heading as a vc-card__title
       page.css: uses --vc-coral-700 from 1.x: 2.0 renames it --vc-red-700
   ```

   The check reads names as they are written. A script that puts a class together while it runs, such as `'vc-tag--' + colour`, hides it, so search the page’s scripts for `'vc-` and `"vc-` as well.
3. **Replace each name**

   Change each name as the check says. [Every name 2.0 renames or removes](#names) lists them all, the icons under their own heading.
4. **Put the guide before the byline**

   In a prototype, demo, challenge or showcase, the How it works guide, `<dialog class="vc-dialog vc-guide" data-vc-guide>`, comes before the byline, `.vc-byline`, in the markup: move the whole dialog in front of it. With scripting off, 2.0 shows the guide’s chapters where its markup stands, so the byline still ends the page. The check names a guide that comes after it.
5. **Take faces and colours from the tokens**

   Inter, Bricolage Grotesque and JetBrains Mono are gone. Where the page’s own CSS names one of them, use `var(--vc-font-text)` for Inter, `var(--vc-font-display)` for Bricolage Grotesque and `var(--vc-font-mono)` for JetBrains Mono.

   Search the same CSS for `#` and `rgb(`. A colour written out takes the token for its role, so it follows both themes: `--vc-text` for words, `--vc-text-muted` for quieter words, `--vc-border` for a rule and `--vc-bg-subtle` for a quiet ground. [Colour](guidelines-colour.md) names the rest.
6. **Check the page**

   Run the checks again until the last line reads `PAGE OK`, then go through [Before you share it](start-prototypes.md#before-you-share). Open the page at 1280 × 720 in light and in dark: the headings are in Source Serif 4, the text in Source Sans 3, every corner is square, and no text runs out of its box. Then look at the parts in [What looks different](#what-looks-different).

<a id="roll-back"></a>
## Go back to 1.x

Until you commit the move, two commands from the page’s folder put it back: the first restores every file you changed, the second deletes the files 2.0 added to `vici/`.

Terminal

```sh
git restore --source=HEAD --staged --worktree .
git clean -d -f vici
```

After the commit, `git revert COMMIT` undoes it, where `COMMIT` is the move’s commit. Without git, put back the copy of the folder you made. The page uses only its own copy of Vici, so nothing outside its folder changes.

## What looks different

These parts keep their names and markup and look different in 2.0:

**Parts that change their look and keep their names**

| Part | In 2.0 |
| --- | --- |
| Typefaces | Source Serif 4 for headings, claims and key figures, Source Sans 3 for text and controls, Source Code Pro for code, in place of Bricolage Grotesque, Inter and JetBrains Mono. See [Typography](guidelines-typography.md). |
| Corners | Square, without hexagons, `vc-tabs--capsule` too, which keeps its name. Only the radio dot, the switch’s knob, the spinner and the ring’s orbit are round. See [Form](guidelines-form.md). |
| Colour | White paper, merlot ink and warm greys, with the rose highlighter on the point. The status colours are red, amber, green and blue. See [Colour](guidelines-colour.md). |
| `vc-header` | The merlot band, 60 px high. A `vc-stepper` on it is the run’s tracker, the current step marked in rose. |
| `vc-stat` | A key figure without a box: its label, the number in the serif and a note. |
| `vc-card` | A ruled panel without a shadow. |
| `vc-callout`, `vc-alert` | Ruled in the colour of their status, on the page’s own ground. |
| `vc-tooltip` | A square label without a pointer. |
| `vc-tag--feature` and the other `--feature` modifiers | The AI’s mark keeps its name and draws in the info colours. The sparkle is an icon in the markup, in front of the word, as [Tag](components-content.md#tag) shows. |
| `vici.js` | Every 1.x call and `data-vc-` attribute works as before. `Vici.figure()`, which sets a key figure and draws its highlighter, is new. |
| Charts | Grey, with one point in its own colour; six series at most, then a table. See [Exhibits and charts](guidelines-data-viz.md). |

2.0 also adds the parts of an exhibit: a claim with its figure marked, key figures, numbered exhibits with their sources, bars and the decision bar. [Build a prototype](start-prototypes.md) shows a screen made of them, and the [changelog](https://victorpflueger.github.io/ViciDesign/changelog.html) lists every change.

<a id="names"></a>
## Every name 2.0 renames or removes

Every other class and custom property keeps its name. A class is written with its dot, and a ramp’s `*` stands for its steps from 50 to 950. A knob is a custom property that a page sets and Vici reads, such as `--vc-grid-min` on a `vc-grid`; the tables mark 1.x’s knobs. The point is the one figure, row or chapter that proves the screen’s claim.

**Exhibit 1: 526 of 1.x’s 603 classes keep their names**

| Names | In 1.x | Kept | Renamed | Removed |
| --- | --- | --- | --- | --- |
| Classes | 603 | 526 | 3 | 74 |
| Custom properties | 409 | 289 | 59 | 61 |
| Knobs, which a page sets | 34 | 23 | 0 | 11 |

Source: `src/tokens/names-1x.json`, the names in 1.x’s last `dist/vici.css`, and `src/tokens/renamed.json`, against the stylesheet 2.0 ships.

### Classes

**Classes 2.0 removes**

| 1.x | Use instead |
| --- | --- |
| `.vc-avatar--apricot`, `.vc-avatar--coral`, `.vc-avatar--fjord`, `.vc-avatar--honey`, `.vc-avatar--lilac`, `.vc-avatar--sage`, `.vc-avatar--teal` | `.vc-avatar`, with the person’s name beside it |
| `.vc-bg-honeycomb` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `.vc-capsule` | Nothing: remove the class, as every box in 2.0 is square; a word it held becomes a `.vc-tag`, a count a `.vc-badge` |
| `.vc-card--elevated` | `.vc-card`, a ruled panel; only what floats over the page has a shadow |
| `.vc-card--tinted` | `.vc-card--flat` for a grey ground, and `.vc-mark` on the figure that is the point |
| `.vc-cell` | The icon on its own (`.vc-icon`), sized with `.vc-icon--xs` to `.vc-icon--xl`; 2.0 sets no icon in a coloured shape |
| `.vc-cell--xs` | `.vc-icon--xs` on the icon |
| `.vc-cell--sm` | `.vc-icon--sm` on the icon |
| `.vc-cell--lg` | `.vc-icon--lg` on the icon |
| `.vc-cell--xl`, `.vc-cell--2xl` | `.vc-icon--xl` on the icon |
| `.vc-cell--solid` | Nothing: the icon stands on its own, in the colour of its text |
| `.vc-cell--danger` | The icon on its own, with `.vc-tag--danger` beside it for a status in words, or `.vc-badge--danger` for a count |
| `.vc-cell--warning` | The icon on its own, with `.vc-tag--warning` beside it for a status in words, or `.vc-badge--warning` for a count |
| `.vc-cell--success` | The icon on its own, with `.vc-tag--success` beside it for a status in words, or `.vc-badge--success` for a count |
| `.vc-cell--info` | The icon on its own, with `.vc-tag--info` beside it for a status in words, or `.vc-badge--info` for a count |
| `.vc-cell--feature` | The icon on its own, with `.vc-tag--feature` beside it, the AI’s mark |
| `.vc-cell--merlot`, `.vc-cell--coral`, `.vc-cell--apricot`, `.vc-cell--honey`, `.vc-cell--sage`, `.vc-cell--teal`, `.vc-cell--fjord`, `.vc-cell--lilac` | The icon on its own, in the colour of its text, with the category named in words |
| `.vc-divider--hex` | `.vc-divider` |
| `.vc-hex`, `.vc-hex--pointy` | Nothing: remove the class, as every box in 2.0 is square; a portrait in it becomes a `.vc-avatar`, a count a `.vc-badge` |
| `.vc-hex-img` | Nothing: remove the class and show the image as it is; a person’s portrait goes in a `.vc-avatar` |
| `.vc-hex-ring` | `.vc-border` on the same box, a ruled edge |
| `.vc-honeycomb` | `.vc-grid`, which fits as many columns as the width allows; `.vc-grid--2`, `.vc-grid--3` or `.vc-grid--4` for a fixed number |
| `.vc-progress-hex` | A `.vc-progress-field`: a label, the number in a `.vc-progress-field__value`, and a `.vc-progress` bar holding a `.vc-progress__bar`, with the same role, aria values and `--value` from 0 to 100 |
| `.vc-progress-hex--sm` | `.vc-progress--sm` on a `.vc-progress` bar |
| `.vc-progress-hex--lg` | `.vc-progress--lg` on a `.vc-progress` bar |
| `.vc-progress-hex--success` | `.vc-progress--success` on a `.vc-progress` bar |
| `.vc-progress-hex--warning` | `.vc-progress--warning` on a `.vc-progress` bar |
| `.vc-progress-hex--danger` | `.vc-progress--danger` on a `.vc-progress` bar |
| `.vc-rounded` | Nothing: every box in 2.0 is square |
| `.vc-shadow-sm`, `.vc-shadow-md` | `.vc-border`, a ruled edge in place of the shadow; only what floats over the page has a shadow |
| `.vc-skeleton--hex` | `.vc-skeleton`, given a width and a height |
| `.vc-tag--merlot`, `.vc-tag--coral`, `.vc-tag--apricot`, `.vc-tag--honey`, `.vc-tag--sage`, `.vc-tag--teal`, `.vc-tag--fjord`, `.vc-tag--lilac` | A `.vc-tag` named by its word for a category, or a status modifier such as `.vc-tag--danger` for a status; `.vc-tag--accent` draws a tag with an ink outline |
| `.vc-tile`, `.vc-tile--solid`, `.vc-tile--ghost`, `.vc-tile--merlot`, `.vc-tile--coral`, `.vc-tile--apricot`, `.vc-tile--honey`, `.vc-tile--sage`, `.vc-tile--teal`, `.vc-tile--fjord`, `.vc-tile--lilac` | A `.vc-card` in a `.vc-grid`: the tile’s words in a `.vc-card__body`, its heading as a `.vc-card__title` |
| `.vc-tint-merlot`, `.vc-tint-coral`, `.vc-tint-apricot`, `.vc-tint-honey`, `.vc-tint-sage`, `.vc-tint-teal`, `.vc-tint-fjord`, `.vc-tint-lilac` | `.vc-surface-subtle` for a grey ground, or `.vc-mark` on the words that carry the point |

### Custom properties and knobs

**Custom properties 2.0 renames**

| 1.x | 2.0 |
| --- | --- |
| `--vc-feature-bg` | `--vc-info-bg` |
| `--vc-feature-border` | `--vc-info-border` |
| `--vc-feature-text` | `--vc-info-text` |
| `--vc-feature-solid` | `--vc-info-solid` |
| `--vc-feature-on-solid` | `--vc-info-on-solid` |
| `--vc-accent-soft` | `--vc-highlight` |
| `--vc-accent-soft-hover` | `--vc-surface-hover` |
| `--vc-on-accent-soft` | `--vc-text` |
| `--vc-night-accent` | `--vc-night-highlight` |
| `--vc-night-feature` | `--vc-night-info` |
| `--vc-font-size-2xs` | `--vc-font-size-xs` |
| `--vc-ease-bounce` | `--vc-ease-standard` |

**Custom properties and knobs 2.0 removes**

| 1.x | Use instead |
| --- | --- |
| `--vc-data-7`, `--vc-data-8` | Six series at most: fold the seventh and eighth into the six (`--vc-data-1` to `--vc-data-6`), or show them as a table or small multiples; `--vc-data-rest` for what is not the point |
| `--vc-data-pastel-1`, `--vc-data-pastel-2`, `--vc-data-pastel-3`, `--vc-data-pastel-4`, `--vc-data-pastel-5`, `--vc-data-pastel-6`, `--vc-data-pastel-7`, `--vc-data-pastel-8` | `--vc-bg-subtle` for a quiet ground; a chart is grey with one point |
| `--vc-hex`, `--vc-hex-ratio`, `--vc-hex-pointy` | Nothing: 2.0 has no hexagons, so a box keeps its own width and height |
| `--vc-honeycomb-pattern`, `--vc-honeycomb-pattern-size` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `--vc-cell-2xs`, `--vc-cell-xs`, `--vc-cell-sm`, `--vc-cell-md`, `--vc-cell-lg`, `--vc-cell-xl`, `--vc-cell-2xl`, `--vc-cell-3xl` | `--vc-control-*` or `--vc-space-*` to size a square box |
| `--vc-shadow-sm`, `--vc-shadow-md` | A ruled edge in place of the box-shadow that read it, `border: var(--vc-stroke-thin) solid var(--vc-border)`; what floats over the page takes `--vc-shadow-lg` |
| `--vc-progress-hex-size` | `.vc-progress--sm` or `.vc-progress--lg` for a thinner or a thicker bar |
| `--vc-spin` | Nothing: the spinner turns with rotate |
| `--vc-tracking-caps` | `--vc-tracking-normal`: labels are in sentence case, and a word written in capitals stays untracked |
| `--vc-capsule-height` (knob) | Nothing: 2.0 has no capsules |
| `--vc-honeycomb-cell` (knob), `--vc-honeycomb-cell-sm` (knob) | `--vc-grid-min` on a `.vc-grid` |
| `--vc-honeycomb-cols` (knob), `--vc-honeycomb-cols-sm` (knob) | `.vc-grid--2`, `.vc-grid--3` or `.vc-grid--4` for a fixed number of columns, or `--vc-grid-min` on a `.vc-grid`, which fits as many as the width allows |
| `--vc-honeycomb-gap` (knob) | `--vc-grid-gap` on a `.vc-grid` |
| `--vc-ring` (knob) | Nothing: the hexagon ring is gone, and a plain box takes a border |
| `--vc-ring-cell` (knob), `--vc-ring-cell-sm` (knob), `--vc-ring-gap` (knob) | Nothing: remove it, as the ring sizes itself; set `--vc-ring-size` on the ring for its widest orbit, 16rem unless set |
| `--vc-skeleton-hex` (knob) | A width and a height on `.vc-skeleton` |

### Colour ramps

**Colour ramps 2.0 renames or removes**

| 1.x | 2.0 |
| --- | --- |
| `--vc-coral-*` | `--vc-red-*`, the same steps from 50 to 950 |
| `--vc-honey-*` | `--vc-amber-*`, the same steps from 50 to 950 |
| `--vc-sage-*` | `--vc-green-*`, the same steps from 50 to 950 |
| `--vc-fjord-*` | `--vc-blue-*`, the same steps from 50 to 950 |
| `--vc-apricot-*`, `--vc-teal-*`, `--vc-lilac-*` | `--vc-data-1` to `--vc-data-6` for a chart’s series; for a category, a neutral `.vc-tag` named by its word; for a quiet ground, `--vc-bg-subtle`, with text in `--vc-text-muted` |

### Icons

**Icons 2.0 redraws under new names**

| 1.x | 2.0 |
| --- | --- |
| `.vc-icon--hexagon` `--vc-svg-hexagon` `#vc-hexagon` | `.vc-icon--square` `--vc-svg-square` `#vc-square` |
| `.vc-icon--honeycomb` `--vc-svg-honeycomb` `#vc-honeycomb` | `.vc-icon--grid` `--vc-svg-grid` `#vc-grid` |
| `.vc-icon--globe-hex` `--vc-svg-globe-hex` `#vc-globe-hex` | `.vc-icon--globe` `--vc-svg-globe` `#vc-globe` |
