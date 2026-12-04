<!-- Written by scripts/build.mjs from src/docs/pages/components/forms.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/components/forms.html -->

# Forms

Form controls are native elements in Vici's square skin, so validation, autofill, the keyboard and a phone's keyboards work as they always do. Only the radio's dot and the switch's knob are round, because their shape is their meaning.

On this page: [Field](#field) · [Text input](#text-input) · [Textarea](#textarea) · [Select](#select) · [Combobox](#combobox) · [Checkbox](#checkbox) · [Radio](#radio) · [Switch](#switch) · [Slider](#slider) · [Chip](#chip) · [Rating](#rating) · [Drop zone](#drop-zone) · [Putting it together](#putting-it-together)

## Field

A field stacks a label, the control, and optional help or error text. Connect the help text with `aria-describedby`.

```html
<div class="vc-field">
  <label class="vc-label" for="f-email">Work email <span class="vc-label__required" aria-hidden="true">*</span></label>
  <input class="vc-input" id="f-email" type="email" placeholder="name@company.com" required aria-describedby="f-email-help" autocomplete="email">
  <p class="vc-help" id="f-email-help">We only use it to send the report.</p>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-budget">Budget <span class="vc-label__hint">optional</span></label>
  <div class="vc-input-group">
    <span class="vc-input-group__addon">€</span>
    <input class="vc-input" id="f-budget" type="number" inputmode="decimal" value="12500">
  </div>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-key">Project key</label>
  <input class="vc-input" id="f-key" value="vc 12" aria-invalid="true" aria-describedby="f-key-error">
  <p class="vc-help vc-help--error" id="f-key-error"><span class="vc-icon vc-icon--error" aria-hidden="true"></span>Use letters and digits only, without spaces.</p>
</div>
```

## Text input

Sizes `--sm` (32 px), default (40 px) and `--lg` (48 px). A field is square with a hairline border; an error draws a full 2 px border in the danger colour and says what to do in words under it.

```html
<div class="vc-field">
  <label class="vc-label" for="f-search">Search</label>
  <div class="vc-input-group">
    <span class="vc-icon vc-icon--search" aria-hidden="true"></span>
    <input class="vc-input" id="f-search" type="search" placeholder="Suppliers, contracts, people…">
  </div>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-api">API key</label>
  <div class="vc-input-group">
    <input class="vc-input" id="f-api" type="password" value="sk-test-123456">
    <button type="button" class="vc-icon-button" aria-label="Show key" onclick="var i=this.previousElementSibling;i.type=i.type==='password'?'text':'password';this.setAttribute('aria-pressed',i.type==='text')" aria-pressed="false"><span class="vc-icon vc-icon--eye" aria-hidden="true"></span></button>
  </div>
</div>
<div class="vc-cluster">
  <input class="vc-input vc-input--sm" aria-label="Small input" placeholder="Small" style="max-width:10rem">
  <input class="vc-input" aria-label="Medium input" placeholder="Medium" style="max-width:10rem">
  <input class="vc-input vc-input--lg" aria-label="Large input" placeholder="Large" style="max-width:10rem">
</div>
<div class="vc-field">
  <label class="vc-label" for="f-disabled">Disabled</label>
  <input class="vc-input" id="f-disabled" value="Read the docs first" disabled>
</div>
```

### Date, number and file

```html
<div class="vc-grid vc-grid--2" style="--vc-grid-gap: var(--vc-space-4)">
  <div class="vc-field">
    <label class="vc-label" for="f-date">Start date</label>
    <input class="vc-input" id="f-date" type="date" value="2026-11-02">
  </div>
  <div class="vc-field">
    <label class="vc-label" for="f-qty">Quantity</label>
    <input class="vc-input" id="f-qty" type="number" min="0" value="48">
  </div>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-file">Upload data</label>
  <input class="vc-input" id="f-file" type="file" accept=".csv,.xlsx">
  <p class="vc-help">CSV or Excel, up to 20&nbsp;MB.</p>
</div>
```

## Textarea

```html
<div class="vc-field">
  <label class="vc-label" for="f-prompt">Prompt</label>
  <textarea class="vc-textarea" id="f-prompt" rows="4" placeholder="Describe what the agent should do…"></textarea>
  <p class="vc-help">Plain language works best. Mention data sources by name.</p>
</div>
```

## Select

A native `<select>` with a Vici chevron. Use it for six or more options. For fewer, radios or a segmented control show all choices at once.

```html
<div class="vc-field">
  <label class="vc-label" for="f-region">Region</label>
  <select class="vc-select" id="f-region">
    <option>DACH</option>
    <option selected>Nordics</option>
    <option>Benelux</option>
    <option>Southern Europe</option>
    <option>Central &amp; Eastern Europe</option>
    <option>United Kingdom &amp; Ireland</option>
  </select>
</div>
```

## Combobox

For “type or choose”, combine a text input with a native `<datalist>`. The browser handles filtering and keyboard selection.

```html
<div class="vc-field">
  <label class="vc-label" for="f-model">Model</label>
  <input class="vc-input" id="f-model" list="f-model-list" placeholder="Start typing…">
  <datalist id="f-model-list">
    <option value="Forecasting: gradient boosting"></option>
    <option value="Forecasting: temporal fusion transformer"></option>
    <option value="Classification: logistic regression"></option>
    <option value="Retrieval: hybrid search"></option>
  </datalist>
</div>
```

## Checkbox

A square box that shows a tick when checked. Group checkboxes in a `<fieldset>` with a `<legend>`, and add `data-vc-indeterminate` for a parent whose children are mixed.

```html
<fieldset class="vc-fieldset">
  <legend>Data sources</legend>
  <label class="vc-checkbox"><input type="checkbox" data-vc-indeterminate> All sources</label>
  <label class="vc-checkbox"><input type="checkbox" checked> ERP purchase orders</label>
  <label class="vc-checkbox"><input type="checkbox"> Supplier contracts (PDF)</label>
  <label class="vc-checkbox"><input type="checkbox" disabled> Market data (licence needed)</label>
</fieldset>
```

## Radio

A round ring with an ink dot when chosen, one of the few round parts in Vici (see [Form](guidelines-form.md#what-may-be-round)). It is the native input, so the arrow keys move the choice; the focus ring sits outside it.

```html
<fieldset class="vc-fieldset">
  <legend>Forecast horizon</legend>
  <label class="vc-radio"><input type="radio" name="horizon"> 4 weeks</label>
  <label class="vc-radio"><input type="radio" name="horizon" checked> 12 weeks</label>
  <label class="vc-radio"><input type="radio" name="horizon"> 52 weeks</label>
  <label class="vc-radio"><input type="radio" name="horizon" disabled> Custom (coming soon)</label>
</fieldset>
<fieldset class="vc-fieldset vc-fieldset--inline">
  <legend>Inline group</legend>
  <label class="vc-radio"><input type="radio" name="inline-r" checked> Yes</label>
  <label class="vc-radio"><input type="radio" name="inline-r"> No</label>
</fieldset>
```

## Switch

A square track whose round knob moves to the far side when on, and the track fills with ink. Use a switch for a setting that applies at once, and a checkbox when the change waits for the form to be sent. Add `role="switch"`.

```html
<div class="vc-stack vc-stack--sm">
  <label class="vc-switch"><input type="checkbox" role="switch" checked> Email digest</label>
  <label class="vc-switch"><input type="checkbox" role="switch"> Show AI suggestions</label>
  <label class="vc-switch"><input type="checkbox" role="switch" disabled> Beta features</label>
</div>
```

## Slider

A native range input with a square fader on an ink fill. `vici.js` fills the track up to the fader and updates a connected `<output>`. An output with `data-vc-currency="EUR"` shows the value as money in the language of the page around it, such as “€0.50” or “0,50 €”.

```html
<div class="vc-field">
  <label class="vc-label" for="f-conf">Confidence threshold</label>
  <div class="vc-slider-field">
    <input class="vc-slider" id="f-conf" type="range" min="0" max="100" value="72">
    <output for="f-conf">72</output>
  </div>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-temp">Temperature</label>
  <div class="vc-slider-field">
    <input class="vc-slider" id="f-temp" type="range" min="0" max="2" step="0.1" value="0.7">
    <output for="f-temp">0.7</output>
  </div>
</div>
<div class="vc-field">
  <label class="vc-label" for="f-cap">Budget cap</label>
  <div class="vc-slider-field">
    <input class="vc-slider" id="f-cap" type="range" min="0.05" max="3" step="0.05" value="0.5">
    <output for="f-cap" data-vc-currency="EUR">€0.50</output>
  </div>
</div>
```

## Chip

Chips are filters a person turns on and off: outlined tokens that fill with ink and show a tick when pressed, so the state never rests on colour. Use toggle buttons with `aria-pressed` and a `.vc-chip__check` icon, or checkboxes inside a label, where the checkbox itself becomes the tick.

```html
<div class="vc-chip-group" role="group" aria-label="Filter by status">
  <button type="button" class="vc-chip" aria-pressed="true"><span class="vc-icon vc-icon--check vc-chip__check" aria-hidden="true"></span>Open</button>
  <button type="button" class="vc-chip" aria-pressed="false"><span class="vc-icon vc-icon--check vc-chip__check" aria-hidden="true"></span>In review</button>
  <button type="button" class="vc-chip" aria-pressed="false"><span class="vc-icon vc-icon--check vc-chip__check" aria-hidden="true"></span>Approved</button>
  <button type="button" class="vc-chip" aria-pressed="false" disabled><span class="vc-icon vc-icon--check vc-chip__check" aria-hidden="true"></span>Archived</button>
</div>
```

```html
<fieldset class="vc-chip-group">
  <legend class="vc-visually-hidden">Topics</legend>
  <label class="vc-chip"><input type="checkbox" checked>Forecasting</label>
  <label class="vc-chip"><input type="checkbox">Reporting</label>
  <label class="vc-chip"><input type="checkbox" checked>Automation</label>
  <label class="vc-chip vc-chip--sm"><input type="checkbox">Small chip</label>
</fieldset>
```

For chips that only display information, use a [tag](components-content.md#tag) instead.

## Rating

Five outlined squares, filled up to the chosen value. It is a group of native radios, so the arrow keys work, and hovering previews a value.

```html
<fieldset class="vc-rating">
  <legend class="vc-visually-hidden">How useful was this answer?</legend>
  <input type="radio" id="rate-1" name="rating" value="1"><label for="rate-1"><span class="vc-visually-hidden">1 of 5</span></label>
  <input type="radio" id="rate-2" name="rating" value="2"><label for="rate-2"><span class="vc-visually-hidden">2 of 5</span></label>
  <input type="radio" id="rate-3" name="rating" value="3"><label for="rate-3"><span class="vc-visually-hidden">3 of 5</span></label>
  <input type="radio" id="rate-4" name="rating" value="4" checked><label for="rate-4"><span class="vc-visually-hidden">4 of 5</span></label>
  <input type="radio" id="rate-5" name="rating" value="5"><label for="rate-5"><span class="vc-visually-hidden">5 of 5</span></label>
</fieldset>
<span class="vc-rating vc-rating--readonly vc-rating--sm" role="img" aria-label="Rated 3 out of 5">
  <span class="vc-rating__cell vc-rating__cell--on"></span><span class="vc-rating__cell vc-rating__cell--on"></span><span class="vc-rating__cell vc-rating__cell--on"></span><span class="vc-rating__cell"></span><span class="vc-rating__cell"></span>
</span>
```

## Drop zone

Where people drop files or choose them. The zone is the `<label>` of a real file input, which stays in the tab order but out of sight, so a click, the keyboard and a screen reader all open the browser's file dialog. `accept` names the kinds of file it takes, and the notice under it says what may be uploaded. While files are dragged over it, the edge turns solid and the zone takes the soft accent.

vici.js sends dropped and chosen files to the page as one cancelable `vc:files` event on the zone, with `detail.files`, and clears the input so the same file can come again. A page that checks files itself calls `preventDefault()` and lists them; otherwise Vici lists each file's name and size with a remove button (`data-vc-dropzone-remove="Entfernen: {name}"` changes the wording). While a zone is on the page, a file dropped beside it is caught instead of being opened by the browser, which would leave the page and lose its work.

Each file is a row with its name, its kind and size, any tags and a remove button that names the file. A refused file says why in words, with `data-state="refused"` and a `.vc-dropzone__error`; `data-state="warning"` does the same for a file that may go ahead.

```html
<div class="vc-dropzone" data-vc-dropzone>
  <input class="vc-dropzone__input" id="dz-files" type="file" multiple accept=".pdf,.md,.txt,.csv,.json">
  <label class="vc-dropzone__target" for="dz-files">
    <span class="vc-icon vc-icon--upload" aria-hidden="true"></span>
    <span class="vc-dropzone__title">Drop files here or <span class="vc-dropzone__browse">choose files</span></span>
    <span class="vc-dropzone__hint">PDF, Markdown, text, CSV or a challenger's JSON report. Five files and 20 MB at most.</span>
  </label>
  <p class="vc-dropzone__notice"><span class="vc-icon vc-icon--shield" aria-hidden="true"></span>Public information only: never upload confidential, personal or otherwise protected data.</p>
  <ul class="vc-dropzone__files" aria-live="polite" aria-label="Files">
    <li class="vc-dropzone__file">
      <span class="vc-icon vc-icon--memo" aria-hidden="true"></span>
      <span class="vc-dropzone__body"><span class="vc-dropzone__name">annual-report-2025.pdf</span><span class="vc-dropzone__meta">PDF · 104 KB · 5 pages</span></span>
      <button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Remove annual-report-2025.pdf" onclick="this.closest('li').remove()"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
    </li>
    <li class="vc-dropzone__file" data-state="warning">
      <span class="vc-icon vc-icon--layers" aria-hidden="true"></span>
      <span class="vc-dropzone__body"><span class="vc-dropzone__name">swot-report.json</span><span class="vc-dropzone__meta">Challenger's report · 11 KB <span class="vc-tag vc-tag--sm vc-tag--warning">Stand-in</span></span><span class="vc-dropzone__error"><span class="vc-icon vc-icon--warning" aria-hidden="true"></span>Written for a scenario until the challenger exports its own.</span></span>
      <button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Remove swot-report.json" onclick="this.closest('li').remove()"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
    </li>
    <li class="vc-dropzone__file" data-state="refused">
      <span class="vc-icon vc-icon--memo" aria-hidden="true"></span>
      <span class="vc-dropzone__body"><span class="vc-dropzone__name">strategy.docx</span><span class="vc-dropzone__meta">Word · 48 KB</span><span class="vc-dropzone__error"><span class="vc-icon vc-icon--error" aria-hidden="true"></span>Save it as PDF first. This page reads PDF, Markdown, text and CSV.</span></span>
      <button type="button" class="vc-icon-button vc-icon-button--sm" aria-label="Remove strategy.docx" onclick="this.closest('li').remove()"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
    </li>
  </ul>
</div>
```

```
zone.addEventListener('vc:files', (e) => {
  e.preventDefault(); // this page checks and lists the files itself
  for (const file of e.detail.files) addFile(file);
});
```

## Putting it together

```html
<form class="vc-card" style="max-width:34rem" onsubmit="event.preventDefault(); window.Vici && Vici.toast({title: 'Request sent', message: 'You will get the report by email.', tone: 'success'})">
  <div class="vc-card__header"><h3 class="vc-card__title" style="font-size:var(--vc-font-size-lg)">Request a report</h3><span class="vc-tag vc-tag--feature vc-tag--sm"><span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>AI-assisted</span></div>
  <div class="vc-card__body vc-stack">
    <div class="vc-field">
      <label class="vc-label" for="r-name">Name</label>
      <input class="vc-input" id="r-name" autocomplete="name" required>
    </div>
    <div class="vc-field">
      <label class="vc-label" for="r-scope">Scope</label>
      <select class="vc-select" id="r-scope"><option>Spend analysis</option><option>Supplier risk</option><option>Contract compliance</option></select>
    </div>
    <label class="vc-switch"><input type="checkbox" role="switch" checked> Include an executive summary</label>
  </div>
  <div class="vc-card__footer" style="justify-content:flex-end">
    <button type="reset" class="vc-button vc-button--ghost">Reset</button>
    <button type="submit" class="vc-button">Send request</button>
  </div>
</form>
```
