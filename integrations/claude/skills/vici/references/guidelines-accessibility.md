<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/accessibility.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/accessibility.html -->

# Accessibility

WCAG 2.2 level AA is Vici's floor. The build enforces what a script can measure: contrast, the distance between chart colours, the 13 px text floor and the reach of targets. The rest depends on how the components are used, and this page explains how.

On this page: [What the system guarantees](#what-the-system-guarantees) · [Focus](#focus) · [Keyboard patterns](#keyboard-patterns) · [Semantics checklist](#semantics-checklist) · [Contrast themes and text size](#contrast-themes-and-text-size) · [Colour is never the only signal](#colour-is-never-the-only-signal) · [Testing](#testing)

## What the system guarantees

- Every semantic text pairing reaches at least 4.5:1 in both themes. Body text reaches 7:1 (AAA). See the [contrast table](guidelines-colour.md#contrast).
- Input borders, unchecked controls, focus rings and chart marks reach 3:1 against their surroundings.
- The six categorical chart colours stay measurably apart under simulated protanopia, deuteranopia and tritanopia.
- Every interactive component shows where the focus is: a 2 px outline, 2 px away from it.
- No visible text is smaller than 13 px, in either theme, on a phone or a desk, and every target is at least 40 px each way.
- Native elements come first: `<button>`, `<input>`, `<details>`, `<dialog>` and `popover` bring keyboard support and semantics for free.
- Animations stop when the user asks for reduced motion.

## Focus

Focus appears for keyboard users only (`:focus-visible`), and always in `--vc-focus`: claret (merlot 700) in the light theme, rose in the dark one, and on the band, a dark island, the dark theme's rose, so it reads on the merlot. Text inputs show it whenever they are focused, because typing needs to see where it goes.

```html
<button class="vc-button">Button</button>
<button type="button" class="vc-icon-button vc-icon-button--soft" aria-label="Settings"><span class="vc-icon vc-icon--settings" aria-hidden="true"></span></button>
<label class="vc-radio"><input type="radio" name="a11y-focus"> Radio</label>
<button type="button" class="vc-chip" aria-pressed="false">Chip</button>
```

Press `Tab` to move through the demo.

## Keyboard patterns

| Component | Keys | Provided by |
| --- | --- | --- |
| Button, link, chip, switch, checkbox | `Tab` to reach, `Enter` / `Space` to activate | Native element |
| Radio group, segmented control, rating | Arrow keys move and select within the group | Native radios |
| Slider | Arrow keys, `Page Up`/`Page Down`, `Home`/`End` | Native range input |
| Tabs | Arrow keys switch tabs, `Home`/`End` jump; `Tab` moves into the panel | `vici.js` |
| Accordion | `Enter` / `Space` on the summary | Native `<details>` |
| Menu | Arrow keys between items, `Esc` closes and returns focus | `popover` + `vici.js` |
| How it works guide | Focus starts on Next. Next and Back change chapter and move focus to the chapter's heading; the buttons in the list of chapters jump to a chapter; `Esc` closes and returns focus to the button that opened it | Native `<dialog>` + `vici.js` |
| Dialog, drawer | Focus moves inside, stays inside, `Esc` closes and returns focus | Native `<dialog>` |
| Tooltip | Appears on focus as well as hover, stays while the pointer is on it, `Esc` hides it | CSS + `vici.js` (top layer) |
| Carousel | Arrow keys on the focused track, buttons for previous/next and each slide | `vici.js` |
| Table sorting | `Enter` on a column's sort button; `aria-sort` announces the order | `vici.js` |
| Scrolling tables and charts | `Tab` reaches a wrapper that scrolls; arrow keys scroll it | `vici.js` (only while it overflows) |

## Semantics checklist

- Set `lang` on `<html>`: `en-GB` for British English, `de` for German. A part in another language, such as a German guide on an English page, gets its own `lang`.
- Keep one `<h1>` per page, with headings in order.
- Give icon-only buttons an `aria-label`, and mark decorative icons with `aria-hidden="true"`.
- Connect every form control to a visible `<label>`. Connect help and error text with `aria-describedby`, and mark errors with `aria-invalid="true"`.
- Group related radios and checkboxes in a `<fieldset>` with a `<legend>`.
- Use `role="switch"` on switch checkboxes so screen readers announce “on/off”.
- Give progress bars `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and a label.
- Announce toasts in a live region. `Vici.toast()` creates one with `aria-live="polite"` and uses `role="alert"` for errors.
- The How it works guide has no live region: moving focus to each chapter's heading makes screen readers read the chapter once. The current chapter in the list of chapters has `aria-current="step"`. See [the guide's behaviour](components-guide.md#behaviour).
- The byline is two links with full names: the person link reads “Victor Pflüger on LinkedIn”, and the globe is labelled “Victor Pflüger's website”. Both are 40 px targets.
- Charts need a text alternative: an `aria-label` that states the finding, plus the data as a table. Bars (`.vc-bars`) are rows of HTML, so a screen reader reads each label and value, and the claim states the point in words.

## Contrast themes and text size

- Windows contrast themes (forced colours) replace the palette with a few system colours and drop background colours. Vici repaints everything it draws with backgrounds in system colours, so every control stays visible and operable: icons, check marks, switches, ratings and focus rings, the band's marks and the page on show. The highlighter becomes the system's mark colour, so a marked figure stays marked.
- Sizes are in `rem`, so controls and labels grow with the reader's font size setting. Checkboxes, radios and switches grow with it, and long labels wrap without overlapping.
- Every page reflows at 320 px without horizontal scrolling. Wide tables and charts scroll inside their own frame.

## Colour is never the only signal

Status always combines colour with an icon and words. A pressed chip fills with ink *and* shows a check. A change pairs green or red with an arrow. Rating cells change from outline to filled, not only in colour. An exhibit's point is drawn in merlot and named in the claim.

## Testing

1. Navigate the page with the keyboard only. Can you reach, see and operate everything?
2. Zoom to 200 % and narrow the window to 320 px. Nothing should overlap or need horizontal scrolling, apart from wide tables.
3. Switch to the dark theme and turn on reduced motion.
4. Run an automated checker (axe, Lighthouse) and a screen reader (NVDA or VoiceOver) on the critical flows.
5. Run `npm run check` after changing tokens. It fails on contrast regressions.
