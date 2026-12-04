#!/usr/bin/env node
// Builds the files of the Vici design system artifact (the Design System type) from a checkout of
// VictorPflueger/ViciDesign. The checkout is only read. Usage:
//   node build.mjs <checkout> <ref label, e.g. rework/ground-up@b29b756>
// Writes out/project/** (every file of the system but the index), out/uploads.json (the files under
// assets/ to upload, by group) and out/report.json (counts and what was left out).
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, posix } from 'node:path';
import { parseTokens } from './lib/tokens-css.mjs';
import { contrast, ratio } from './lib/contrast.mjs';
import { RAMPS, NIGHT_EXTRA, SEMANTIC, SHADOW, SPACE, OTHER } from './lib/usage.mjs';

const [repo, refLabel] = process.argv.slice(2);
if (!repo || !refLabel) throw new Error('usage: node build.mjs <checkout> <ref label>');
const R = (p) => readFileSync(join(repo, p), 'utf8');
const OUT = 'out/project';
rmSync('out/project', { recursive: true, force: true }); mkdirSync('out', { recursive: true });
const write = (p, s) => { mkdirSync(dirname(join(OUT, p)), { recursive: true }); writeFileSync(join(OUT, p), s); };
const copy = (from, p) => { mkdirSync(dirname(join(OUT, p)), { recursive: true }); copyFileSync(join(repo, from), join(OUT, p)); };
const report = { skipped: [], checks: [] };
const fail = (m) => { throw new Error(m); };

