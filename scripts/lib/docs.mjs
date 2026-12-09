// Renders the documentation site from src/docs. Pages are HTML partials with a front-matter
// comment; the build wraps them in src/docs/layout.html, turns <!-- demo --> blocks into live
// previews with copyable code, and replaces <!-- @widget --> markers with tables and swatches
// computed from the tokens — so the docs can never drift from the system.

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { designReference, designWithReference } from './design-md.mjs';
import { join, posix } from 'node:path';
import { resolve, cssVarName } from './tokens.mjs';
import { cssClasses, classPlaces, searchIndex, searchIndexScript, tokenId } from './search.mjs';
import { markdownHtml } from './markdown.mjs';
import { renderLlms } from './llms.mjs';
import { pluginFiles } from './skill.mjs';
import { contrast, hexToOklch, deltaOk, simulate } from './color.mjs';
import { logoMarkSvg, viciWordmarkSvg } from './logos.mjs';
import { SEPARATION, DANGER_SUCCESS_LIGHTNESS_GAP } from './separation.mjs';
import { NAMES_1X, migrationEntries, entryFor, shippedNames, display, label } from './migration.mjs';

const SECTIONS = ['Start', 'Guidelines', 'Components', 'Brand'];

// The five starters in the order the docs list them, with what each is for. The rest of a starter's row comes
// from its file in src/starters/: the title of its How it works guide, and its copy for a prototype's vici/ folder.
const STARTER_ROWS = [
  { name: 'app', label: 'App', purpose: "A prototype screen: an agent's run, its decisions and the key figures they move" },
  { name: 'dashboard', label: 'Dashboard', purpose: 'A demo of figures and charts' },
  { name: 'blank', label: 'Blank', purpose: 'A prototype you lay out yourself, under a strict content security policy' },
  { name: 'landing', label: 'Landing', purpose: 'A personal website' },
  { name: 'deck', label: 'Deck', purpose: 'A presentation: read by scrolling, presented page by page, printed as a handout' },
];
/** Where a page that uses Vici keeps it: dist/ and assets/ copied into vici/ beside the page. */
export const VENDOR_DIR = 'vici/';
// What a page's vici/ folder holds: every file the build writes to dist/, and the folders of assets/ a page loads.
// The build fails when dist/ gains a file this list doesn't name, or loses one it names, so Getting started can't drift.
const VICI_FILES = [
  [['dist/vici.css', 'dist/vici.min.css'], 'The whole system: fonts, tokens, both themes, base styles, layout, components, icons and utilities. Link one of the two; the second is minified.'],
  [['dist/vici-theme.js'], 'Sets the theme the reader chose before the page first paints. Load it in the head, without <code>defer</code>.'],
  [['dist/vici.js'], 'The optional script: the theme toggle, the How it works guide, dialogs, tabs, menus, toasts, sorting, copying, key figures and printing a report.'],
  [['dist/vici-tokens.css'], 'The custom properties alone, for a page that brings its own components.'],
  [['dist/vici-icons.svg'], 'Every icon in one sprite, for <code>&lt;use href="vici/dist/vici-icons.svg#vc-search"&gt;</code>.'],
  [['dist/tokens.json'], "Every token's value, resolved, for scripts and other tools."],
  [['assets/fonts/'], 'Source Serif 4, Source Sans 3 and Source Code Pro as WOFF2 files, each with its licence. The stylesheet loads them from here.'],
  [['assets/brand/', 'assets/marks/'], "Victor's portrait and LinkedIn's logo, for the byline, and in <code>assets/brand/icons/</code> his logo as PNG and ICO files for places that take no SVG."],
  [['assets/logo/'], "Vertex, Victor's logo: the favicon and the files for a header."],
];

const SEMANTIC_NOTES = {
  bg: 'Page canvas',
  'bg-subtle': 'Alternate sections, sidebars, table headers',
  'bg-sunken': 'Wells and code blocks',
  surface: 'Cards, inputs, panels',
  'surface-raised': 'Menus, dialogs, toasts',
  'surface-hover': 'Hover state of neutral items',
  'surface-pressed': 'Pressed state of neutral items',
  'surface-selected': 'Selected rows and items',
  'surface-inverse': 'Tooltips and inverted chips',
  scrim: 'Dialog backdrop (used at 55%)',
  text: 'Body text and headings',
  'text-muted': 'Secondary text, labels',
  'text-subtle': 'Placeholders, meta text',
  'text-disabled': 'Disabled text (exempt from contrast rules)',
  'text-inverse': 'Text on inverse surfaces',
  'text-link': 'Links',
  'text-link-hover': 'Links on hover',
  'border-subtle': 'Dividers, card outlines',
  border: 'Default borders',
  'border-strong': 'Input outlines, unchecked controls (≥ 3:1)',
  accent: 'Primary actions, checked controls',
  'accent-hover': 'Primary hover',
  'accent-pressed': 'Primary pressed',
  'on-accent': 'Text and icons on accent',
  band: 'The merlot band: the tracker and the docs header',
  'band-hover': 'Hover on the band',
  'on-band': 'Text and icons on the band',
  'on-band-muted': 'Quieter text on the band',
  point: 'The one marked datum in an exhibit, and its value',
  highlight: 'The highlighter on words and the current row',
  marker: "Vertex's goal node: the tracker's underline",
  'accent-text': 'Brand-coloured text and icons',
  focus: 'Focus rings (≥ 3:1 on every surface)',
  'shadow-color': 'Tint of all shadows',
  rating: 'Filled rating cells',
  knob: 'Switch knob',
  track: 'Progress and slider tracks',
  'chart-grid': 'Chart gridlines',
  'chart-axis': 'Chart axis labels',
};

