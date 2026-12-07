// Usage notes for every token of the Vici design system artifact, written from DESIGN.md, the docs and the
// selectors in dist/vici.css that read each token. `grounds` names the grounds a text or mark colour is
// measured on; the build appends the weakest contrast it finds there in both themes.

export const RAMPS = {
  merlot: "Vertex's merlot ramp: the ink and the band (950), the point (800), links (700), the marker (500) and the highlighter (200)",
  red: 'The danger ramp: errors, destructive actions and negative trends',
  amber: 'The warning ramp: attention and pending states; data series 3 and the rating',
  green: 'The success ramp: positive and done; data series 4',
  blue: 'The information ramp: notes, the AI notice and the AI callout; data series 2 and the diverging palette',
  neutral: 'The merlot-tinted greys: white paper (0), rules, muted text and the grey of the data',
  night: "The dark theme's grounds: night 1 is the dark paper, night 2 the band's merlot",
};

export const NIGHT_EXTRA = {
  'night-highlight': "The dark theme's highlighter and selected row",
  'night-info': "The dark theme's information ground",
  'night-success': "The dark theme's success ground",
  'night-warning': "The dark theme's warning ground",
  'night-danger': "The dark theme's danger ground",
};

/** Semantic colours: name (without --vc-) → note, and the grounds a foreground is read on. */
export const SEMANTIC = {
  bg: { note: 'The page: white paper by day, merlot-black paper (night 1) at night. Every surface starts on it.' },
  'bg-subtle': { note: "Blush paper: the decision bar's ground, hover fills and card media. At night it is the band's merlot." },
  'bg-sunken': { note: 'Sunken paper: code blocks, inline code and the skeleton.' },
  surface: { note: 'Paper for cards and panels, the same white as the page: a card is a 1 px `vc-border` round it, never a shadow.' },
  'surface-raised': { note: 'What floats above the page: dialogs, menus, popovers and toasts, lifted by `vc-shadow-lg` or `vc-shadow-xl`, never by a tint.' },
  'surface-hover': { note: 'The hover fill of rows, list items and quiet buttons.' },
  'surface-pressed': { note: 'The pressed fill of secondary, outline, ghost and icon buttons, and of a drop zone while files are dragged over it.' },
  'surface-selected': { note: "A selected table row (`aria-selected`), in the highlighter's rose." },
  'surface-inverse': { note: "The opposite theme's surface: the tooltip, ink with paper words." },
  scrim: { note: "The colour a dialog's backdrop dims the page with, at 55 %; it never blurs." },
  text: { note: 'All body text and headings: merlot ink by day, paper-white at night.', grounds: ['bg', 'bg-subtle', 'bg-sunken', 'surface-raised', 'highlight', 'surface-selected'], min: 4.5 },
  'text-muted': { note: "Ledes, key-figure labels, table header words, the decision bar's ask and a dialog's body text.", grounds: ['bg', 'bg-subtle', 'surface-raised'], min: 4.5 },
  'text-subtle': { note: 'Source lines, placeholders, axis numbers and bar notes.', grounds: ['bg', 'bg-subtle', 'surface-raised'], min: 4.5 },
  'text-disabled': { note: 'The words of a disabled control: a disabled select, switch or drop zone. Faded on purpose, so never for words a person must read.', grounds: ['bg'], min: 0 },
  'text-inverse': { note: 'Words on `vc-surface-inverse`: the tooltip.', grounds: ['surface-inverse'], min: 4.5 },
  'text-link': { note: 'Links: claret with a 1 px underline at 45 % of the colour, 2 px and full colour on hover.', grounds: ['bg', 'bg-subtle', 'surface-raised'], min: 4.5 },
  'text-link-hover': { note: 'A link under the pointer: full ink.', grounds: ['bg', 'bg-subtle'], min: 4.5 },
  'border-subtle': { note: 'Hairlines: table rows, card headers and footers, the dividers between key figures, the guide’s rail rows.' },
  border: { note: 'Rules: the edges of cards, dialogs, accordions and code blocks, a callout’s hairline, `<hr>`.' },
  'border-strong': { note: "Strong rules that mark a control's edge: inputs, chips and outline buttons.", grounds: ['bg', 'surface-raised'], min: 3 },
  accent: { note: 'The primary action: ink fill by day, paper fill at night (the primary inverts). A screen has one filled button, in the decision bar.' },
  'accent-hover': { note: 'The primary button under the pointer: deep merlot by day, pale rose at night.' },
  'accent-pressed': { note: 'The primary button while pressed, and a pressed toggle’s fill.' },
  'on-accent': { note: 'Words and icons on `vc-accent`.', grounds: ['accent', 'accent-hover', 'accent-pressed'], min: 4.5 },
  'accent-text': { note: 'Ink in the accent for small parts: the spinner’s arc, `.vc-text-accent`, the risk matrix’s and live dialog’s summaries under the pointer.', grounds: ['bg', 'surface-raised'], min: 4.5 },
  focus: { note: 'The focus outline: 2 px, offset 2 px, on every control in both themes.', grounds: ['bg', 'bg-subtle', 'surface-raised'], min: 3 },
  'shadow-color': { note: 'The colour the build mixes `vc-shadow-lg` and `vc-shadow-xl` from: merlot by day, night 0 at night.' },
  band: { note: 'The 60 px band at the top of a prototype screen and a docs page: merlot in both themes. The build makes it a dark island, so controls on it read as on night paper.' },
  'band-hover': { note: "A section link on the band under the pointer." },
  'on-band': { note: "The band's current step or section and its brand, in full.", grounds: ['band', 'band-hover'], min: 4.5 },
  'on-band-muted': { note: "The band's other steps and sections, muted.", grounds: ['band'], min: 4.5 },
  point: { note: "The value of an exhibit's point: the point bar's value and a sequence's point step's time. Deep merlot by day, rose at night.", grounds: ['bg', 'bg-subtle'], min: 4.5 },
  highlight: { note: "The highlighter, a hard-edged band behind `mark` and `.vc-mark`: the words that carry a claim's figure, a key figure a decision moved, an exhibit's point row, the current chapter in the guide's rail and the current page in a side navigation. Never fills a button, card or panel." },
  marker: { note: "Vertex's goal node, #c77d74 in both themes: the 3 px mark under the band's current step and section, a selected tab's underline, the current timeline step, a framework area a card points at and the attention outline. A mark, never a fill.", grounds: ['band'], min: 3 },
  'info-bg': { note: "The information tint: info tags (the AI notice's tag among them) and framework items added from a source." },
  'info-border': { note: 'The information family’s edge; no component reads it directly.' },
  'info-text': { note: 'Words in the information colour on `vc-info-bg`.', grounds: ['info-bg', 'bg'], min: 4.5 },
  'info-solid': { note: 'The rule and icon of a note callout, an info alert and the AI callout; a solid info badge.', grounds: ['bg', 'bg-subtle'], min: 3 },
  'info-on-solid': { note: 'Words on `vc-info-solid`.', grounds: ['info-solid'], min: 4.5 },
  'success-bg': { note: 'The success tint: success tags, a rising delta, addressed framework items and the risk matrix’s low band.' },
  'success-border': { note: 'The success family’s edge; no component reads it directly.' },
  'success-text': { note: 'Words in the success colour on `vc-success-bg`.', grounds: ['success-bg', 'bg'], min: 4.5 },
  'success-solid': { note: 'The rule and icon of a tip callout and a success alert; success badges, toasts, progress and presence.', grounds: ['bg', 'bg-subtle'], min: 3 },
  'success-on-solid': { note: 'Words on `vc-success-solid`.', grounds: ['success-solid'], min: 4.5 },
  'warning-bg': { note: 'The warning tint: warning tags, a file with a warning, framework areas to watch and the risk matrix’s medium band.' },
  'warning-border': { note: 'The edge of a file the drop zone took with a warning.' },
  'warning-text': { note: 'Words in the warning colour on `vc-warning-bg`, and the rule and icon of a warning alert and a caution callout, where the solid is too pale.', grounds: ['warning-bg', 'bg'], min: 4.5 },
  'warning-solid': { note: 'A solid warning badge, with `vc-warning-on-solid` words: amber is too pale for white words.' },
  'warning-on-solid': { note: 'Words on `vc-warning-solid`.', grounds: ['warning-solid'], min: 4.5 },
  'danger-bg': { note: 'The danger tint: danger tags, a falling delta, a refused file, a danger menu item under the pointer and the risk matrix’s high band.' },
  'danger-border': { note: "The edge of a file the drop zone refused, and the risk matrix's critical band." },
  'danger-text': { note: "Words in the danger colour on `vc-danger-bg`: a field's error help, a required mark, a challenged framework item.", grounds: ['danger-bg', 'bg'], min: 4.5 },
  'danger-solid': { note: "The danger button, an error field's 2 px edge, a danger alert's rule and icon, a solid danger badge.", grounds: ['bg', 'bg-subtle'], min: 3 },
  'danger-on-solid': { note: 'Words on `vc-danger-solid`.', grounds: ['danger-solid'], min: 4.5 },
  'neutral-bg': { note: 'The neutral tint: tags, soft badges, avatars and a key figure’s delta.' },
  'neutral-border': { note: 'The neutral family’s edge; no component reads it directly.' },
  'neutral-text': { note: 'Words on `vc-neutral-bg`: tags, soft badges, avatars.', grounds: ['neutral-bg', 'bg'], min: 4.5 },
  'neutral-solid': { note: 'A neutral alert’s rule, a solid neutral badge and presence marks.', grounds: ['bg'], min: 3 },
  'neutral-on-solid': { note: 'Words on `vc-neutral-solid`.', grounds: ['neutral-solid'], min: 4.5 },
  'data-point': { note: "The one marked datum in an exhibit: the point's bar, line or dot. Everything else is `vc-data-rest`.", grounds: ['bg'], min: 3 },
  'data-rest': { note: 'Every datum that is not the point: the grey of every other bar, line and dot.', grounds: ['bg'], min: 3 },
  'data-1': { note: 'Series 1 of six colour-blind-safe series, for categories a reader must tell apart; beyond six, a table or small multiples.' },
  'data-2': { note: 'Series 2 of the six categorical series.' },
  'data-3': { note: 'Series 3 of the six categorical series.' },
  'data-4': { note: 'Series 4 of the six categorical series.' },
  'data-5': { note: "Series 5, the marker's rose." },
  'data-6': { note: 'Series 6, a grey; legend keys from the seventh on take the rest grey.' },
  'chart-grid': { note: "Gridlines and the bars' tick hairlines." },
  'chart-axis': { note: 'Axis numbers and labels.', grounds: ['bg'], min: 4.5 },
  rating: { note: 'The filled cells of a rating.', grounds: ['bg'], min: 3 },
  knob: { note: "A switch's knob while off." },
  track: { note: 'The tracks of progress bars, sliders, meters and range inputs.' },
  'platform-mark': { note: "Other brands' logos in their own colours (`.vc-platform-mark`): black by day, white at night." },
};

