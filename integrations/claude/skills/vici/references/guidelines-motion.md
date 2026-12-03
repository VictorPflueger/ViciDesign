<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/motion.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/motion.html -->

# Motion

Motion in Vici shows that something changed, and nothing else. One motion is Vici's own: the highlighter drawn across a figure that a decision just moved.

On this page: [The highlighter's stroke](#the-highlighter) · [Durations and easing](#durations-and-easing) · [Patterns](#patterns) · [Reduced motion](#reduced-motion)

<a id="the-highlighter"></a>
## The highlighter's stroke

When a person decides and a key figure moves, the room has to see which figure moved. `Vici.figure()` sets the new value and draws the highlighter across it from left to right; the stroke takes `--vc-highlight-duration`, 400ms, on the entering curve. Press a button to see it:

In a prototype, the code that carries out a decision moves the figure:

```js
// the figure with id="relief" now reads €1.51m, under the highlighter
Vici.figure('relief', '€1.51m');
```

- The figure carries `data-vc-changed` while it is marked, and the mark stays until the figure is set again.
- One decision can move several figures, so `Vici.figure()` leaves the marks on the others. To mark only the latest, set the others with `{ mark: false }` first.
- Nothing else on a screen moves on its own: no counting up, no page-load or scroll animation.

## Durations and easing

Interface transitions take 150 to 250 ms and show a state: a colour on hover, a knob that slides, a dialog that opens. Three curves set the pace: standard for a change in place, enter for what comes in (a fast start and a soft landing) and exit for what leaves (a gentle start and a quick finish).

| Duration | Value | Typical use |
| --- | --- | --- |
| `--vc-duration-instant` | 70ms | A button's press, a table row's hover |
| `--vc-duration-quick` | 150ms | Colour on hover and focus: links, buttons, fields |
| `--vc-duration-base` | 200ms | Toggles and small movements, such as the switch's knob |
| `--vc-duration-slow` | 250ms | Dialogs, drawers and toasts coming in, an accordion opening |
| `--vc-duration-deliberate` | 540ms | Nothing in Vici's components; a prototype's own large change |

`--vc-ease-standard`cubic-bezier(0.32, 0.08, 0.24, 1)Most UI changes

`--vc-ease-enter`cubic-bezier(0.12, 0.76, 0.32, 1)Things appearing: fast start, soft landing

`--vc-ease-exit`cubic-bezier(0.52, 0, 0.84, 0.36)Things leaving: gentle start, quick finish

## Patterns

**Which change moves how**

| Change | Duration | Easing | Example |
| --- | --- | --- | --- |
| Press | `instant` | `standard` | A button's press, a table row's hover |
| Colour, rule, ground | `quick` | `standard` | Hover on a button, a link or a field |
| Toggle | `base` | `standard` | The switch's knob |
| Reveal | `base`–`slow` | `enter` | A menu, a toast, an accordion |
| Dismiss | `base` | `exit` | A toast leaving |
| Overlay | `slow` | `enter` | A dialog, a drawer, the How it works guide |
| Attention | 600 ms, once | `enter` | The action a person takes next, `vc-attention`: a rose outline closes in and settles round it |
| The highlighter | `--vc-highlight-duration` | `enter` | A figure that a decision moved, through `Vici.figure()` |
| Loading | 900 ms, looping | linear | The spinner's arc |

Vici has no bounce: the 1.x curve `--vc-ease-bounce` becomes `--vc-ease-standard`.

## Reduced motion

When the system asks for reduced motion (`prefers-reduced-motion: reduce`), Vici cuts every transition and animation to a single frame: the highlighter is simply there, and the attention outline has already settled. The spinner is the one exception. It slows to a 2.4 s turn, because without it nobody can tell that work is under way; an indeterminate progress bar stops moving and shows a striped track instead. Do the same in your own CSS:

```css
@media (prefers-reduced-motion: reduce) {
  .my-panel { animation: none; }
}
```