// ================================================================ tokens
const css = parseTokens(join(repo, 'dist/vici-tokens.css'));
const built = JSON.parse(R('dist/tokens.json'));
const renamed = JSON.parse(R('src/tokens/renamed.json'));
const oldFamilies = [...Object.keys(renamed.families), ...Object.keys(renamed.removedFamilies)].filter((k) => !k.startsWith('$'));
const oldProps = new Set([...Object.keys(renamed.properties), ...Object.keys(renamed.removed)].filter((k) => k.startsWith('--')));
const LEGACY_EXTRA = ['--vc-night-accent', '--vc-night-feature', '--vc-font-size-2xs', '--vc-ease-bounce'];
const isLegacy = (n) => oldProps.has(n) || LEGACY_EXTRA.includes(n) || oldFamilies.some((f) => n.startsWith(`--vc-${f}-`));
const NOT_TOKENS = ['--vc-select-chevron', '--vc-platform-mark-filter'];
const nameOf = (prop) => prop.replace(/^--/, '');
const asValue = (v) => { const m = v.match(/^var\((--vc-[\w-]+)\)$/); return m ? `{${nameOf(m[1])}}` : /^#[0-9a-f]{3,8}$/i.test(v) ? v.toLowerCase() : null; };

const RAMP_RE = /^--vc-(merlot|red|amber|green|blue|neutral|night)-(\w+)$/;
const colour = [];
const resolved = { light: new Map(), dark: new Map() };
// primitives
for (const [prop, v] of css.root) {
  if (isLegacy(prop) || !RAMP_RE.test(prop)) continue;
  if (!/^#[0-9a-f]{6}$/i.test(v)) fail(`${prop}: unexpected primitive value ${v}`);
  const [, ramp, step] = prop.match(RAMP_RE);
  colour.push({ name: nameOf(prop), value: v.toLowerCase(), ramp, step });
  resolved.light.set(nameOf(prop), v.toLowerCase());
  resolved.dark.set(nameOf(prop), v.toLowerCase());
  const want = built.color[ramp]?.[step];
  if (want && want.toLowerCase() !== v.toLowerCase()) fail(`${prop}: ${v} differs from dist/tokens.json ${want}`);
}
// semantic colours, light and dark
const darkMap = new Map(css.dark);
const semantic = [];
const shadows = [];
for (const [prop, lv] of css.light) {
  const dv = darkMap.get(prop);
  if (isLegacy(prop)) { report.skipped.push(`${prop} (1.x alias)`); continue; }
  if (NOT_TOKENS.includes(prop)) { report.skipped.push(`${prop} (not a token value)`); continue; }
  if (/^--vc-shadow-(lg|xl)$/.test(prop)) { shadows.push({ name: nameOf(prop), light: lv, dark: dv }); continue; }
  const l = asValue(lv), d = asValue(dv);
  if (!l || !d) fail(`${prop}: cannot express ${lv} / ${dv}`);
  semantic.push({ name: nameOf(prop), light: l, dark: d });
}
const resolve = (theme, v, seen = new Set()) => {
  const m = v.match(/^\{(.+)\}$/);
  if (!m) return v;
  if (seen.has(m[1])) fail(`alias cycle at ${m[1]}`);
  seen.add(m[1]);
  const next = resolved[theme].get(m[1]) ?? semantic.find((s) => s.name === m[1])?.[theme];
  if (!next) fail(`alias ${v} resolves to nothing in ${theme}`);
  return resolve(theme, next, seen);
};
for (const s of semantic) for (const th of ['light', 'dark']) {
  const hex = resolve(th, s[th]);
  resolved[th].set(s.name, hex);
  const key = s.name.replace(/^vc-/, '');
  const want = built[th][key];
  if (!want) fail(`${s.name}: not in dist/tokens.json ${th}`);
  if (want.toLowerCase() !== hex) fail(`${s.name} (${th}) resolves to ${hex}, dist/tokens.json says ${want}`);
}
report.checks.push(`${semantic.length} semantic colours resolve to dist/tokens.json's values in light and dark`);
if (semantic.length !== Object.keys(built.light).length) fail(`${semantic.length} semantic colours, dist/tokens.json has ${Object.keys(built.light).length}`);

// usage notes
const readers = (prim) => {
  const by = { light: [], dark: [] };
  for (const s of semantic) for (const th of ['light', 'dark']) if (s[th] === `{${prim}}`) by[th].push(`\`${s.name}\``);
  return by;
};
const weakest = (fg, grounds) => {
  let worst = Infinity, where = '';
  for (const th of ['light', 'dark']) for (const g of grounds) {
    const c = contrast(resolved[th].get(`vc-${fg}`), resolved[th].get(`vc-${g}`));
    if (c < worst) { worst = c; where = `\`vc-${g}\` ${th === 'light' ? 'by day' : 'at night'}`; }
  }
  return { worst, where };
};
const colourTokens = [];
for (const p of colour) {
  const extra = NIGHT_EXTRA[`${p.ramp}-${p.step}`];
  const base = extra || `${RAMPS[p.ramp]}`;
  const by = readers(p.name);
  const parts = [];
  if (by.light.length) parts.push(`by day by ${by.light.join(', ')}`);
  if (by.dark.length) parts.push(`at night by ${by.dark.join(', ')}`);
  const usage = `${extra ? base : `${base}. Step ${p.step}`}. ${parts.length ? `Read ${parts.join('; ')}.` : 'No semantic token reads it; use a semantic token in its place.'}`;
  colourTokens.push({ name: p.name, value: p.value, usage });
}
for (const s of semantic) {
  const key = s.name.replace(/^vc-/, '');
  const u = SEMANTIC[key];
  if (!u) fail(`no usage note for ${s.name}`);
  let usage = u.note;
  if (u.grounds) {
    const { worst, where } = weakest(key, u.grounds);
    const list = u.grounds.map((g) => `\`vc-${g}\``).join(', ');
    if (u.min && worst < u.min) fail(`${s.name}: ${ratio(worst)} on ${where}, below ${u.min}:1`);
    usage += u.min
      ? ` Reads on ${list}: ${ratio(worst)} at the weakest (${where}), in both themes at least ${u.min}:1.`
      : ` ${ratio(worst)} on ${list}, below 4.5:1 on purpose; WCAG exempts disabled controls.`;
  }
  colourTokens.push({ name: s.name, value: { light: s.light, dark: s.dark }, usage });
}

// the other families, from the primitives block
const rootMap = new Map(css.root);
const pick = (re) => css.root.filter(([p]) => re.test(p) && !isLegacy(p));
const famTokens = (re, notes, strip) => pick(re).map(([p, v]) => {
  const key = nameOf(p).replace(/^vc-/, '').replace(strip || /^$/, '');
  const usage = notes[key];
  if (!usage) fail(`no usage note for ${p}`);
  return { name: nameOf(p), value: v, usage };
});
const spacing = famTokens(/^--vc-space-/, SPACE, /^space-/);
const radius = pick(/^--vc-radius-/).map(([p, v]) => ({ name: nameOf(p), value: v, usage: p.endsWith('round') ? "50%: the radio's dot, the switch's knob and the spinner alone, and the framework ring's hairline orbit." : '0: every corner is square. The scale stays so a component can name its radius.' }));
const families = {};
const OTHER_RE = {
  control: /^--vc-control-/, stroke: /^--vc-stroke-/, duration: /^--vc-duration-/, easing: /^--vc-ease-/, zIndex: /^--vc-z-/,
  breakpoint: /^--vc-breakpoint-/, container: /^--vc-container-/, component: /^--vc-(band-height|tracker-mark|exhibit-rule|claim-size|figure-size|highlight-duration)$/,
  fontSize: /^--vc-font-size-/, fontWeight: /^--vc-weight-/, lineHeight: /^--vc-leading-/, letterSpacing: /^--vc-tracking-/,
};
for (const [fam, re] of Object.entries(OTHER_RE)) {
  const spec = OTHER[fam];
  const tokens = pick(re).map(([p, v]) => {
    const key = nameOf(p).replace(/^vc-/, '');
    if (!spec.tokens[key]) fail(`no usage note for ${p}`);
    if (!/^[A-Za-z0-9 #%(),./+_-]{1,200}$/.test(v)) fail(`${p}: value ${v} is not a plain CSS value`);
    return { name: nameOf(p), value: v, usage: spec.tokens[key] };
  });
  if (tokens.length !== Object.keys(spec.tokens).length) fail(`${fam}: ${tokens.length} tokens, ${Object.keys(spec.tokens).length} notes`);
  families[fam] = { note: spec.note, tokens };
}
// every primitive-block property is placed or knowingly skipped
const placed = new Set([...colourTokens.map((t) => `--${t.name}`), ...spacing.map((t) => `--${t.name}`), ...radius.map((t) => `--${t.name}`), ...Object.values(families).flatMap((f) => f.tokens.map((t) => `--${t.name}`))]);
for (const [p] of css.root) {
  if (placed.has(p)) continue;
  if (isLegacy(p)) { report.skipped.push(`${p} (1.x alias)`); continue; }
  if (/^--vc-font-(display|text|mono)$/.test(p)) continue; // type.families
  fail(`${p} is neither placed nor skipped`);
}

// type
const vici = R('dist/vici.css');
const fonts = [...vici.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => {
  const b = m[1];
  const file = b.match(/url\('?\.\.\/assets\/fonts\/([^')]+)'?\)/)[1];
  return {
    family: b.match(/font-family:\s*'([^']+)'/)[1],
    file: `fonts/${file}`,
    weight: b.match(/font-weight:\s*([^;]+);/)[1].trim(),
    style: b.match(/font-style:\s*([^;]+);/)[1].trim(),
    unicodeRange: b.match(/unicode-range:\s*([^;]+);/)[1].split(',').map((s) => s.trim()).join(', '),
  };
});
const stack = (p) => rootMap.get(p).replace(/'/g, '"');
const DISPLAY = 'display', TEXT = 'text', MONO = 'mono';
const fluid = (token) => rootMap.get(`--vc-${token}`);
const maxOf = (v) => (v.match(/,\s*([\d.]+rem)\)$/) || [])[1] || v;
const style = (name, family, size, lineHeight, fontWeight, extra = {}) => ({ name, family, fontSize: maxOf(size), lineHeight, fontWeight, ...extra });
const type = {
  fonts,
  families: { display: stack('--vc-font-display'), text: stack('--vc-font-text'), mono: stack('--vc-font-mono') },
  groups: [
    { name: 'Headings', family: DISPLAY, styles: [
      style('display', DISPLAY, fluid('font-size-5xl'), 1.08, 600, { letterSpacing: '-0.028em', sample: 'Getting started', usage: `h1 and a docs page's title. Fluid: ${fluid('font-size-5xl')}, so 38 px on a phone and 49 px on a wide screen.` }),
      style('headline', DISPLAY, fluid('font-size-4xl'), 1.12, 600, { letterSpacing: '-0.028em', sample: 'Claims and captions', usage: `h2, in the serif. Fluid: ${fluid('font-size-4xl')}.` }),
      style('title', DISPLAY, fluid('font-size-3xl'), 1.18, 600, { letterSpacing: '-0.016em', sample: 'Sizes and icons', usage: `h3, in the serif. Fluid: ${fluid('font-size-3xl')}.` }),
      style('h4', TEXT, rootMap.get('--vc-font-size-2xl'), 1.28, 600, { letterSpacing: '-0.016em', sample: 'Toast markup', usage: 'h4, in the sans at 600.' }),
      style('h5', TEXT, rootMap.get('--vc-font-size-xl'), 1.34, 600, { sample: 'With several profiles', usage: 'h5, in the sans at 600; card and callout titles are serif at this size.' }),
      style('h6', TEXT, rootMap.get('--vc-font-size-lg'), 1.4, 600, { sample: 'Outside this site', usage: 'h6, in the sans at 600.' }),
      style('cover', DISPLAY, 'clamp(2.25rem, 0.25rem + 6vw, 6rem)', 1.04, 600, { sample: 'Prototypes, signed', usage: "The one title that leaves the ramp: a long page's cover claim on the merlot field, set like a deck's title slide, up to 96 px, 11 characters a line at most. Fluid: clamp(2.25rem, 0.25rem + 6vw, 6rem)." }),
    ] },
    { name: 'Exhibit', family: DISPLAY, styles: [
      style('claim', DISPLAY, fluid('claim-size'), 1.12, 600, { sample: 'Merging the two reports saves businesses up to €1.51m a year.', usage: `A prototype screen's action title (\`.vc-claim\`): 30 characters a line and two lines at most, its figure in \`<mark>\`. Fluid: ${fluid('claim-size')}, about 38 px at 1280 px.` }),
      style('key-figure', DISPLAY, fluid('figure-size'), 1.05, 600, { sample: '€1.51m', usage: `The serif numeral of a key figure (\`.vc-stat__value\`), tabular lining figures; its unit in the sans at 1 rem, muted. Fluid: ${fluid('figure-size')}.` }),
      style('caption', TEXT, '1rem', 1.3, 600, { sample: 'Exhibit 4.1 Net relief a year by option, in € million', usage: "An exhibit's caption, its number muted and tabular, over a 1 px ink rule." }),
      style('note', TEXT, '0.875rem', 1.4, 400, { sample: 'assumed: 22,217 file both', usage: "A key figure's qualifier, a bar's note, axis numbers and a timeline's dates: 14 px, as a projector in a lit room needs." }),
      style('source', TEXT, '0.8125rem', 1.45, 400, { sample: 'Source: the federal compliance-cost method (Destatis guide, February 2026)', usage: 'The source line under an exhibit (`.vc-exhibit__source`), in `vc-text-subtle`, up to 90 characters: the one line of text allowed past 75.' }),
    ] },
    { name: 'Text', family: TEXT, styles: [
      style('lead', TEXT, rootMap.get('--vc-font-size-lg'), 1.65, 400, { sample: 'Buttons start things, links go places.', usage: 'A lede (`.vc-lead`), in `vc-text-muted`: one or two sentences, 40 words at most.' }),
      style('body', TEXT, rootMap.get('--vc-font-size-md'), 1.5, 400, { sample: 'The agent matched 342 invoices and flagged 14 for a person.', usage: 'Running text, 75 characters a line at most.' }),
      style('label', TEXT, rootMap.get('--vc-font-size-sm'), 1.2, 600, { sample: 'Relief at stake a year', usage: 'Buttons, key-figure labels, table cells; a table head is 13 px 600, muted, in sentence case.' }),
      style('code', MONO, '0.875em', 1.6, 400, { sample: 'Vici.figure(\'relief\', \'€1.45m\')', usage: 'Code and keyboard keys, at 0.875 of the text around it.' }),
    ] },
  ],
};

const tokens = {
  name: 'Vici',
  version: 1,
  meta: {
    source: 'github', repo: 'VictorPflueger/ViciDesign', ref: refLabel, package: '.',
    paths: { tokens: ['dist/vici-tokens.css', 'dist/tokens.json', 'src/tokens/tokens.json'], fonts: ['assets/fonts'], assets: ['assets/logo', 'assets/brand', 'assets/marks', 'src/icons'], docs: ['DESIGN.md', 'src/docs/pages', 'integrations/claude/skills/vici/references'] },
    components: {},
    synced: new Date().toISOString().slice(0, 10),
  },
  color: {
    themes: [{ id: 'light', name: 'Light' }, { id: 'dark', name: 'Dark' }],
    note: 'Primitive ramps first, then the semantic roles a page reads. Use the semantic roles; a primitive is only for what no role covers.',
    tokens: colourTokens,
  },
  type,
  spacing: { note: 'A 4 px grid: the number is the multiple of 4 px.', tokens: spacing },
  radius: { note: 'Square corners: every radius is 0, and round (50%) is for the radio dot, the switch knob and the spinner alone.', tokens: radius },
  shadow: { note: 'Only what floats above the page casts a shadow; the page, cards, exhibits and the band are flat.', tokens: shadows.map((s) => ({ name: s.name, value: { light: s.light, dark: s.dark }, usage: SHADOW[s.name.replace(/^vc-/, '')] })) },
  ...families,
};

// grammar checks the page applies, so nothing drops silently
const NAME = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$/;
const allNames = [...tokens.color.tokens, ...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.shadow.tokens, ...Object.values(families).flatMap((f) => f.tokens)].map((t) => t.name);
if (new Set(allNames).size !== allNames.length) fail('a token name is used twice');
for (const n of allNames) if (!NAME.test(n)) fail(`token name ${n} breaks the grammar`);
for (const t of tokens.color.tokens) for (const v of typeof t.value === 'string' ? [t.value] : Object.values(t.value)) {
  if (!/^#[0-9a-f]{6}$/.test(v) && !/^\{vc-[\w-]+\}$/.test(v)) fail(`${t.name}: colour value ${v}`);
  if (v.startsWith('{') && !allNames.includes(v.slice(1, -1))) fail(`${t.name}: alias ${v} has no token`);
}
for (const t of tokens.shadow.tokens) for (const v of Object.values(t.value)) if (/var\(|url\(/.test(v) || v.length > 400) fail(`${t.name}: shadow ${v}`);
if (Object.keys(families).length > 12) fail('more than 12 other families');
for (const f of Object.values(families)) if (f.tokens.length > 60) fail('a family over 60 tokens');
for (const t of [...tokens.color.tokens, ...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.shadow.tokens, ...Object.values(families).flatMap((f) => f.tokens)]) if (!t.usage || t.usage.length > 1000) fail(`${t.name}: usage missing or too long`);
if (tokens.color.tokens.length > 600) fail('over 600 colours');
report.counts = { colours: tokens.color.tokens.length, primitives: colour.length, semantic: semantic.length, spacing: spacing.length, radius: radius.length, shadow: shadows.length, families: Object.fromEntries(Object.entries(families).map(([k, v]) => [k, v.tokens.length])), styles: type.groups.reduce((n, g) => n + g.styles.length, 0), fonts: fonts.length };

// ================================================================ fonts, stylesheet, scripts, licences
for (const f of fonts) copy(`assets/fonts/${f.file.slice(6)}`, f.file);
for (const f of readdirSync(join(repo, 'assets/fonts')).filter((f) => f.endsWith('.txt'))) copy(`assets/fonts/${f}`, `licences/${f}`);
copy('LICENSE', 'licences/Vici-LICENSE.txt');
// The page declares every face from tokens.json type.fonts (one source), with addresses that hold in each kind of
// preview frame. The stylesheet's own @font-face rules, loaded after it, would win and their relative paths break
// inside the static previews, so the stylesheet goes without them.
const faceRules = vici.match(/@font-face\s*\{[^}]*\}\s*/g) || [];
if (faceRules.length !== fonts.length) fail(`dist/vici.css has ${faceRules.length} @font-face rules for ${fonts.length} fonts`);
write('components/bundle.css', vici.replace(/@font-face\s*\{[^}]*\}\s*/g, ''));
if (/@font-face/.test(readFileSync(join(OUT, 'components/bundle.css'), 'utf8'))) fail('bundle.css still declares a font face');
if (/url\('\.\.\/assets/.test(readFileSync(join(OUT, 'components/bundle.css'), 'utf8'))) fail('bundle.css still points into assets/');
copy('dist/vici.js', 'js/vici.js');
copy('dist/vici-theme.js', 'js/vici-theme.js');
writeFileSync('out/tokens-for-check.json', JSON.stringify(tokens));
export { tokens };
write('tokens.json', JSON.stringify(tokens, null, 2) + '\n');

// ================================================================ assets to upload
const uploads = [];
const walk = (rel) => statSync(join(repo, rel)).isDirectory() ? readdirSync(join(repo, rel)).flatMap((e) => walk(`${rel}/${e}`)) : [rel];
const addUpload = (group, name, from, type) => { uploads.push({ group, name, from, type, size: statSync(join(repo, from)).size }); };
for (const f of walk('assets/logo').sort()) {
  if (f.startsWith('assets/logo/archive/')) continue;
  if (f.startsWith('assets/logo/monogram/')) addUpload('Monograms', f.slice('assets/logo/monogram/'.length), f, 'image/svg+xml');
  else addUpload('Logos', f.slice('assets/logo/'.length), f, 'image/svg+xml');
}
report.skipped.push('assets/logo/archive/ (the retired Facet and Honeycomb concepts)');
for (const f of readdirSync(join(repo, 'src/icons')).sort()) addUpload('Icons', f, `src/icons/${f}`, 'image/svg+xml');
for (const f of ['portrait.jpg', 'portrait-96.jpg']) addUpload('Portrait', f, `assets/brand/${f}`, 'image/jpeg');
for (const f of ['linkedin.png', 'linkedin-white.png', 'linkedin-blue.png', 'github.svg']) addUpload('Marks', f, `assets/marks/${f}`, f.endsWith('.svg') ? 'image/svg+xml' : 'image/png');
writeFileSync('out/uploads.json', JSON.stringify(uploads, null, 1));
// group READMEs and the Octicons licence (text files, sent as files)
write('assets/Marks/OCTICONS-LICENSE.txt', R('assets/marks/OCTICONS-LICENSE'));
write('assets/Marks/README.md', R('assets/marks/README.md').replace('(see `LICENSE`, section 4)', '(see `licences/Vici-LICENSE.txt`, section 4)').replace('(`OCTICONS-LICENSE`)', '(`OCTICONS-LICENSE.txt` beside it)'));
for (const [g, text] of Object.entries(JSON.parse(readFileSync('src/asset-readmes.json', 'utf8')))) write(`assets/${g}/README.md`, text);

// ================================================================ sections and components
import('./lib/docs.mjs').then(({ buildDocs }) => buildDocs({ repo, OUT, write, report, tokens, uploads, refLabel })).then(() => {
  writeFileSync('out/report.json', JSON.stringify(report, null, 1));
  console.log(JSON.stringify(report.counts));
  console.log(`skipped: ${report.skipped.length}`);
});