for (let i = 1; i <= 7; i++) SEMANTIC[`seq-${i}`] = { note: `Sequential palette, step ${i} of 7 (low to high), for a heatmap or a choropleth; light ends low.` };
for (let i = 1; i <= 7; i++) SEMANTIC[`div-${i}`] = { note: `Diverging palette, step ${i} of 7: blue below the midpoint, ${i === 4 ? 'this step the neutral midpoint' : i < 4 ? 'this step on the low side' : 'this step on the high side, rose to merlot'}.` };

export const SHADOW = {
  'shadow-lg': 'Float: menus, popovers, toasts, the floating icon button and the open mobile navigation. Nothing on the page itself casts a shadow.',
  'shadow-xl': 'Overlay: dialogs and the How it works guide.',
};

export const SPACE = {
  0: 'No space.', 1: '4 px, the base of the grid: the tightest gaps, inside buttons, breadcrumbs and the byline.', 2: '8 px: gaps inside buttons, accordions, alerts and breadcrumbs.',
  3: '12 px: a table row’s block padding; gaps between chips and tags.', 4: '16 px: a table row’s inline padding, a card header’s block padding, a paragraph’s bottom margin.',
  5: '20 px: a card’s body padding and a card header’s inline padding.', 6: '24 px: a dialog’s inline padding.', 8: '32 px: room between sections of a component, a rule’s margin.',
  10: '40 px: the target size, as `vc-control-md`.', 12: '48 px: the widest stack (`vc-stack--xl`).', 16: '64 px: no component reads it; for a page’s own section spacing.',
  20: '80 px: no component reads it; for a page’s own section spacing.', 24: '96 px: no component reads it; for a cover’s room.', 32: '128 px: the largest step; no component reads it.', hair: '2 px: the gaps of the risk matrix’s grid and the horizon strip’s lanes.',
};