// ---------------------------------------------------------------- helpers
/** A token's value as the Tokens page and the search show it: a shadow's layers in words, a curve as cubic-bezier(). */
function tokenValue(flat, path, tok) {
  const r = resolve(flat, tok.value);
  if (Array.isArray(r) && typeof r[0] === 'object') return 'layered shadow (see Elevation)';
  if (Array.isArray(r)) return tok.type === 'cubicBezier' ? `cubic-bezier(${r.join(', ')})` : r.join(', ');
  return String(r);
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A copy button's face: the copy icon and its label. docs.js turns it into Copied or Copy failed for a moment. */
const copyFace = (label) => `<span class="vc-icon vc-icon--copy" aria-hidden="true"></span>${label}`;

/** A plain-text file the build publishes in start/, as a page shows it: its name, a link to it, a copy button and the text, folded. */
function plainTextFile({ text, file, id, copy, read }) {
  const body = text.trim();
  return `<div class="doc-brief">
  <div class="doc-brief__bar">
    <span class="doc-brief__file"><span class="vc-icon vc-icon--memo" aria-hidden="true"></span>${file}</span>
    <div class="vc-cluster vc-cluster--sm">
      <a class="vc-button vc-button--ghost vc-button--sm" href="{{root}}start/${file}">Open the file</a>
      <button type="button" class="vc-button vc-button--sm doc-copy" data-vc-copy="#${id}" data-vc-label="${copy}">${copyFace(copy)}</button>
    </div>
  </div>
  <div class="doc-demo__code doc-brief__text">
    <details><summary>${read} (${body.split('\n').length} lines)</summary><pre><code id="${id}">${esc(body)}</code></pre></details>
  </div>
</div>`;
}

/** The script that carries the starters' copies for vici/ to the docs' Copy buttons. */
const startersScript = (copies) => `// Generated by scripts/build.mjs from src/starters/: each starter as starters/ has it, with its links into
// ${VENDOR_DIR} instead of ../, for the Copy buttons on the docs (assets/docs/docs.js). Edit the starters, not this file.
window.ViciStarters = ${JSON.stringify(copies, null, 1)};
`;

/** The plain-text LICENSE as HTML, word for word: the file wraps at 80 columns, so its lines are
 *  joined into paragraphs that reflow on a phone. A heading underlined with dashes becomes a bold
 *  line (the dashes go), "- " items become a list, and a block of short lines keeps its breaks. */
export function licenceHtml(text) {
  const blocks = text.trim().split(/\n(?:[ \t]*\n)+/).map((b) => b.split('\n').map((l) => l.trimEnd())).filter((b) => b.some((l) => l.trim()));
  return blocks.map((lines) => {
    if (lines.length === 2 && /^-{3,}$/.test(lines[1].trim())) return `<p class="doc-licence__heading">${esc(lines[0].trim())}</p>`;
    if (/^\s*- /.test(lines[0])) {
      const items = [];
      for (const l of lines) {
        if (/^\s*- /.test(l)) items.push(l.replace(/^\s*- /, ''));
        else items[items.length - 1] += ' ' + l.trim();
      }
      return `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    }
    if (lines.length > 1 && lines.every((l) => l.trim().length < 40)) return `<p>${lines.map((l) => esc(l.trim())).join('<br>')}</p>`;
    return `<p>${esc(lines.map((l) => l.trim()).join(' '))}</p>`;
  }).join('\n');
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function dedent(text) {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join('\n');
}

/** Tiny HTML highlighter: tags, attribute names, attribute values, comments. */
function highlight(code) {
  let out = '';
  let i = 0;
  const re = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>/g;
  let m;
  while ((m = re.exec(code))) {
    out += esc(code.slice(i, m.index));
    const tok = m[0];
    if (tok.startsWith('<!--')) {
      out += `<span class="tk-comment">${esc(tok)}</span>`;
    } else {
      const parts = tok.match(/^<(\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?)>$/);
      if (!parts) { out += esc(tok); i = re.lastIndex; continue; }
      const [, slash, name, attrs, selfClose] = parts;
      const attrsHtml = attrs.replace(/([^\s=]+)(=)?("[^"]*"|'[^']*')?/g, (all, n, eq, v) => {
        if (!n.trim()) return esc(all);
        return `<span class="tk-attr">${esc(n)}</span>${eq ? '=' : ''}${v ? `<span class="tk-str">${esc(v)}</span>` : ''}`;
      });
      out += `<span class="tk-punct">&lt;${slash}</span><span class="tk-tag">${name}</span>${attrsHtml}<span class="tk-punct">${selfClose}&gt;</span>`;
    }
    i = re.lastIndex;
  }
  return out + esc(code.slice(i));
}

function frontMatter(src) {
  const m = src.match(/^<!--\n([\s\S]*?)\n-->\n?/);
  const meta = {};
  if (m) {
    for (const line of m[1].split('\n')) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) meta[kv[1]] = kv[2].trim();
    }
  }
  return { meta, body: m ? src.slice(m[0].length) : src };
}

function walk(dir, base = '') {
  const out = [];
  for (const entry of readdirSync(join(dir, base)).sort()) {
    const rel = base ? `${base}/${entry}` : entry;
    if (statSync(join(dir, rel)).isDirectory()) out.push(...walk(dir, rel));
    else if (entry.endsWith('.html')) out.push(rel);
  }
  return out;
}

// label ink for a swatch: white or merlot, or black where neither reaches 4.5:1 (a few mid-tones)
const readable = (hex) => {
  const w = contrast(hex, '#ffffff');
  const m = contrast(hex, '#250010');
  if (Math.max(w, m) >= 4.5) return w >= m ? '#ffffff' : '#250010';
  return contrast(hex, '#000000') >= w ? '#000000' : '#ffffff';
};


// ---------------------------------------------------------------- charts
// Small, dependency-free SVG charts for the docs, drawn from a real series. Colours come from the theme tokens
// through CSS variables, so every chart follows light and dark mode. The starters draw their own exhibits.
const n1 = (x) => Math.round(x * 10) / 10;
// The rebuild's own record, a real series for the charts: gates met after each task's evidence run, Tasks 4 to 15
// (the commits "Gates: evidence on the Task N commits" in git, from rework/GATES.md).
const GATES_MET = { total: 53, tasks: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], met: [24, 24, 25, 25, 25, 25, 25, 28, 30, 30, 31, 31] };

export const CHARTS = {
  // A line chart drawn at the width it is shown at (an argument, default 600), so its labels are never scaled;
  // .vc-chart__plot scrolls when the column is narrower. Grey with one point: the line in the rest's grey and the
  // latest reading a square in the point colour, labelled.
  gates(arg) {
    const { tasks, met, total } = GATES_MET;
    const W = Number(arg) || 600, H = 240, L = 36, B = 30, T = 14, R = 84;
    const max = 55;
    const ih = H - T - B;
    const x = (i) => L + (i * (W - L - R)) / (tasks.length - 1);
    const y = (v) => T + ih - (v / max) * ih;
    let out = '';
    for (let v = 0; v <= 50; v += 10) out += `<line class="vc-chart__grid" x1="${L}" x2="${W - R}" y1="${n1(y(v))}" y2="${n1(y(v))}"/><text class="vc-chart__axis" x="${L - 8}" y="${n1(y(v) + 4)}" text-anchor="end">${v}</text>`;
    tasks.forEach((t, i) => { out += `<text class="vc-chart__axis" x="${n1(x(i))}" y="${H - 8}" text-anchor="middle">${t}</text>`; });
    out += `<path d="${met.map((v, i) => `${i ? 'L' : 'M'}${n1(x(i))} ${n1(y(v))}`).join(' ')}" fill="none" style="stroke:var(--vc-data-rest)" stroke-width="2"/>`;
    const lx = x(tasks.length - 1), ly = y(met.at(-1));
    out += `<rect x="${n1(lx - 4)}" y="${n1(ly - 4)}" width="8" height="8" style="fill:var(--vc-data-point)"/>`;
    out += `<text class="vc-chart__axis" x="${n1(lx + 12)}" y="${n1(ly + 4)}" style="fill:var(--vc-data-point);font-weight:600">${met.at(-1)} of ${total}</text>`;
    return `<figure class="vc-chart"><figcaption><p class="vc-chart__title">Gates met while Vici 2.0 was rebuilt</p><p class="vc-chart__subtitle">Of ${total}, after the evidence run of each task, Tasks ${tasks[0]} to ${tasks.at(-1)}</p></figcaption><div class="vc-chart__plot"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Line chart: gates met rise from ${met[0]} after Task ${tasks[0]} to ${met.at(-1)} after Task ${tasks.at(-1)}, of ${total}.">${out}</svg></div><p class="vc-chart__source">Source: the evidence runs in <code>history/rework/GATES.md</code>, 3 December 2026.</p></figure>`;
  },

  // The same series as a sparkline: the line and its faint ground in grey, the latest reading a square in the
  // point colour (data.css).
  'gates-sparkline'() {
    const vals = GATES_MET.met;
    const W = 200, H = 44, pad = 4;
    const min = Math.min(...vals), max = Math.max(...vals);
    const x = (i) => pad + (i * (W - 2 * pad)) / (vals.length - 1);
    const y = (v) => pad + (H - 2 * pad) * (1 - (v - min) / (max - min || 1));
    const line = vals.map((v, i) => `${i ? 'L' : 'M'}${n1(x(i))} ${n1(y(v))}`).join(' ');
    const area = `${line} L${n1(x(vals.length - 1))} ${H} L${n1(x(0))} ${H} Z`;
    const lx = x(vals.length - 1), ly = y(vals.at(-1));
    return `<svg class="vc-sparkline" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="vc-sparkline__area" d="${area}"/><path class="vc-sparkline__line" d="${line}"/><rect class="vc-sparkline__marker" x="${n1(lx - 3.5)}" y="${n1(ly - 3.5)}" width="7" height="7"/></svg>`;
  },
};

// ---------------------------------------------------------------- widgets
function makeWidgets(ctx) {
  const { flat, icons, pages } = ctx;
  const v = (p) => resolve(flat, flat[p].value);
  const has = (p) => Boolean(flat[p]);
  const families = [...new Set(Object.keys(flat).filter((p) => p.startsWith('color.')).map((p) => p.split('.')[1]))];
  const stepsOf = (fam) => Object.keys(flat).filter((p) => p.startsWith(`color.${fam}.`)).map((p) => p.split('.')[2]);
  const famDesc = (fam) => {
    let node = ctx.tokens.color[fam];
    return node && node.$description ? node.$description : '';
  };
  const theme = (name) => Object.fromEntries(Object.keys(flat).filter((p) => p.startsWith(`theme.${name}.`)).map((p) => [p.split('.')[2], v(p)]));
  const L = theme('light');
  const D = theme('dark');

  const swatch = (fam, step) => {
    const hex = v(`color.${fam}.${step}`);
    const [l, c, h] = hexToOklch(hex);
    return `<button type="button" class="doc-swatch" style="--sw:${hex};color:${readable(hex)}" data-vc-copy="${hex}" data-vc-label="Copy ${hex}" aria-label="Copy ${fam} ${step}: ${hex}" title="oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})"><span class="doc-swatch__step">${step}</span><span class="doc-swatch__hex">${hex.slice(1)}</span></button>`;
  };

  // <!-- @widget n --> on a table the build measures makes it Exhibit n: its caption over the ink rule, the table and
  // a source line that says how the build measured it (guidelines are exhibits too).
  const exhibit = (n, caption, table, source) => `<figure class="vc-exhibit">
  <figcaption><span class="vc-exhibit__no">Exhibit ${esc(n)}</span>${caption}</figcaption>
  ${table}
  <p class="vc-exhibit__source">Source: ${source}</p>
</figure>`;

  // The move from 1.x, counted once: what became of each name 1.x shipped, by the stylesheet this build writes.
  let moved;
  const migration = () => {
    if (moved) return moved;
    const entries = migrationEntries();
    const shipped = shippedNames(ctx.css || '');
    const count = (kind, names) => {
      const c = { all: names.length, kept: 0, renamed: 0, removed: 0 };
      for (const n of names) {
        if ((kind === 'class' ? shipped.classes : shipped.properties).has(n)) c.kept++;
        else if (entryFor(kind, n, entries)?.to) c.renamed++;
        else c.removed++;
      }
      return c;
    };
    moved = { entries, counts: { classes: count('class', NAMES_1X.classes), properties: count('property', NAMES_1X.properties), knobs: count('property', NAMES_1X.knobs) } };
    return moved;
  };

  const ratioBadge = (r) => {
    const level = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large / UI' : 'fail';
    const tone = r >= 4.5 ? 'success' : r >= 3 ? 'warning' : 'danger';
    return `<span class="vc-tag vc-tag--sm vc-tag--${tone}">${level}</span>`;
  };

  const table = {
    version: () => ctx.version,

    'css-size': () => `about ${Math.round(ctx.stats.gzCss / 1024)} KB (minified and gzipped)`,

    palette: () =>
      families
        .map((fam) => {
          const steps = stepsOf(fam);
          // numbered steps form the ramp; named steps (the night tints) get a row of their own
          const numbered = steps.filter((st) => /^\d+$/.test(st));
          const named = steps.filter((st) => !/^\d+$/.test(st));
          const ramp = (list) => `<div class="doc-family__ramp" style="--n:${list.length}">${list.map((st) => swatch(fam, st)).join('')}</div>`;
          return `<section class="doc-family" aria-labelledby="family-${fam}">
  <div class="doc-family__head"><h3 id="family-${fam}" class="doc-family__name">${fam[0].toUpperCase() + fam.slice(1)}</h3><p class="doc-family__role">${esc(famDesc(fam))}</p></div>
  ${ramp(numbered)}${named.length ? `\n  <p class="doc-family__sub">Tints for the dark theme's highlighter and status grounds</p>\n  ${ramp(named)}` : ''}
</section>`;
        })
        .join('\n'),

    'semantic-colors': () => {
      const groups = [
        ['Surfaces', ['bg', 'bg-subtle', 'bg-sunken', 'surface', 'surface-raised', 'surface-hover', 'surface-pressed', 'surface-selected', 'surface-inverse', 'scrim']],
        ['Text', ['text', 'text-muted', 'text-subtle', 'text-disabled', 'text-inverse', 'text-link', 'text-link-hover']],
        ['Borders & focus', ['border-subtle', 'border', 'border-strong', 'focus']],
        ['Accent', ['accent', 'accent-hover', 'accent-pressed', 'on-accent', 'accent-text']],
        ['Exhibit', ['band', 'band-hover', 'on-band', 'on-band-muted', 'point', 'highlight', 'marker']],
        ['Component helpers', ['rating', 'knob', 'track', 'chart-grid', 'chart-axis', 'shadow-color']],
      ];
      const cell = (hex) => `<span class="doc-chip-swatch" style="--sw:${hex}"></span><code>${hex}</code>`;
      return groups
        .map(([title, keys]) => `<h3 id="semantic-${slugify(title)}">${title}</h3>
<div class="vc-table-wrap"><table class="vc-table vc-table--compact doc-token-table">
<thead><tr><th scope="col">Token</th><th scope="col">Use</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
<tbody>${keys
          .filter((k) => L[k])
          .map((k) => `<tr><th scope="row"><code>--vc-${k}</code></th><td>${esc(SEMANTIC_NOTES[k] || '')}</td><td>${cell(L[k])}</td><td>${cell(D[k])}</td></tr>`)
          .join('')}</tbody></table></div>`)
        .join('\n');
    },

    'status-colors': () => {
      const tones = [
        ['info', 'Information, neutral system notices', 'Blue'],
        ['success', 'Success, positive results, completion', 'Green'],
        ['warning', 'Warnings, pending states, needs attention', 'Amber'],
        ['danger', 'Errors, destructive actions, negative trends', 'Red'],
        ['neutral', 'Default, inactive, archived', 'Neutral'],
      ];
      return `<div class="vc-table-wrap"><table class="vc-table doc-token-table">
<thead><tr><th scope="col">Tone</th><th scope="col">Family</th><th scope="col">Meaning</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
<tbody>${tones
        .map(([t, meaning, fam]) => {
          const sample = (T) => `<span class="doc-tone-sample" style="background:${T[`${t}-bg`]};color:${T[`${t}-text`]};border-color:${T[`${t}-border`]}">Text ${contrast(T[`${t}-text`], T[`${t}-bg`]).toFixed(1)}:1</span><span class="doc-tone-solid" style="background:${T[`${t}-solid`]};color:${T[`${t}-on-solid`]}">Solid</span>`;
          return `<tr><th scope="row"><code>${t}</code></th><td>${fam}</td><td class="doc-wrap">${meaning}</td><td>${sample(L)}</td><td>${sample(D)}</td></tr>`;
        })
        .join('')}</tbody></table></div>`;
    },

    'contrast-table': (n) => {
      // [foreground, background, kind] — kind 'ui' means a non-text boundary (needs 3:1)
      const pairs = [
        ['text', 'bg'], ['text', 'surface'], ['text-muted', 'bg'], ['text-muted', 'bg-subtle'], ['text-subtle', 'surface'],
        ['text-link', 'bg'], ['on-accent', 'accent'], ['text', 'highlight'], ['on-band', 'band'], ['point', 'bg'], ['accent-text', 'surface'],
        ['info-text', 'info-bg'], ['success-text', 'success-bg'], ['warning-text', 'warning-bg'], ['danger-text', 'danger-bg'],
        ['border-strong', 'surface', 'ui'], ['focus', 'bg', 'ui'],
      ];
      const badge = (r, kind) => {
        if (kind === 'ui') return `<span class="vc-tag vc-tag--sm vc-tag--${r >= 3 ? 'success' : 'danger'}">${r >= 3 ? 'UI ≥ 3:1' : 'fail'}</span>`;
        return ratioBadge(r);
      };
      const sample = (T, fg, bg, kind) => kind === 'ui'
        ? `<span class="doc-contrast-sample" style="background:${T[bg]};box-shadow:inset 0 0 0 2px ${T[fg]}" aria-hidden="true"></span>`
        : `<span class="doc-contrast-sample" style="color:${T[fg]};background:${T[bg]}">Aa</span>`;
      const table = `<div class="vc-table-wrap"><table class="vc-table doc-token-table">
<thead><tr><th scope="col">Foreground on background</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
<tbody>${pairs
        .map(([fg, bg, kind]) => {
          const rl = contrast(L[fg], L[bg]);
          const rd = contrast(D[fg], D[bg]);
          return `<tr><th scope="row"><code>${fg}</code> on <code>${bg}</code></th><td>${sample(L, fg, bg, kind)} <span class="vc-tabular">${rl.toFixed(2)}:1</span> ${badge(rl, kind)}</td><td>${sample(D, fg, bg, kind)} <span class="vc-tabular">${rd.toFixed(2)}:1</span> ${badge(rd, kind)}</td></tr>`;
        })
        .join('')}</tbody></table></div>`;
      return n ? exhibit(n, `Contrast of ${pairs.length} pairs of colour and ground, light and dark`, table, 'the tokens in <code>src/tokens/tokens.json</code>, measured by the build; <code>scripts/check-tokens.mjs</code> fails <code>npm run check</code> when a pair falls below its minimum.') : table;
    },

    // <!-- @separation-table --> → the status separations check-tokens enforces, measured from the
    // tokens in both themes.
    'separation-table': (n) => {
      // Every row passes, or the build has already failed, so the cells show measurements only.
      const sw = (hex) => `<span class="doc-contrast-sample" style="background:${hex}" aria-hidden="true"></span>`;
      const cell = (T, a, b, cvd) => {
        const d = deltaOk(T[a], T[b]);
        const cb = cvd ? Math.min(...['protan', 'deutan'].map((m) => deltaOk(simulate(T[a], m), simulate(T[b], m)))) : null;
        return `<td>${sw(T[a])}${sw(T[b])} <span class="vc-tabular">${d.toFixed(3)}</span>${cb === null ? '' : `<br><span class="vc-caption">Red-green: <span class="vc-tabular">${cb.toFixed(3)}</span></span>`}</td>`;
      };
      const gapCell = (T) => {
        const g = Math.abs(hexToOklch(T['danger-solid'])[0] - hexToOklch(T['success-solid'])[0]);
        return `<td>${sw(T['danger-solid'])}${sw(T['success-solid'])} <span class="vc-tabular">${g.toFixed(3)}</span></td>`;
      };
      const caption = n ? '' : '\n<caption>Distances between status colours in ΔOK, measured from the tokens</caption>';
      const table = `<div class="vc-table-wrap"><table class="vc-table doc-token-table">${caption}
<thead><tr><th scope="col">Pair</th><th scope="col">At least</th><th scope="col">Light</th><th scope="col">Dark</th></tr></thead>
<tbody>${SEPARATION.map(([a, b, min, cvd]) => `<tr><th scope="row"><code>${a}</code><br><code>${b}</code></th><td class="vc-tabular">${min.toFixed(2)}</td>${cell(L, a, b, cvd)}${cell(D, a, b, cvd)}</tr>`).join('')}<tr><th scope="row">Lightness of<br><code>danger-solid</code> and <code>success-solid</code></th><td class="vc-tabular">${DANGER_SUCCESS_LIGHTNESS_GAP.toFixed(2)}</td>${gapCell(L)}${gapCell(D)}</tr></tbody></table></div>`;
      return n ? exhibit(n, 'How far apart the status colours stay, in ΔOK, light and dark', table, 'the tokens, measured by the build in OKLab with <code>scripts/lib/separation.mjs</code>, red-green under simulated protanopia and deuteranopia; <code>npm run check</code> fails below the least distance.') : table;
    },

    'data-palette': (n) => {
      const strip = (T, keys, label) =>
        `<div class="doc-data-strip" role="img" aria-label="${esc(label)}">${keys.map((k) => `<span class="doc-data-cell" style="--sw:${T[k]};color:${readable(T[k])}"><span>${k.replace('data-', '').replace('seq-', '').replace('div-', '')}</span></span>`).join('')}</div>`;
      const cat = ['data-1', 'data-2', 'data-3', 'data-4', 'data-5', 'data-6'];
      const seq = ['seq-1', 'seq-2', 'seq-3', 'seq-4', 'seq-5', 'seq-6', 'seq-7'];
      const div = ['div-1', 'div-2', 'div-3', 'div-4', 'div-5', 'div-6', 'div-7'];
      const minDist = (T, mode) => {
        const cols = cat.slice(0, 6).map((k) => (mode === 'normal' ? T[k] : simulate(T[k], mode)));
        let m = Infinity;
        for (let i = 0; i < cols.length; i++) for (let j = i + 1; j < cols.length; j++) m = Math.min(m, deltaOk(cols[i], cols[j]));
        return m.toFixed(3);
      };
      const distRow = (T) => ['normal', 'protan', 'deutan', 'tritan'].map((m) => `<td class="vc-num">${minDist(T, m)}</td>`).join('');
      const distCaption = 'Smallest perceptual distance (ΔOKLab) between any two of the six categorical series, measured by the build, also under simulated colour-vision deficiencies.';
      const distances = `<div class="vc-table-wrap"><table class="vc-table vc-table--compact">${n ? '' : `\n<caption>${distCaption}</caption>`}
<thead><tr><th scope="col">Theme</th><th scope="col" class="vc-num">Normal</th><th scope="col" class="vc-num">Protanopia</th><th scope="col" class="vc-num">Deuteranopia</th><th scope="col" class="vc-num">Tritanopia</th></tr></thead>
<tbody><tr><th scope="row">Light</th>${distRow(L)}</tr><tr><th scope="row">Dark</th>${distRow(D)}</tr></tbody></table></div>`;
      return `<div class="doc-data-grid">
  <div><h3 class="doc-data-grid__title">Point and rest, light theme</h3>${strip(L, ['data-point', 'data-rest'], 'The point and the rest, light theme')}</div>
  <div class="doc-dark-panel" data-theme="dark"><h3 class="doc-data-grid__title">Point and rest, dark theme</h3>${strip(D, ['data-point', 'data-rest'], 'The point and the rest, dark theme')}</div>
  <div><h3 class="doc-data-grid__title">Categorical, light theme</h3>${strip(L, cat, 'Categorical series colours, light theme')}</div>
  <div class="doc-dark-panel" data-theme="dark"><h3 class="doc-data-grid__title">Categorical, dark theme</h3>${strip(D, cat, 'Categorical series colours, dark theme')}</div>
  <div><h3 class="doc-data-grid__title">Sequential, light theme</h3>${strip(L, seq, 'Sequential ramp, light theme')}</div>
  <div class="doc-dark-panel" data-theme="dark"><h3 class="doc-data-grid__title">Sequential, dark theme</h3>${strip(D, seq, 'Sequential ramp, dark theme')}</div>
  <div><h3 class="doc-data-grid__title">Diverging, light theme</h3>${strip(L, div, 'Diverging ramp, light theme')}</div>
  <div class="doc-dark-panel" data-theme="dark"><h3 class="doc-data-grid__title">Diverging, dark theme</h3>${strip(D, div, 'Diverging ramp, dark theme')}</div>
</div>
${n ? exhibit(n, 'Smallest distance between any two of the six series, in ΔOK, by kind of colour vision', distances, 'the tokens, measured by the build under simulated protanopia, deuteranopia and tritanopia; <code>scripts/check-tokens.mjs</code> fails <code>npm run check</code> when two series come too close.') : distances}`;
    },

    'type-scale': () => {
      const sizes = Object.keys(flat).filter((p) => p.startsWith('font.size.'));
      const display = new Set(['3xl', '4xl', '5xl', '6xl', '7xl']);
      return `<div class="doc-type-scale">${sizes
        .map((p) => {
          const key = p.split('.')[2];
          const value = v(p);
          const font = display.has(key) ? 'display' : 'text';
          return `<div class="doc-type-row"><div class="doc-type-meta"><code>--vc-font-size-${key}</code><span>${esc(flat[p].description || '')}</span></div><div class="doc-type-sample" style="font-size:var(--vc-font-size-${key});font-family:var(--vc-font-${font});${font === 'display' ? 'font-weight:var(--vc-weight-display);letter-spacing:var(--vc-tracking-display);line-height:1.1' : ''}">${font === 'display' ? (['6xl', '7xl'].includes(key) ? '€1.51m a year' : 'One claim per screen') : 'Every figure carries its unit: 745 duties'}</div></div>`;
        })
        .join('')}</div>`;
    },

    'spacing-scale': () => {
      // ordered by size, so the 2 px hairline sits between 0 and 4 px
      const keys = Object.keys(flat).filter((p) => p.startsWith('space.')).sort((a, b) => parseFloat(v(a)) - parseFloat(v(b)));
      return `<div class="doc-scale">${keys
        .map((p) => {
          const k = p.split('.')[1];
          return `<div class="doc-scale__row"><code>--vc-space-${k}</code><span class="vc-tabular">${v(p)}</span><span class="doc-scale__bar" style="width:${v(p)}"></span></div>`;
        })
        .join('')}</div>`;
    },

    'shadow-scale': () =>
      `<div class="doc-shadow-grid">${Object.keys(flat)
        .filter((p) => p.startsWith('shadow.'))
        .map((p) => `<div class="doc-shadow" style="box-shadow:var(--vc-shadow-${p.split('.')[1]})"><code>--vc-shadow-${p.split('.')[1]}</code></div>`)
        .join('')}</div>`,

    'motion-table': () => {
      const durs = Object.keys(flat).filter((p) => p.startsWith('duration.'));
      const eases = Object.keys(flat).filter((p) => p.startsWith('easing.'));
      return `<div class="vc-table-wrap"><table class="vc-table">
<thead><tr><th scope="col">Duration</th><th scope="col" class="vc-num">Value</th><th scope="col">Typical use</th></tr></thead>
<tbody>${durs
        .map((p) => {
          const k = p.split('.')[1];
          const use = { instant: "A button's press, a table row's hover", quick: 'Colour on hover and focus: links, buttons, fields', base: "Toggles and small movements, such as the switch's knob", slow: 'Dialogs, drawers and toasts coming in, an accordion opening', deliberate: "Nothing in Vici's components; a prototype's own large change" }[k] || '';
          return `<tr><th scope="row"><code>--vc-duration-${k}</code></th><td class="vc-num">${v(p)}</td><td>${use}</td></tr>`;
        })
        .join('')}</tbody></table></div>
<div class="doc-ease-grid">${eases
        .map((p) => {
          const k = p.split('.')[1];
          return `<div class="doc-ease"><div class="doc-ease__track"><span class="doc-ease__dot" style="transition-timing-function:var(--vc-ease-${k})"></span></div><code>--vc-ease-${k}</code><small>cubic-bezier(${v(p).join(', ')})</small><small>${esc(flat[p].description || '')}</small></div>`;
        })
        .join('')}</div>`;
    },

    'z-scale': () =>
      `<div class="vc-table-wrap"><table class="vc-table vc-table--compact"><thead><tr><th scope="col">Layer</th><th scope="col" class="vc-num">z-index</th></tr></thead><tbody>${Object.keys(flat)
        .filter((p) => p.startsWith('z.'))
        .map((p) => `<tr><th scope="row"><code>--vc-z-${p.split('.')[1]}</code></th><td class="vc-num">${v(p)}</td></tr>`)
        .join('')}</tbody></table></div>`,

    // <!-- @icon-gallery [name …] --> → every icon, or only the ones named; an unknown name fails the build.
    'icon-gallery': (args) =>
      `<div class="doc-icon-grid">${(args && args.trim()
        ? args.trim().split(/\s+/).map((n) => icons.find((i) => i.name === n) || (() => { throw new Error(`@icon-gallery: no icon called "${n}"`); })())
        : icons)
        .map(({ name }) => `<button type="button" class="doc-icon" data-vc-copy="vc-icon vc-icon--${name}" data-vc-label="Copy class for ${name}" aria-label="Copy class for ${name}"><span class="vc-icon vc-icon--${name}" aria-hidden="true"></span><span>${name}</span></button>`)
        .join('')}</div>`,

    'icon-count': () => String(icons.length),

    // <!-- @platform-mark github --> → another brand's logo from assets/marks/, unchanged.
    // An SVG is inlined (only its fixed size goes, so CSS can size it and --vc-platform-mark
    // can colour it); a PNG becomes an <img> with its own pixel size for the aspect ratio.
    // The link around it carries the name, so the logo itself is hidden from screen readers.
    'platform-mark': (name) => {
      const base = join(ctx.root, 'assets/marks', name.trim());
      if (existsSync(`${base}.svg`)) {
        const svg = readFileSync(`${base}.svg`, 'utf8').trim();
        return svg.replace(/^<svg\b([^>]*)>/, (all, attrs) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, '')} class="vc-platform-mark" aria-hidden="true" focusable="false">`);
      }
      const png = readFileSync(`${base}.png`);
      const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)]; // IHDR
      return `<img class="vc-platform-mark" src="{{root}}assets/marks/${name.trim()}.png" alt="" width="${w}" height="${h}">`;
    },

    // <!-- @banned-words --> → the Writing guideline's table of stock words, from
    // src/docs/banned-words.json. check-docs reads the same file, so the page and the check agree.
    'banned-words': () => {
      const rows = ctx.banned.groups.map((g) => `      <tr><td>${g.words.map(esc).join(', ')}${g.check === false ? ' <span class="vc-text-muted">(when figurative)</span>' : ''}</td><td>${esc(g.instead)}</td></tr>`).join('\n');
      return `<div class="vc-table-wrap"><table class="vc-table" data-doc-banned>
    <caption>Words Vici's pages leave out</caption>
    <thead><tr><th scope="col">Instead of</th><th scope="col">Write</th></tr></thead>
    <tbody>
${rows}
    </tbody>
  </table></div>`;
    },

    // <!-- @prototype-brief --> → the agent brief from src/docs/prototype-brief.md: the file's name, a
    // link to the plain-text copy the build writes to start/prototype-brief.md and a button that
    // copies it, then the text itself, folded so the page stays readable. The copy button's three
    // labels follow vici.js's data-vc-copied state.
    'prototype-brief': () => plainTextFile({ text: ctx.brief, file: 'prototype-brief.md', id: 'prototype-brief', copy: 'Copy the brief', read: 'Read the brief' }),

    // <!-- @project-instructions --> → the project instructions from src/docs/project-instructions.md,
    // shown the same way: which skills a Claude project uses in which phase, and the rules it never skips.
    'project-instructions': () => plainTextFile({ text: ctx.instructions, file: 'project-instructions.md', id: 'project-instructions', copy: 'Copy the instructions', read: 'Read the instructions' }),

    // <!-- @profile key --> → one value from src/brand/profile.json, such as the website address
    profile: (key) => esc(String(ctx.profile[(key || '').trim()] ?? '')),

    // <!-- @byline --> → the "Built by" byline from src/brand/profile.json: portrait, name and
    // LinkedIn's [in] as one link to LinkedIn, then a globe linking to the website, both rel="author".
    // The globe's name is "Victor Pflüger's website"; its tooltip, "Website", is visual only.
    byline: () => {
      const p = ctx.profile;
      return `<p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <a class="vc-byline__person" href="${esc(p.linkedin)}" rel="author">
    <span class="vc-avatar vc-avatar--xs">${table.portrait('96')}</span>
    <span class="vc-byline__name">${esc(p.name)}</span>
    ${table['platform-mark']('linkedin')}
    <span class="vc-visually-hidden"> on LinkedIn</span>
  </a>
  <span class="vc-tooltip-anchor">
    <a class="vc-byline__icon" href="${esc(p.website)}" rel="author" aria-label="${esc(p.name)}'s website"><span class="vc-icon vc-icon--globe" aria-hidden="true"></span></a>
    <span class="vc-tooltip" aria-hidden="true">Website</span>
  </span>
</p>`;
    },

    // <!-- @byline-code vici/ --> → the byline's markup as a page outside this site holds it: the same source as
    // @byline, its images read from the page's own copy of Vici in the folder given (vici/ when none is). Shown as
    // code with its quotes as written, so check-docs holds its classes to dist/vici.css like any markup on the page.
    'byline-code': (folder) =>
      table.byline().replace(/\{\{root\}\}/g, (folder || '').trim() || 'vici/').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),

    // <!-- @licence-text --> → the repository's LICENSE file, word for word, reflowed for phones
    'licence-text': () => `<div class="doc-licence">\n${licenceHtml(readFileSync(join(ctx.root, 'LICENSE'), 'utf8'))}\n</div>`,

    // <!-- @vertex-mark --> → the Vertex symbol inline, coloured by the theme (text colour and
    // merlot-500 goal), so it stays visible on dark headers where the colour file would vanish
    'vertex-mark': () => logoMarkSvg({ size: 26, title: false }),

    // <!-- @portrait 96 --> → Victor's portrait inside a byline avatar (empty alt: his name is next to it)
    portrait: (size) => {
      const file = size.trim() ? `portrait-${size.trim()}.jpg` : 'portrait.jpg';
      const px = size.trim() ? Number(size.trim()) : 640;
      return `<img src="{{root}}assets/brand/${file}" alt="" width="${px}" height="${px}">`;
    },

    chart: (name) => {
      const [kind, ...rest] = name.split(/\s+/);
      if (!CHARTS[kind]) throw new Error(`@chart: unknown chart ${kind}`);
      return CHARTS[kind](rest.join(' '));
    },

    // <!-- @token container.prose --> → the resolved value of any token
    token: (path) => {
      if (!has(path)) throw new Error(`@token: unknown token ${path}`);
      const r = v(path);
      return Array.isArray(r) ? r.join(', ') : String(r);
    },

    // <!-- @swatch theme.light.bg --> → a colour token's value with a sample of it, for tables of colours
    swatch: (path) => {
      if (!has(path.trim())) throw new Error(`@swatch: unknown token ${path}`);
      const hex = String(v(path.trim()));
      if (!/^#[0-9a-f]{6}$/i.test(hex)) throw new Error(`@swatch: ${path} is ${hex}, not a colour`);
      return `<span class="doc-chip-swatch" style="--sw:${hex}"></span><code>${hex}</code>`;
    },

    // <!-- @ratio text bg light --> → measured contrast ratio, e.g. "17.9:1"
    ratio: (args) => {
      const [fg, bg, th = 'light'] = args.split(/\s+/);
      const T = th === 'dark' ? D : L;
      if (!T[fg] || !T[bg]) throw new Error(`@ratio: unknown tokens ${args}`);
      return `${contrast(T[fg], T[bg]).toFixed(1)}:1`;
    },

    // <!-- @token-reference --> → every token as the custom property the build emits, grouped as in tokens.json.
    // A name's first row carries the id search links to (token-vc-band-height); a theme token's is its light row.
    'token-reference': () => {
      const groups = {};
      for (const [p, tok] of Object.entries(flat)) {
        const g = p.startsWith('theme.') ? `Theme · ${p.split('.')[1]}` : p.split('.')[0];
        (groups[g] ||= []).push([p, tok]);
      }
      const named = new Set();
      return Object.entries(groups)
        .map(([g, rows]) => `<h3 id="ref-${slugify(g)}">${esc(g[0].toUpperCase() + g.slice(1))}</h3>
<div class="vc-table-wrap"><table class="vc-table vc-table--compact doc-token-table"><thead><tr><th scope="col">CSS variable</th><th scope="col">Value</th><th scope="col">Source</th></tr></thead><tbody>${rows
          .map(([p, tok]) => {
            const r = tokenValue(flat, p, tok);
            const name = cssVarName(p);
            const id = named.has(name) ? '' : ` id="${tokenId(name)}"`;
            named.add(name);
            const sw = /^#[0-9a-f]{6}$/i.test(r) ? `<span class="doc-chip-swatch" style="--sw:${r}"></span>` : '';
            const ref = typeof tok.value === 'string' && tok.value.startsWith('{') ? `<code>${esc(tok.value)}</code>` : '';
            return `<tr${id}><th scope="row"><code>${name}</code></th><td>${sw}<code>${esc(r)}</code></td><td>${ref}</td></tr>`;
          })
          .join('')}</tbody></table></div>`)
        .join('\n');
    },

    // <!-- @parts-exhibit n --> → Exhibit n: the families of parts, one Components page each, with the classes that
    // page shows (worked out by the build, as for the A–Z index). Rendered after every other page, when the
    // build knows each class's place.
    'parts-exhibit': (n) => {
      if (!ctx.places) throw new Error('@parts-exhibit needs the class places: render it after the other pages');
      const families = ctx.indexPages.filter((p) => p.meta.section === 'Components' && p.path !== 'components/classes.html');
      // a family's blocks, the ones its page shows most first; the base, layout and utility classes belong to no
      // family, however often a family's demos use them
      const utilities = new Set(['base', 'shape', 'layout', 'utilities'].flatMap((f) => [...readFileSync(join(ctx.root, `src/css/${f}.css`), 'utf8').matchAll(/\.(vc-[a-z0-9-]+)/g)].map((m) => m[1])));
      const blocks = (page) => [...ctx.places].filter(([c, place]) => place && ctx.indexPages[place.page] === page && !/__|--/.test(c) && !utilities.has(c) && c !== 'vc-icon')
        .sort((a, b) => b[1].count - a[1].count || a[0].localeCompare(b[0])).map(([c]) => c);
      const rows = families.map((page) => {
        const list = blocks(page);
        const shown = list.slice(0, 5).map((c) => `<code>${c}</code>`).join(', ');
        // the point: Exhibits, the family 2.0 brought, as the caption says
        const point = page.path === 'components/exhibits.html' ? ' class="is-point"' : '';
        return `<tr role="row"${point}><th scope="row" role="rowheader"><a href="{{root}}${page.path}">${esc(page.meta.title)}</a></th><td role="cell">${shown}${list.length > 5 ? ` and ${list.length - 5} more` : ''}</td><td role="cell" class="vc-num">${list.length}</td></tr>`;
      });
      const total = families.reduce((sum, page) => sum + blocks(page).length, 0);
      // On a phone each row becomes a block (docs.css): the family and its count on one line, its classes under them,
      // so the table names its roles itself, as the starters' exhibit does.
      if (!families.some((p) => p.path === 'components/exhibits.html')) throw new Error('@parts-exhibit: no Exhibits page to mark as the point');
      return `<figure class="vc-exhibit doc-parts">
  <figcaption><span class="vc-exhibit__no">Exhibit ${esc(n.trim() || '1')}</span> ${families.length} families of parts, each on a page of its own; Exhibits is new in 2.0</figcaption>
  <div class="vc-table-wrap"><table class="vc-table" role="table">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Family</th><th scope="col" role="columnheader">Its main classes, the most used first</th><th scope="col" role="columnheader" class="vc-num">Classes</th></tr></thead>
    <tbody role="rowgroup">${rows.join('')}</tbody>
    <tfoot role="rowgroup"><tr role="row"><th scope="row" role="rowheader">All</th><td role="cell">Main classes; with their modifiers and parts, ${ctx.places.size} classes in all on <a href="{{root}}components/classes.html">Classes A–Z</a></td><td role="cell" class="vc-num">${total}</td></tr></tfoot>
  </table></div>
  <p class="vc-exhibit__source">Source: <code>dist/vici.css</code>, each block counted on the page that shows it most.</p>
</figure>`;
    },

    // <!-- @generated-file integrations/streamlit/config.toml --> → a file the build wrote before the docs, as text for a
    // <pre><code>, so a page shows what the build ships rather than a copy that can drift.
    'generated-file': (path) => {
      const text = ctx.generated(path.trim());
      if (text == null) throw new Error(`@generated-file: the build writes no ${path.trim()} before the docs`);
      return esc(String(text).trim());
    },

    // <!-- @copy-button id Name of the action --> → a copy button for the code element with that id, for a code block's
    // header bar: it reads "Copy" and is named for what it copies, and its label follows the copy's result.
    'copy-button': (args) => {
      const [id, ...name] = args.trim().split(/\s+/);
      if (!id || !name.length) throw new Error('@copy-button needs an id and a name, such as: @copy-button head-lines Copy the three lines');
      return `<button type="button" class="vc-button vc-button--ghost vc-button--sm doc-copy" data-vc-copy="#${esc(id)}" aria-label="${esc(name.join(' '))}">${copyFace('Copy')}</button>`;
    },

    // <!-- @vici-files --> → what a page's vici/ folder holds, from VICI_FILES, held to the files the build writes.
    'vici-files': () => {
      const named = VICI_FILES.flatMap(([files]) => files);
      const unnamed = (ctx.dist || []).filter((f) => !named.includes(f));
      const unbuilt = named.filter((f) => (f.startsWith('dist/') ? !(ctx.dist || []).includes(f) : !existsSync(join(ctx.root, f))));
      if (unnamed.length || unbuilt.length) throw new Error(`@vici-files: VICI_FILES in scripts/lib/docs.mjs ${unnamed.length ? `does not describe ${unnamed.join(', ')}` : ''}${unnamed.length && unbuilt.length ? ' and ' : ''}${unbuilt.length ? `names ${unbuilt.join(', ')}, which the build does not write` : ''}`);
      const rows = VICI_FILES.map(([files, what]) => `<tr><th scope="row">${files.map((f) => `<code>${VENDOR_DIR}${f}</code>`).join('<br>')}</th><td>${what}</td></tr>`);
      return `<div class="vc-table-wrap"><table class="vc-table doc-vici-files">
  <caption>What <code>${VENDOR_DIR}</code> holds</caption>
  <thead><tr><th scope="col">File or folder</th><th scope="col">What it is</th></tr></thead>
  <tbody>${rows.join('')}</tbody>
</table></div>`;
    },

    // The move from 1.x (scripts/lib/migration.mjs): every count and every name comes from src/tokens/names-1x.json and
    // src/tokens/renamed.json, measured against the stylesheet this build writes, so the guide can't drift from them.
    // <!-- @migration-count classes-kept --> → one count for a sentence: classes, properties or knobs, alone or with
    // -kept, -renamed or -removed.
    'migration-count': (key) => {
      const [group, part = 'all'] = key.trim().split('-');
      const n = migration().counts[group]?.[part];
      if (n == null) throw new Error(`@migration-count: no count "${key.trim()}"; use classes, properties or knobs, alone or with -kept, -renamed or -removed`);
      return String(n);
    },

    // <!-- @migration-figures n --> → Exhibit n: how many of 1.x's classes, custom properties and knobs 2.0 keeps,
    // renames and removes, the classes as the point.
    'migration-figures': (n) => {
      const { counts } = migration();
      const row = (name, c, point) => `<tr${point ? ' class="is-point"' : ''}><th scope="row">${name}</th>${['all', 'kept', 'renamed', 'removed'].map((k) => `<td class="vc-num">${c[k]}</td>`).join('')}</tr>`;
      return exhibit(n.trim() || '1', ` ${counts.classes.kept} of 1.x’s ${counts.classes.all} classes keep their names`, `<div class="vc-table-wrap"><table class="vc-table">
    <thead><tr><th scope="col">Names</th><th scope="col" class="vc-num">In 1.x</th><th scope="col" class="vc-num">Kept</th><th scope="col" class="vc-num">Renamed</th><th scope="col" class="vc-num">Removed</th></tr></thead>
    <tbody>${row('Classes', counts.classes, true)}${row('Custom properties', counts.properties)}${row('Knobs, which a page sets', counts.knobs)}</tbody>
  </table></div>`, '<code>src/tokens/names-1x.json</code>, the names in 1.x’s last <code>dist/vici.css</code>, and <code>src/tokens/renamed.json</code>, against the stylesheet 2.0 ships.');
    },

    // <!-- @migration-names --> → every name 2.0 renames or removes and what takes its place, as tables under their own
    // headings: classes, custom properties and knobs, colour ramps and icons. Names that share their replacement share
    // a row.
    'migration-names': () => {
      const { entries } = migration();
      const by = (group) => entries.filter((e) => e.group === group);
      // A knob, a property 1.x left to a page to set, says so beside its name.
      const name = (e) => `<code>${esc(label(e))}</code>${e.kind === 'property' && NAMES_1X.knobs.includes(e.name) ? ' (knob)' : ''}`;
      // A replacement in words, as a cell starts: its first letter a capital unless it starts with a name or code,
      // which keep their case; its classes as selectors; every class and custom property (--value too) as code, and
      // a declaration in backticks as code as it stands.
      const words = (text) => (/^(?:vc-|--|`)/.test(text) ? text : text.replace(/^[a-z]/, (c) => c.toUpperCase()))
        .split(/(`[^`]+`)/).map((part) => (/^`[^`]+`$/.test(part) ? `<code>${esc(part.slice(1, -1))}</code>`
          : esc(part).replace(/(?<![\w-])(--[a-z][a-z0-9-]*\*?|vc-[a-z0-9_-]+)/g, (m) => `<code>${m.startsWith('--') ? m : `.${m}`}</code>`))).join('');
      const rows = (list, cell) => {
        const groups = [];
        for (const e of list) {
          const key = e.to ? `to:${e.to}` : `use:${e.use}`;
          const g = groups.find((x) => x.key === key);
          if (g) g.list.push(e); else groups.push({ key, list: [e] });
        }
        return groups.map((g) => `<tr><th scope="row">${g.list.map(name).join(', ')}</th><td>${cell(g.list[0])}</td></tr>`).join('');
      };
      const tableOf = (caption, head, body) => `<div class="vc-table-wrap"><table class="vc-table">
  <caption>${caption}</caption>
  <thead><tr><th scope="col">1.x</th><th scope="col">${head}</th></tr></thead>
  <tbody>${body}</tbody>
</table></div>`;
      const replaced = (e) => (e.to ? `<code>${esc(display(e.kind, e.to))}</code>` : words(e.use));
      const classes = by('classes');
      const props = by('properties');
      const ramps = by('ramps');
      const icons = by('icons').filter((e) => e.kind === 'class');
      const iconCell = (from) => [`.vc-icon--${from}`, `--vc-svg-${from}`, `#vc-${from}`].map((x) => `<code>${esc(x)}</code>`).join('<br>');
      return [
        `<h3 id="classes">Classes</h3>`,
        classes.some((e) => e.to) ? tableOf('Classes 2.0 renames', '2.0', rows(classes.filter((e) => e.to), replaced)) : '',
        tableOf('Classes 2.0 removes', 'Use instead', rows(classes.filter((e) => !e.to), replaced)),
        `<h3 id="custom-properties">Custom properties and knobs</h3>`,
        tableOf('Custom properties 2.0 renames', '2.0', rows(props.filter((e) => e.to), replaced)),
        tableOf('Custom properties and knobs 2.0 removes', 'Use instead', rows(props.filter((e) => !e.to), replaced)),
        `<h3 id="colour-ramps">Colour ramps</h3>`,
        tableOf('Colour ramps 2.0 renames or removes', '2.0', rows(ramps, (e) => (e.to ? `<code>${esc(e.to)}*</code>, the same steps from 50 to 950` : words(e.use)))),
        `<h3 id="icons">Icons</h3>`,
        `<div class="vc-table-wrap"><table class="vc-table">
  <caption>Icons 2.0 redraws under new names</caption>
  <thead><tr><th scope="col">1.x</th><th scope="col">2.0</th></tr></thead>
  <tbody>${icons.map((e) => { const to = e.to.replace('vc-icon--', ''); return `<tr><th scope="row">${iconCell(e.icon)}</th><td><span class="vc-icon vc-icon--${esc(to)}" aria-hidden="true"></span> ${iconCell(to)}</td></tr>`; }).join('')}</tbody>
</table></div>`,
      ].filter(Boolean).join('\n');
    },

    // <!-- @starters-exhibit n --> → Exhibit n: the four starters, what each is for, the guide it opens with, and Copy,
    // which puts the starter on the clipboard with its links into vici/ (assets/docs/starters.js, written by the build
    // from the same files). The home page and Getting started both show it, so both hand over the same copies.
    'starters-exhibit': (n) => {
      // On a phone each row becomes a block (docs.css), so the table names its roles itself: a table restyled that
      // way keeps them in every browser. A guide's "Opens with" shows only there, where its column head is hidden.
      const rows = ctx.starters.map((s) => `<tr role="row"${s.name === 'app' ? ' class="is-point"' : ''}><th scope="row" role="rowheader"><a href="{{root}}starters/${s.file}">${esc(s.label)}</a></th><td role="cell">${esc(s.purpose)}</td><td role="cell">${s.guide ? `<span class="doc-starters__label">Opens with </span>${esc(s.guide)}` : "No guide: websites don't get one"}</td><td role="cell" class="doc-starters__copy"><button type="button" class="vc-button vc-button--secondary vc-button--sm doc-copy" data-doc-starter="${s.name}" aria-label="Copy the ${s.name} starter">${copyFace('Copy')}</button></td></tr>`);
      const count = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][rows.length] || rows.length;
      return `<figure class="vc-exhibit doc-starters">
  <figcaption><span class="vc-exhibit__no">Exhibit ${esc(n.trim() || '1')}</span> ${count} starters; a prototype screen starts from the app starter</figcaption>
  <div class="vc-table-wrap"><table class="vc-table" role="table">
    <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Starter</th><th scope="col" role="columnheader">For</th><th scope="col" role="columnheader">Opens with</th><th scope="col" role="columnheader"><span class="vc-visually-hidden">Copy</span></th></tr></thead>
    <tbody role="rowgroup">${rows.join('')}</tbody>
  </table></div>
  <p class="vc-exhibit__source">Source: <code>starters/</code>. Copy gives a starter with its links into <code>${VENDOR_DIR}</code>.</p>
</figure>
<script src="{{root}}assets/docs/starters.js" defer></script>`;
    },
  };
  return table;
}

// ------------------------------------------------------------------ demos
/** The class string of a demo's markup: its blocks and modifiers in the order they first appear, without icons;
 *  parts (`__`) only when the demo shows nothing else, as the code shows them. */
function classString(html) {
  const seen = [];
  for (const m of html.matchAll(/(?<![\w-])class="([^"]*)"/g)) {
    for (const c of m[1].split(/\s+/)) if (c.startsWith('vc-') && !/^vc-icon(--|$)/.test(c) && !seen.includes(c)) seen.push(c);
  }
  const blocks = seen.filter((c) => !c.includes('__'));
  return blocks.length ? blocks : seen;
}

