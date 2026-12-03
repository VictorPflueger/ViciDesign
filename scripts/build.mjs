#!/usr/bin/env node
// Vici build — zero dependencies, Node 18+.
//
//   node scripts/build.mjs            build everything (dist/, docs pages, exports)
//   node scripts/build.mjs --check    build in memory and fail if any generated file is stale
//   node scripts/build.mjs --outputs  build in memory and list every file the build writes, one per line
//
// Sources:  src/tokens/tokens.json · src/css/** · src/js/vici.js · src/js/vici-theme.js · src/icons/*.svg
//           src/docs/** (page partials + layout) · src/brand/** (logo geometry) · src/skill/** (the Vici skill)
// Outputs:  dist/** · index.html + start/ guidelines/ components/ brand/ (docs site)
//           integrations/** (Streamlit, Power BI, Python, Tailwind, the vici plugin for Claude) · assets/logo/**
//           .claude-plugin/marketplace.json (the plugin's marketplace)

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, statSync, rmSync, rmdirSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { loadTokens, flatten, resolve, cssVarName } from './lib/tokens.mjs';
import { renderDocs } from './lib/docs.mjs';
import { buildLogos } from './lib/logos.mjs';
import { ICON, ICON_ATTR_STRING } from './lib/icons.mjs';
import { designMdProblems } from './lib/design-md.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CHECK = process.argv.includes('--check');
const PACKAGE = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const VERSION = PACKAGE.version;
// The docs' published address (package.json's homepage): llms.txt and the agent brief link to the pages under it.
const DOCS_URL = PACKAGE.homepage;
const outputs = new Map();
const emit = (path, content) => outputs.set(path.split(sep).join('/'), content);
const read = (path) => readFileSync(join(ROOT, path), 'utf8');

// ------------------------------------------------------------------ tokens
const tokens = loadTokens();
const flat = flatten(tokens);
const val = (path) => resolve(flat, flat[path].value);

const varName = cssVarName;

function cssValue(tok, path) {
  const v = tok.value;
  if (typeof v === 'string' && v.startsWith('{')) return `var(${varName(v.slice(1, -1))})`;
  if (tok.type === 'fontFamily') return v.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(', ');
  if (tok.type === 'cubicBezier') return `cubic-bezier(${v.join(', ')})`;
  return String(v);
}

const hexToRgbTriplet = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

function shadowCss(theme) {
  const color = hexToRgbTriplet(val(`theme.${theme}.shadow-color`));
  const boost = theme === 'dark' ? 2.6 : 1;
  const lines = [];
  for (const [path, tok] of Object.entries(flat)) {
    if (!path.startsWith('shadow.')) continue;
    const layers = tok.value.map((l) => `${l.offsetX} ${l.offsetY} ${l.blur} ${l.spread} rgb(${color} / ${Math.min(0.7, +(l.alpha * boost).toFixed(3))})`);
    lines.push(`  --vc-shadow-${path.split('.')[1]}: ${layers.join(', ')};`);
  }
  return lines;
}

const svgDataUri = (svg) =>
  `url("data:image/svg+xml,${svg.replace(/\s*\n\s*/g, ' ').replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').trim()}")`;

function themeAssets(theme) {
  const muted = val(`theme.${theme}.text-muted`);
  // The select's chevron is the set's chevron-down, in the theme's muted text colour.
  const chevron = read('src/icons/chevron-down.svg').replace(/currentColor/g, muted);
  // Other brands' logos as images (LinkedIn's [in] PNG) come in black; the dark theme shows
  // them white, the only other colour their owners allow (see .vc-platform-mark).
  const markFilter = theme === 'dark' ? 'brightness(0) invert(1)' : 'none';
  return [
    `  --vc-select-chevron: ${svgDataUri(chevron)};`,
    `  --vc-platform-mark-filter: ${markFilter};`,
  ];
}

// 1.x names that 2.0 renames or removes (src/tokens/renamed.json), emitted as aliases while the rebuild runs.
const renamed = JSON.parse(read('src/tokens/renamed.json'));
const entries = (o) => Object.entries(o || {}).filter(([k]) => !k.startsWith('$'));
const STEP_NAMES = Object.keys(tokens.color.merlot).filter((k) => !k.startsWith('$'));
const familyAliases = () => [...entries(renamed.families), ...entries(renamed.removedFamilies)]
  .flatMap(([from, to]) => STEP_NAMES.map((s) => `  --vc-${from}-${s}: var(--vc-${to}-${s});`));
