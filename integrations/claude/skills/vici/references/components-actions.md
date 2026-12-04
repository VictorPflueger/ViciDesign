<!-- Written by scripts/build.mjs from src/docs/pages/components/actions.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/actions.html -->

# Actions

Buttons start things, links go places. Every button is square: the primary is ink on paper, the others outlined or bare, and a view has one primary action.

On this page: [Button](#button) · [Icon button](#icon-button) · [Link](#link) · [Segmented control](#segmented-control) · [Attention](#attention)

## Button

Use `<button>` for an action and `<a class="vc-button">` only when it goes somewhere. The primary fills with ink; secondary is outlined in ink, outline in a grey hairline, ghost shows a ground only on hover, and danger is for what destroys. In the dark theme the primary turns light, with ink text.

```html
<button type="button" class="vc-button">Primary</button>
<button type="button" class="vc-button vc-button--secondary">Secondary</button>
<button type="button" class="vc-button vc-button--outline">Outline</button>
<button type="button" class="vc-button vc-button--ghost">Ghost</button>
<button type="button" class="vc-button vc-button--danger">Delete</button>
```

### Sizes and icons

Buttons are 40 px high, the size of a target. `--lg` makes 48 px for a cover or a lone action; `--sm` makes 32 px, only where a dense table needs it. An icon goes before the label, or after it when it says where the button leads.

```html
<button type="button" class="vc-button vc-button--sm"><span class="vc-icon vc-icon--plus" aria-hidden="true"></span>Add</button>
<button type="button" class="vc-button"><span class="vc-icon vc-icon--download" aria-hidden="true"></span>Download the dossier</button>
<button type="button" class="vc-button vc-button--lg">Next: It prices <span class="vc-icon vc-icon--arrow-right" aria-hidden="true"></span></button>
```

### States

A disabled button fades and takes no clicks. A busy one gets `aria-busy="true"` and the spinner, and its label says what is happening (“Saving…”). A toggle button keeps its state in `aria-pressed`; with `vici.js` loaded, a click flips it, and a pressed toggle fills with ink.

```html
<button type="button" class="vc-button" disabled>Disabled</button>
<button type="button" class="vc-button vc-button--secondary" aria-busy="true"><span class="vc-spinner" aria-hidden="true"></span>Saving…</button>
<button type="button" class="vc-button vc-button--outline vc-button--toggle" aria-pressed="true"><span class="vc-icon vc-icon--eye" aria-hidden="true"></span>Show sources</button>
<button type="button" class="vc-button vc-button--outline vc-button--toggle" aria-pressed="false">Show assumptions</button>
```

### A choice that shows it was made

Where buttons offer a choice, as in the [decision bar](components-exhibits.md#decision-bar), give each a check: `<span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true">`. It shows only while its button is pressed, so the choice reads in a mark as well as in the fill. Keep the label, and say in words on the page what was chosen.

```html
<button type="button" class="vc-button" aria-pressed="true"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Approve merge</button>
<button type="button" class="vc-button vc-button--secondary" aria-pressed="false"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Keep both</button>
```

### Full width and groups

`--block` fills the width, for the one action of a narrow form. `.vc-button-group` joins buttons that belong together; give it `role="group"` and a name.

```html
<button type="button" class="vc-button vc-button--block">Send the request</button>
<div class="vc-button-group" role="group" aria-label="Laws shown">
  <button type="button" class="vc-button vc-button--outline">All 31</button>
  <button type="button" class="vc-button vc-button--outline">With duties</button>
  <button type="button" class="vc-button vc-button--outline">Asked twice</button>
</div>
```

| Class | Effect |
| --- | --- |
| `.vc-button` | The primary: ink, 40 px high |
| `--secondary`, `--outline`, `--ghost`, `--danger` | Less emphasis, or a destructive action |
| `--sm`, `--lg` | 32 px and 48 px |
| `--block` | Full width |
| `--toggle` with `aria-pressed` | A button with two states |
| `.vc-button__check` | A check shown only while its button is pressed |
| `.vc-button-group` | Joins buttons that belong together |

## Icon button

A square cell around one icon, for a control whose icon says what it does. It always needs an `aria-label`, and a [tooltip](components-overlays.md#tooltip) that shows the same name. Its border is transparent, so a Windows contrast theme still outlines it.

```html
<button type="button" class="vc-icon-button" aria-label="Search"><span class="vc-icon vc-icon--search" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--soft" aria-label="Edit"><span class="vc-icon vc-icon--edit" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--solid" aria-label="Add"><span class="vc-icon vc-icon--plus" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--outline" aria-label="Filter"><span class="vc-icon vc-icon--filter" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--lg vc-icon-button--soft" aria-label="Settings"><span class="vc-icon vc-icon--settings" aria-hidden="true"></span></button>
<button type="button" class="vc-icon-button vc-icon-button--floating" aria-label="New run"><span class="vc-icon vc-icon--plus" aria-hidden="true"></span></button>
```

Variants: bare (the default), `--soft` on a grey ground, `--solid` in ink, `--outline` in a hairline, and `--floating`, 56 px in ink with the float shadow, for the one action that floats over a page. Sizes: `--sm` (32 px) and `--lg` (48 px).

## Link

A link in running text is underlined in merlot and needs no class. `.vc-link` is for a link that stands on its own, such as “All 745 duties”; its arrow moves a little on hover. A link that leaves the site carries the external icon, except in a footer list under a heading such as “Elsewhere”, or in a profile link whose logo already says where it leads.

```html
<p style="margin:0">Each figure names its <a href="#link">source</a> under the exhibit.</p>
<a class="vc-link" href="#link">All 745 duties <span class="vc-icon vc-icon--arrow-right" aria-hidden="true"></span></a>
<a class="vc-link" href="https://www.w3.org/WAI/standards-guidelines/wcag/">WCAG overview at the W3C <span class="vc-icon vc-icon--external" aria-hidden="true"></span></a>
<a class="vc-link vc-link--quiet" href="#link">Quiet link</a>
```

## Segmented control

Picks one of two to five options that change a view. It is a radio group, so it needs no script and works with the arrow keys; the option on show fills with ink. Each option is a 40 px target.

```html
<div class="vc-segmented" role="radiogroup" aria-label="Show the options as">
  <label><input type="radio" name="seg-view" checked><span><span class="vc-icon vc-icon--chart-bar" aria-hidden="true"></span>Bars</span></label>
  <label><input type="radio" name="seg-view"><span><span class="vc-icon vc-icon--list" aria-hidden="true"></span>Table</span></label>
</div>
<div class="vc-segmented" role="radiogroup" aria-label="Language">
  <label><input type="radio" name="seg-lang" checked><span>EN</span></label>
  <label><input type="radio" name="seg-lang"><span>DE</span></label>
</div>
```

Use tabs when each option shows different content, and a select when there are more than five options.

## Attention

Where a run waits for a person, the button they press next draws the eye once: `.vc-attention` closes a rose outline in from a distance and lets it settle around the button, in 600 ms, then it stays. Under reduced motion it is simply there, and while the button has the focus the focus ring takes its place. Put it on one button per screen, the one the presenter asks for next.

```html
<button type="button" class="vc-button vc-attention">Approve merge</button>
<button type="button" class="vc-button vc-button--secondary">Keep both</button>
```