/** Live demos with copyable code. On the component pages (D8) the code comes first, unfolded, under the classes it
 *  uses, and what it renders follows; elsewhere the demo leads and its code is folded under it. */
function renderDemos(body, counter, codeFirst = false) {
  return body.replace(/<!--\s*demo([^>]*?)-->([\s\S]*?)<!--\s*\/demo\s*-->/g, (all, opts, html) => {
    const options = opts.trim().split(/\s+/).filter(Boolean);
    const id = `demo-code-${++counter.n}`;
    const classes = ['doc-demo', ...options.filter((o) => !['nocode', 'dark', 'split'].includes(o)).map((o) => `doc-demo--${o}`), ...(codeFirst ? ['doc-demo--code-first'] : [])];
    const code = dedent(html);
    const preview = options.includes('split')
      ? `<div class="doc-demo__split"><div class="doc-demo__preview" data-theme="light">${html}</div><div class="doc-demo__preview" data-theme="dark">${html.replace(/\sid="([^"]+)"/g, ' id="$1-dark"').replace(/\sfor="([^"]+)"/g, ' for="$1-dark"').replace(/\saria-(controls|labelledby|describedby)="([^"]+)"/g, ' aria-$1="$2-dark"').replace(/\sname="([^"]+)"/g, ' name="$1-dark"')}</div></div>`
      : `<div class="doc-demo__preview"${options.includes('dark') ? ' data-theme="dark"' : ''}>${html}</div>`;
    const copy = `<button type="button" class="vc-button vc-button--ghost vc-button--sm doc-demo__copy" data-vc-copy="#${id}" data-vc-label="Copy code" aria-label="Copy code"><span class="vc-icon vc-icon--copy" aria-hidden="true"></span>Copy</button>`;
    if (codeFirst && !options.includes('nocode')) {
      const names = classString(html);
      const bar = `<div class="doc-demo__bar"><p class="doc-demo__classes"><span class="doc-demo__label">Classes</span> ${names.map((c) => `<code>${c}</code>`).join(' ')}</p>${copy}</div>`;
      return `<div class="${classes.join(' ')}"><div class="doc-demo__code">${bar}<pre><code id="${id}">${highlight(code)}</code></pre></div>${preview}</div>`;
    }
    const codeBlock = options.includes('nocode')
      ? ''
      : `<div class="doc-demo__code"><details><summary>HTML</summary><pre><code id="${id}">${highlight(code)}</code></pre></details>${copy}</div>`;
    return `<div class="${classes.join(' ')}">${preview}${codeBlock}</div>`;
  });
}