export const OTHER = {
  control: {
    title: 'Control', note: 'Heights of buttons, inputs and other controls.',
    tokens: { 'control-sm': '32 px: small controls, only where a dense table needs them.', 'control-md': '40 px: every control and link a person acts on; the target size.', 'control-lg': '48 px: a cover’s or a lone action.' },
  },
  stroke: {
    title: 'Stroke', note: 'Line widths for rules, state edges and focus.',
    tokens: { 'stroke-thin': '1 px: rules, card and input edges, hairlines.', 'stroke-thick': '2 px: state rules: an error’s edge, a callout’s top rule, a pressed edge.', 'stroke-focus': '2 px: the focus outline, offset 2 px.' },
  },
  duration: {
    title: 'Duration', note: 'Interface transitions show state only; under reduced motion every change appears at once.',
    tokens: { 'duration-instant': "70 ms: a button's press and a table row's hover.", 'duration-quick': '150 ms: colour changes of controls, tooltips.', 'duration-base': '200 ms: menus and popovers opening, a backdrop fading in.', 'duration-slow': '250 ms: dialogs and drawers entering.', 'duration-deliberate': '540 ms: no component reads it; kept until the migration guide settles it.' },
  },
  easing: {
    title: 'Easing', note: 'No bounce: things arrive and leave without overshoot.',
    tokens: { 'ease-standard': 'Most interface changes.', 'ease-enter': 'Things appearing, and the highlighter drawing: a fast start and a soft landing.', 'ease-exit': 'Things leaving: a gentle start and a quick finish.' },
  },
  zIndex: {
    title: 'Z index', note: 'Stacking layers, lowest first.',
    tokens: { 'z-base': 'The page.', 'z-raised': 'No component reads it; a raised part a page adds.', 'z-sticky': 'No component reads it; a sticky part a page adds.', 'z-header': 'The band (`vc-header`) where it sticks.', 'z-dropdown': 'No component reads it: menus and popovers open in the browser’s top layer.', 'z-overlay': 'No component reads it: backdrops belong to dialogs in the top layer.', 'z-modal': 'No component reads it: dialogs and the guide open in the top layer.', 'z-toast': 'The toast region.', 'z-tooltip': 'Tooltips, above everything on the page.' },
  },
  breakpoint: {
    title: 'Breakpoint', note: 'Pages reflow at 320 px. A screen (`vc-screen`) adds 1000 px (it flows as a page below) and 1200 px (two exhibits side by side from there).',
    tokens: { 'breakpoint-sm': "480 px: below it a bar's label stands above its track and pagination takes 32 px pages.", 'breakpoint-md': "768 px: below it the band's sections fold behind a toggle and the 12-column spans stack.", 'breakpoint-lg': '1024 px: below it three- and four-column grids drop to two.', 'breakpoint-xl': '1280 px: the projector’s width; a screen keeps its claim, key figures, exhibits, decision bar and byline in view at 1280 × 720.', 'breakpoint-2xl': '1536 px: wide screens; no component changes there.' },
  },
  container: {
    title: 'Container', note: 'Widths of the content column.',
    tokens: { 'container-prose': '50ch: `.vc-container--prose` and `.vc-prose`; running text keeps to 75 characters a line at most.', 'container-narrow': '760 px: `.vc-container--narrow`, for forms and narrow pages.', 'container-content': '1160 px: `.vc-container`, the usual content column.', 'container-wide': "1400 px: `.vc-container--wide` and the band's inner measure." },
  },
  component: {
    title: 'Component', note: 'Values components share and integrations read.',
    tokens: { 'band-height': "The band's height: 60 px.", 'tracker-mark': 'The rose mark under the current step: 3 px.', 'exhibit-rule': "The ink rule under an exhibit's caption: 1 px.", 'claim-size': "The claim's size: from 28 px on a phone to 40 px on a wide screen.", 'figure-size': "A key figure's numeral: from 28 px on a phone to 36 px on a wide screen.", 'highlight-duration': 'How long the highlighter takes to draw across a changed figure: 400 ms.' },
  },
  fontSize: {
    title: 'Font size', note: 'The type ramp. Nothing visible is smaller than xs (13 px). 3xl and up are fluid.',
    tokens: { 'font-size-xs': '13 px, the floor: source lines, footnotes, tags.', 'font-size-sm': '14 px: the interface default, tables, notes.', 'font-size-md': '16 px: body text.', 'font-size-lg': '18 px: ledes and h6.', 'font-size-xl': '21 px: h5, card and callout titles.', 'font-size-2xl': '25 px: h4, dialog titles.', 'font-size-3xl': '26 to 31 px: h3.', 'font-size-4xl': '31 to 39 px: h2.', 'font-size-5xl': '38 to 49 px: h1.', 'font-size-6xl': '46 to 62 px: the closing line on a long page’s merlot field.', 'font-size-7xl': '52 to 78 px: hero display.' },
  },
  fontWeight: {
    title: 'Font weight', note: 'Source Serif 4 and Source Sans 3 are variable from 200 to 900.',
    tokens: { 'weight-regular': '400: running text.', 'weight-medium': '500: chips, the segmented control’s labels, step labels and tooltips.', 'weight-semibold': '600: labels, buttons, captions, table heads, h3 to h6.', 'weight-bold': '700: no component reads it.', 'weight-display': '600: the serif’s claims, h1 and h2.' },
  },
  lineHeight: {
    title: 'Line height', note: 'Unitless line heights.',
    tokens: { 'leading-none': '1: no component reads it.', 'leading-tight': '1.08: h1 (and `.vc-h1`) and the guide’s chapter headings.', 'leading-snug': '1.22: the byline, callout titles, the drop zone’s words, framework titles, the guide’s title.', 'leading-normal': '1.5: body text.', 'leading-relaxed': '1.65: ledes (`.vc-lead`) and `.vc-prose`.' },
  },
  letterSpacing: {
    title: 'Letter spacing', note: 'Headings tighten slightly; nothing is tracked out (The Sentence Case Rule).',
    tokens: { 'tracking-display': '−0.028em: h1 and h2.', 'tracking-heading': '−0.016em: h3, h4 and dialog titles.', 'tracking-normal': '0: everything else.', 'tracking-caps': '0.09em: no stylesheet reads it in 2.0, as nothing is set in capitals; kept until the migration guide settles it.' },
  },
};
