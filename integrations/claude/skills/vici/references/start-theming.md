<!-- Written by scripts/build.mjs from src/docs/pages/start/theming.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/theming.html -->

# Theming

Vici has a light and a dark theme, built from the same tokens. Components never use a raw colour: they read semantic custom properties such as `--vc-text` or `--vc-point`, and a theme only redefines those.

On this page: [Light, dark or automatic](#light-dark-or-automatic) · [Theme islands](#theme-islands) · [What changes between themes](#what-changes-between-themes) · [Override tokens](#override-tokens) · [Change the palette](#change-the-palette)

## Light, dark or automatic

By default the theme follows the operating system (`prefers-color-scheme`). Set `data-theme` on `<html>` to force one:

```html
<html lang="en-GB" data-theme="dark">   <!-- or "light"; leave it out to follow the system -->
```

With `vici.js` loaded, any button with `data-vc-theme-toggle` switches between light and dark and remembers the choice. It is a toggle button for the dark theme: give it a name such as “Dark theme” (as text or `aria-label`), and the script keeps `aria-pressed` in step. Buttons with `data-vc-theme-set="light"`, `"dark"` or `"system"` pick a theme directly; `"system"` hands the choice back to the operating system.

```html
<button type="button" class="vc-button vc-button--outline" data-vc-theme-toggle>
  <span class="vc-icon vc-icon--moon vc-when-light" aria-hidden="true"></span>
  <span class="vc-icon vc-icon--sun vc-when-dark" aria-hidden="true"></span>
  Dark theme
</button>
<div class="vc-button-group" role="group" aria-label="Theme">
  <button type="button" class="vc-button vc-button--outline vc-button--sm" data-vc-theme-set="light">Light</button>
  <button type="button" class="vc-button vc-button--outline vc-button--sm" data-vc-theme-set="dark">Dark</button>
  <button type="button" class="vc-button vc-button--outline vc-button--sm" data-vc-theme-set="system">System</button>
</div>
```

To apply a remembered choice before the first paint, load `vici/dist/vici-theme.js` in `<head>` as a plain script, without `defer`. Where nobody has chosen yet, it follows the operating system, or the theme `<html>` names in `data-vc-theme-default`: a prototype shown on projectors in lit rooms sets `data-vc-theme-default="light"`.

`.vc-when-light` and `.vc-when-dark` show an element only in one page theme, which is how the toggle swaps its moon for a sun. From JavaScript: `Vici.theme.set('dark')`, `Vici.theme.get()`, and the `vc:themechange` event on `document`.

## Theme islands

`data-theme` works on any element, so one part of a page can take the other theme: a dark section on a light page, or a light panel in a dark one. Every component inside follows, and keeps its contrast.

```html
<div data-theme="dark" style="padding: var(--vc-space-6)">
  <p class="vc-caption">A dark island</p>
  <h3 style="margin: 0 0 var(--vc-space-2)">Merlot-black paper, the same components</h3>
  <p class="vc-text-muted" style="margin: 0 0 var(--vc-space-4)">The text, the <mark>highlighter</mark>, the buttons and the tags keep their contrast.</p>
  <div class="vc-cluster">
    <button type="button" class="vc-button">Primary</button>
    <button type="button" class="vc-button vc-button--secondary">Secondary</button>
    <span class="vc-tag vc-tag--success">Live</span>
  </div>
</div>
```

Some parts are islands already. The band (`vc-header` and the bare `vc-band`), the How it works guide's header and the brand footer (`vc-footer--brand`) are merlot in both themes, and the build gives them the dark theme's tokens, so every component in them reads on the merlot without a rule of its own. `vc-surface-inverse` always takes the theme the page doesn't have.

## What changes between themes

The light theme reads like paper: white, merlot ink, warm grey rules and one rose highlighter on the point. The dark theme turns to merlot-black paper with light words; the band stays merlot, and the point and the links turn rose. Vertex's goal node, the marker, stays the same rose in both.

**Six roles in the two themes**

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Paper | `--vc-bg` | `#ffffff` | `#13060b` |
| Ink | `--vc-text` | `#250010` | `#faf5f5` |
| The band | `--vc-band` | `#250010` | `#250010` |
| The point | `--vc-point` | `#5c1230` | `#f2bdb8` |
| The highlighter | `--vc-highlight` | `#f3cfc9` | `#573333` |
| The marker | `--vc-marker` | `#c77d74` | `#c77d74` |

Every role, with its contrast in both themes, is on [Colour, Semantic tokens](guidelines-colour.md#semantic-tokens).

## Override tokens

All of Vici lives in cascade layers (`vici.tokens`, `vici.base`, `vici.layout`, `vici.components`, `vici.utilities`). Any CSS you write outside a layer wins, so you never need `!important`:

```css
/* Your stylesheet, loaded after vici.css */
:root {
  --vc-claim-size: 2rem;     /* a smaller claim on a dense screen */
  --vc-band-height: 3.5rem;  /* a lower band */
}
/* the dark theme's links, whether the theme comes from the system or from data-theme */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) { --vc-text-link: var(--vc-merlot-200); }
}
[data-theme='dark'] { --vc-text-link: var(--vc-merlot-200); }
.vc-card { border-color: var(--vc-border-strong); }   /* plain overrides work too */
```

### Prefer semantic tokens

Use semantic tokens (`--vc-text-muted`, `--vc-surface`, `--vc-danger-text`) in your own CSS rather than primitives (`--vc-neutral-700`). Semantic tokens change with the theme; primitives do not.

Do

```css
.note { color: var(--vc-text-muted); }
```

Follows the theme and keeps its contrast in both.

Don't

```css
.note { color: #5b4b4e; }
```

A colour written out stays the same on the dark paper, where it reads poorly, and drifts from the palette.

## Change the palette

The colour ramps are generated in OKLCH by `scripts/palette.mjs`: merlot with its anchors, the warm neutral greys, the four status families and the night of the dark theme. Edit a hue, a chroma or an anchor there, then run `npm run palette`. The build regenerates the CSS, the docs and every export, and `npm run check` says at once if a change breaks a contrast requirement.