/** A demo as its code alone, as the docs show it, for the Vici skill's references; a demo without code gives nothing. */
function demoSource(block) {
  const m = block.match(/<!--\s*demo([^>]*?)-->([\s\S]*?)<!--\s*\/demo\s*-->/);
  if (!m || m[1].trim().split(/\s+/).includes('nocode')) return '';
  return `<pre data-demo><code>${esc(dedent(m[2]))}</code></pre>`;
}

// ------------------------------------------------------------------- render
const NOT_FOUND = `<header class="doc-hero">
  <h1>Page not found</h1>
  <p class="vc-lead">Nothing lives at this address. The page may have moved, or the address has a typo.</p>
</header>
<p class="doc-404__search"><button type="button" class="vc-button vc-button--lg" data-doc-search-open aria-haspopup="dialog"><span class="vc-icon vc-icon--search" aria-hidden="true"></span>Search the docs</button></p>
<nav class="doc-404__sections" aria-labelledby="doc-404-where">
  <h2 id="doc-404-where" data-toc="false">Or start from a section</h2>
  {{sections}}
</nav>`;

// GitHub Pages serves 404.html at whatever address was missing, one folder down or more, so its relative links
// would point into that folder. On a github.io project site the page puts the site's folder in a <base> first.
// From disk, or on any other host, it does nothing.
const NOT_FOUND_HEAD = `  <script>(function(){var m=location.protocol.indexOf('http')===0&&/\\.github\\.io$/.test(location.hostname)&&location.pathname.match(/^\\/[^/]+\\//);if(m){var b=document.createElement('base');b.href=m[0];document.head.appendChild(b);}})();</script>
`;