const propertyAliases = () => entries(renamed.properties).map(([from, to]) => `  ${from}: var(${to});`);

function themeBlock(theme) {
  const lines = [`  color-scheme: ${theme};`];
  for (const [path, tok] of Object.entries(flat)) {
    if (path.startsWith(`theme.${theme}.`)) lines.push(`  ${varName(path)}: ${cssValue(tok, path)};`);
  }
  return [...lines, ...shadowCss(theme), ...themeAssets(theme), '  /* 1.x names, aliased until 2.0.0 (src/tokens/renamed.json) */', ...propertyAliases()];
}

function tokensCss() {
  const prim = [];
  for (const [path, tok] of Object.entries(flat)) {
    if (path.startsWith('theme.') || path.startsWith('shadow.')) continue;
    prim.push(`  ${varName(path)}: ${cssValue(tok, path)};`);
  }
  prim.push('  /* 1.x ramps, aliased until 2.0.0 (src/tokens/renamed.json) */', ...familyAliases());
  const light = themeBlock('light');
  const dark = themeBlock('dark');
  const indent = (arr) => arr.map((l) => '  ' + l).join('\n');
  return `/* Vici tokens v${VERSION} — generated from src/tokens/tokens.json. Do not edit by hand. */
@layer vici.tokens {
  :root {
${indent(prim)}
  }

  /* Light theme (default) */
  :root,
  [data-theme='light'] {
${indent(light)}
  }

  /* Dark theme: follows the OS unless a light theme is forced… */
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme='light']) {
${dark.map((l) => '    ' + l).join('\n')}
    }
  }

  /* …or when requested explicitly, on <html> or on any element. The brand footer and the band (the
     header, the bare strip and the guide's header) are always dark: merlot in either theme. */
  [data-theme='dark'],
  .vc-footer--brand,
  .vc-band,
  .vc-header,
  .vc-guide > .vc-dialog__header {
${indent(dark)}
  }

  /* Inverse surfaces take the opposite theme: dark on a light page, light on a dark one. */
  .vc-surface-inverse {
${indent(dark)}
  }
  @media (prefers-color-scheme: dark) {
    :where(:root:not([data-theme='light'])) .vc-surface-inverse {
${light.map((l) => '    ' + l).join('\n')}
    }
  }
  [data-theme='dark'] .vc-surface-inverse {
${indent(light)}
  }
  [data-theme='light'] .vc-surface-inverse {
${indent(dark)}
  }
}
`;
}

// ------------------------------------------------------------------- icons
const ICON_DIR = join(ROOT, 'src/icons');
const icons = readdirSync(ICON_DIR)
  .filter((f) => f.endsWith('.svg'))
  .sort()
  .map((f) => ({ name: f.slice(0, -4), svg: readFileSync(join(ICON_DIR, f), 'utf8').trim() }));

function iconsCss() {
  const vars = icons.map(({ name, svg }) => `    --vc-svg-${name}: ${svgDataUri(svg.replace(/currentColor/g, 'black'))};`);
  const classes = icons.map(({ name }) => `  .vc-icon--${name} { --_icon: var(--vc-svg-${name}); }`);
  return `/* Icons — ${icons.length} glyphs from src/icons, ruled on a ${ICON.size} px grid: one ${ICON.stroke} stroke, flat ends, mitred corners.
   Usage: <span class="vc-icon vc-icon--search" aria-hidden="true"></span>  (colour = currentColor) */
@layer vici.components {
  :root {
${vars.join('\n')}
  }
  .vc-icon {
    display: inline-block;
    flex: none;
    width: var(--vc-icon-size, 1.25rem);
    height: var(--vc-icon-size, 1.25rem);
    background-color: currentColor;
    -webkit-mask: var(--_icon) center / contain no-repeat;
    mask: var(--_icon) center / contain no-repeat;
    vertical-align: -0.22em;
  }
  .vc-icon--xs { --vc-icon-size: 0.875rem; }
  .vc-icon--sm { --vc-icon-size: 1rem; }
  .vc-icon--lg { --vc-icon-size: 1.5rem; }
  .vc-icon--xl { --vc-icon-size: 2rem; }
${classes.join('\n')}
}
`;
}

