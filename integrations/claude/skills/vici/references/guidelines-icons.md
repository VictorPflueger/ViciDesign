<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/icons.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/icons.html -->

# Iconography

Vici has its own set of 86 line icons, drawn with a ruler like the hairlines of an exhibit: straight lines on a 24 px grid, one 1.6 px stroke, flat ends and sharp corners. Nothing in the set is round. The search lens, a user's head, a clock face and the info and success badges are squares, the dots of “more” are small solid squares, and the globe and the moon cut their corners at 45°.

On this page: [The set](#the-set) · [Using icons](#using-icons) · [Drawing new icons](#drawing-new-icons) · [Accessibility](#accessibility)

## The set

Click an icon to copy its class.

`vc-icon--accessibility`, `vc-icon--arrow-down`, `vc-icon--arrow-left`, `vc-icon--arrow-right`, `vc-icon--arrow-up`, `vc-icon--bell`, `vc-icon--book`, `vc-icon--briefcase`, `vc-icon--building`, `vc-icon--calendar`, `vc-icon--camera`, `vc-icon--chart-bar`, `vc-icon--chart-line`, `vc-icon--check`, `vc-icon--chevron-down`, `vc-icon--chevron-left`, `vc-icon--chevron-right`, `vc-icon--chevron-up`, `vc-icon--clock`, `vc-icon--close`, `vc-icon--code`, `vc-icon--copy`, `vc-icon--cube`, `vc-icon--download`, `vc-icon--drop`, `vc-icon--edit`, `vc-icon--error`, `vc-icon--external`, `vc-icon--eye-off`, `vc-icon--eye`, `vc-icon--factory`, `vc-icon--filter`, `vc-icon--flag`, `vc-icon--globe`, `vc-icon--grid`, `vc-icon--grip`, `vc-icon--gripper`, `vc-icon--hand`, `vc-icon--help`, `vc-icon--home`, `vc-icon--info`, `vc-icon--key`, `vc-icon--layers`, `vc-icon--layout`, `vc-icon--link`, `vc-icon--list`, `vc-icon--lock`, `vc-icon--mail`, `vc-icon--megaphone`, `vc-icon--memo`, `vc-icon--menu`, `vc-icon--minus`, `vc-icon--moon`, `vc-icon--more`, `vc-icon--pallet`, `vc-icon--pause`, `vc-icon--pin`, `vc-icon--play`, `vc-icon--plus`, `vc-icon--pulse`, `vc-icon--radar`, `vc-icon--receipt`, `vc-icon--refresh`, `vc-icon--scale`, `vc-icon--search`, `vc-icon--settings`, `vc-icon--shield`, `vc-icon--sort`, `vc-icon--sparkle`, `vc-icon--square`, `vc-icon--stop`, `vc-icon--success`, `vc-icon--sun`, `vc-icon--swap`, `vc-icon--timetable`, `vc-icon--tote`, `vc-icon--trash`, `vc-icon--trend-down`, `vc-icon--trend-up`, `vc-icon--truck`, `vc-icon--type`, `vc-icon--upload`, `vc-icon--user`, `vc-icon--users`, `vc-icon--warning`, `vc-icon--zap`

## Using icons

### As a class (recommended)

Each icon is an SVG mask inside the stylesheet, so it needs no extra request, works across domains and takes the current text colour.

```html
<span class="vc-icon vc-icon--search" aria-hidden="true"></span>
<span class="vc-icon vc-icon--sparkle vc-icon--lg vc-text-accent" aria-hidden="true"></span>
<span class="vc-icon vc-icon--chart-line vc-icon--xl vc-text-muted" aria-hidden="true"></span>
<button type="button" class="vc-button vc-button--secondary"><span class="vc-icon vc-icon--download" aria-hidden="true"></span>Export</button>
```

Sizes: `--xs` 14 px, `--sm` 16 px, default 20 px, `--lg` 24 px, `--xl` 32 px, or any value through `--vc-icon-size`.

### From the sprite

```html
<svg class="my-icon" width="24" height="24" aria-hidden="true">
  <use href="vici/dist/vici-icons.svg#vc-search"></use>
</svg>
```

A sprite only works from the same origin as the page, which `vici/dist/vici-icons.svg` is in a page's own copy of Vici. The single SVG files are in `src/icons/` of the repository, for design tools and for drawing an icon inline.

## Drawing new icons

- 24 × 24 artboard and a live area from 2 to 22: every point sits on the half-pixel grid inside it.
- One stroke for the whole set: `stroke-width="1.6"`, `stroke-linecap="butt"` and `stroke-linejoin="miter"` on the `<svg>`, and nothing on a path that changes them.
- Draw with `<path>` and straight segments only (M, L, H, V and Z), so nothing is round. A full-size round subject becomes an 18 px square; when its roundness is the point, as with the globe and the moon, cut its corners at 45°. Hexagons are gone with 1.x.
- Prefer lines at 0°, 45° and 90°. Arrowheads and chevrons open at a right angle, with wings at 45° to the shaft.
- Fill only small marks, such as dots, as closed shapes with `fill="currentColor" stroke="none"`.
- Match the visual weight of the neighbours: if an icon looks lighter, enlarge it, don't thicken the stroke.
- Save the file into `src/icons/` with a lowercase, hyphenated name and run the build. The class, the sprite symbol and the gallery are generated, and `npm run check` holds the drawing to these rules.
- Don't draw icons for other brands. A link to LinkedIn or GitHub uses the platform's own logo file, unchanged (see [Profile links](brand-profile-links.md#other-brands-logos)).

## Accessibility

- Decorative icons next to text get `aria-hidden="true"`.
- Icon-only buttons need an accessible name: `aria-label="Search"`. Add a tooltip that shows the same text.
- Don't use an icon as the only carrier of meaning in status messages. Pair it with words.