/** A page's body: widgets expanded, headings given ids, demos made live. Sets page.html, page.toc and page.outline. */
function renderBody(page, widgets, counter) {
  const rootRel = page.depth ? '../'.repeat(page.depth) : '';
  // 1. park demo blocks so their headings stay out of the outline
  const demos = [];
  let body = page.body.replace(/<!--\s*demo[^>]*?-->[\s\S]*?<!--\s*\/demo\s*-->/g, (block) => {
    demos.push(block);
    return `@@DEMO_${demos.length - 1}@@`;
  });
  // 2. widgets
  const expand = (text) =>
    text.replace(/<!--\s*@([a-z-]+)\s*([^>]*?)\s*-->/g, (all, name, arg) => {
      if (!widgets[name]) throw new Error(`Unknown widget @${name} in ${page.path}`);
      return widgets[name](arg);
    });
  body = expand(body);
  // 3. heading ids, the outline (h2 and h3, for search) and On this page (h2 only)
  const toc = [];
  const outline = [];
  const used = new Set();
  body = body.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (all, level, attrs, inner) => {
    let id = (attrs.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) {
      id = slugify(inner) || `section-${used.size + 1}`;
      while (used.has(id)) id += '-x';
      attrs += ` id="${id}"`;
    }
    used.add(id);
    // the outline shows the heading text without decorations such as a "Recommended" tag
    const label = inner.replace(/<span class="vc-tag[^"]*"[^>]*>[\s\S]*?<\/span>/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim();
    outline.push({ id, text: label, level: Number(level) });
    if (level === '2' && !/data-toc="false"/.test(attrs)) toc.push({ id, text: label });
    return `<h${level}${attrs}>${inner}</h${level}>`;
  });
  // 4. live demos with copyable code; the Vici skill's references read the same body with each demo as its code
  const expanded = demos.map(expand);
  page.plain = body.replace(/@@DEMO_(\d+)@@/g, (all, i) => demoSource(expanded[Number(i)]));
  body = body.replace(/@@DEMO_(\d+)@@/g, (all, i) => renderDemos(expanded[Number(i)], counter, page.meta.section === 'Components'));
  page.html = body.replace(/\{\{root\}\}/g, rootRel);
  page.toc = toc;
  page.outline = outline;
}

