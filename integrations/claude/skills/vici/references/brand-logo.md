<!-- Written by scripts/build.mjs from src/docs/pages/brand/logo.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/brand/logo.html -->

# Logo

Vertex is Victor Pflüger's logo: a V drawn as a path through three hexagonal nodes, from a solid start through a checkpoint to a rose goal. Every mark on this page is a file in `assets/logo/`, and each is used as it is, never redrawn, recoloured or cropped.

On this page: [Which file to use](#which-file) · [Symbol](#symbol) · [Lockup](#lockup) · [App icon and favicon](#app-icon-and-favicon) · [Wordmark](#wordmark) · [Monogram](#monogram) · [Usage](#usage) · [Earlier concepts](#earlier-concepts)

Logo: Vertex Monogram: five options, none chosen yet

<a id="which-file"></a>
## Which file to use

The paths start in `assets/logo/`:

**The file for each place**

| Place | File |
| --- | --- |
| The band of a website | The symbol drawn inline beside the name, as the landing starter has it (see [Lockup](#lockup)) |
| A title slide, a document, an image | `vertex/lockup.svg` on paper, `vertex/lockup-dark.svg` on merlot |
| The symbol on its own | `vertex/color.svg` on paper, `vertex/dark.svg` on merlot, `vertex/mono.svg` in one ink |
| A browser tab | `favicon.svg` |
| An app icon | `vertex/tile.svg` |
| The name without the symbol | `wordmark/color.svg`, `wordmark/dark.svg` or `wordmark/mono.svg` |

A prototype's band carries its own name and icon instead, and the byline says who built it (see [Byline and profile links](brand-profile-links.md)).

## Symbol

**The idea:** the node-path V of the mark on Victor's personal website, with every round node turned into a hexagon. The V is a path through data: a solid start node, a checkpoint at the apex, and a goal the path hasn't quite reached yet. Both arms run at exactly 60°, and the nodes are turned so that the arms meet their faces at right angles, which makes the joints look engineered rather than glued on.

The hexagons belong to the marks. Vici's own shapes are square from 2.0 on (see [Form](guidelines-form.md)), and the marks keep the geometry they were drawn in.

![Vertex in merlot with a rose goal node](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/color.svg)

**Colour `vertex/color.svg`**

![Vertex in off-white with a pale rose goal node, on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/dark.svg)

**Dark `vertex/dark.svg`**

![Vertex in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/mono.svg)

**Mono `vertex/mono.svg`**

## Lockup

Symbol and name together, for title slides, documents and images. The symbol is about twice the cap height of the name, and the gap between them is a little more than half the cap height. The lockup files carry the name as the wordmark, with its hexagon dots.

![Vertex beside the wordmark Victor Pflüger, in merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup.svg)

**Lockup `vertex/lockup.svg`**

![The lockup in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/lockup-dark.svg)

**Lockup, dark `vertex/lockup-dark.svg`**

In a website's band, `.vc-header__brand` sets the lockup in HTML instead: the 32 px symbol beside the name in live text. The build draws that symbol inline, so its strokes take the band's text colour and its goal node keeps `#c77d74`, the rose of the band's marker. The landing starter's band has it, ready to copy from [Starters](start-starters.md):

## App icon and favicon

The app icon sets the symbol in a merlot hexagon. Below 64 px the favicon cut takes over: heavier strokes, solid nodes and no counters, so the V still reads at 16 px. Every docs page and starter names `favicon.svg` as its icon.

![Vertex app icon: the symbol in a merlot hexagon](https://victorpflueger.github.io/ViciDesign/assets/logo/vertex/tile.svg)

**App icon `vertex/tile.svg`**

![Favicon at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg) ![Favicon at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg) ![Favicon at 16 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/favicon.svg)

**Favicon at 64, 32 and 16 px `favicon.svg`**

## Wordmark

The name, set in Bricolage Grotesque Semibold at its largest optical size, with hexagons for the dot of the i and both dots of the ü. It stands on its own where the symbol would be too much, and it is the text half of the lockup. The system's own name, Vici, has a wordmark in the same face; the docs' band draws it inline in the band's text colour.

![Wordmark Victor Pflüger in merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/color.svg)

**Colour `wordmark/color.svg`**

![Wordmark Victor Pflüger in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/dark.svg)

**Dark `wordmark/dark.svg`**

![Wordmark Victor Pflüger in black](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/mono.svg)

**Mono `wordmark/mono.svg`**

![The Vici wordmark with hexagon dots](https://victorpflueger.github.io/ViciDesign/assets/logo/wordmark/vici.svg)

**Vici, the system's name `wordmark/vici.svg`**

The wordmarks are outlines: `scripts/brand/wordmark.py` draws them from the font in `scripts/brand/fonts/`, so they look the same everywhere and need no installed font. Bricolage Grotesque is no longer one of Vici's typefaces; it stays only as the source of the wordmarks.

## Monogram

A monogram stands in where the full mark is too wide: a profile picture, a signature, the corner of a slide, a watermark. No monogram is chosen yet; the five options below are for Victor to choose from.

Ligature, Stem and Seal are drawn on the same lattice as Vertex: every diagonal runs at 60° like its arms, terminals are cut flat on the cap line, and the P's bowl is a hexagonal D whose slanted sides run parallel to the V's arms. Cell takes its bowl from Vertex instead, a whole hexagon turned like Vertex's nodes, and Initials is set in the wordmark's typeface. Each option comes in colour, dark and mono, and as a tile for avatars and app icons, in its own folder under `assets/logo/monogram/`.

### Ligature

**The idea:** the V's right arm runs straight into the top corner of the P, so the two letters share one sharp junction and read as a single sign. The bowl has four sides of a hexagon, its slanted sides parallel to the V's arms. The pale rose counter is the only colour.

![Ligature monogram: V and P joined at the top, merlot with a pale rose counter](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/color.svg)

**Colour `color.svg`**

![Ligature monogram in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/dark.svg)

**Dark `dark.svg`**

![Ligature monogram in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/mono.svg)

**Mono `mono.svg`**

![Ligature monogram in a merlot hexagon tile](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/tile.svg)

**Tile `tile.svg`**

**Good for:** headers, title slides, the back of a business card. It's wide, so give it at least 24 px of height.

### Stem

**The idea:** the V's second arm stands upright and becomes the stem of the P. With one diagonal and one vertical it is the most compact of the five, and the strongest as a small avatar.

![Stem monogram: a V whose right arm is the stem of the P, merlot with a pale rose counter](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/color.svg)

**Colour `color.svg`**

![Stem monogram in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/dark.svg)

**Dark `dark.svg`**

![Stem monogram in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/mono.svg)

**Mono `mono.svg`**

![Stem monogram in a merlot hexagon tile](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/tile.svg)

**Tile `tile.svg`**

**Good for:** profile pictures and other square spots. The V reads a little less plainly than in the others, because one of its arms is upright.

### Cell

**The idea:** the P's bowl is a whole hexagon, upright like the nodes of Vertex, with a pale rose centre: Vertex's goal node, now inside the initial. It is the closest relative of the logo and shows the hexagon most plainly.

![Cell monogram: a V and a P whose bowl is a hexagon with a pale rose centre](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/color.svg)

**Colour `color.svg`**

![Cell monogram in off-white on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/dark.svg)

**Dark `dark.svg`**

![Cell monogram in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/mono.svg)

**Mono `mono.svg`**

![Cell monogram in a merlot hexagon tile](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/tile.svg)

**Tile `tile.svg`**

**Good for:** places where the monogram stands next to Vertex, such as a slide master with the logo on the title slide and the monogram on every other slide.

### Seal

**The idea:** the initials in lighter strokes inside a thin hexagon ring, like a signet or a stamp, which makes it calm and a little formal. In the tile, the ring moves inside the hexagon as a pale rose line.

![Seal monogram: V and P inside a rose hexagon ring](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/color.svg)

**Colour `color.svg`**

![Seal monogram in off-white inside a pale rose ring on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/dark.svg)

**Dark `dark.svg`**

![Seal monogram in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/mono.svg)

**Mono `mono.svg`**

![Seal monogram: a merlot hexagon tile with a pale rose inner ring](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/tile.svg)

**Tile `tile.svg`**

**Good for:** signatures, certificates, watermarks and stamps in print. The thin ring needs room, so use it from 32 px up.

### Initials

**The idea:** V and P in the wordmark's typeface, Bricolage Grotesque Bold, closed by a rose hexagon full stop. It is the most direct option, and belongs to the wordmark as a short signature belongs to a full one.

![Initials monogram: VP in Bricolage Grotesque with a rose hexagon full stop](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/color.svg)

**Colour `color.svg`**

![Initials monogram in off-white with a pale rose full stop on merlot](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/dark.svg)

**Dark `dark.svg`**

![Initials monogram in one colour](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/mono.svg)

**Mono `mono.svg`**

![Initials monogram in a merlot hexagon tile](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/tile.svg)

**Tile `tile.svg`**

**Good for:** email signatures, document footers, the corner of a slide. It's the safest choice, and also the least unusual.

### Side by side

The tiles are mostly seen at 64, 40, 32 or 24 px. Below 32 px their pale rose details shrink to specks, so a favicon would need its own heavier cut of the chosen monogram, as Vertex has one.

**The tiles at 64, 40, 32 and 24 px, on paper**

| Option | 64 px | 40 px | 32 px | 24 px |
| --- | --- | --- | --- | --- |
| Ligature | ![Ligature tile at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/tile.svg) | ![Ligature tile at 40 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/tile.svg) | ![Ligature tile at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/tile.svg) | ![Ligature tile at 24 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/ligature/tile.svg) |
| Stem | ![Stem tile at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/tile.svg) | ![Stem tile at 40 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/tile.svg) | ![Stem tile at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/tile.svg) | ![Stem tile at 24 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/stem/tile.svg) |
| Cell | ![Cell tile at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/tile.svg) | ![Cell tile at 40 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/tile.svg) | ![Cell tile at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/tile.svg) | ![Cell tile at 24 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/cell/tile.svg) |
| Seal | ![Seal tile at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/tile.svg) | ![Seal tile at 40 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/tile.svg) | ![Seal tile at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/tile.svg) | ![Seal tile at 24 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/seal/tile.svg) |
| Initials | ![Initials tile at 64 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/tile.svg) | ![Initials tile at 40 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/tile.svg) | ![Initials tile at 32 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/tile.svg) | ![Initials tile at 24 pixels](https://victorpflueger.github.io/ViciDesign/assets/logo/monogram/initials/tile.svg) |

**The five options compared**

| Option | Character | Mark from | Tile from | Tie to Vertex | Best for |
| --- | --- | --- | --- | --- | --- |
| Ligature | Sharp, connected | 24 px high | 32 px | 60° arms, pale rose counter | Headers, slides |
| Stem | Compact, bold | 16 px | 32 px | 60° arm, pale rose counter | Avatars |
| Cell | Geometric, playful | 24 px | 32 px | The goal node as the bowl | Next to the logo |
| Seal | Calm, formal | 32 px | 40 px | Hexagon ring | Signatures, print |
| Initials | Direct, typographic | 16 px | 32 px | The wordmark's letters | Email, documents |

The choice is Victor's: one option, or ideas combined, such as the Stem's silhouette with the Cell's hexagon bowl. The chosen monogram moves up to `assets/logo/monogram/` and the others go to the archive. All five are drawn from geometry in `scripts/lib/logos.mjs`, so stroke weight, bowl size and colours can still change before the choice.

## Usage

Do

- Keep the height of the goal node free on every side of the symbol, and twice that round a lockup. In a band, keep that space between the symbol and the sections or actions; the band itself is the ground.
- Keep the symbol at 24 px high or more, the favicon cut at 16 px or more and the lockup at 120 px wide or more. A monogram tile needs no space beyond its own hexagon.
- Set the colour version on paper or a light ground, the dark version on the merlot band or a dark photograph, and mono where only one ink prints: stamps, embossing, single-colour print.

Don't

- Rotate, stretch or outline a mark, or give it a shadow.
- Redraw its hexagons as circles, or as squares to match Vici's shapes.
- Set the colour version on a mid-tone ground, where the goal node disappears.

The logo, the monogram options and the wordmarks are Victor Pflüger's personal brand assets and are not covered by the MIT licence of the code (see [Licence](start-licence.md)).

## Earlier concepts

Facet and Honeycomb were the other two symbol directions before Vertex was chosen. They stay in `assets/logo/archive/` for reference. The first monogram draft, one continuous line with a slanted P, was dropped in favour of the five options.

**Facet and Honeycomb**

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
