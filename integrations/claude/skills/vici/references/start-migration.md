<!-- Written by scripts/build.mjs from src/docs/pages/start/migration.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/migration.html -->

# Move from 1.x

2.0 keeps 526 of 1.x’s 603 classes, so most of a page moves as it is. Replace its copy of Vici, then the 1.x names the checks find, each with what takes its place.

On this page: [Before you begin](#before-you-begin) · [Go back to 1.x](#roll-back) · [What looks different](#what-looks-different) · [Every name 2.0 renames or removes](#names)

## Before you begin

- Commit the page, so the move is one change you can read through and undo.
- Clone the ViciDesign repository next to the page’s folder, as [Get Vici](start-getting-started.md#get-vici) shows, and check that its `package.json` reads `"version": "2.0.0"`. The clone holds the new `dist/` and `assets/` and the checks the steps run.

1. **Replace vici/**

   From the page’s folder, swap 1.x’s two folders for 2.0’s. A 1.x copy may hold only some of their files; the copy brings them whole.

   Terminal

   ```sh
   rm -rf vici/dist vici/assets
   cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```
2. **List the 1.x names**

   Run Vici’s checks on the page. Add `--website` for a page without a How it works guide, such as a personal site.

   Terminal

   ```sh
   node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs index.html
   ```

   The first check lists every 1.x name the page still uses, in its markup, its styles and its scripts, with what takes its place:

   ```
   ✗ names from Vici 1.x:
       uses .vc-tile from 1.x: 2.0 removes it; use a vc-card in a vc-grid
       uses --vc-coral-700 from 1.x: 2.0 renames it --vc-red-700
   ```
3. **Replace each name**

   Change each name as the check says. [Every name 2.0 renames or removes](#names) lists them all.
4. **Put the guide before the byline**

   In a prototype, demo, challenge or showcase, move the How it works guide’s `<dialog>` in front of the byline. With scripting off, 2.0 shows the guide’s chapters where its markup stands, so the byline still ends the page. The check names a guide that comes after it.
5. **Take faces and colours from the tokens**

   Inter, Bricolage Grotesque and JetBrains Mono are gone. Where the page’s own CSS names one of them, use `var(--vc-font-text)` for Inter, `var(--vc-font-display)` for Bricolage Grotesque and `var(--vc-font-mono)` for JetBrains Mono. A colour it writes out as a 1.x value takes its token instead.
6. **Check the page**

   Run the checks again until the last line reads `PAGE OK`. Then open the page at 1280 × 720 in light and dark, and look at the parts in [What looks different](#what-looks-different).

<a id="roll-back"></a>
## Go back to 1.x

Until you commit the move, `git restore .` in the page’s folder puts back every file you changed, and `git clean -d -f vici` deletes the files 2.0 added. After the commit, `git revert` undoes it. The page uses only its own copy of Vici, so nothing outside its folder changes.

## What looks different

These parts keep their names and markup and look different in 2.0:

**Parts that change their look and keep their names**

| Part | In 2.0 |
| --- | --- |
| Typefaces | Source Serif 4 for headings, claims and key figures, Source Sans 3 for text and controls, Source Code Pro for code, in place of Bricolage Grotesque, Inter and JetBrains Mono. See [Typography](guidelines-typography.md). |
| Corners | Square, without hexagons. Only the radio dot, the switch’s knob, the spinner and the ring’s orbit are round. See [Form](guidelines-form.md). |
| Colour | White paper, merlot ink and warm greys, with the rose highlighter on the point. The status colours are red, amber, green and blue. See [Colour](guidelines-colour.md). |
| `vc-header` | The merlot band, 60 px high. A `vc-stepper` on it is the run’s tracker, the current step marked in rose. |
| `vc-stat` | A key figure without a box: its label, the number in the serif and a note. |
| `vc-card` | A ruled panel without a shadow. |
| `vc-callout`, `vc-alert` | Ruled in the colour of their status, on the page’s own ground. |
| `vc-tooltip` | A square label without a pointer. |
| `vc-tag--feature` and the other `--feature` modifiers | The AI’s mark keeps its name and draws in the info colours, with the sparkle. |
| Charts | Grey, with one point in its own colour; six series at most, then a table. See [Exhibits and charts](guidelines-data-viz.md). |

2.0 also adds the parts of an exhibit: a claim with its figure marked, key figures, numbered exhibits with their sources, bars and the decision bar. [Build a prototype](start-prototypes.md) shows a screen made of them, and the [changelog](https://victorpflueger.github.io/ViciDesign/changelog.html) lists every change.

<a id="names"></a>
## Every name 2.0 renames or removes

Every other class and custom property keeps its name. A class is written with its dot, and a ramp’s `*` stands for its steps from 50 to 950. A knob is a custom property that Vici reads and a page sets, such as `--vc-ring-cell` on a ring.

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
| `.vc-avatar--apricot`, `.vc-avatar--coral`, `.vc-avatar--fjord`, `.vc-avatar--honey`, `.vc-avatar--lilac`, `.vc-avatar--sage`, `.vc-avatar--teal` | Vc-avatar, with the person’s name beside it |
| `.vc-bg-honeycomb` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `.vc-capsule` | The component itself, such as `.vc-tag` or `.vc-badge`, or a plain box |
| `.vc-card--elevated` | Vc-card, a ruled panel; only what floats over the page has a shadow |
| `.vc-card--tinted` | Vc-card--flat for a grey ground, and `.vc-mark` on the figure that is the point |
| `.vc-cell` | The icon on its own (`.vc-icon`), sized with `.vc-icon--xs` to `.vc-icon--xl`; 2.0 sets no icon in a coloured shape |
| `.vc-cell--xs` | Vc-icon--xs on the icon |
| `.vc-cell--sm` | Vc-icon--sm on the icon |
| `.vc-cell--lg` | Vc-icon--lg on the icon |
| `.vc-cell--xl`, `.vc-cell--2xl` | Vc-icon--xl on the icon |
| `.vc-cell--solid` | Nothing: the icon stands on its own, in the colour of its text |
| `.vc-cell--danger` | Vc-badge--danger or `.vc-tag--danger`, which say the status in words as well |
| `.vc-cell--warning` | Vc-badge--warning or `.vc-tag--warning`, which say the status in words as well |
| `.vc-cell--success` | Vc-badge--success or `.vc-tag--success`, which say the status in words as well |
| `.vc-cell--info` | Vc-badge--info or `.vc-tag--info`, which say the status in words as well |
| `.vc-cell--feature` | Vc-badge--feature or `.vc-tag--feature`, the AI’s mark |
| `.vc-cell--merlot`, `.vc-cell--coral`, `.vc-cell--apricot`, `.vc-cell--honey`, `.vc-cell--sage`, `.vc-cell--teal`, `.vc-cell--fjord`, `.vc-cell--lilac` | The icon on its own, in the colour of its text, with the category named in words |
| `.vc-divider--hex` | Vc-divider |
| `.vc-hex`, `.vc-hex--pointy` | A plain box, or the component itself, such as `.vc-badge` or `.vc-avatar` |
| `.vc-hex-img` | The image as it is, or `.vc-avatar` for a person’s portrait |
| `.vc-hex-ring` | A plain box with a border |
| `.vc-honeycomb` | Vc-grid |
| `.vc-progress-hex` | Vc-progress, a bar: a `.vc-progress__bar` inside it, the same role and --value, and the number beside it in a `.vc-progress-field` |
| `.vc-progress-hex--sm` | Vc-progress--sm on a `.vc-progress` bar |
| `.vc-progress-hex--lg` | Vc-progress--lg on a `.vc-progress` bar |
| `.vc-progress-hex--success` | Vc-progress--success on a `.vc-progress` bar |
| `.vc-progress-hex--warning` | Vc-progress--warning on a `.vc-progress` bar |
| `.vc-progress-hex--danger` | Vc-progress--danger on a `.vc-progress` bar |
| `.vc-rounded` | Nothing: every box in 2.0 is square |
| `.vc-shadow-sm`, `.vc-shadow-md` | Vc-border, a ruled edge; only what floats over the page has a shadow |
| `.vc-skeleton--hex` | Vc-skeleton, given a width and a height |
| `.vc-tag--merlot`, `.vc-tag--coral`, `.vc-tag--apricot`, `.vc-tag--honey`, `.vc-tag--sage`, `.vc-tag--teal`, `.vc-tag--fjord`, `.vc-tag--lilac` | Vc-tag named by its word for a category, a status modifier such as `.vc-tag--danger` for a status, or `.vc-tag--accent` for a mark the screen carries |
| `.vc-tile`, `.vc-tile--solid`, `.vc-tile--ghost`, `.vc-tile--merlot`, `.vc-tile--coral`, `.vc-tile--apricot`, `.vc-tile--honey`, `.vc-tile--sage`, `.vc-tile--teal`, `.vc-tile--fjord`, `.vc-tile--lilac` | A `.vc-card` in a `.vc-grid` |
| `.vc-tint-merlot`, `.vc-tint-coral`, `.vc-tint-apricot`, `.vc-tint-honey`, `.vc-tint-sage`, `.vc-tint-teal`, `.vc-tint-fjord`, `.vc-tint-lilac` | Vc-surface-subtle for a grey ground, or `.vc-mark` on the words that carry the point |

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
| `--vc-data-7`, `--vc-data-8` | Six series at most, `--vc-data-1` to `--vc-data-6`, then a table or small multiples; `--vc-data-rest` for what is not the point |
| `--vc-data-pastel-1`, `--vc-data-pastel-2`, `--vc-data-pastel-3`, `--vc-data-pastel-4`, `--vc-data-pastel-5`, `--vc-data-pastel-6`, `--vc-data-pastel-7`, `--vc-data-pastel-8` | `--vc-bg-subtle` for a quiet ground; a chart is grey with one point |
| `--vc-hex`, `--vc-hex-ratio`, `--vc-hex-pointy` | Nothing: 2.0 has no hexagons, so a box keeps its own width and height |
| `--vc-honeycomb-pattern`, `--vc-honeycomb-pattern-size` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `--vc-cell-2xs`, `--vc-cell-xs`, `--vc-cell-sm`, `--vc-cell-md`, `--vc-cell-lg`, `--vc-cell-xl`, `--vc-cell-2xl`, `--vc-cell-3xl` | `--vc-control-*` or `--vc-space-*` to size a square box |
| `--vc-shadow-sm`, `--vc-shadow-md` | `--vc-border` for a ruled edge; what floats over the page takes `--vc-shadow-lg` |
| `--vc-progress-hex-size` | Vc-progress--sm or `.vc-progress--lg` for a thinner or a thicker bar |
| `--vc-spin` | Nothing: the spinner turns with rotate |
| `--vc-tracking-caps` | `--vc-tracking-normal`: labels are in sentence case, and a word written in capitals stays untracked |
| `--vc-capsule-height` | Nothing: 2.0 has no capsules |
| `--vc-honeycomb-cell`, `--vc-honeycomb-cell-sm` | `--vc-grid-min` on a `.vc-grid` |
| `--vc-honeycomb-cols`, `--vc-honeycomb-cols-sm` | `--vc-grid-min` on a `.vc-grid`, which fits as many columns as the width allows |
| `--vc-honeycomb-gap` | `--vc-grid-gap` on a `.vc-grid` |
| `--vc-ring` | Nothing: the hexagon ring is gone, and a plain box takes a border |
| `--vc-ring-cell`, `--vc-ring-cell-sm`, `--vc-ring-gap` | `--vc-ring-size`, the widest the ring’s orbit grows |
| `--vc-skeleton-hex` | A width and a height on `.vc-skeleton` |

### Colour ramps

**Colour ramps 2.0 renames or removes**

| 1.x | 2.0 |
| --- | --- |
| `--vc-coral-*` | `--vc-red-*`, the same steps from 50 to 950 |
| `--vc-honey-*` | `--vc-amber-*`, the same steps from 50 to 950 |
| `--vc-sage-*` | `--vc-green-*`, the same steps from 50 to 950 |
| `--vc-fjord-*` | `--vc-blue-*`, the same steps from 50 to 950 |
| `--vc-apricot-*`, `--vc-teal-*`, `--vc-lilac-*` | `--vc-data-1` to `--vc-data-6` for a chart’s series, and a neutral `.vc-tag` named by its word for a category |

### Icons

**Icons 2.0 redraws under new names**

| 1.x | 2.0 |
| --- | --- |
| `.vc-icon--hexagon` `--vc-svg-hexagon` `#vc-hexagon` | `.vc-icon--square` `--vc-svg-square` `#vc-square` |
| `.vc-icon--honeycomb` `--vc-svg-honeycomb` `#vc-honeycomb` | `.vc-icon--grid` `--vc-svg-grid` `#vc-grid` |
| `.vc-icon--globe-hex` `--vc-svg-globe-hex` `#vc-globe-hex` | `.vc-icon--globe` `--vc-svg-globe` `#vc-globe` |
