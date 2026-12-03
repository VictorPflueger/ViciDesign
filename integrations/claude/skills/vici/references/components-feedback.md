<!-- Written by scripts/build.mjs from src/docs/pages/components/feedback.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/feedback.html -->

# Feedback

The parts that say what is happening: messages about the system, the progress of work in flight, and what to do while there is nothing to show. Each carries its meaning in an icon and words as well as a colour.

On this page: [Alert](#alert) · [Callout](#callout) · [Toast](#toast) · [Progress bar](#progress-bar) · [Spinner](#spinner) · [Skeleton](#skeleton) · [Empty state](#empty-state)

## Alert

A message about what is on the screen, in a box ruled in its status colour with no ground of its own. It always has an icon and a title, so its meaning never rests on colour. Use `role="status"` for information and `role="alert"` only for an error that needs attention now. `--feature` is for what an AI wrote, and keeps the info colour beside its sparkle.

```html
<div class="vc-alert" role="status">
  <span class="vc-icon vc-icon--info" aria-hidden="true"></span>
  <div class="vc-alert__body"><p class="vc-alert__title">A replay</p><p>The agent's run is replayed from release 1.0.0; no model is called.</p></div>
</div>
<div class="vc-alert vc-alert--success" role="status">
  <span class="vc-icon vc-icon--success" aria-hidden="true"></span>
  <div class="vc-alert__body"><p class="vc-alert__title">Decision saved</p><p>The merger goes into the dossier with your reason.</p></div>
  <button type="button" class="vc-icon-button" data-vc-dismiss aria-label="Dismiss"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
</div>
<div class="vc-alert vc-alert--warning" role="status">
  <span class="vc-icon vc-icon--warning" aria-hidden="true"></span>
  <div class="vc-alert__body"><p class="vc-alert__title">An assumption</p><p>The law doesn't say how many businesses file both reports; the figures assume all 22,217 do.</p>
    <div class="vc-alert__actions"><button type="button" class="vc-button vc-button--sm vc-button--outline">Where the figures come from</button></div></div>
</div>
<div class="vc-alert vc-alert--danger" role="alert">
  <span class="vc-icon vc-icon--error" aria-hidden="true"></span>
  <div class="vc-alert__body"><p class="vc-alert__title">The file was refused</p><p>It is larger than 20&nbsp;MB. <a href="#alert">Choose a smaller file</a> or split it.</p></div>
</div>
<div class="vc-alert vc-alert--feature" role="status">
  <span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>
  <div class="vc-alert__body"><p class="vc-alert__title">Written with AI</p><p>The agent wrote this summary from the law texts. Check its sources before you share it.</p></div>
</div>
```

### Banner

A full-width alert at the top of a page, for a message about the whole visit.

```html
<div class="vc-alert vc-alert--banner vc-alert--warning" role="status">
  <span class="vc-icon vc-icon--clock" aria-hidden="true"></span>
  <div class="vc-alert__body"><p><strong>A simulation.</strong> Nothing you decide here is sent anywhere.</p></div>
  <button type="button" class="vc-icon-button" data-vc-dismiss aria-label="Dismiss"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
</div>
```

## Callout

An editorial note inside content, such as a tip or a caution: the tone's rule across the top, its icon in the same colour, the title in the serif, and a hairline under it all. It paints no ground, so its words keep the page's contrast in both themes. It is no system message; for those use an alert.

```html
<div class="vc-callout">
  <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--square"></span></span>
  <div class="vc-callout__body"><p class="vc-callout__title">Important</p><p>Merlot is the band and the ink, never a fill for status.</p></div>
</div>
<div class="vc-callout vc-callout--tip">
  <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--check"></span></span>
  <div class="vc-callout__body"><p class="vc-callout__title">Tip</p><p>Use <code>.vc-tabular</code> on any number that updates live.</p></div>
</div>
<div class="vc-callout vc-callout--note">
  <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--info"></span></span>
  <div class="vc-callout__body"><p class="vc-callout__title">Note</p><p>Popover menus need a browser from 2024 or later.</p></div>
</div>
<div class="vc-callout vc-callout--caution">
  <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--warning"></span></span>
  <div class="vc-callout__body"><p class="vc-callout__title">Caution</p><p>Changing a token changes every component that uses it.</p></div>
</div>
<div class="vc-callout vc-callout--ai">
  <span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--sparkle"></span></span>
  <div class="vc-callout__body"><p class="vc-callout__title">AI</p><p>The sparkle and the words mark what a model wrote, so a reader can tell it from a note.</p></div>
</div>
```

## Toast

Toasts confirm that something happened, then disappear on their own: five seconds by default, and two seconds after the pointer and the focus have both left them. They are announced politely through a live region. Errors use `role="alert"`. While a modal dialog is open, toasts appear inside it, so they stay readable and clickable. Never put the only copy of important information in a toast.

```html
<button type="button" class="vc-button vc-button--secondary" onclick="Vici.toast({ title: 'Report saved', message: 'Find it under Reports › Drafts.', tone: 'success' })">Success toast</button>
<button type="button" class="vc-button vc-button--secondary" onclick="Vici.toast({ title: 'Export failed', message: 'The file is larger than 20 MB.', tone: 'danger' })">Error toast</button>
<button type="button" class="vc-button vc-button--secondary" onclick="Vici.toast({ title: 'Summary ready', message: 'Written from the law texts.', tone: 'feature' })">AI toast</button>
<button type="button" class="vc-button vc-button--ghost" onclick="Vici.toast('Copied to clipboard')">Plain toast</button>
```

```js
Vici.toast('Copied to clipboard');
Vici.toast({ title: 'Report saved', message: 'Find it under Reports › Drafts.', tone: 'success', duration: 5000 });
// tones: info · success · warning · danger · feature — duration: 0 keeps it until closed
// Vici.toast() returns the toast element, or null when there is no title and no message

Vici.copy('#250010', button).then((ok) => { /* true or false */ });
// copies text; a given button gets data-vc-copied and fires a "vc:copy" event with { text, ok }
```

### Toast markup

Rendering toasts yourself, from a server or a framework? Put the same markup into one toast region near the end of `<body>`. The region stacks toasts in the bottom corner, and the close button works through `data-vc-dismiss`.

```html
<div class="vc-toast-region" aria-live="polite">…toasts…</div>
```

```html
<div class="vc-toast vc-toast--success" role="status">
  <span class="vc-icon vc-icon--success" aria-hidden="true"></span>
  <div class="vc-toast__body">
    <p class="vc-toast__title">Report saved</p>
    <p>Find it under Reports › Drafts.</p>
  </div>
  <button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Dismiss notification" data-vc-dismiss><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
</div>
<div class="vc-toast vc-toast--danger" role="alert">
  <span class="vc-icon vc-icon--error" aria-hidden="true"></span>
  <div class="vc-toast__body">
    <p class="vc-toast__title">Export failed</p>
    <p>The file is larger than 20 MB.</p>
  </div>
  <button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Dismiss notification" data-vc-dismiss><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
</div>
```

## Progress bar

A square track filled up to its value: `--value` from 0 to 100, with the matching ARIA values. `--indeterminate` is for work of unknown length; under reduced motion it shows stripes instead of a moving bar.

```html
<div class="vc-progress-field">
  <span id="pb-1">Reading the laws</span><span class="vc-progress-field__value">21 of 31</span>
  <div class="vc-progress" role="progressbar" aria-labelledby="pb-1" aria-valuenow="21" aria-valuemin="0" aria-valuemax="31" style="--value: 67.7"><span class="vc-progress__bar"></span></div>
</div>
<div class="vc-progress vc-progress--sm vc-progress--success" role="progressbar" aria-label="Gates met" aria-valuenow="31" aria-valuemin="0" aria-valuemax="53" style="--value: 58.5"><span class="vc-progress__bar"></span></div>
<div class="vc-progress vc-progress--warning" role="progressbar" aria-label="Upload limit used" aria-valuenow="78" aria-valuemin="0" aria-valuemax="100" style="--value: 78"><span class="vc-progress__bar"></span></div>
<div class="vc-progress vc-progress--lg vc-progress--danger" role="progressbar" aria-label="Files refused" aria-valuenow="35" aria-valuemin="0" aria-valuemax="100" style="--value: 35"><span class="vc-progress__bar"></span></div>
<div class="vc-progress vc-progress--indeterminate" role="progressbar" aria-label="Reading the laws"><span class="vc-progress__bar"></span></div>
```

## Spinner

A ring with a turning arc, one of the round parts Vici keeps (see [Form](guidelines-form.md#what-may-be-round)); under reduced motion it turns in 2.4 s. Give a spinner that stands alone `role="status"` and a name. Inside a button, hide it and change the button's words instead.

```html
<span class="vc-spinner vc-spinner--sm" role="status" aria-label="Loading"></span>
<span class="vc-spinner" role="status" aria-label="Loading"></span>
<span class="vc-spinner vc-spinner--lg" role="status" aria-label="Loading"></span>
<span class="vc-spinner vc-spinner--xl" role="status" aria-label="Loading"></span>
<button type="button" class="vc-button" aria-busy="true"><span class="vc-spinner" aria-hidden="true"></span>Reading…</button>
```

## Skeleton

Flat grey blocks in the shape of what is loading, pulsing slowly; `--title` and `--block` stand in for a heading and an image.

```html
<div class="vc-card" style="max-width:24rem">
  <div class="vc-card__body">
    <div class="vc-cluster"><span class="vc-skeleton" style="width:2.5rem;height:2.5rem"></span><div style="flex:1" class="vc-skeleton-lines"><span class="vc-skeleton"></span><span class="vc-skeleton"></span></div></div>
    <span class="vc-skeleton vc-skeleton--block" style="margin-top:var(--vc-space-3)"></span>
    <div class="vc-skeleton-lines"><span class="vc-skeleton vc-skeleton--title"></span><span class="vc-skeleton"></span><span class="vc-skeleton"></span></div>
  </div>
</div>
```

## Empty state

When there is nothing to show, say why and offer the next step. The art is one ruled square with the icon of what is missing.

```html
<div class="vc-empty">
  <div class="vc-empty__art" aria-hidden="true"><span class="vc-icon vc-icon--search"></span></div>
  <p class="vc-empty__title">No duties match</p>
  <p class="vc-empty__text">None of the 745 duties has these words. Try fewer words, or show all of them.</p>
  <div class="vc-cluster"><button type="button" class="vc-button">Show all duties</button><button type="button" class="vc-button vc-button--ghost">Clear the search</button></div>
</div>
```
