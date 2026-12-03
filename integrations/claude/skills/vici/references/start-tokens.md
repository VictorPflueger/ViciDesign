<!-- Written by scripts/build.mjs from src/docs/pages/start/tokens.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/tokens.html -->

# Token reference

Every value in Vici is a design token. This page is generated from `src/tokens/tokens.json` on every build, so it always matches the stylesheet. A theme's token names the primitive it points to; switching the theme only changes those pointers.

On this page: [Naming](#naming) · [All tokens](#all-tokens)

## Naming

Tokens come in three layers: primitives hold the raw values, semantic tokens give them a role in a theme, and component tokens hold the values that several components and the integrations share.

**How a token's name says what it is**

| Pattern | Example | Kind |
| --- | --- | --- |
| `--vc-{family}-{step}` | `--vc-merlot-950`, `--vc-green-200` | Primitive colour, the same in both themes |
| `--vc-{role}` | `--vc-text`, `--vc-point`, `--vc-danger-bg` | Semantic colour, which changes with the theme |
| `--vc-space-{n}` | `--vc-space-4` = 16px | Spacing, n × 4 px |
| `--vc-font-size-{size}` | `--vc-font-size-xs` = 0.8125rem | Type scale; `xs` is the 13 px floor |
| `--vc-radius-{size}` | `--vc-radius-md` = 0px, `--vc-radius-round` | Corners: square everywhere, round only for the radio dot, the switch thumb and the spinner |
| `--vc-shadow-{size}` | `--vc-shadow-lg` | The shadow of what floats over the page: menus, popovers, dialogs |
| `--vc-duration-*`, `--vc-ease-*` | `--vc-ease-enter` | Motion |
| `--vc-{component}-{value}` | `--vc-band-height`, `--vc-claim-size` | Component values that several components and the integrations share |

## All tokens

### Color

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-merlot-50` | `#fef4f3` |  |
| `--vc-merlot-100` | `#fbe8e5` |  |
| `--vc-merlot-200` | `#f3cfc9` |  |
| `--vc-merlot-300` | `#f2bdb8` |  |
| `--vc-merlot-400` | `#dd9d96` |  |
| `--vc-merlot-500` | `#c77d74` |  |
| `--vc-merlot-600` | `#ab5558` |  |
| `--vc-merlot-700` | `#8f2f42` |  |
| `--vc-merlot-800` | `#5c1230` |  |
| `--vc-merlot-900` | `#3d051e` |  |
| `--vc-merlot-950` | `#250010` |  |
| `--vc-red-50` | `#fff5f3` |  |
| `--vc-red-100` | `#ffe8e3` |  |
| `--vc-red-200` | `#ffd6cd` |  |
| `--vc-red-300` | `#fcc0b4` |  |
| `--vc-red-400` | `#efa295` |  |
| `--vc-red-500` | `#d88071` |  |
| `--vc-red-600` | `#b95d50` |  |
| `--vc-red-700` | `#954238` |  |
| `--vc-red-800` | `#6f2e28` |  |
| `--vc-red-900` | `#4b1e19` |  |
| `--vc-red-950` | `#2f110e` |  |
| `--vc-amber-50` | `#fcf7ee` |  |
| `--vc-amber-100` | `#f9ecd8` |  |
| `--vc-amber-200` | `#f3ddbd` |  |
| `--vc-amber-300` | `#eacb9e` |  |
| `--vc-amber-400` | `#dbb177` |  |
| `--vc-amber-500` | `#c3914a` |  |
| `--vc-amber-600` | `#a56f1a` |  |
| `--vc-amber-700` | `#835300` |  |
| `--vc-amber-800` | `#623c00` |  |
| `--vc-amber-900` | `#422700` |  |
| `--vc-amber-950` | `#291601` |  |
| `--vc-green-50` | `#f2faf4` |  |
| `--vc-green-100` | `#e2f3e6` |  |
| `--vc-green-200` | `#cde9d4` |  |
| `--vc-green-300` | `#b4dcbf` |  |
| `--vc-green-400` | `#94c8a3` |  |
| `--vc-green-500` | `#6eac82` |  |
| `--vc-green-600` | `#488d61` |  |
| `--vc-green-700` | `#2d6e47` |  |
| `--vc-green-800` | `#1e5133` |  |
| `--vc-green-900` | `#123621` |  |
| `--vc-green-950` | `#092113` |  |
| `--vc-blue-50` | `#f2f8ff` |  |
| `--vc-blue-100` | `#e1f0ff` |  |
| `--vc-blue-200` | `#cae4ff` |  |
| `--vc-blue-300` | `#b1d4fa` |  |
| `--vc-blue-400` | `#90bdee` |  |
| `--vc-blue-500` | `#6ba0d8` |  |
| `--vc-blue-600` | `#477fbb` |  |
| `--vc-blue-700` | `#2f6197` |  |
| `--vc-blue-800` | `#214771` |  |
| `--vc-blue-900` | `#152f4c` |  |
| `--vc-blue-950` | `#0b1c2f` |  |
| `--vc-neutral-0` | `#ffffff` |  |
| `--vc-neutral-50` | `#faf5f5` |  |
| `--vc-neutral-100` | `#f3eceb` |  |
| `--vc-neutral-200` | `#e7ddda` |  |
| `--vc-neutral-300` | `#d6c9c6` |  |
| `--vc-neutral-400` | `#b2a4a3` |  |
| `--vc-neutral-500` | `#8e7f80` |  |
| `--vc-neutral-600` | `#716163` |  |
| `--vc-neutral-700` | `#5b4b4e` |  |
| `--vc-neutral-800` | `#453438` |  |
| `--vc-neutral-900` | `#301f24` |  |
| `--vc-neutral-950` | `#1e0e14` |  |
| `--vc-night-0` | `#090103` |  |
| `--vc-night-1` | `#13060b` |  |
| `--vc-night-2` | `#250010` |  |
| `--vc-night-3` | `#2d0617` |  |
| `--vc-night-4` | `#350f1f` |  |
| `--vc-night-5` | `#3f1927` |  |
| `--vc-night-6` | `#4d2834` |  |
| `--vc-night-7` | `#67444e` |  |
| `--vc-night-8` | `#937178` |  |
| `--vc-night-highlight` | `#573333` |  |
| `--vc-night-info` | `#152b46` |  |
| `--vc-night-success` | `#12311f` |  |
| `--vc-night-warning` | `#3d2401` |  |
| `--vc-night-danger` | `#451c18` |  |

### Font

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-font-display` | `Source Serif 4, Georgia, Cambria, Times New Roman, serif` |  |
| `--vc-font-text` | `Source Sans 3, ui-sans-serif, system-ui, Segoe UI, Helvetica Neue, Arial, sans-serif` |  |
| `--vc-font-mono` | `Source Code Pro, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |  |
| `--vc-weight-regular` | `400` |  |
| `--vc-weight-medium` | `500` |  |
| `--vc-weight-semibold` | `600` |  |
| `--vc-weight-bold` | `700` |  |
| `--vc-weight-display` | `600` |  |
| `--vc-font-size-xs` | `0.8125rem` |  |
| `--vc-font-size-sm` | `0.875rem` |  |
| `--vc-font-size-md` | `1rem` |  |
| `--vc-font-size-lg` | `1.125rem` |  |
| `--vc-font-size-xl` | `1.3125rem` |  |
| `--vc-font-size-2xl` | `1.5625rem` |  |
| `--vc-font-size-3xl` | `clamp(1.625rem, 1.42rem + 0.8vw, 1.9375rem)` |  |
| `--vc-font-size-4xl` | `clamp(1.9375rem, 1.6rem + 1.4vw, 2.4375rem)` |  |
| `--vc-font-size-5xl` | `clamp(2.375rem, 1.8rem + 2.4vw, 3.0625rem)` |  |
| `--vc-font-size-6xl` | `clamp(2.875rem, 2rem + 3.6vw, 3.875rem)` |  |
| `--vc-font-size-7xl` | `clamp(3.25rem, 2rem + 5.2vw, 4.875rem)` |  |
| `--vc-leading-none` | `1` |  |
| `--vc-leading-tight` | `1.08` |  |
| `--vc-leading-snug` | `1.22` |  |
| `--vc-leading-normal` | `1.5` |  |
| `--vc-leading-relaxed` | `1.65` |  |
| `--vc-tracking-display` | `-0.028em` |  |
| `--vc-tracking-heading` | `-0.016em` |  |
| `--vc-tracking-normal` | `0em` |  |
| `--vc-tracking-caps` | `0.09em` |  |

### Space

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-space-0` | `0px` |  |
| `--vc-space-1` | `4px` |  |
| `--vc-space-2` | `8px` |  |
| `--vc-space-3` | `12px` |  |
| `--vc-space-4` | `16px` |  |
| `--vc-space-5` | `20px` |  |
| `--vc-space-6` | `24px` |  |
| `--vc-space-8` | `32px` |  |
| `--vc-space-10` | `40px` |  |
| `--vc-space-12` | `48px` |  |
| `--vc-space-16` | `64px` |  |
| `--vc-space-20` | `80px` |  |
| `--vc-space-24` | `96px` |  |
| `--vc-space-32` | `128px` |  |
| `--vc-space-hair` | `2px` |  |

### Radius

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-radius-none` | `0px` |  |
| `--vc-radius-xs` | `0px` |  |
| `--vc-radius-sm` | `0px` |  |
| `--vc-radius-md` | `0px` |  |
| `--vc-radius-lg` | `0px` |  |
| `--vc-radius-xl` | `0px` |  |
| `--vc-radius-round` | `50%` |  |

### Control

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-control-sm` | `2rem` |  |
| `--vc-control-md` | `2.5rem` |  |
| `--vc-control-lg` | `3rem` |  |

### Stroke

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-stroke-thin` | `1px` |  |
| `--vc-stroke-thick` | `2px` |  |
| `--vc-stroke-focus` | `2px` |  |

### Duration

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-duration-instant` | `70ms` |  |
| `--vc-duration-quick` | `150ms` |  |
| `--vc-duration-base` | `200ms` |  |
| `--vc-duration-slow` | `250ms` |  |
| `--vc-duration-deliberate` | `540ms` |  |

### Easing

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-ease-standard` | `cubic-bezier(0.32, 0.08, 0.24, 1)` |  |
| `--vc-ease-enter` | `cubic-bezier(0.12, 0.76, 0.32, 1)` |  |
| `--vc-ease-exit` | `cubic-bezier(0.52, 0, 0.84, 0.36)` |  |

### Z

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-z-base` | `0` |  |
| `--vc-z-raised` | `10` |  |
| `--vc-z-sticky` | `100` |  |
| `--vc-z-header` | `200` |  |
| `--vc-z-dropdown` | `300` |  |
| `--vc-z-overlay` | `400` |  |
| `--vc-z-modal` | `500` |  |
| `--vc-z-toast` | `600` |  |
| `--vc-z-tooltip` | `700` |  |

### Breakpoint

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-breakpoint-sm` | `480px` |  |
| `--vc-breakpoint-md` | `768px` |  |
| `--vc-breakpoint-lg` | `1024px` |  |
| `--vc-breakpoint-xl` | `1280px` |  |
| `--vc-breakpoint-2xl` | `1536px` |  |

### Container

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-container-prose` | `50ch` |  |
| `--vc-container-narrow` | `760px` |  |
| `--vc-container-content` | `1160px` |  |
| `--vc-container-wide` | `1400px` |  |

### Shadow

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-shadow-lg` | `layered shadow (see Elevation)` |  |
| `--vc-shadow-xl` | `layered shadow (see Elevation)` |  |

### Theme · light

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-bg` | `#ffffff` | `{color.neutral.0}` |
| `--vc-bg-subtle` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-bg-sunken` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-surface` | `#ffffff` | `{color.neutral.0}` |
| `--vc-surface-raised` | `#ffffff` | `{color.neutral.0}` |
| `--vc-surface-hover` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-surface-pressed` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-surface-selected` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-surface-inverse` | `#250010` | `{color.merlot.950}` |
| `--vc-scrim` | `#250010` | `{color.merlot.950}` |
| `--vc-text` | `#250010` | `{color.merlot.950}` |
| `--vc-text-muted` | `#5b4b4e` | `{color.neutral.700}` |
| `--vc-text-subtle` | `#716163` | `{color.neutral.600}` |
| `--vc-text-disabled` | `#b2a4a3` | `{color.neutral.400}` |
| `--vc-text-inverse` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-text-link` | `#8f2f42` | `{color.merlot.700}` |
| `--vc-text-link-hover` | `#250010` | `{color.merlot.950}` |
| `--vc-border-subtle` | `#e7ddda` | `{color.neutral.200}` |
| `--vc-border` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-border-strong` | `#8e7f80` | `{color.neutral.500}` |
| `--vc-accent` | `#250010` | `{color.merlot.950}` |
| `--vc-accent-hover` | `#5c1230` | `{color.merlot.800}` |
| `--vc-accent-pressed` | `#3d051e` | `{color.merlot.900}` |
| `--vc-on-accent` | `#ffffff` | `{color.neutral.0}` |
| `--vc-accent-text` | `#5c1230` | `{color.merlot.800}` |
| `--vc-focus` | `#8f2f42` | `{color.merlot.700}` |
| `--vc-shadow-color` | `#250010` | `{color.merlot.950}` |
| `--vc-band` | `#250010` | `{color.merlot.950}` |
| `--vc-band-hover` | `#3d051e` | `{color.merlot.900}` |
| `--vc-on-band` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-on-band-muted` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-point` | `#5c1230` | `{color.merlot.800}` |
| `--vc-highlight` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-marker` | `#c77d74` | `{color.merlot.500}` |
| `--vc-info-bg` | `#e1f0ff` | `{color.blue.100}` |
| `--vc-info-border` | `#b1d4fa` | `{color.blue.300}` |
| `--vc-info-text` | `#214771` | `{color.blue.800}` |
| `--vc-info-solid` | `#2f6197` | `{color.blue.700}` |
| `--vc-info-on-solid` | `#ffffff` | `{color.neutral.0}` |
| `--vc-success-bg` | `#e2f3e6` | `{color.green.100}` |
| `--vc-success-border` | `#b4dcbf` | `{color.green.300}` |
| `--vc-success-text` | `#1e5133` | `{color.green.800}` |
| `--vc-success-solid` | `#123621` | `{color.green.900}` |
| `--vc-success-on-solid` | `#ffffff` | `{color.neutral.0}` |
| `--vc-warning-bg` | `#f9ecd8` | `{color.amber.100}` |
| `--vc-warning-border` | `#dbb177` | `{color.amber.400}` |
| `--vc-warning-text` | `#623c00` | `{color.amber.800}` |
| `--vc-warning-solid` | `#eacb9e` | `{color.amber.300}` |
| `--vc-warning-on-solid` | `#291601` | `{color.amber.950}` |
| `--vc-danger-bg` | `#ffe8e3` | `{color.red.100}` |
| `--vc-danger-border` | `#fcc0b4` | `{color.red.300}` |
| `--vc-danger-text` | `#6f2e28` | `{color.red.800}` |
| `--vc-danger-solid` | `#954238` | `{color.red.700}` |
| `--vc-danger-on-solid` | `#ffffff` | `{color.neutral.0}` |
| `--vc-neutral-bg` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-neutral-border` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-neutral-text` | `#453438` | `{color.neutral.800}` |
| `--vc-neutral-solid` | `#5b4b4e` | `{color.neutral.700}` |
| `--vc-neutral-on-solid` | `#ffffff` | `{color.neutral.0}` |
| `--vc-data-point` | `#5c1230` | `{color.merlot.800}` |
| `--vc-data-rest` | `#8e7f80` | `{color.neutral.500}` |
| `--vc-data-1` | `#250010` | `{color.merlot.950}` |
| `--vc-data-2` | `#477fbb` | `{color.blue.600}` |
| `--vc-data-3` | `#a56f1a` | `{color.amber.600}` |
| `--vc-data-4` | `#123621` | `{color.green.900}` |
| `--vc-data-5` | `#c77d74` | `{color.merlot.500}` |
| `--vc-data-6` | `#716163` | `{color.neutral.600}` |
| `--vc-seq-1` | `#fbe8e5` | `{color.merlot.100}` |
| `--vc-seq-2` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-seq-3` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-seq-4` | `#c77d74` | `{color.merlot.500}` |
| `--vc-seq-5` | `#8f2f42` | `{color.merlot.700}` |
| `--vc-seq-6` | `#5c1230` | `{color.merlot.800}` |
| `--vc-seq-7` | `#250010` | `{color.merlot.950}` |
| `--vc-div-1` | `#2f6197` | `{color.blue.700}` |
| `--vc-div-2` | `#90bdee` | `{color.blue.400}` |
| `--vc-div-3` | `#cae4ff` | `{color.blue.200}` |
| `--vc-div-4` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-div-5` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-div-6` | `#c77d74` | `{color.merlot.500}` |
| `--vc-div-7` | `#5c1230` | `{color.merlot.800}` |
| `--vc-chart-grid` | `#e7ddda` | `{color.neutral.200}` |
| `--vc-chart-axis` | `#716163` | `{color.neutral.600}` |
| `--vc-rating` | `#a56f1a` | `{color.amber.600}` |
| `--vc-knob` | `#ffffff` | `{color.neutral.0}` |
| `--vc-track` | `#e7ddda` | `{color.neutral.200}` |
| `--vc-platform-mark` | `#000000` |  |

### Theme · dark

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-bg` | `#13060b` | `{color.night.1}` |
| `--vc-bg-subtle` | `#250010` | `{color.night.2}` |
| `--vc-bg-sunken` | `#090103` | `{color.night.0}` |
| `--vc-surface` | `#13060b` | `{color.night.1}` |
| `--vc-surface-raised` | `#2d0617` | `{color.night.3}` |
| `--vc-surface-hover` | `#350f1f` | `{color.night.4}` |
| `--vc-surface-pressed` | `#3f1927` | `{color.night.5}` |
| `--vc-surface-selected` | `#573333` | `{color.night.highlight}` |
| `--vc-surface-inverse` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-scrim` | `#090103` | `{color.night.0}` |
| `--vc-text` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-text-muted` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-text-subtle` | `#b2a4a3` | `{color.neutral.400}` |
| `--vc-text-disabled` | `#716163` | `{color.neutral.600}` |
| `--vc-text-inverse` | `#250010` | `{color.merlot.950}` |
| `--vc-text-link` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-text-link-hover` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-border-subtle` | `#3f1927` | `{color.night.5}` |
| `--vc-border` | `#4d2834` | `{color.night.6}` |
| `--vc-border-strong` | `#937178` | `{color.night.8}` |
| `--vc-accent` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-accent-hover` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-accent-pressed` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-on-accent` | `#250010` | `{color.merlot.950}` |
| `--vc-accent-text` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-focus` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-shadow-color` | `#090103` | `{color.night.0}` |
| `--vc-band` | `#250010` | `{color.night.2}` |
| `--vc-band-hover` | `#350f1f` | `{color.night.4}` |
| `--vc-on-band` | `#faf5f5` | `{color.neutral.50}` |
| `--vc-on-band-muted` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-point` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-highlight` | `#573333` | `{color.night.highlight}` |
| `--vc-marker` | `#c77d74` | `{color.merlot.500}` |
| `--vc-info-bg` | `#152b46` | `{color.night.info}` |
| `--vc-info-border` | `#2f6197` | `{color.blue.700}` |
| `--vc-info-text` | `#cae4ff` | `{color.blue.200}` |
| `--vc-info-solid` | `#b1d4fa` | `{color.blue.300}` |
| `--vc-info-on-solid` | `#0b1c2f` | `{color.blue.950}` |
| `--vc-success-bg` | `#12311f` | `{color.night.success}` |
| `--vc-success-border` | `#2d6e47` | `{color.green.700}` |
| `--vc-success-text` | `#cde9d4` | `{color.green.200}` |
| `--vc-success-solid` | `#cde9d4` | `{color.green.200}` |
| `--vc-success-on-solid` | `#092113` | `{color.green.950}` |
| `--vc-warning-bg` | `#3d2401` | `{color.night.warning}` |
| `--vc-warning-border` | `#835300` | `{color.amber.700}` |
| `--vc-warning-text` | `#f3ddbd` | `{color.amber.200}` |
| `--vc-warning-solid` | `#eacb9e` | `{color.amber.300}` |
| `--vc-warning-on-solid` | `#291601` | `{color.amber.950}` |
| `--vc-danger-bg` | `#451c18` | `{color.night.danger}` |
| `--vc-danger-border` | `#954238` | `{color.red.700}` |
| `--vc-danger-text` | `#efa295` | `{color.red.400}` |
| `--vc-danger-solid` | `#d88071` | `{color.red.500}` |
| `--vc-danger-on-solid` | `#2f110e` | `{color.red.950}` |
| `--vc-neutral-bg` | `#350f1f` | `{color.night.4}` |
| `--vc-neutral-border` | `#67444e` | `{color.night.7}` |
| `--vc-neutral-text` | `#e7ddda` | `{color.neutral.200}` |
| `--vc-neutral-solid` | `#d6c9c6` | `{color.neutral.300}` |
| `--vc-neutral-on-solid` | `#1e0e14` | `{color.neutral.950}` |
| `--vc-data-point` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-data-rest` | `#716163` | `{color.neutral.600}` |
| `--vc-data-1` | `#fbe8e5` | `{color.merlot.100}` |
| `--vc-data-2` | `#6ba0d8` | `{color.blue.500}` |
| `--vc-data-3` | `#c3914a` | `{color.amber.500}` |
| `--vc-data-4` | `#2d6e47` | `{color.green.700}` |
| `--vc-data-5` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-data-6` | `#8e7f80` | `{color.neutral.500}` |
| `--vc-seq-1` | `#3d051e` | `{color.merlot.900}` |
| `--vc-seq-2` | `#5c1230` | `{color.merlot.800}` |
| `--vc-seq-3` | `#8f2f42` | `{color.merlot.700}` |
| `--vc-seq-4` | `#c77d74` | `{color.merlot.500}` |
| `--vc-seq-5` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-seq-6` | `#f3cfc9` | `{color.merlot.200}` |
| `--vc-seq-7` | `#fef4f3` | `{color.merlot.50}` |
| `--vc-div-1` | `#b1d4fa` | `{color.blue.300}` |
| `--vc-div-2` | `#477fbb` | `{color.blue.600}` |
| `--vc-div-3` | `#214771` | `{color.blue.800}` |
| `--vc-div-4` | `#3f1927` | `{color.night.5}` |
| `--vc-div-5` | `#5c1230` | `{color.merlot.800}` |
| `--vc-div-6` | `#ab5558` | `{color.merlot.600}` |
| `--vc-div-7` | `#f2bdb8` | `{color.merlot.300}` |
| `--vc-chart-grid` | `#3f1927` | `{color.night.5}` |
| `--vc-chart-axis` | `#b2a4a3` | `{color.neutral.400}` |
| `--vc-rating` | `#eacb9e` | `{color.amber.300}` |
| `--vc-knob` | `#f3eceb` | `{color.neutral.100}` |
| `--vc-track` | `#3f1927` | `{color.night.5}` |
| `--vc-platform-mark` | `#ffffff` | `{color.neutral.0}` |

### Component

| CSS variable | Value | Source |
| --- | --- | --- |
| `--vc-band-height` | `60px` |  |
| `--vc-tracker-mark` | `3px` |  |
| `--vc-exhibit-rule` | `1px` |  |
| `--vc-claim-size` | `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)` |  |
| `--vc-figure-size` | `clamp(1.75rem, 1.5rem + 0.8vw, 2.25rem)` |  |
| `--vc-highlight-duration` | `400ms` |  |
