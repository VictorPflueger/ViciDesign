#!/usr/bin/env node
// Exports for other tools parse correctly and carry exactly the generated palette, and they carry the Exhibit
// world (Task 10): Power BI's bar and column charts grey by default (the rest) with the six series for categories
// and tables ruled in ink; Streamlit with square corners, Source Serif headings, the six series and Vici's links
// and borders; Python's POINT and REST, a grey cycle with one point by default, lines without markers, square scatter points and Source Sans 3;
// Tailwind's semantic colours beside the ramps; the Streamlit byline with a square portrait, the set's globe and
// 40 px targets.
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT, read } from './lib/files.mjs';
import { loadTokens, resolvedTheme } from './lib/tokens.mjs';

const failures = [];
const tokens = loadTokens();
const L = resolvedTheme(tokens, 'light');
const D = resolvedTheme(tokens, 'dark');
const series = (T) => [1, 2, 3, 4, 5, 6].map((i) => T[`data-${i}`]);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let matplotlibChecked = false;

// dist/tokens.json
const dist = JSON.parse(read('dist/tokens.json'));
if (dist.light.accent !== '#250010') failures.push('dist/tokens.json: light.accent is not #250010');
if (dist.dark.bg !== '#13060b') failures.push('dist/tokens.json: dark.bg is not dark paper #13060b');
if (dist.light.band !== '#250010' || dist.dark.band !== '#250010') failures.push('dist/tokens.json: the band is not #250010 in both themes');
if (dist.light.marker !== '#c77d74' || dist.dark.marker !== '#c77d74') failures.push("dist/tokens.json: the marker is not Vertex's goal node #c77d74 in both themes");
if (!eq(series(dist.light), series(L))) failures.push('dist/tokens.json: data colours differ from tokens');