function iconSprite() {
  const symbols = icons.map(({ name, svg }) => {
    const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').trim();
    return `  <symbol id="vc-${name}" ${ICON_ATTR_STRING}>${inner.replace(/\s*\n\s*/g, '')}</symbol>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`;
}

// --------------------------------------------------------------------- css
const CSS_ORDER = [
  'src/css/base.css',
  'src/css/shape.css',
  'src/css/layout.css',
  'src/css/components/actions.css',
  'src/css/components/forms.css',
  'src/css/components/content.css',
  'src/css/components/navigation.css',
  'src/css/components/band.css',
  'src/css/components/feedback.css',
  'src/css/components/overlays.css',
  'src/css/components/data.css',
  'src/css/components/exhibit.css',
  'src/css/components/framework.css',
  'src/css/components/ring.css',
  'src/css/components/dropzone.css',
  'src/css/components/horizon.css',
  'src/css/components/live.css',
  'src/css/components/report.css',
];

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim() + '\n';
}

function bundleCss() {
  const banner = `/*!
 * Vici Design System v${VERSION} — https://github.com/VictorPflueger/ViciDesign
 * The Exhibit world: white paper, merlot #250010 as ink and band, the goal node's rose as the one highlighter, square corners and hairline rules · light and dark themes.
 * Fonts: Source Serif 4, Source Sans 3, Source Code Pro (SIL OFL 1.1, self-hosted in assets/fonts).
 */
@layer vici.tokens, vici.base, vici.layout, vici.components, vici.utilities;
`;
  const parts = [banner, read('src/css/fonts.css'), tokensCss(), ...CSS_ORDER.map(read), iconsCss(), read('src/css/utilities.css'), read('src/css/forced-colors.css')];
  return parts.join('\n');
}

// ------------------------------------------------------------- integrations
const theme = (name) => Object.fromEntries(Object.keys(flat).filter((p) => p.startsWith(`theme.${name}.`)).map((p) => [p.split('.')[2], val(p)]));
const palette = () => {
  const out = {};
  for (const p of Object.keys(flat)) {
    if (!p.startsWith('color.')) continue;
    const [, fam, step] = p.split('.');
    (out[fam] ||= {})[step] = val(p);
  }
  return out;
};

function streamlit(name) {
  const t = theme(name);
  const series = [1, 2, 3, 4, 5, 6].map((i) => `"${t[`data-${i}`]}"`).join(', ');
  return `# Vici theme for Streamlit (${name}) — generated by scripts/build.mjs from src/tokens/tokens.json.
# Copy this file to .streamlit/config.toml in your app. Streamlit's own sans-serif, serif and monospace
# faces are Source Sans, Source Serif and Source Code, Vici's families; corners are square, as in Vici.
[theme]
base = "${name}"
primaryColor = "${t.accent}"
backgroundColor = "${t.bg}"
secondaryBackgroundColor = "${t['bg-subtle']}"
textColor = "${t.text}"
linkColor = "${t['text-link']}"
borderColor = "${t.border}"
showWidgetBorder = true
baseRadius = "none"
font = "sans-serif"
headingFont = "serif"
codeFont = "monospace"
chartCategoricalColors = [${series}]
`;
}

// Vici's globe icon as a self-contained data URI in one colour, for places without Vici's CSS.
function globeDataUri(color) {
  const svg = read('src/icons/globe.svg').replace(/currentColor/g, color).replace(/\s+/g, ' ').trim();
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// A Streamlit helper that writes the profile-links byline with inline styles (Streamlit doesn't
// load Vici's stylesheet). Images come from the CDN, pinned to this release.
function streamlitByline() {
  const L = theme('light');
  const D = theme('dark');
  const P = JSON.parse(read('src/brand/profile.json'));
  return `"""Vici byline for Streamlit: "Built by", Victor Pflüger's portrait, his name and LinkedIn's [in]
logo as one link to his LinkedIn profile, then a globe linking to his website.

    import streamlit as st
    from vici_byline import vici_byline

    st.sidebar.markdown(vici_byline(), unsafe_allow_html=True)           # light theme
    st.sidebar.markdown(vici_byline(dark=True), unsafe_allow_html=True)  # dark theme

Streamlit doesn't load Vici's stylesheet, so everything is styled inline. The portrait and
LinkedIn's logo load from the jsDelivr CDN, pinned to Vici v${VERSION}. Generated by
scripts/build.mjs from src/tokens/tokens.json; see Brand > Profile links in the Vici docs.
The portrait and LinkedIn's logo are not covered by Vici's MIT licence (see LICENSE).
"""
from html import escape

VICI = "https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v${VERSION}"
LINKEDIN = "${P.linkedin}"
WEBSITE = "${P.website}"
GLOBE = "${globeDataUri(L.text)}"
GLOBE_DARK = "${globeDataUri(D.text)}"
HIDDEN = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap"


def vici_byline(dark: bool = False, label: str = "Built by") -> str:
    """HTML for st.markdown(..., unsafe_allow_html=True). dark=True for a dark Streamlit theme."""
    ink, muted = ("${D.text}", "${D['text-muted']}") if dark else ("${L.text}", "${L['text-muted']}")
    logo = "linkedin-white.png" if dark else "linkedin.png"
    return (
        f'<p style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0;'
        f'font-size:14px;line-height:1.3;color:{muted}">'
        f"<span>{escape(label)}</span>"
        f'<a href="{LINKEDIN}" rel="author" style="display:inline-flex;align-items:center;gap:8px;'
        f'min-height:40px;color:{ink};font-weight:600;text-decoration:none">'
        f'<img src="{VICI}/assets/brand/portrait-96.jpg" alt="" width="24" height="24" '
        f'style="width:24px;height:24px;object-fit:cover">'
        "<span>Victor Pflüger</span>"
        f'<img src="{VICI}/assets/marks/{logo}" alt="" height="21" style="height:21px;width:auto;margin-left:4px">'
        f'<span style="{HIDDEN}"> on LinkedIn</span>'
        "</a>"
        f'<a href="{WEBSITE}" rel="author" aria-label="Victor Pflüger&#39;s website" title="Website" '
        f'style="display:inline-grid;place-items:center;min-width:40px;min-height:40px;color:{ink}">'
        f'<img src="{GLOBE_DARK if dark else GLOBE}" alt="" width="20" height="20">'
        "</a></p>"
    )
`;
}

function powerbi(name) {
  const t = theme(name);
  const data = [1, 2, 3, 4, 5, 6].map((i) => t[`data-${i}`]);
  const font = 'Segoe UI';
  return JSON.stringify(
    {
      name: `Vici ${name === 'light' ? 'Light' : 'Dark'}`,
      dataColors: data,
      foreground: t.text,
      foregroundNeutralSecondary: t['text-muted'],
      foregroundNeutralTertiary: t['text-subtle'],
      background: t.surface,
      backgroundLight: t['bg-subtle'],
      backgroundNeutral: t.border,
      tableAccent: t.text,
      good: t['success-solid'],
      neutral: t['warning-solid'],
      bad: t['danger-solid'],
      maximum: t['seq-7'],
      center: t['seq-4'],
      minimum: t['seq-1'],
      null: t['data-rest'],
      hyperlink: t['text-link'],
      visitedHyperlink: t['accent-text'],
      // Exhibits are grey with one point (D6): bar and column charts start grey; mark the point's bar with
      // the point colour under Format > Columns > Colors. Several series take the six dataColors.
      visualStyles: Object.fromEntries(['barChart', 'clusteredBarChart', 'columnChart', 'clusteredColumnChart']
        .map((v) => [v, { '*': { dataPoint: [{ defaultColor: { solid: { color: t['data-rest'] } } }] } }])),
      textClasses: {
        callout: { fontSize: 28, fontFace: `${font} Semibold`, color: t.text },
        title: { fontSize: 12, fontFace: `${font} Semibold`, color: t.text },
        header: { fontSize: 12, fontFace: `${font} Semibold`, color: t.text },
        label: { fontSize: 10, fontFace: font, color: t['text-muted'] },
      },
    },
    null,
    2,
  ) + '\n';
}

function pythonModule() {
  const L = theme('light');
  const D = theme('dark');
  const pick = (t, keys) => keys.map((k) => t[k]);
  const fmt = (o) => JSON.stringify(o, null, 4).replace(/"([^"]+)":/g, '"$1":');
  const cat = (t) => pick(t, ['data-1', 'data-2', 'data-3', 'data-4', 'data-5', 'data-6']);
  const seq = (t) => pick(t, ['seq-1', 'seq-2', 'seq-3', 'seq-4', 'seq-5', 'seq-6', 'seq-7']);
  const div = (t) => pick(t, ['div-1', 'div-2', 'div-3', 'div-4', 'div-5', 'div-6', 'div-7']);
  const textFace = val('font.family.text').filter((f) => !/^(ui-|system-ui$)/.test(f)); // CSS-only names mean nothing to matplotlib
  return `"""Vici palette for Python charts — generated by scripts/build.mjs, do not edit.

A chart is grey with one point: everything in REST, the one figure that matters in POINT. The six
CATEGORICAL series are for a chart that compares categories; beyond six, use a table.

    from vici_palette import POINT, REST, colors, use_matplotlib, plotly_template
    use_matplotlib()                                         # grey bars and lines, Source Sans 3
    plt.bar(names, values, color=colors(len(values), point=2))   # the third bar is the point
    plt.plot(x, focus, color=POINT)                          # the line that matters
    fig.update_layout(template=plotly_template("dark"))
"""

VERSION = "${VERSION}"

COLORS = ${fmt(palette())}

LIGHT = ${fmt(L)}

DARK = ${fmt(D)}

POINT = "${L['data-point']}"
POINT_DARK = "${D['data-point']}"
REST = "${L['data-rest']}"
REST_DARK = "${D['data-rest']}"
CATEGORICAL = ${JSON.stringify(cat(L))}
CATEGORICAL_DARK = ${JSON.stringify(cat(D))}
SEQUENTIAL = ${JSON.stringify(seq(L))}
SEQUENTIAL_DARK = ${JSON.stringify(seq(D))}
DIVERGING = ${JSON.stringify(div(L))}
DIVERGING_DARK = ${JSON.stringify(div(D))}

FONT_FAMILY = ${JSON.stringify(textFace)}
MARKER = "s"  # points are squares, as everything in Vici


def theme(name="light"):
    """Return the semantic colour dict for 'light' or 'dark'."""
    if name not in ("light", "dark"):
        raise ValueError("theme must be 'light' or 'dark'")
    return LIGHT if name == "light" else DARK


def cycle(name="light", categorical=False):
    """The colours charts take in turn: the rest grey alone, or the six series for categories."""
    theme(name)
    if categorical:
        return list(CATEGORICAL if name == "light" else CATEGORICAL_DARK)
    return [REST if name == "light" else REST_DARK]


def colors(n, point=None, name="light"):
    """n colours for n bars or points: all grey, and the one at index point in the point colour."""
    theme(name)
    rest, mark = (REST, POINT) if name == "light" else (REST_DARK, POINT_DARK)
    return [mark if i == point else rest for i in range(n)]


def use_matplotlib(name="light", categorical=False):
    """Apply Vici's colours and type to matplotlib's rcParams: grey with one point by default."""
    import matplotlib as mpl
    from cycler import cycler

    t = theme(name)
    mpl.rcParams.update({
        "axes.prop_cycle": cycler(color=cycle(name, categorical)),
        "figure.facecolor": t["surface"],
        "axes.facecolor": t["surface"],
        "savefig.facecolor": t["surface"],
        "axes.edgecolor": t["chart-axis"],
        "axes.labelcolor": t["text-muted"],
        "axes.titlecolor": t["text"],
        "axes.titleweight": "semibold",
        "axes.grid": True,
        "axes.grid.axis": "y",
        "axes.axisbelow": True,
        "grid.color": t["chart-grid"],
        "grid.linewidth": 0.6,
        "axes.spines.top": False,
        "axes.spines.right": False,
        "axes.spines.left": False,
        "xtick.color": t["chart-axis"],
        "ytick.color": t["chart-axis"],
        "ytick.left": False,
        "text.color": t["text"],
        "font.family": "sans-serif",
        "font.sans-serif": FONT_FAMILY,
        "lines.linewidth": 2,
        "lines.marker": "None",
        "lines.markersize": 5,
        "scatter.marker": MARKER,
        "patch.linewidth": 0,
    })


def plotly_template(name="light", categorical=False):
    """Return a plotly layout template in Vici's colours: grey with one point by default."""
    import plotly.graph_objects as go

    t = theme(name)
    axis = dict(gridcolor=t["chart-grid"], linecolor=t["chart-axis"], tickfont=dict(color=t["chart-axis"]), zeroline=False)
    return go.layout.Template(
        layout=dict(
            colorway=cycle(name, categorical),
            font=dict(family=", ".join(FONT_FAMILY), color=t["text"]),
            paper_bgcolor=t["surface"],
            plot_bgcolor=t["surface"],
            xaxis=dict(axis, showgrid=False),
            yaxis=dict(axis, showline=False),
            colorscale=dict(sequential=SEQUENTIAL if name == "light" else SEQUENTIAL_DARK,
                            diverging=DIVERGING if name == "light" else DIVERGING_DARK),
        ),
        data=dict(scatter=[go.Scatter(marker=dict(symbol="square"))]),
    )
`;
}

function tailwindTheme() {
  const lines = [];
  for (const [fam, steps] of Object.entries(palette())) {
    for (const [step, hex] of Object.entries(steps)) lines.push(`  --color-${fam}-${step}: ${hex};`);
  }
  // The Exhibit world's roles, in the light theme: text-ink on bg-paper, the band, the point and the rest of a
  // chart, the highlighter, the goal node's marker, links and hairline rules.
  const L = theme('light');
  const roles = [['ink', 'text'], ['paper', 'bg'], ['band', 'band'], ['point', 'data-point'], ['rest', 'data-rest'], ['highlight', 'highlight'], ['marker', 'marker'], ['link', 'text-link'], ['rule', 'border']];
  for (const [name, role] of roles) lines.push(`  --color-${name}: ${L[role]};`);
  const fam = (k) => cssValue(flat[`font.family.${k}`], `font.family.${k}`);
  lines.push(`  --font-display: ${fam('display')};`, `  --font-serif: ${fam('display')};`, `  --font-sans: ${fam('text')};`, `  --font-mono: ${fam('mono')};`);
  for (const p of Object.keys(flat).filter((x) => x.startsWith('radius.'))) lines.push(`  --radius-${p.split('.')[1]}: ${val(p)};`);
  for (const p of Object.keys(flat).filter((x) => x.startsWith('easing.'))) lines.push(`  --ease-${p.split('.')[1]}: cubic-bezier(${val(p).join(', ')});`);
  for (const p of Object.keys(flat).filter((x) => x.startsWith('breakpoint.'))) lines.push(`  --breakpoint-${p.split('.')[1]}: ${val(p)};`);
  lines.push('  --spacing: 4px;');
  return `/* Vici tokens as a Tailwind CSS v4 theme — generated by scripts/build.mjs.
   @import "tailwindcss";
   @import "./vici-theme.css";
   Then: bg-paper text-ink font-serif border-rule bg-highlight text-point … (load the fonts via dist/vici.css or
   assets/fonts). Every radius is 0, as in Vici. */
@theme {
${lines.join('\n')}
}
`;
}

function tokensJson() {
  const out = { version: VERSION, color: palette(), light: theme('light'), dark: theme('dark') };
  for (const [path, tok] of Object.entries(flat)) {
    if (path.startsWith('color.') || path.startsWith('theme.')) continue;
    const parts = path.split('.');
    let node = out;
    for (const k of parts.slice(0, -1)) node = node[k] ||= {};
    node[parts.at(-1)] = resolve(flat, tok.value);
  }
  return JSON.stringify(out, null, 2) + '\n';
}

// ------------------------------------------------------------------ build
const css = bundleCss();
const minCss = minifyCss(css);
emit('dist/vici.css', css);
emit('dist/vici.min.css', minCss);
emit('dist/vici-tokens.css', tokensCss());
const viciJs = read('src/js/vici.js');
if (!viciJs.includes("'__VICI_VERSION__'")) throw new Error('src/js/vici.js must carry the version placeholder');
emit('dist/vici.js', viciJs.replace("'__VICI_VERSION__'", `'${VERSION}'`));
// The theme before the first paint, as a file, for pages whose policy allows no inline script.
emit('dist/vici-theme.js', read('src/js/vici-theme.js'));
emit('dist/vici-icons.svg', iconSprite());
emit('dist/tokens.json', tokensJson());
emit('integrations/streamlit/config.toml', streamlit('light'));
emit('integrations/streamlit/config-dark.toml', streamlit('dark'));
emit('integrations/streamlit/vici_byline.py', streamlitByline());
emit('integrations/powerbi/vici-light.json', powerbi('light'));
emit('integrations/powerbi/vici-dark.json', powerbi('dark'));
emit('integrations/python/vici_palette.py', pythonModule());
emit('integrations/tailwind/vici-theme.css', tailwindTheme());

for (const [path, content] of buildLogos({ root: ROOT })) emit(path, content);
const dist = [...outputs.keys()].filter((p) => p.startsWith('dist/'));
for (const [path, content] of renderDocs({ root: ROOT, version: VERSION, docsUrl: DOCS_URL, tokens, flat, icons, css, dist, generated: (path) => outputs.get(path), stats: { minCss: Buffer.byteLength(minCss), gzCss: gzipSync(minCss, { level: 9 }).length } })) emit(path, content);

// ------------------------------------------------------------ outputs list
// Checks that must tell sources from generated files (check-profile) read this list; nothing is written.
if (process.argv.includes('--outputs')) {
  console.log([...outputs.keys()].sort().join('\n'));
  process.exit(0);
}

// ------------------------------------------------------------ write / check
const GENERATED_HTML_MARKER = '<meta name="generator" content="vici-build">';
function generatedHtmlOnDisk() {
  const found = [];
  const walk = (dir) => {
    for (const entry of readdirSync(join(ROOT, dir))) {
      const rel = dir ? `${dir}/${entry}` : entry;
      if (/^(node_modules|\.git|\.unlazy|src|dist|assets|scripts|integrations)$/.test(rel)) continue;
      const abs = join(ROOT, rel);
      if (statSync(abs).isDirectory()) walk(rel);
      else if (entry.endsWith('.html') && readFileSync(abs, 'utf8').includes(GENERATED_HTML_MARKER)) found.push(rel);
    }
  };
  walk('');
  return found;
}

// Everything in these folders is generated (the logo files, and the vici plugin with its marketplace), so a file
// there without a source is left over.
const GENERATED_DIRS = ['assets/logo', 'integrations/claude', '.claude-plugin'];
function filesOnDisk(dir) {
  if (!existsSync(join(ROOT, dir))) return [];
  return readdirSync(join(ROOT, dir)).flatMap((entry) => {
    const rel = `${dir}/${entry}`;
    return statSync(join(ROOT, rel)).isDirectory() ? filesOnDisk(rel) : [rel];
  });
}
const generatedDirFiles = () => GENERATED_DIRS.flatMap((dir) => filesOnDisk(dir));

if (CHECK) {
  const stale = [];
  for (const [path, content] of outputs) {
    const abs = join(ROOT, path);
    if (!existsSync(abs)) { stale.push(`missing  ${path}`); continue; }
    const disk = readFileSync(abs);
    const fresh = Buffer.isBuffer(content) ? content : Buffer.from(content);
    if (!disk.equals(fresh)) stale.push(`changed  ${path}`);
  }
  for (const path of generatedHtmlOnDisk()) if (!outputs.has(path)) stale.push(`orphan   ${path}`);
  for (const path of generatedDirFiles()) if (!outputs.has(path)) stale.push(`orphan   ${path}`);
  // DESIGN.md is written by Impeccable's documenter, not by this build; its colours must still be the tokens'.
  const designPath = join(ROOT, 'DESIGN.md');
  const drift = designMdProblems(existsSync(designPath) ? readFileSync(designPath, 'utf8') : null, theme('light'));
  if (stale.length || drift.length) {
    if (stale.length) console.error(stale.join('\n'));
    if (stale.length) console.error(`\n${stale.length} generated file(s) out of date — run: node scripts/build.mjs`);
    if (drift.length) console.error(`${drift.join('\n')}\nDESIGN.md drifts from src/tokens/tokens.json: correct its frontmatter colours, or let Impeccable's documenter refresh it.`);
    process.exit(1);
  }
  console.log(`${outputs.size} generated files match their sources; DESIGN.md's colours match the tokens.`);
  console.log('BUILD UP TO DATE');
} else {
  // remove generated files whose source is gone, then any folders that left empty
  for (const path of generatedDirFiles()) {
    if (outputs.has(path)) continue;
    rmSync(join(ROOT, path));
    console.log(`Removed ${path}: no source writes it any more.`);
  }
  const pruneEmpty = (dir, top) => {
    const abs = join(ROOT, dir);
    for (const entry of readdirSync(abs)) if (statSync(join(abs, entry)).isDirectory()) pruneEmpty(`${dir}/${entry}`, top);
    if (dir !== top && readdirSync(abs).length === 0) rmdirSync(abs);
  };
  for (const dir of GENERATED_DIRS) if (existsSync(join(ROOT, dir))) pruneEmpty(dir, dir);
  for (const [path, content] of outputs) {
    const abs = join(ROOT, path);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, content);
  }
  console.log(`Built ${outputs.size} files (v${VERSION}).`);
}