/** The A–Z index: every class of the stylesheet under its letter, with the page and section that show it. */
function classIndexBody(classes, places, pages) {
  const letters = new Map();
  for (const c of classes) {
    const letter = c.charAt(3).toUpperCase();
    if (!letters.has(letter)) letters.set(letter, []);
    letters.get(letter).push(c);
  }
  const shown = classes.filter((c) => places.get(c)).length;
  const where = (c) => {
    const place = places.get(c);
    if (!place) return '<span class="vc-text-muted">No page shows it yet</span>';
    const page = pages[place.page];
    const section = place.hash ? page.outline.find((h) => h.id === place.hash) : null;
    return `<a href="{{root}}${page.path}${place.hash ? `#${place.hash}` : ''}">${esc(page.meta.title)}${section ? `, ${esc(section.text)}` : ''}</a>`;
  };
  // A block's own row leads; its modifiers and parts follow with the block's name greyed, so the eye runs down
  // what tells them apart.
  const name = (c) => {
    const at = c.search(/--|__/);
    return at < 0 ? `<code>${c}</code>` : `<code><span class="doc-classes__root">${c.slice(0, at)}</span>${c.slice(at)}</code>`;
  };
  return `<header class="doc-hero">
  <h1>Classes A–Z</h1>
  <p class="vc-lead">Every class in <code>dist/vici.css</code>, ${classes.length} in all, with the page and section that show it. ${shown === classes.length ? 'Each one is shown somewhere.' : `${classes.length - shown} are not shown on a page yet.`} Search finds each by its name.</p>
  <nav class="doc-letters" aria-label="Letters">${[...letters.keys()].map((l) => `<a href="#letter-${l.toLowerCase()}">${l}</a>`).join('')}</nav>
</header>
${[...letters].map(([letter, list]) => `<h2 id="letter-${letter.toLowerCase()}">${letter}</h2>
<div class="vc-table-wrap"><table class="vc-table vc-table--compact doc-classes">
<thead><tr><th scope="col">Class</th><th scope="col">Shown on</th></tr></thead>
<tbody>${list.map((c) => `<tr id="class-${c}"${/--|__/.test(c) ? '' : ' class="doc-classes__block"'}><th scope="row">${name(c)}</th><td>${where(c)}</td></tr>`).join('')}</tbody></table></div>`).join('\n')}`;
}