// Power BI
for (const [name, T] of [['light', L], ['dark', D]]) {
  const file = `integrations/powerbi/vici-${name}.json`;
  let theme;
  try { theme = JSON.parse(read(file)); } catch (e) { failures.push(`${file}: invalid JSON (${e.message})`); continue; }
  if (!theme.name) failures.push(`${file}: no name`);
  if (!eq(theme.dataColors, series(T))) failures.push(`${file}: dataColors differ from the ${name} theme`);
  for (const key of ['foreground', 'background', 'tableAccent', 'good', 'bad', 'neutral']) if (!/^#[0-9a-f]{6}$/i.test(theme[key] || '')) failures.push(`${file}: ${key} is not a hex colour`);
  if (theme.foreground !== T.text || theme.background !== T.surface) failures.push(`${file}: foreground and background are not the ${name} ink and paper`);
  if (theme.tableAccent !== T.text) failures.push(`${file}: tableAccent ${theme.tableAccent} is not the ink ${T.text} (tables are ruled in ink)`);
  if (theme.null !== T['data-rest']) failures.push(`${file}: null is not the rest grey ${T['data-rest']}`);
  for (const visual of ['barChart', 'clusteredBarChart', 'columnChart', 'clusteredColumnChart']) {
    const colour = theme.visualStyles?.[visual]?.['*']?.dataPoint?.[0]?.defaultColor?.solid?.color;
    if (colour !== T['data-rest']) failures.push(`${file}: ${visual} bars are ${colour || 'not set'}, not the rest grey ${T['data-rest']} (grey with one point, D6)`);
  }
}

// Streamlit (parsed with Python's tomllib when available)
const tomlCheck = (file, T, base) => {
  const py = `import tomllib,json,sys\nprint(json.dumps(tomllib.load(open(sys.argv[1],'rb'))))`;
  let parsed;
  try {
    parsed = JSON.parse(execFileSync('python3', ['-I', '-B', '-c', py, join(ROOT, file)], { encoding: 'utf8' }));
  } catch (e) {
    failures.push(`${file}: could not be parsed as TOML (${e.message.split('\n')[0]})`);
    return;
  }
  const t = parsed.theme || {};
  if (t.base !== base) failures.push(`${file}: base should be ${base}`);
  if (t.primaryColor !== T.accent) failures.push(`${file}: primaryColor ${t.primaryColor} ≠ accent ${T.accent}`);
  if (t.backgroundColor !== T.bg) failures.push(`${file}: backgroundColor ≠ bg`);
  if (t.textColor !== T.text) failures.push(`${file}: textColor ≠ text`);
  if (t.secondaryBackgroundColor !== T['bg-subtle']) failures.push(`${file}: secondaryBackgroundColor ≠ bg-subtle`);
  if (t.linkColor !== T['text-link']) failures.push(`${file}: linkColor ≠ text-link`);
  if (t.borderColor !== T.border) failures.push(`${file}: borderColor ≠ border`);
  if (t.baseRadius !== 'none') failures.push(`${file}: baseRadius is ${t.baseRadius}, not "none" (square corners)`);
  if (t.font !== 'sans-serif' || t.headingFont !== 'serif' || t.codeFont !== 'monospace') failures.push(`${file}: fonts are ${t.font}, ${t.headingFont}, ${t.codeFont}, not Streamlit's Source Sans, Source Serif and Source Code`);
  if (!eq(t.chartCategoricalColors, series(T))) failures.push(`${file}: chartCategoricalColors are not the six series`);
};
tomlCheck('integrations/streamlit/config.toml', L, 'light');
tomlCheck('integrations/streamlit/config-dark.toml', D, 'dark');

// Python module: imports without matplotlib/plotly and exposes the palettes
try {
  const py = [
    'import sys, json',
    `sys.path.insert(0, ${JSON.stringify(join(ROOT, 'integrations/python'))})`,
    'import vici_palette as v',
    'out = {"cat": v.CATEGORICAL, "catd": v.CATEGORICAL_DARK, "seq": v.SEQUENTIAL, "accent": v.LIGHT["accent"], "dark_bg": v.DARK["bg"], "merlot": v.COLORS["merlot"]["950"]}',
    'out.update({"point": [v.POINT, v.POINT_DARK], "rest": [v.REST, v.REST_DARK], "font": v.FONT_FAMILY, "marker": v.MARKER})',
    'out.update({"cycle": [v.cycle("light"), v.cycle("dark"), v.cycle("light", categorical=True)], "colors": v.colors(4, point=2), "colors_dark": v.colors(3, point=0, name="dark")})',
    'try:',
    '    import matplotlib',
    '    matplotlib.use("Agg")',
    '    import matplotlib as mpl',
    '    v.use_matplotlib()',
    '    out["mpl"] = {"cycle": [c["color"] for c in mpl.rcParams["axes.prop_cycle"]], "marker": mpl.rcParams["lines.marker"], "scatter": mpl.rcParams["scatter.marker"], "font": list(mpl.rcParams["font.sans-serif"])[:1]}',
    'except ImportError:',
    '    out["mpl"] = None',
    'print(json.dumps(out))',
  ].join('\n');
  const out = JSON.parse(execFileSync('python3', ['-I', '-B', '-c', py], { encoding: 'utf8' }));
  if (!eq(out.cat, series(L).slice(0, 6))) failures.push('vici_palette.CATEGORICAL differs from tokens');
  if (!eq(out.catd, series(D).slice(0, 6))) failures.push('vici_palette.CATEGORICAL_DARK differs from tokens');
  if (out.seq.length !== 7) failures.push('vici_palette.SEQUENTIAL should have 7 steps');
  if (out.accent !== '#250010' || out.dark_bg !== '#13060b' || out.merlot !== '#250010') failures.push('vici_palette base colour mismatch');
  if (!eq(out.point, [L['data-point'], D['data-point']]) || !eq(out.rest, [L['data-rest'], D['data-rest']])) failures.push('vici_palette: POINT and REST are not the data-point and data-rest tokens');
  if (out.font[0] !== tokens.font.family.text.$value[0]) failures.push(`vici_palette: FONT_FAMILY starts with ${out.font[0]}, not ${tokens.font.family.text.$value[0]}`);
  if (out.marker !== 's') failures.push(`vici_palette: MARKER is "${out.marker}", not a square ("s")`);
  if (!eq(out.cycle[0], [L['data-rest']]) || !eq(out.cycle[1], [D['data-rest']])) failures.push('vici_palette: the default cycle is not the rest grey alone (grey with one point, D6)');
  if (!eq(out.cycle[2], series(L))) failures.push('vici_palette: cycle(categorical=True) is not the six series');
  if (!eq(out.colors, [L['data-rest'], L['data-rest'], L['data-point'], L['data-rest']])) failures.push(`vici_palette: colors(4, point=2) is ${JSON.stringify(out.colors)}`);
  if (!eq(out.colors_dark, [D['data-point'], D['data-rest'], D['data-rest']])) failures.push(`vici_palette: colors(3, point=0, name="dark") is ${JSON.stringify(out.colors_dark)}`);
  if (out.mpl) {
    matplotlibChecked = true;
    if (!eq(out.mpl.cycle, [L['data-rest']])) failures.push('use_matplotlib(): the colour cycle is not the rest grey');
    if (out.mpl.marker !== 'None' || out.mpl.scatter !== 's') failures.push(`use_matplotlib(): lines carry markers (${out.mpl.marker}) or scatter points are not squares (${out.mpl.scatter})`);
    if (out.mpl.font[0] !== tokens.font.family.text.$value[0]) failures.push('use_matplotlib(): the text face is not first');
  }
} catch (e) {
  failures.push(`integrations/python/vici_palette.py failed to import (${e.message.split('\n')[0]})`);
}

// Streamlit byline helper: imports, escapes its label and points at this release's files
try {
  const py = [
    'import sys, json',
    `sys.path.insert(0, ${JSON.stringify(join(ROOT, 'integrations/streamlit'))})`,
    'from vici_byline import vici_byline',
    'print(json.dumps({"light": vici_byline(), "dark": vici_byline(dark=True, label="<b>x</b>")}))',
  ].join('\n');
  const out = JSON.parse(execFileSync('python3', ['-I', '-B', '-c', py], { encoding: 'utf8' }));
  const version = JSON.parse(read('package.json')).version;
  const cdn = `https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v${version}/assets/`;
  for (const [name, html] of Object.entries(out)) {
    if (!html.includes(`${cdn}brand/portrait-96.jpg`)) failures.push(`vici_byline (${name}): portrait not loaded from the v${version} CDN`);
    if (!html.includes(`${cdn}marks/${name === 'dark' ? 'linkedin-white.png' : 'linkedin.png'}`)) failures.push(`vici_byline (${name}): wrong LinkedIn logo`);
    if (!html.includes('href="https://www.linkedin.com/in/victorpflueger" rel="author"')) failures.push(`vici_byline (${name}): profile link without rel="author"`);
    if (!html.includes('> on LinkedIn</span>')) failures.push(`vici_byline (${name}): link not named "on LinkedIn"`);
  }
  if (!out.light.includes(`color:${L.text}`) || !out.dark.includes(`color:${D.text}`)) failures.push('vici_byline: name colours differ from the theme text colours');
  const globe = read('src/icons/globe.svg').match(/ d="([^"]+)"/)[1];
  for (const [name, html] of Object.entries(out)) {
    if (/polygon\(/.test(html) || /<img src="[^"]*portrait-96\.jpg"[^>]*clip-path/.test(html)) failures.push(`vici_byline (${name}): the portrait is clipped; 2.0 shows it square`);
    if (!/<img src="[^"]*portrait-96\.jpg" alt="" width="24" height="24"/.test(html)) failures.push(`vici_byline (${name}): the portrait is not a 24 px square`);
    if ((html.match(/min-height:40px/g) || []).length < 2) failures.push(`vici_byline (${name}): the name's link and the globe are not 40 px targets`);
    const uri = (html.match(/<img src="(data:image\/svg\+xml,[^"]+)"/) || [])[1];
    if (!uri || !decodeURIComponent(uri).includes(globe)) failures.push(`vici_byline (${name}): the globe is not the set's globe`);
  }
  if (out.dark.includes('<b>x</b>')) failures.push('vici_byline: the label is not escaped');
} catch (e) {
  failures.push(`integrations/streamlit/vici_byline.py failed (${e.message.split('\n')[0]})`);
}

// Tailwind v4 theme
const tw = read('integrations/tailwind/vici-theme.css');
if (!/^@theme \{$/m.test(tw)) failures.push('tailwind theme: no @theme block');
if (!tw.includes('--color-merlot-950: #250010;')) failures.push('tailwind theme: merlot-950 missing');
const displayFace = tokens.font.family.display.$value[0];
if (!tw.includes(`--font-display: '${displayFace}'`)) failures.push(`tailwind theme: display font ${displayFace} missing`);
if ((tw.match(/\{/g) || []).length !== (tw.match(/\}/g) || []).length) failures.push('tailwind theme: unbalanced braces');
for (const [name, role] of [['ink', 'text'], ['paper', 'bg'], ['band', 'band'], ['point', 'data-point'], ['rest', 'data-rest'], ['highlight', 'highlight'], ['marker', 'marker'], ['link', 'text-link'], ['rule', 'border']]) {
  if (!tw.includes(`--color-${name}: ${L[role]};`)) failures.push(`tailwind theme: --color-${name} is not the light ${role} (${L[role]})`);
}
if (!tw.includes(`--font-serif: '${displayFace}'`)) failures.push(`tailwind theme: --font-serif is not ${displayFace}`);
for (const m of tw.matchAll(/--radius-([\w-]+): ([^;]+);/g)) if (m[1] !== 'round' && parseFloat(m[2]) !== 0) failures.push(`tailwind theme: --radius-${m[1]} is ${m[2]}, not 0`);

// diagram-design's profile for Vici (Task 18), kept by hand: each role in its Semantic roles table carries the value
// of the Vici token it names, light and dark, and every colour in the file is a token value. When a token changes,
// this fails until the profile follows it.
const PROFILE = 'integrations/diagram-design/vici.md';
const ROLES = { paper: 'bg', 'paper-2': 'bg-subtle', ink: 'text', 'ink-strong': 'text', muted: 'text-muted', soft: 'text-subtle', rule: 'border-subtle', 'rule-solid': 'border', accent: 'point', 'accent-tint': 'highlight', link: 'text-link' };
function profileProblems(md) {
  const out = [];
  if (!/^<!-- diagram-design-profile\n[\s\S]*?\nslug: vici\n/.test(md)) out.push('no diagram-design profile header with slug vici');
  if (!/^Font source: `system`$/m.test(md)) out.push('Font source is not system');
  const rows = new Map([...md.matchAll(/^\| `([a-z0-9-]+)` \| [^|]+ \| `(#[0-9a-f]{6})`[^|]*\| `(#[0-9a-f]{6})`[^|]*\|$/gim)].map((m) => [m[1], [m[2].toLowerCase(), m[3].toLowerCase()]]));
  for (const [role, token] of Object.entries(ROLES)) {
    const got = rows.get(role);
    if (!got) out.push(`the Semantic roles table has no row for ${role}`);
    else if (got[0] !== L[token] || got[1] !== D[token]) out.push(`${role} is ${got.join(' and ')}, not the ${token} token (${L[token]} and ${D[token]})`);
  }
  const values = new Set([...JSON.stringify(dist).matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toLowerCase()));
  const strays = [...new Set([...md.matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toLowerCase()))].filter((h) => !values.has(h));
  if (strays.length) out.push(`colours that are no token value: ${strays.join(', ')}`);
  return out;
}
// The rule's own test: a role off its token and a colour from outside Vici are caught.
{
  const md = read(PROFILE);
  const planted = { 'a role off its token': md.replace(/(\| `accent` \|[^|]+\| `)#[0-9a-f]{6}/i, '$1#bf4520'), 'a stray colour': `${md}\nUse \`#123456\` for borders.\n` };
  const missed = Object.entries(planted).filter(([, s]) => !profileProblems(s).length).map(([k]) => k);
  if (missed.length) { console.error(`self-test failed: the diagram profile rule missed ${missed.join(', ')}`); process.exit(1); }
  for (const p of profileProblems(md)) failures.push(`${PROFILE}: ${p}`);
}

if (failures.length) {
  console.error(failures.map((f) => '✗ ' + f).join('\n'));
  process.exit(1);
}
console.log('Power BI (2), Streamlit (2 themes + byline helper), Python and Tailwind exports parse and match the tokens; dist/tokens.json is consistent.');
console.log(`diagram-design's Vici profile: ${Object.keys(ROLES).length} roles carry their tokens' values in light and dark, every colour in it is a token value, and its fonts come from the page (2 planted mistakes caught first).`);
console.log(`The Exhibit world in each: Power BI bars grey with tables in ink; Streamlit square with Source Serif headings and the six series; Python POINT, REST, a grey cycle and square scatter points${matplotlibChecked ? ' (use_matplotlib() run with matplotlib)' : ' (matplotlib not installed: use_matplotlib() not run)'}; Tailwind's semantic colours; the byline helper square, with the set's globe.`);
console.log('INTEGRATIONS OK');
