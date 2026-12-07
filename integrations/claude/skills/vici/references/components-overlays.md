<!-- Written by scripts/build.mjs from src/docs/pages/components/overlays.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/overlays.html -->

# Overlays

Everything that floats above the page is built on the platform: `<dialog>` for modal work, the Popover API for menus. Focus handling, the `Esc` key and the top layer come from the browser. `vici.js` only adds open and close triggers and positioning. Each overlay is square, with a hairline edge and the overlay shadow, over a backdrop that dims the page without blurring it.

On this page: [Dialog](#dialog) · [Drawer](#drawer) · [Live-run dialog](#live-run) · [Menu](#menu) · [Popover](#popover) · [Tooltip](#tooltip)

## Dialog

A modal dialog interrupts the flow for a decision or a short task. Open it with `data-vc-open="id"`, or with `dialog.showModal()` in your own script. Close it with any element that has `data-vc-close`, with `Esc`, or by clicking the backdrop.

```html
<button type="button" class="vc-button" data-vc-open="demo-dialog">Open dialog</button>
<button type="button" class="vc-button vc-button--outline" data-vc-open="demo-dialog-danger">Destructive confirmation</button>

<dialog class="vc-dialog" id="demo-dialog" aria-labelledby="demo-dialog-title">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="demo-dialog-title">Share report</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-dialog__body vc-stack">
    <p style="margin:0">People with the link can view the report and its sources.</p>
    <div class="vc-field">
      <label class="vc-label" for="share-email">Invite by email</label>
      <input class="vc-input" id="share-email" type="email" placeholder="name@company.com">
    </div>
    <label class="vc-switch"><input type="checkbox" role="switch" checked> Allow comments</label>
  </div>
  <footer class="vc-dialog__footer">
    <button type="button" class="vc-button vc-button--ghost" data-vc-close>Cancel</button>
    <button type="button" class="vc-button" data-vc-close="share">Share</button>
  </footer>
</dialog>

<dialog class="vc-dialog vc-dialog--sm" id="demo-dialog-danger" aria-labelledby="demo-danger-title" aria-describedby="demo-danger-text">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="demo-danger-title">Delete this agent?</h2>
  </header>
  <div class="vc-dialog__body"><p id="demo-danger-text" style="margin:0">Its run history and settings will be removed. This can't be undone.</p></div>
  <footer class="vc-dialog__footer">
    <button type="button" class="vc-button vc-button--ghost" data-vc-close autofocus>Keep agent</button>
    <button type="button" class="vc-button vc-button--danger" data-vc-close="delete">Delete agent</button>
  </footer>
</dialog>
```

Sizes: `--sm` (25rem), default (34rem), `--lg` (50rem). In destructive dialogs, put `autofocus` on the safe choice. Add `data-vc-dismissable="false"` to stop the backdrop from closing it.

A body that holds only text and scrolls, such as a method or a glossary, takes the keyboard's focus so the arrow keys can scroll it: Chromium makes such a box focusable. Its focus ring sits just inside its edge, where the dialog doesn't cut it off, and the guide's rail and chapters do the same. With reduced motion the dialog and its backdrop appear without moving. `scripts/check-dialog-render.mjs`, part of the render checks, opens a dialog with reduced motion and fails when anything moves, and Tabs into a scrolling body and fails when its ring doesn't show along its side.

## Drawer

A drawer is a dialog that slides in from the side. Use it for details and forms that need more room than a dialog but shouldn't leave the page.

```html
<button type="button" class="vc-button vc-button--secondary" data-vc-open="demo-drawer"><span class="vc-icon vc-icon--filter" aria-hidden="true"></span>Filters</button>
<dialog class="vc-dialog vc-dialog--drawer" id="demo-drawer" aria-labelledby="demo-drawer-title">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="demo-drawer-title">Filters</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close filters"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-dialog__body vc-stack">
    <fieldset class="vc-fieldset">
      <legend>Status</legend>
      <label class="vc-checkbox"><input type="checkbox" checked> Open</label>
      <label class="vc-checkbox"><input type="checkbox"> Closed</label>
    </fieldset>
    <div class="vc-field">
      <label class="vc-label" for="drawer-owner">Owner</label>
      <select class="vc-select" id="drawer-owner"><option>Anyone</option><option>Me</option><option>My team</option></select>
    </div>
  </div>
  <footer class="vc-dialog__footer">
    <button type="button" class="vc-button vc-button--ghost" data-vc-close>Reset</button>
    <button type="button" class="vc-button" data-vc-close>Apply</button>
  </footer>
</dialog>
```

<a id="live-run"></a>
## Live-run dialog

A prototype that can run live opens this dialog before the first request: the person hands over their own API key, chooses how thorough the run is and how much it may spend, promises to enter public information only and starts the run. Its parts come in this order, so a person who has met one live prototype finds their way in the next.

1. The key goes in a password field with a show button. The note under it says where the key stays (in this tab's memory, gone on close or reload) and links to where keys come from. A key the page already holds shows masked, such as `sk-ant-…9fQx`, with *Forget key* beside it.
2. The setting is a [segmented control](components-actions.md) with the cheaper default chosen.
3. Research and Advanced follow where a prototype has them. Research is a switch, off, with what it adds to the cost; Advanced is closed and holds the model and the effort.
4. The budget cap for this run is a [slider](components-forms.md) with its value in words beside it.
5. In the acknowledgement the person promises to enter public information only. It is unticked at every opening, and its label takes at least 40 px to hit.
6. The estimate gives cost and time with these settings and is announced as they change.
7. The start button sits in the footer, disabled until the key looks right and the box is ticked, with “You are interacting with an AI system” in the AI tag beside it.

Where the page finds what is usually private in what the person entered, such as an e-mail address or the word “confidential”, a warning lists it above the footer and asks them to remove it or confirm it is public. It warns; it does not block.

From 1280 × 720 to 1920 × 1080 every part shows without scrolling, the estimate too: up to 880 px of height the dialog takes up to 94 % of the window and its parts sit 8 px apart; above it a dialog's 85 % holds them. When a warning appears, the body scrolls and the footer stays, so the start button and the notice remain in view. `scripts/check-live-fit.mjs`, part of the render checks, opens the demo with no warning at 1280 × 720, 1366 × 768, 1440 × 900 and 1920 × 1080 and at every height from 720 to 1080 px, and fails when the body has to scroll.

```html
<button type="button" class="vc-button" data-vc-open="demo-live"><span class="vc-icon vc-icon--zap" aria-hidden="true"></span>Run it live</button>
<dialog class="vc-dialog vc-live" id="demo-live" aria-labelledby="demo-live-title">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="demo-live-title">Run it live</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-dialog__body vc-live__body" data-doc-live>
    <section class="vc-live__part vc-live__key">
      <label class="vc-label" for="demo-live-key">Your API key</label>
      <div class="vc-live__key-row">
        <input class="vc-input" id="demo-live-key" type="password" autocomplete="off" spellcheck="false" data-1p-ignore data-lpignore="true" placeholder="Any test value, never a real key" aria-describedby="demo-live-note">
        <button type="button" class="vc-icon-button" aria-controls="demo-live-key" aria-pressed="false" aria-label="Show key" data-doc-live-show><span class="vc-icon vc-icon--eye" aria-hidden="true"></span></button>
      </div>
      <p class="vc-help" id="demo-live-note">Needs a key from the Claude Console. It stays in this tab's memory and is gone when you close or reload it. <a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">Get a key</a></p>
      <p class="vc-live__current" hidden>Key in memory: <span class="vc-live__masked" data-doc-live-masked></span> <button type="button" class="vc-button vc-button--ghost vc-button--sm vc-live__forget" data-doc-live-forget>Forget key</button></p>
    </section>
    <fieldset class="vc-live__part vc-live__setting">
      <legend class="vc-label">Setting</legend>
      <div class="vc-segmented" role="radiogroup" aria-label="Setting">
        <label><input type="radio" name="demo-live-setting" value="fast"><span>Fast</span></label>
        <label><input type="radio" name="demo-live-setting" value="balanced" checked><span>Balanced</span></label>
        <label><input type="radio" name="demo-live-setting" value="thorough"><span>Thorough</span></label>
      </div>
      <p class="vc-help">Balanced suits most runs. Thorough uses a larger model and costs about twenty times as much.</p>
    </fieldset>
    <div class="vc-live__part vc-live__research">
      <label class="vc-switch"><input type="checkbox" role="switch"> Look up recent news first</label>
      <p class="vc-help">Adds about €0.05 for five searches. The models know the world up to their training cutoff.</p>
    </div>
    <details class="vc-live__part vc-live__advanced">
      <summary>Advanced</summary>
      <div>
        <div class="vc-field"><label class="vc-label" for="demo-live-model">Model</label><select class="vc-select" id="demo-live-model"><option>The setting's model</option><option>A larger model</option></select></div>
        <div class="vc-field"><label class="vc-label" for="demo-live-effort">Effort</label><select class="vc-select" id="demo-live-effort"><option>Low</option><option selected>Medium</option><option>High</option></select></div>
      </div>
    </details>
    <div class="vc-live__part vc-live__cap">
      <label class="vc-label" for="demo-live-cap">Budget cap for this run</label>
      <div class="vc-slider-field">
        <input class="vc-slider" id="demo-live-cap" type="range" min="0.05" max="3" step="0.05" value="0.5">
        <output for="demo-live-cap" data-vc-currency="EUR">€0.50</output>
      </div>
    </div>
    <label class="vc-checkbox vc-live__ack"><input type="checkbox" data-doc-live-ack> I will enter public information only: nothing confidential, personal or otherwise protected.</label>
    <div class="vc-alert vc-alert--warning vc-live__warning" role="alert">
      <span class="vc-icon vc-icon--warning" aria-hidden="true"></span>
      <div>Usually private, found in what you entered:<ul><li>an e-mail address in Weaknesses</li><li>the word “internal” in Threats</li></ul>Remove it, or start the run if it is public.</div>
    </div>
    <p class="vc-live__estimate" aria-live="polite">Estimate with these settings: about <strong>€0.01</strong> and <strong>one to two minutes</strong>.</p>
  </div>
  <footer class="vc-dialog__footer vc-live__footer">
    <span class="vc-tag vc-tag--feature"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>You are interacting with an AI system</span>
    <button type="button" class="vc-button vc-live__start" disabled data-doc-live-start>Start the live run</button>
  </footer>
</dialog>
```

Type any test value and tick the box, and the start button turns on; it starts nothing here. The value lives in a variable of this page's script, so a reload forgets it. Never type a real key into a demo.

Keep the key in one variable of one module, as [Nothing is kept](start-prototypes.md#nothing-kept) sets out, and check it with the provider's free call before the run, such as listing the models. The field sits in no `<form>`, carries `autocomplete="off"`, `spellcheck="false"`, `data-1p-ignore` and `data-lpignore="true"`, and the dialog refuses to work inside another page's frame. The start button stays disabled until the key looks right and the box is ticked, and the box is unticked every time the dialog opens. `liveDialogProblems(html)` from `scripts/lib/live.mjs` checks the parts, their order, the key field, the setting, the cap, the box, the estimate and the notice beside the start button, with a self-test of planted mistakes.

## Menu

A menu is a list of actions in a `popover`. The browser handles light dismiss (click outside, `Esc`) and the top layer. `vici.js` places it under its trigger, moves focus into it, adds arrow-key navigation and returns focus when it closes.

```html
<button type="button" class="vc-button vc-button--outline" popovertarget="demo-menu" aria-haspopup="menu">
  Actions <span class="vc-icon vc-icon--chevron-down" aria-hidden="true"></span>
</button>
<div class="vc-menu" id="demo-menu" popover role="menu" aria-label="Report actions">
  <p class="vc-menu__label" role="presentation">Report</p>
  <button type="button" class="vc-menu__item" role="menuitem"><span class="vc-icon vc-icon--edit" aria-hidden="true"></span>Rename <kbd>F2</kbd></button>
  <button type="button" class="vc-menu__item" role="menuitem"><span class="vc-icon vc-icon--copy" aria-hidden="true"></span>Duplicate</button>
  <button type="button" class="vc-menu__item" role="menuitem"><span class="vc-icon vc-icon--download" aria-hidden="true"></span>Export as CSV</button>
  <hr class="vc-menu__divider">
  <button type="button" class="vc-menu__item vc-menu__item--danger" role="menuitem"><span class="vc-icon vc-icon--trash" aria-hidden="true"></span>Delete</button>
</div>

<button type="button" class="vc-icon-button vc-icon-button--soft" popovertarget="demo-sort" aria-haspopup="menu" aria-label="Sort by"><span class="vc-icon vc-icon--sort" aria-hidden="true"></span></button>
<div class="vc-menu" id="demo-sort" popover role="menu" aria-label="Sort by">
  <button type="button" class="vc-menu__item" role="menuitemradio" aria-checked="true">Newest first</button>
  <button type="button" class="vc-menu__item" role="menuitemradio" aria-checked="false">Highest impact</button>
  <button type="button" class="vc-menu__item" role="menuitemradio" aria-checked="false">Alphabetical</button>
</div>
```

The chosen item in a radio menu carries a tick, as a checked option does everywhere in Vici.

## Popover

For richer, non-modal content such as a definition, a short form or a preview, use `.vc-popover` with the same mechanics.

```html
<button type="button" class="vc-button vc-button--ghost" popovertarget="demo-popover"><span class="vc-icon vc-icon--help" aria-hidden="true"></span>What is a cluster?</button>
<div class="vc-popover" id="demo-popover" popover>
  <p style="margin:0 0 var(--vc-space-2);font-weight:600">Cluster</p>
  <p style="margin:0;color:var(--vc-text-muted)">Duties that ask the same addressees for overlapping items. Duty Radar compares duties only with the same addressee and the same population.</p>
</div>
```

## Tooltip

A tooltip names a control or adds a short hint. It appears on hover and on keyboard focus, and hides with `Esc`. When it is the only name of an icon button, connect it with `aria-labelledby`. When it adds information, use `aria-describedby`. Never put essential or interactive content in a tooltip: a projector and a touch screen show no hover, so what a tooltip says also stands on the screen or in the control's name. A tooltip hangs on a control or on an element that takes the focus, so a keyboard brings it up as well as a pointer; `writingProblems(html)` reports one on anything else. What the story needs, such as what a level or a critical block means, stands in a key on the screen at the story's size, and the make-up of a figure opens by click and `Enter`, as [A count that opens what it counts](components-data.md#count) shows.

```html
<span class="vc-tooltip-anchor">
  <button type="button" class="vc-icon-button" aria-labelledby="tip-copy"><span class="vc-icon vc-icon--link" aria-hidden="true"></span></button>
  <span class="vc-tooltip" role="tooltip" id="tip-copy">Copy link</span>
</span>
<span class="vc-tooltip-anchor">
  <button type="button" class="vc-icon-button vc-icon-button--soft" aria-label="Download" aria-describedby="tip-dl"><span class="vc-icon vc-icon--download" aria-hidden="true"></span></button>
  <span class="vc-tooltip vc-tooltip--bottom" role="tooltip" id="tip-dl">Download CSV (2.4&nbsp;MB)</span>
</span>
```
