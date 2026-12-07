<!-- Written by scripts/build.mjs from src/docs/pages/brand/logo.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/brand/logo.html -->

# Logo

Vertex is Victor Pflüger's logo: a V drawn as a path through three square nodes, from a solid start through a checkpoint to a rose goal it hasn't reached yet. Every mark on this page is a file in `assets/logo/`, and each is used as it is, never redrawn, recoloured or cropped.

On this page: [Which file to use](#which-file) · [Symbol](#symbol) · [Lockup](#lockup) · [App icon and favicon](#app-icon-and-favicon) · [Wordmark](#wordmark) · [Monogram](#monogram) · [Usage](#usage) · [Earlier concepts](#earlier-concepts)

Logo: Vertex Monogram: VP

<a id="which-file"></a>
## Which file to use

The paths start in `assets/logo/`:

**The file for each place**

| Place | File |
| --- | --- |
| The band of a website | The symbol drawn inline beside the name, as the landing starter has it (see [Lockup](#lockup)) |
| A title slide, a document, an image | `vertex/lockup.svg` on white, `vertex/lockup-dark.svg` on merlot; `vertex/lockup-stacked.svg` and `vertex/lockup-stacked-dark.svg` where the space is square |
| The symbol on its own | `vertex/color.svg` on white, `vertex/dark.svg` on merlot |
| One ink only: print, embossing, engraving, a photo | The same name ending in `mono` (black) or `white`, for every mark |
| The symbol under 48 px | `vertex/small-color.svg`, `vertex/small-dark.svg` or `vertex/small-mono.svg` |
| A browser tab | `favicon.svg` |
| An app icon | `vertex/tile.svg` |
| A profile picture, a signature, the corner of a slide | `monogram/tile.svg`, or `monogram/color.svg`, `monogram/dark.svg` and `monogram/mono.svg` |
| The name without the symbol | `wordmark/color.svg` or `wordmark/dark.svg` |
| A place that takes no SVG: an email signature, Office, a social profile, a home screen | The PNG and ICO files in `assets/brand/icons/` (see [Raster files](#raster-files)) |

A prototype's band carries its own name and icon instead, and the byline says who built it (see [Byline and profile links](brand-profile-links.md)).

## Symbol

**The idea:** the node-path V of the mark on Victor's personal website. The V is a path through data: a solid start node, a checkpoint at the apex, and a goal the path hasn't quite reached yet. Vici 1.x drew the nodes as hexagons; from 2.0 on Vici's shapes are square (see [Form](guidelines-form.md)), and so are the nodes. Both arms run at exactly 60°, every arm stops the same gap short of its node, and the arm ends are cut flat, parallel to the nodes' faces. Only the last gap, under the goal, is twice as wide.

![Vertex in merlot with a rose goal node](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/color.svg)

**Colour `vertex/color.svg`**

![Vertex in off-white with a pale rose goal node, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/dark.svg)

**Dark `vertex/dark.svg`**

![Vertex in black](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/mono.svg)

**One colour `vertex/mono.svg`**

![Vertex in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/white.svg)

**One colour, white `vertex/white.svg`**

Light on dark reads heavier than dark on light, so the dark and white versions are drawn a little thinner: arms 5 % narrower, ring nodes 10 % thinner. Next to each other, both look the same weight.

Under 48 px the small cut takes over: heavier arms, solid nodes and no counters, so the V and its rose goal still read at 16 px.

![Small cut of Vertex in merlot with a solid rose goal node](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/small-color.svg)

**Small, colour `vertex/small-color.svg`**

![Small cut of Vertex in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/small-dark.svg)

**Small, dark `vertex/small-dark.svg`**

![Small cut of Vertex in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/small-mono.svg)

**Small, one colour `vertex/small-mono.svg`**

![Small cut of Vertex in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/small-white.svg)

**Small, white `vertex/small-white.svg`**

## Lockup

Symbol and name together, for title slides, documents and images. The symbol is about twice the cap height of the name, and the gap between them is a little more than half the cap height. The lockup files carry the name as the wordmark, with its square dots.

![Vertex beside the wordmark Victor Pflüger, in merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup.svg)

**Lockup `vertex/lockup.svg`**

![The lockup in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-dark.svg)

**Lockup, dark `vertex/lockup-dark.svg`**

![The lockup in black](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-mono.svg)

**One colour `vertex/lockup-mono.svg`**

![The lockup in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-white.svg)

**One colour, white `vertex/lockup-white.svg`**

The stacked lockup sets the symbol, four and a half cap heights tall, centred over the name, one cap height apart: for square spaces such as a profile banner's corner, a cover page or a sticker.

![Vertex centred over the name Victor Pflüger, in merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-stacked.svg)

**Stacked `vertex/lockup-stacked.svg`**

![The stacked lockup in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-stacked-dark.svg)

**Stacked, dark `vertex/lockup-stacked-dark.svg`**

![The stacked lockup in black](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-stacked-mono.svg)

**Stacked, one colour `vertex/lockup-stacked-mono.svg`**

![The stacked lockup in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-stacked-white.svg)

**Stacked, white `vertex/lockup-stacked-white.svg`**

In a website's band, `.vc-header__brand` sets the lockup in HTML instead: the symbol, in its small cut, beside the name in live text. The build draws that symbol inline, so its arms and nodes take the band's text colour and its goal node keeps `#c77d74`, the rose of the band's marker. The landing starter's band has it, ready to copy from [Starters](start-starters.md):

## App icon and favicon

The app icon sets the symbol in a square merlot tile, at 58 % of its width, so every node stays inside the safe zone of a maskable icon, the circle of 80 % that Android and other launchers never crop. The favicon is the same tile with the small cut, drawn larger, so the V still reads at 16 px. Every docs page and starter names `favicon.svg` as its icon.

![Vertex app icon: the symbol in a square merlot tile](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/tile.svg)

**App icon `vertex/tile.svg`**

![Favicon at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg) ![Favicon at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg) ![Favicon at 16 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg)

**Favicon at 64, 32 and 16 px `favicon.svg`**

### Raster files

Email clients, Office, social profiles and home screens don't take SVG. For them `assets/brand/icons/` holds the logo as PNG and ICO, rendered from the SVGs by `scripts/brand/web-icons.mjs`; `npm run check` fails when an SVG changes and its PNGs aren't rendered again.

**The raster files and where each goes**

| File | Size | For |
| --- | --- | --- |
| `favicon.ico` | 16, 32 and 48 px | Browsers and tools that ask for `/favicon.ico` |
| `apple-touch-icon.png` | 180 px | An iPhone or iPad home screen |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | 192 and 512 px | The web manifest, `site.webmanifest`, for Android and installed web apps |
| `lockup-1200.png`, `lockup-dark-1200.png`, `lockup-stacked-800.png` | 1200 and 800 px wide | Email signatures, Word and PowerPoint, PDFs made from them |
| `vertex-512.png`, `monogram-tile-512.png` | 512 px | Profile pictures and avatars |

A page's head names them like this, beside `favicon.svg`; the docs do:

```html
<link rel="icon" href="assets/brand/icons/favicon.ico" sizes="32x32">
<link rel="icon" href="assets/logo/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/brand/icons/apple-touch-icon.png">
<link rel="manifest" href="assets/brand/icons/site.webmanifest">
```

## Wordmark

The name, set in Source Serif 4 Semibold, Vici's display face, at its display optical size, with squares for the dot of the i and both dots of the ü: Vertex's nodes in the letters. It stands on its own where the symbol would be too much, and it is the text half of the lockup. The system's own name, Vici, has a wordmark in the same face; the docs' band draws it inline in the band's text colour.

![Wordmark Victor Pflüger in merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/color.svg)

**Colour `wordmark/color.svg`**

![Wordmark Victor Pflüger in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/dark.svg)

**Dark `wordmark/dark.svg`**

![Wordmark Victor Pflüger in black](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/mono.svg)

**One colour `wordmark/mono.svg`**

![Wordmark Victor Pflüger in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/white.svg)

**One colour, white `wordmark/white.svg`**

![The Vici wordmark with square dots](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/vici.svg)

**Vici, the system's name `wordmark/vici.svg`**

The wordmarks are outlines: `scripts/brand/wordmark.py` draws them from `assets/fonts/source-serif-4-latin.woff2`, so they look the same everywhere and need no installed font.

## Monogram

**The idea:** V and P in the wordmark's face, closed by Vertex's goal node as the full stop: a rose square on the baseline. It belongs to the wordmark as a short signature belongs to a full one, and it stands in where the full mark is too wide: a profile picture, a signature, the corner of a slide, a watermark.

![Monogram VP in merlot with a rose square full stop](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/color.svg)

**Colour `monogram/color.svg`**

![Monogram VP in off-white with a pale rose full stop, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/dark.svg)

**Dark `monogram/dark.svg`**

![Monogram VP in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/mono.svg)

**One colour `monogram/mono.svg`**

![Monogram VP in white, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/white.svg)

**One colour, white `monogram/white.svg`**

![Monogram VP in a square merlot tile](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/tile.svg)

**Tile `monogram/tile.svg`**

**Good for:** avatars, email signatures, document footers and the corner of a slide. The tile reads from 24 px: its full stop is drawn 40 % larger than in the other versions, so it doesn't shrink to a speck. The letters on their own read from 16 px high.

## Usage

Do

- Keep the height of the goal node free on every side of the symbol, and twice that round a lockup. In a band, keep that space between the symbol and the sections or actions; the band itself is the ground.
- Use the symbol at 48 px high or more and the small cut below that, down to 16 px. Keep the horizontal lockup at 240 px wide or more and the stacked one at 120 px: smaller, the ring nodes' counters close. In print the symbol is at least 10 mm high and the lockup 45 mm wide. A tile, the app icon's or the monogram's, needs no space beyond its own square.
- Set the colour version on white, where its rose goal node keeps a contrast of 3.2 : 1. On paper, light grey or a light photograph the rose falls under 3 : 1, so use the one-colour version there. Use the dark version on the merlot band or a dark ground, and the black or white version where only one ink prints: stamps, embossing, engraving, single-colour print.

Don't

- Rotate, stretch or outline a mark, or give it a shadow.
- Round the nodes, turn them into hexagons again, or close the gap under the goal.
- Set the colour version on a tinted or mid-tone ground, where the goal node fades.
- Recolour a one-colour version: it is black or white, never merlot or rose alone.

The logo, the monogram and the wordmarks are Victor Pflüger's personal brand assets and are not covered by the MIT licence of the code (see [Licence](start-licence.md)).

## Earlier concepts

Vertex was drawn in hexagons for Vici 1.x, and Facet and Honeycomb were the other two symbol directions before Vertex was chosen. They stay in `assets/logo/archive/` for reference. The five hexagon monogram options of 1.x (Ligature, Stem, Cell, Seal and Initials) gave way to the VP monogram in 2.0.

**Vertex in hexagons, Facet and Honeycomb**

**The idea of Vertex in hexagons:** the same path through a start, a checkpoint and a goal, with the website mark's round nodes turned into hexagons, in Vici 1.x's honeycomb language.

![Vertex in hexagons, in colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/vertex-hex/color.svg)

**Colour `archive/vertex-hex/color.svg`**

![Vertex in hexagons for dark grounds](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/vertex-hex/dark.svg)

**Dark `archive/vertex-hex/dark.svg`**

![Vertex in hexagons in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/vertex-hex/mono.svg)

**Mono `archive/vertex-hex/mono.svg`**

**The idea of Facet:** a hexagon split into three rhombi becomes a cube, the building block of data. The two lower faces meet in a V-shaped notch under the pale rose top face.

![Facet logo in colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/facet/color.svg)

**Colour `archive/facet/color.svg`**

![Facet logo for dark grounds](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/facet/dark.svg)

**Dark `archive/facet/dark.svg`**

![Facet logo in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/facet/mono.svg)

**Mono `archive/facet/mono.svg`**

**The idea of Honeycomb:** five honeycomb cells form a V, their colour running from merlot to pale rose, from a solid start to a soft goal.

![Honeycomb logo in colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/honeycomb/color.svg)

**Colour `archive/honeycomb/color.svg`**

![Honeycomb logo for dark grounds](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/honeycomb/dark.svg)

**Dark `archive/honeycomb/dark.svg`**

![Honeycomb logo in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/archive/honeycomb/mono.svg)

**Mono `archive/honeycomb/mono.svg`**