export function renderDocs({ root, version, docsUrl, tokens, flat, icons, stats, css, dist = [], generated = () => undefined }) {
  const SRC = join(root, 'src/docs');
  const layout = readFileSync(join(SRC, 'layout.html'), 'utf8');
  const files = walk(join(SRC, 'pages'));
  const pages = files.map((path) => {
    const src = readFileSync(join(SRC, 'pages', path), 'utf8');
    const { meta, body } = frontMatter(src);
    if (!meta.title) throw new Error(`docs page ${path} has no title`);
    return { path, meta, body, order: Number(meta.order || 0), depth: path.split('/').length - 1 };
  });
  // Two pages come from the build itself: the A–Z index of classes, last in Components, and the 404 page.
  const classIndex = { path: 'components/classes.html', meta: { title: 'Classes A–Z', section: 'Components', icon: 'list', layout: 'wide', description: 'Every class in dist/vici.css, A to Z, with the page and section that show it.' }, body: '', order: Infinity, depth: 1 };
  const notFound = { path: '404.html', meta: { title: 'Page not found', description: 'This address leads nowhere in the Vici docs. Search them, or start from a section.' }, body: NOT_FOUND, order: 0, depth: 0 };
  // The changelog: CHANGELOG.md as a page, so the release log has a place of its own off the home page.
  const changelog = { path: 'changelog.html', meta: { title: 'Changelog', description: 'Every change to Vici, newest first: what each release adds, changes and removes.' }, body: markdownHtml(readFileSync(join(root, 'CHANGELOG.md'), 'utf8')), order: 0, depth: 0 };
  // Moved pages (src/docs/redirects.json): the old address keeps a page that sends the reader on at once and links
  // to the successor for a browser that doesn't follow the refresh. No section, search or llms.txt lists it.
  const moves = Object.entries(JSON.parse(readFileSync(join(SRC, 'redirects.json'), 'utf8'))).filter(([from]) => !from.startsWith('$'));
  const redirects = moves.map(([from, { to, title, note }]) => {
    if (files.includes(from)) throw new Error(`src/docs/redirects.json moves ${from}, but src/docs/pages still has it`);
    const [toPath, hash] = to.split('#');
    const target = pages.find((p) => p.path === toPath);
    if (!target) throw new Error(`src/docs/redirects.json moves ${from} to ${to}, which is no page`);
    const url = posix.relative(posix.dirname(from), toPath) + (hash ? `#${hash}` : '');
    const body = `<header class="doc-hero">\n  <h1>${esc(title)} has moved</h1>\n  <p class="vc-lead">${esc(note)}</p>\n</header>\n<p><a class="vc-button" href="${url}">Go to ${esc(target.meta.title)}</a></p>`;
    return { path: from, meta: { title: `${title} has moved`, description: note }, body, order: 0, depth: from.split('/').length - 1, redirect: url };
  });
  pages.push(classIndex, notFound, changelog, ...redirects);

  const ordered = SECTIONS.flatMap((s) => pages.filter((p) => p.meta.section === s).sort((a, b) => a.order - b.order));
  const firstOf = (s) => ordered.find((p) => p.meta.section === s);
  const home = pages.find((p) => p.path === 'index.html');
  const sequence = home ? [home, ...ordered] : ordered;

  const profile = JSON.parse(readFileSync(join(root, 'src/brand/profile.json'), 'utf8'));
  const banned = JSON.parse(readFileSync(join(root, 'src/docs/banned-words.json'), 'utf8'));
  // The agent brief on Build a prototype, also published as plain text next to the page. It reaches the pages it
  // names at the docs' published address, written {{docs}} in its source, and pins its clone to {{version}}.
  const brief = readFileSync(join(SRC, 'prototype-brief.md'), 'utf8').replace(/\{\{docs\}\}/g, docsUrl).replace(/\{\{version\}\}/g, version);
  // The project instructions on Build a prototype, published the same way: which skills a Claude project uses in each
  // phase of design and prototyping work, and the Vici rules it never skips.
  const instructions = readFileSync(join(SRC, 'project-instructions.md'), 'utf8').replace(/\{\{docs\}\}/g, docsUrl).replace(/\{\{version\}\}/g, version);
  // The starters, read once: the docs' exhibit lists them with the title of the guide each opens with; the build
  // publishes them in starters/ and writes their copies for vici/ into assets/docs/starters.js.
  const starterDir = join(root, 'src/starters');
  const starterFiles = readdirSync(starterDir).filter((f) => f.endsWith('.html')).sort();
  for (const f of starterFiles) if (!STARTER_ROWS.some((r) => `${r.name}.html` === f)) throw new Error(`src/starters/${f} is missing from STARTER_ROWS in scripts/lib/docs.mjs`);
  const starters = STARTER_ROWS.map((row) => {
    const file = `${row.name}.html`;
    if (!starterFiles.includes(file)) throw new Error(`src/starters/${file} is missing, and the docs list it`);
    const raw = readFileSync(join(starterDir, file), 'utf8');
    const guide = raw.match(/<dialog\b[^>]*\bclass="[^"]*\bvc-guide\b[^"]*"[\s\S]*?<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1].trim() || '';
    return { ...row, file, raw, guide };
  });
  const ctx = { root, tokens, flat, icons, pages, version, profile, banned, brief, instructions, starters, dist, css, generated, stats: stats || { minCss: 0, gzCss: 0 } };
  const widgets = makeWidgets(ctx);
  const counter = { n: 0 };

  // The 404 page lists the sections with their first pages.
  notFound.body = NOT_FOUND.replace('{{sections}}', `<ul>${SECTIONS.map((s) => {
    const list = ordered.filter((p) => p.meta.section === s);
    return `<li><a href="{{root}}${firstOf(s).path}">${s}</a><span>${list.slice(0, 4).map((p) => esc(p.meta.nav || p.meta.title)).join(', ')}${list.length > 4 ? ' and more' : ''}</span></li>`;
  }).join('')}</ul>`);

  // Bodies first, so the A–Z index, the home page's exhibit of parts and the search can read what every page shows.
  // The home page, the changelog, the A–Z index and the migration guide name classes without showing them, so they
  // place none.
  const later = new Set([home, classIndex].filter(Boolean));
  const migrationGuide = pages.find((p) => p.path === 'start/migration.html');
  for (const page of pages) if (!later.has(page)) renderBody(page, widgets, counter);
  const classes = cssClasses(css);
  const indexPages = [home, ...ordered, changelog].filter(Boolean);
  const places = classPlaces(classes, indexPages.map((p) => ([home, classIndex, changelog, migrationGuide].includes(p)
    ? { html: '', headings: [] }
    : { html: p.html, components: p.meta.section === 'Components', headings: p.outline.map((h) => ({ id: h.id, at: p.html.indexOf(`id="${h.id}"`) })) })));
  ctx.places = places;
  ctx.indexPages = indexPages;
  classIndex.body = classIndexBody(classes, places, indexPages);
  for (const page of later) renderBody(page, widgets, counter);

  const out = [];
  for (const page of pages) {
    const rootRel = page.depth ? '../'.repeat(page.depth) : '';
    const isHome = page === home;
    const section = page.meta.section || '';
    const plain = !section; // the home and 404 pages: no list of pages beside them

    // The band's sections; the current one carries the rose mark.
    const headernav = SECTIONS.map((s) => `<a href="${rootRel}${firstOf(s).path}"${section === s ? ' aria-current="true"' : ''}>${s}</a>`).join('');
    // The sidebar: the sections (shown in the phone's menu, where the band has no room for them), then the
    // current section's pages, the page on show under the highlighter.
    const sectionList = `<nav class="doc-sections" aria-label="Sections"><ul>${SECTIONS.map((s) => `<li><a href="${rootRel}${firstOf(s).path}"${section === s ? ' aria-current="true"' : ''}>${s}</a></li>`).join('')}</ul></nav>`;
    const pageList = section
      ? `<nav class="vc-sidenav doc-pages" aria-labelledby="doc-pages-title"><p class="vc-sidenav__title" id="doc-pages-title">${section}</p><ul>${ordered
        .filter((p) => p.meta.section === section)
        .map((p) => `<li><a href="${rootRel}${p.path}"${p === page ? ' aria-current="page"' : ''}>${esc(p.meta.nav || p.meta.title)}</a></li>`)
        .join('')}</ul></nav>`
      : '';
    // Under the band, where the sidebar is hidden: the section and the page.
    const here = isHome
      ? ''
      : `<nav class="vc-breadcrumb doc-here" aria-label="You are here"><ol><li><a href="${rootRel}${section ? firstOf(section).path : 'index.html'}">${section || 'Vici'}</a></li><li><span aria-current="page">${esc(page.meta.nav || page.meta.title)}</span></li></ol></nav>`;

    const idx = sequence.indexOf(page);
    const prev = idx > 0 ? sequence[idx - 1] : null;
    const next = idx >= 0 && idx < sequence.length - 1 ? sequence[idx + 1] : null;
    const pager = plain
      ? ''
      : `<nav class="doc-pager" aria-label="Previous and next page">${prev ? `<a class="doc-pager__link" href="${rootRel}${prev.path}" rel="prev"><span class="doc-pager__dir">Previous</span><span>${esc(prev.meta.title)}</span></a>` : '<span></span>'}${next ? `<a class="doc-pager__link doc-pager__link--next" href="${rootRel}${next.path}" rel="next"><span class="doc-pager__dir">Next</span><span>${esc(next.meta.title)}</span></a>` : '<span></span>'}</nav>`;

    const tocHtml = page.toc.length > 1 && !plain
      ? `<nav class="doc-toc" aria-labelledby="doc-toc-title"><p class="vc-sidenav__title" id="doc-toc-title">On this page</p><ul>${page.toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join('')}</ul></nav>`
      : '';

    const html = layout
      .replace(/\{\{headExtra\}\}/g, page === notFound ? NOT_FOUND_HEAD : page.redirect ? `  <meta http-equiv="refresh" content="0; url=${page.redirect}">\n  <meta name="robots" content="noindex">\n` : '')
      .replace(/\{\{pageTitle\}\}/g, esc(isHome ? 'Vici Design System' : `${page.meta.title} · Vici Design System`))
      .replace(/\{\{description\}\}/g, esc(page.meta.description || 'Vici, the design system of Victor Pflüger\'s prototypes, demos and websites.'))
      .replace(/\{\{logo\}\}/g, logoMarkSvg({ size: 26, title: false }) + viciWordmarkSvg(root, { height: 21, title: 'Vici' }))
      .replace(/\{\{headernav\}\}/g, headernav)
      .replace(/\{\{sidebar\}\}/g, sectionList + pageList)
      .replace(/\{\{here\}\}/g, here)
      .replace(/\{\{toc\}\}/g, tocHtml)
      .replace(/\{\{pager\}\}/g, pager)
      .replace(/\{\{bodyClass\}\}/g, isHome ? 'doc doc--home' : plain ? 'doc doc--plain' : page.meta.layout === 'wide' ? 'doc doc--wide' : 'doc')
      .replace(/\{\{version\}\}/g, version)
      .replace(/\{\{byline\}\}/g, () => widgets.byline(''))
      .replace(/\{\{root\}\}/g, rootRel)
      .replace(/\{\{content\}\}/g, () => page.html);
    out.push([page.path, html]);
  }

  // The search reads every page but the 404 page, every class with its place and every token.
  const named = new Set();
  const tokenEntries = [];
  for (const [p, tok] of Object.entries(flat)) {
    const name = cssVarName(p);
    if (named.has(name)) continue;
    named.add(name);
    const value = tokenValue(flat, p, tok);
    const dark = p.startsWith('theme.light.') && flat[p.replace('theme.light.', 'theme.dark.')];
    const darkValue = dark ? tokenValue(flat, p.replace('theme.light.', 'theme.dark.'), dark) : null;
    tokenEntries.push({ name, detail: darkValue && darkValue !== value ? `${value}, dark ${darkValue}` : value });
  }
  const index = searchIndex({
    pages: indexPages.map((p) => ({ path: p.path, title: p.meta.title, section: p.meta.section || '', description: p.meta.description || '', headings: p === classIndex ? [] : p.outline.map((h) => ({ id: h.id, text: h.text })) })),
    classes,
    places,
    tokens: tokenEntries,
  });
  out.push(['assets/docs/search-index.js', searchIndexScript(index)]);

  // Starters: complete standalone pages; only widgets, {{root}} and {{version}} are filled in. Each is published in
  // starters/ with its links into ../, and copied from the docs with the same links into vici/.
  const copies = {};
  for (const s of starters) {
    const html = s.raw
      .replace(/<!--\s*@([a-z-]+)\s*([^>]*?)\s*-->/g, (all, name, arg) => {
        if (!widgets[name]) throw new Error(`Unknown widget @${name} in starter ${s.file}`);
        return widgets[name](arg, true);
      })
      .replace(/\{\{version\}\}/g, version);
    out.push([`starters/${s.file}`, html.replace(/\{\{root\}\}/g, '../')]);
    copies[s.name] = html.replace(/\{\{root\}\}/g, VENDOR_DIR);
  }
  out.push(['assets/docs/starters.js', startersScript(copies)]);

  out.push(['start/prototype-brief.md', brief]);
  out.push(['start/project-instructions.md', instructions]);
  // llms.txt: what an agent reads first, from the same pages and starters (scripts/lib/llms.mjs).
  const repo = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).repository?.url?.replace(/\.git$/, '') || '';
  out.push(['llms.txt', renderLlms({ docsUrl, version, repo, sections: SECTIONS, pages: [...ordered.filter((p) => p !== notFound), changelog], starters, icons: icons.length, vendorDir: VENDOR_DIR })]);
  // The vici plugin for Claude: its skill, and the docs, the brief and the starters as its references (scripts/lib/skill.mjs).
  // DESIGN.md: written by hand and by Impeccable's documenter above its reference, which this build writes from the
  // tokens, the stylesheet, the docs pages' class places and the icons (scripts/lib/design-md.mjs).
  const design = designWithReference(readFileSync(join(root, 'DESIGN.md'), 'utf8'), designReference({
    tokensCss: generated('dist/vici-tokens.css'), css, icons: icons.map((i) => i.name), places: ctx.places,
    pages: ctx.indexPages.map((p) => ({ path: p.path, title: p.meta.title })),
  }));
  out.push(['DESIGN.md', design]);
  out.push(...pluginFiles({ root, version, docsUrl, repo, profile, pages: ordered, starterCopies: copies, briefSource: readFileSync(join(SRC, 'prototype-brief.md'), 'utf8'), designSource: design, vendorDir: VENDOR_DIR }));
  out.push(['assets/docs/docs.css', readFileSync(join(SRC, 'docs.css'), 'utf8')]);
  out.push(['assets/docs/docs.js', readFileSync(join(SRC, 'docs.js'), 'utf8')]);
  return out;
}
