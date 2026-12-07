<p align="center">
  <img src="assets/logo/vertex/lockup.svg" alt="Victor Pflüger" height="56">
</p>

<h1 align="center">Vici Design System</h1>

<p align="center">
  Victor Pflüger's design system for his prototypes, demos and websites.<br>
  Every screen a consulting exhibit · merlot <code>#250010</code> ink on white paper, one rose highlighter for the point · light and dark themes · one stylesheet, no build step.
</p>

---

## Quick start

A page keeps its own copy of Vici in a `vici/` folder beside it. From the page's folder:

```sh
git clone --depth 1 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
mkdir vici && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
sed 's#="\.\./#="vici/#g' ../ViciDesign/starters/app.html > index.html
```

Open `index.html`: the app starter, with its How it works guide and the byline, works offline and loads nothing from
another server. To add Vici to a page you already have, put three lines in its head:

```html
<link rel="stylesheet" href="vici/dist/vici.min.css">
<script src="vici/dist/vici-theme.js"></script>
<script src="vici/dist/vici.js" defer></script>
```

The documentation, with live examples and copyable code, is published at **https://victorpflueger.github.io/ViciDesign/**
(GitHub Pages, from the root of `main`), and works from disk too: open `index.html`. Agents start from `llms.txt` and
the brief for a prototype, `start/prototype-brief.md`.

## The concept

| | |
|---|---|
| **One claim, one point** | Every screen is a consulting exhibit: a claim as its title, numbered exhibits that prove it, the point marked and everything else grey, a source line under each. |
| **Signed and explained** | Every page ends with Victor's "Built by" byline, and every prototype, demo, challenge and showcase opens with its How it works guide. The checks fail without them. |
| **Ink and paper** | White paper, Vertex's merlot `#250010` as ink and as the band, the goal node's rose as the highlighter, warm greys for the rest; square corners and hairline rules; Source Serif 4, Source Sans 3 and Source Code Pro. |
| **Data first** | Tabular figures, key figures that move with a decision, charts grey with one point, and six colour-blind-safe series where a chart compares categories. |
| **Zero friction** | Plain CSS in cascade layers and a small optional script. Plain HTML is styled without classes. No framework, no dependencies, nothing loaded from another host. |
| **Accessible by default** | Every colour pair meets WCAG 2.2 AA in both themes (verified by `npm run check`). Visible focus, full keyboard use, reduced motion, Windows contrast themes, text that grows with the reader's settings, reflow down to 320 px and no text under 13 px. |

## What's inside

- **Guidelines:** principles, writing, colour, typography, layout, motion, icons, charts and accessibility.
- **Components:** actions, forms, content, navigation, feedback, overlays and data display; the parts of an exhibit (the claim, key figures, numbered exhibits, bars, the decision bar); the framework view and the ring; the How it works guide; reports that print as a deck. Every class is on Classes A–Z.
- **Brand:** the Vertex logo with its small cut, lockups, app icon and favicon, the wordmarks, the VP monogram, and the "Built by" byline for every surface.
- **Starters:** an app prototype, a demo of figures, a blank prototype and a personal landing page in `starters/`.
- **Integrations:** Streamlit theme and byline helper, Power BI theme, Python palette for matplotlib and plotly, Tailwind CSS v4 theme, all generated from the same tokens.
- **Icons:** 86 line icons drawn for Vici on a 24 px grid: one 1.6 stroke, straight segments, square ends.
- **For agents:** `llms.txt`, the prototype brief, the check functions in `scripts/lib/` that a prototype runs over its own pages, and the `vici` plugin for Claude (`integrations/claude/`, listed by `.claude-plugin/marketplace.json`), whose skill teaches a new session to build with Vici.

## Typography

| Role | Typeface | Licence |
|---|---|---|
| Claims, headings and key figures | Source Serif 4 (variable: weight + optical size) | SIL OFL 1.1 |
| Text, interface and exhibits | Source Sans 3 (variable: weight, italic) | SIL OFL 1.1 |
| Code and ids | Source Code Pro (variable: weight) | SIL OFL 1.1 |

All fonts are self-hosted in `assets/fonts/`, so no font is requested from a third-party server.

## Repository layout

```
dist/                 vici.css · vici.min.css · vici-tokens.css · vici-theme.js · vici.js · vici-icons.svg · tokens.json   (generated)
assets/fonts/         WOFF2 files + OFL licences
assets/logo/          Vertex logo, wordmarks, monogram, archived concepts as SVG                         (generated)
assets/marks/         other brands' logos for profile links (GitHub's Invertocat, LinkedIn's [in] logo), unchanged
assets/brand/         Victor Pflüger's portrait (original and a 96 px copy)
src/tokens/           tokens.json — the single source of truth (DTCG-style)
src/css/              base, shape (square corners and the round exceptions), layout, utilities, forced colours, components/*.css
src/js/vici.js        optional behaviours
src/icons/            one SVG per icon
src/docs/             documentation page sources, layout, docs styles
src/starters/         starter page sources
src/skill/            the Vici skill's SKILL.md, the plugin's README and the skill's scripts
src/brand/            outlined wordmark paths
scripts/              build.mjs, palette.mjs, checks, brand/wordmark.py
integrations/         Streamlit, Power BI, Python, Tailwind, the vici plugin for Claude              (generated)
.claude-plugin/       marketplace.json: this repository as a Claude plugin marketplace                  (generated)
index.html, start/, guidelines/, components/, brand/, starters/, llms.txt   documentation site       (generated)
```

## Working on Vici

Requires Node 18+. There are no dependencies to install.

```sh
node scripts/build.mjs      # regenerate dist/, docs pages, logos, integrations and the vici plugin
npm run check               # contrast, form, icons, fonts, docs, byline, guide, exhibits, logos, exports, build freshness
npm run palette             # after editing scripts/palette.mjs: regenerate the colour ramps and rebuild
npm run check:render        # optional: render every page in Chromium (needs Playwright)
python3 scripts/brand/wordmark.py   # after changing the wordmarks (needs fonttools, uharfbuzz, skia-pathops, shapely)
python3 scripts/brand/portrait.py   # after replacing assets/brand/portrait.jpg: makes the 96 px copy (needs Pillow)
```

Generated files are committed, so the CDN links and GitHub Pages work without a build server. `npm run check` fails if a
generated file is stale.

## Licence

- **Code, tokens, icons and documentation:** MIT. Use them in your own projects, commercial or not, and keep the
  copyright and permission notice.
- **Victor Pflüger's personal brand:** his name as a mark, his portrait (`assets/brand/`), the Vertex logo, the monogram
  options and the wordmarks (`assets/logo/`, `src/brand/`, and `scripts/lib/logos.mjs`, which draws them) are all rights
  reserved. If you build on Vici, put your own name, photo and logo in their place, and replace or remove
  `scripts/lib/logos.mjs`.
- **Fonts:** Source Serif 4, Source Sans 3 and Source Code Pro are under the SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`).
- **Other brands:** GitHub's Invertocat and LinkedIn's [in] logo in `assets/marks/` belong to GitHub and LinkedIn and are
  used unchanged, only to link to profiles, as their brand guidelines allow.

The full terms are in [LICENSE](LICENSE).
