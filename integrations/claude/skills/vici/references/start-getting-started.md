<!-- Written by scripts/build.mjs from src/docs/pages/start/getting-started.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/getting-started.html -->

# Getting started

Four steps: put Vici in a folder, copy a starter beside it, open it and replace its content. The starter already ends with Victor's byline and opens with its How it works guide, so the page is signed and explains itself from the first minute.

On this page: [Get Vici](#get-vici) · [Add Vici to a page you have](#existing-page) · [If it doesn't look right](#troubleshooting) · [What Vici leaves out](#left-out) · [Browser support](#browser-support)

1. **Put Vici in a folder**

   In a terminal, in an empty folder for your page, take the release from GitHub and copy its `dist/` and `assets/` into a folder named `vici/`:

   Terminal: macOS, Linux or Git Bash

   ```sh
   git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
   mkdir vici
   cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```

   In Windows PowerShell, after the clone, the copy is:

   Windows PowerShell

   ```
   Copy-Item -Recurse ../ViciDesign/dist, ../ViciDesign/assets vici/
   ```

   Without git, download the [latest release](https://github.com/VictorPflueger/ViciDesign/releases/latest) as a ZIP and copy the two folders by hand.
2. **Copy a starter**

   This writes the app starter as `index.html`, with its links pointing into `vici/`. For another starter, put `dashboard`, `landing` or `blank` in place of `app`:

   Terminal

   ```sh
   sed 's#="\.\./#="vici/#g' ../ViciDesign/starters/app.html > index.html
   ```

   Without a terminal, press Copy beside a starter in Exhibit 1 and save what you paste as `index.html`.
3. **Open it**

   Open `index.html` in a browser. A prototype's guide opens first and the byline ends the page. Nothing loads from another server, so it works offline.
4. **Replace the content**

   Keep the byline and the guide's order: what it does, how it works, how to present it. [Build a prototype](start-prototypes.md) says what else a prototype needs.

**Exhibit 1: Five starters; a prototype screen starts from the app starter**

| Starter | For | Opens with |
| --- | --- | --- |
| [App](starter-app.html) | A prototype screen: an agent's run, its decisions and the key figures they move | How the prototype works |
| [Dashboard](starter-dashboard.html) | A demo of figures and charts | How the demo works |
| [Blank](starter-blank.html) | A prototype you lay out yourself, under a strict content security policy | How the prototype works |
| [Landing](starter-landing.html) | A personal website | No guide: websites don't get one |
| [Deck](starter-deck.html) | A presentation: read by scrolling, presented page by page, printed as a handout | No guide: websites don't get one |

Source: `starters/`. Copy gives a starter with its links into `vici/`.

## Get Vici

A page keeps its own copy of Vici in `vici/`: the folders `dist/` and `assets/` of the [ViciDesign repository](https://github.com/VictorPflueger/ViciDesign) at a release, unchanged, as step 1 copies them. The copy is the version the page was built with, so a later change to Vici never changes the page. To move a page to a newer Vici, replace both folders. The clone next to your folder also holds the checks a prototype runs, as [Before you share it](start-prototypes.md#before-you-share) shows.

An AI agent starts from [llms.txt](https://victorpflueger.github.io/ViciDesign/llms.txt): every page of these docs in one list, with the commands of steps 1 and 2.

**What `vici/` holds**

| File or folder | What it is |
| --- | --- |
| `vici/dist/vici.css` `vici/dist/vici.min.css` | The whole system: fonts, tokens, both themes, base styles, layout, components, icons and utilities. Link one of the two; the second is minified. |
| `vici/dist/vici-theme.js` | Sets the theme the reader chose before the page first paints. Load it in the head, without `defer`. |
| `vici/dist/vici.js` | The optional script: the theme toggle, the How it works guide, dialogs, tabs, menus, toasts, sorting, copying, key figures and printing a report. |
| `vici/dist/vici-tokens.css` | The custom properties alone, for a page that brings its own components. |
| `vici/dist/vici-icons.svg` | Every icon in one sprite, for `<use href="vici/dist/vici-icons.svg#vc-search">`. |
| `vici/dist/tokens.json` | Every token's value, resolved, for scripts and other tools. |
| `vici/assets/fonts/` | Source Serif 4, Source Sans 3 and Source Code Pro as WOFF2 files, each with its licence. The stylesheet loads them from here. |
| `vici/assets/brand/` `vici/assets/marks/` | Victor's portrait and LinkedIn's logo, for the byline, and in `assets/brand/icons/` his logo as PNG and ICO files for places that take no SVG. |
| `vici/assets/logo/` | Vertex, Victor's logo: the favicon and the files for a header. |

<a id="existing-page"></a>
## Add Vici to a page you have

With `vici/` beside the page, add three lines to its `<head>`: the stylesheet, the script that sets the theme before the first paint, and the optional script that runs the components.

index.html

```html
<link rel="stylesheet" href="vici/dist/vici.min.css">
<script src="vici/dist/vici-theme.js"></script>
<script src="vici/dist/vici.js" defer></script>
```

Plain HTML looks right without a class: headings, text, lists, tables, code and form controls. Components are classes that start with `vc-`, with parts and modifiers such as `vc-stat__value` and `vc-button--secondary`. [Classes A–Z](components-classes.md) lists every one, and `/` finds it on any page.

End the page with the byline: its markup is on [Profile links](brand-profile-links.md#byline-anywhere). A prototype, demo, challenge or showcase also opens with its [How it works guide](components-guide.md).

<a id="jsdelivr"></a>
### From jsDelivr

A page that may load files from another server can link Vici from jsDelivr instead, pinned to a release so it never changes under the page. Prototypes keep their copy in `vici/`, because some run under a policy that allows only their own files.

index.html

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v2.0.0/dist/vici.min.css">
<script src="https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v2.0.0/dist/vici-theme.js"></script>
<script src="https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v2.0.0/dist/vici.js" defer></script>
```

<a id="troubleshooting"></a>
## If it doesn't look right

Most problems are a page that can't reach part of its copy of Vici:

**What you see when a page misses part of vici/**

| What you see | Why | Fix |
| --- | --- | --- |
| Black text in the browser's own serif, blue links | The page doesn't find the stylesheet | Keep `index.html` beside `vici/` and link `vici/dist/vici.min.css` |
| Vici's colours in the wrong typeface | `vici/assets/fonts/` is missing | Copy all of `assets/` into `vici/` |
| An empty square where the portrait should be | `vici/assets/brand/` is missing | Copy all of `assets/` into `vici/` |
| The guide doesn't open, and the theme button does nothing | `vici.js` isn't loaded | Link `vici/dist/vici.js` with `defer` |
| A white flash before the dark theme | The theme script is missing or deferred | Load `vici/dist/vici-theme.js` in the head, without `defer` |

<a id="left-out"></a>
## What Vici leaves out

Vici stays small by leaning on the browser. Where a larger system has a component of its own, use what the platform has:

**Components Vici leaves out**

| Instead of | Use |
| --- | --- |
| A custom select, listbox or multi-select | The native `<select>`, a [chip group](components-forms.md#chip) for several choices, or a [combobox](components-forms.md#combobox) built on `<datalist>` |
| A custom date picker | The native date input, with the platform's own calendar, keyboard and language |
| A range slider with two thumbs | Two sliders, or two number inputs for “from” and “to” |
| A data grid | Plain tables: sorting, row selection and bulk actions are on [Data display](components-data.md#table). To edit cells or scroll thousands of rows, bring a grid library and style it with the tokens. |
| A mega menu | The band, the side navigation and menus |

## Browser support

Vici is built for current Chrome, Edge, Firefox and Safari, from 2024 on. It relies on cascade layers, custom properties, `color-mix()`, `:has()`, container queries, subgrid, the `<dialog>` element and the Popover API. In an older browser the content stays readable, but some interactive details may not work.
