// DESIGN.md, Vici's one design contract (the brief): Impeccable's documenter writes it from the built world,
// in the DESIGN.md format, and its frontmatter carries the light theme's colours, each named after its
// semantic token (bg, text, accent, band, point, highlight, marker …). `node scripts/build.mjs --check` holds
// that block to src/tokens/tokens.json, so the contract can never describe colours the system doesn't ship.
import { cssRules as parseRules } from './shape.mjs';

/** The colours in DESIGN.md's frontmatter as [name, value] pairs, or null without frontmatter or a colors block. */
export function designColours(md) {
  const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return null;
  const block = fm[1].match(/^colors:[ \t]*\r?\n((?:[ \t]+.*(?:\r?\n|$))+)/m);
  if (!block) return null;
  return [...block[1].matchAll(/^[ \t]+([\w-]+):[ \t]*["']?(#[0-9a-fA-F]{3,8})["']?/gm)].map((m) => [m[1], m[2].toLowerCase()]);
}

/** Problems with DESIGN.md (its text, or null when the file is missing) against the light theme's roles. */
export function designMdProblems(md, light) {
  if (md == null) return ["DESIGN.md is missing: Impeccable's documenter writes it from the built world"];
  if (!/^---\r?\n[\s\S]*?\r?\n---/.test(md)) return ['DESIGN.md has no frontmatter'];
  const colours = designColours(md);
  if (!colours) return ['DESIGN.md: the frontmatter has no colors block'];
  const problems = [];
  if (colours.length < 4) problems.push(`DESIGN.md: the frontmatter names ${colours.length} colours; name the light theme's main roles`);
  for (const [name, hex] of colours) {
    if (!(name in light)) problems.push(`DESIGN.md: colors.${name} is not a light-theme semantic token; name each colour after its token`);
    else if (String(light[name]).toLowerCase() !== hex) problems.push(`DESIGN.md: colors.${name} is ${hex}, the token is ${String(light[name]).toLowerCase()}`);
  }
  return problems;
}

// ------------------------------------------------------------------ the reference
// Below its "## Reference" heading DESIGN.md is written by the build: every custom property in both themes, the knobs
// a page sets, every block with its parts, variants and states and the docs page that shows it, and the icons. Above
// it, the file is written by hand and by Impeccable's documenter. So the contract names every token and class the
// system ships, and `node scripts/build.mjs --check` fails when either drifts.
export const REFERENCE_HEADING = '## Reference';
const MARK = '<!-- Written by scripts/build.mjs from dist/vici-tokens.css, dist/vici.css, the docs pages and src/icons; edit those, not this section. -->';

/** DESIGN.md with its reference written anew: the text above the reference's heading, then the reference. */
export function designWithReference(md, reference) {
  const at = md.indexOf(`\n${REFERENCE_HEADING}\n`);
  return `${(at >= 0 ? md.slice(0, at) : md).trimEnd()}\n\n${reference.trim()}\n`;
}

/**
 * The rules of a stylesheet (scripts/lib/shape.mjs reads them), each { selector, own }: `own` is its declarations
 * as text, without the rules nested in it.
 */
function cssRules(css) {
  return parseRules(css).map((r) => ({ selector: r.selector, own: r.declarations.map(([p, v]) => `${p}: ${v};`).join('\n') }));
}

/** The var() reads in a declaration text: [name, fallback or null], nested parentheses kept whole. */
function varReads(text) {
  const out = [];
  let at = text.indexOf('var(');
  while (at >= 0) {
    let depth = 0;
    let end = at + 3;
    for (; end < text.length; end++) {
      if (text[end] === '(') depth++;
      else if (text[end] === ')' && --depth === 0) break;
    }
    const inner = text.slice(at + 4, end);
    let comma = -1;
    for (let i = 0, d = 0; i < inner.length; i++) {
      if (inner[i] === '(') d++;
      else if (inner[i] === ')') d--;
      else if (inner[i] === ',' && d === 0) { comma = i; break; }
    }
    const name = (comma < 0 ? inner : inner.slice(0, comma)).trim();
    out.push([name, comma < 0 ? null : inner.slice(comma + 1).trim()]);
    at = text.indexOf('var(', at + 4);
  }
  return out;
}

/** The declarations of the first block of a stylesheet whose prelude matches `prelude`, as a Map of name to value. */
function declarations(css, prelude) {
  const rule = cssRules(css).find((r) => prelude.test(r.selector));
  const out = new Map();
  if (!rule) return out;
  for (const m of rule.own.matchAll(/(--vc-[a-z0-9-]+)\s*:\s*([^;]+);/g)) out.set(m[1], m[2].trim());
  return out;
}

const blockOf = (name) => name.replace(/(__|--).*$/, '');
/** The class vici.js sets on <html> while it runs: rules hang off it, but a page never writes it, so it is no block. */
const SCRIPT_CLASS = 'vc-js';
const code = (s) => `\`${String(s).replace(/`/g, "'")}\``;
const cell = (s) => String(s).replace(/\|/g, '\\|');
/** A table row whose cells' own pipes (inside code) are escaped: the row's separators are ' | ' and its two ends. */
const cellRow = (row) => `| ${row.slice(2, -2).split(' | ').map(cell).join(' | ')} |`;

/**
 * The reference, as Markdown. tokensCss is dist/vici-tokens.css, css dist/vici.css, icons the icons' names, places
 * the class places of the docs (scripts/lib/search.mjs, classPlaces) and pages the docs pages they index into,
 * each { path, title }.
 */
export function designReference({ tokensCss, css, icons, places, pages }) {
  const base = declarations(tokensCss, /^:root$/);
  const light = declarations(tokensCss, /^:root,\s*\[data-theme='light'\]$/);
  const night = declarations(tokensCss, /^:root:not\(\[data-theme='light'\]\)$/);
  const resolve = (value, seen = new Set()) => {
    const m = /^var\((--vc-[a-z0-9-]+)\)$/.exec(value);
    if (!m || seen.has(m[1])) return value;
    seen.add(m[1]);
    const next = base.get(m[1]) ?? light.get(m[1]);
    return next === undefined ? value : resolve(next, seen);
  };
  const shown = (value) => {
    if (/^url\("data:/.test(value)) return 'an inline SVG (`url("data:…")`)';
    const end = resolve(value);
    const via = /^var\((--vc-[a-z0-9-]+)\)$/.exec(value);
    return via && end !== value ? `${code(end)} (${code(via[1])})` : code(value);
  };
  const themed = [...new Set([...light.keys(), ...night.keys()])];
  const colourRows = themed.map((p) => `| ${code(p)} | ${light.has(p) ? cell(shown(light.get(p))) : '—'} | ${night.has(p) ? cell(shown(night.get(p))) : '—'} |`);
  const baseRows = [...base].map(([p, v]) => `| ${code(p)} | ${cell(shown(v))} |`);

  // Knobs: the custom properties a component reads or sets for itself that are no token (dist/vici-tokens.css doesn't
  // declare them), so a page sets them on the element to change it; with the default the component falls back to or
  // sets. --value is the one without the prefix.
  const rules = cssRules(css);
  const tokenNames = new Set([...tokensCss.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const isKnob = (name) => name === '--value' || (name.startsWith('--vc-') && !tokenNames.has(name) && !name.startsWith('--vc-svg-'));
  const knobs = new Map();
  const knob = (name) => { if (!knobs.has(name)) knobs.set(name, { defaults: new Set(), readers: new Set() }); return knobs.get(name); };
  const readers = (selector) => {
    const found = [...selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => `.${blockOf(m[1])}`).filter((c) => c !== `.${SCRIPT_CLASS}`);
    return found.length ? found : [selector.split(',')[0].trim()];
  };
  for (const rule of rules) {
    for (const [name, fallback] of varReads(rule.own)) {
      if (!isKnob(name)) continue;
      const k = knob(name);
      if (fallback !== null) k.defaults.add(fallback);
      for (const r of readers(rule.selector)) k.readers.add(r);
    }
    for (const m of rule.own.matchAll(/(--vc-[a-z0-9-]+)\s*:\s*([^;]+)/g)) if (isKnob(m[1]) && !/^var\(--_/.test(m[2].trim())) knob(m[1]).defaults.add(m[2].trim());
  }
  const knobRows = [...knobs].sort(([a], [b]) => a.localeCompare(b)).map(([name, k]) =>
    `| ${code(name)} | ${k.defaults.size ? [...k.defaults].map((d) => code(d)).join(', ') : 'unset'} | ${[...k.readers].sort().map((r) => code(r)).join(', ') || '—'} |`).map(cellRow);

  // Blocks: every class the stylesheet styles, grouped under its block, with the states written onto it.
  const blocks = new Map();
  const STATE = /\.(vc-[a-z0-9_-]+)((?:\[[^\]]+\]|\.is-[a-z-]+|:(?:disabled|checked|indeterminate|invalid|read-only|placeholder-shown|popover-open|open|modal|empty))+)/g;
  const iconVariants = new Set(icons.map((n) => `--${n}`));
  // A part is listed when the stylesheet styles it bare; one styled only in its variants (vc-timeline__item--done on
  // an li) is no class a page writes on its own.
  const bare = new Set(rules.flatMap((r) => [...r.selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => m[1])));
  for (const rule of rules) {
    for (const m of rule.selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)) {
      const name = m[1];
      const block = blockOf(name);
      if (block === SCRIPT_CLASS) continue;
      if (!blocks.has(block)) blocks.set(block, { parts: new Set(), variants: new Set(), states: new Set() });
      const b = blocks.get(block);
      const rest = name.slice(block.length);
      if (rest.startsWith('__')) { const [part, variant] = rest.slice(2).split('--'); if (bare.has(`${block}__${part}`)) b.parts.add(`__${part}`); if (variant) b.variants.add(`__${part}--${variant}`); }
      else if (rest.startsWith('--') && !(block === 'vc-icon' && iconVariants.has(rest))) b.variants.add(rest);
    }
    for (const m of rule.selector.matchAll(STATE)) {
      const b = blocks.get(blockOf(m[1]));
      if (!b) continue;
      // [style*=…] reads a knob's value from the markup (a progress bar at 0), no state a page writes.
      for (const s of m[2].match(/\[[^\]]+\]|\.is-[a-z-]+|:[a-z-]+/g)) if (!s.startsWith('[style')) b.states.add(s.replace(/"/g, "'"));
    }
    // A state an element inside a block carries (tr.is-point, tr[aria-selected='true'] in a .vc-table), outside :not().
    // It belongs to the nearest block before it in the selector (.vc-js .vc-header__nav a[aria-current]: the header).
    for (const part of rule.selector.split(',')) {
      const plain = part.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '');
      for (const m of plain.matchAll(/(?<![\w-])([a-z][a-z0-9]*)((?:\[(?:aria|data)-[^\]]+\]|\.is-[a-z-]+)+)/g)) {
        if (/data-(theme|vc-print|vc-margin)/.test(m[2])) continue;
        const owner = [...plain.slice(0, m.index).matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((c) => blockOf(c[1])).filter((c) => c !== SCRIPT_CLASS).at(-1);
        if (owner && blocks.has(owner)) blocks.get(owner).states.add(`${m[1]}${m[2].replace(/"/g, "'")}`);
      }
    }
  }
  const pageOf = (block) => {
    const place = places.get(block);
    const page = place && pages[place.page];
    return page ? `[${page.title}](${page.path}${place.hash ? `#${place.hash}` : ''})` : '[A–Z](components/classes.html)';
  };
  const list = (set, prefix = '') => (set.size ? [...set].sort().map((x) => code(prefix + x)).join(', ') : '—');
  const blockRows = [...blocks].sort(([a], [b]) => a.localeCompare(b)).map(([name, b]) =>
    `| ${code(`.${name}`)} | ${list(b.parts)} | ${list(b.variants)}${name === 'vc-icon' ? `, and ${code('--<name>')} for each icon below` : ''} | ${list(b.states)} | ${pageOf(name)} |`).map(cellRow);

  return [
    REFERENCE_HEADING,
    '',
    MARK,
    '',
    `What Vici ships, name by name, as the build writes it from the files a page links: every custom property, the knobs a page sets, every block with its parts, variants and states and the docs page that shows its markup, and the ${icons.length} icons. The sections above say what each is for.`,
    '',
    '### Colours by theme',
    '',
    `The ${themed.length} custom properties each theme sets, from \`dist/vici-tokens.css\`: the light theme on \`:root\` and \`[data-theme='light']\`; night when the system prefers dark and the page doesn't name light, and on \`[data-theme='dark']\`. Each value is resolved to its colour, with the primitive it reads in brackets.`,
    '',
    '| Property | Light | Night |',
    '| --- | --- | --- |',
    ...colourRows,
    '',
    '### Primitives and scales',
    '',
    `The ${base.size} custom properties that are the same in both themes: the colour ramps, type, space, radius, control heights, strokes, motion, layers, breakpoints, containers and the exhibit's own.`,
    '',
    '| Property | Value |',
    '| --- | --- |',
    ...baseRows,
    '',
    '### Knobs',
    '',
    'The custom properties a component reads that are no token, so a page sets them on the element to change it: the first value is the default, the others are set by the component\'s variants. `--value` (0 to 100) is the one without the `--vc-` prefix.',
    '',
    '| Knob | Values Vici sets or falls back to | Read by |',
    '| --- | --- | --- |',
    ...knobRows,
    '',
    '### Blocks',
    '',
    `Every class \`dist/vici.css\` styles, ${blocks.size} blocks with their parts (\`__\`) and variants (\`--\`), the states written onto them (attributes, \`.is-\` classes and the states of controls), and a section of the docs that shows its markup. One class is left out: \`.vc-js\`, which \`vici.js\` sets on \`<html>\` while it runs, so its rules apply only with the script.`,
    '',
    '| Block | Parts | Variants | States | Shown on |',
    '| --- | --- | --- | --- | --- |',
    ...blockRows,
    '',
    '### Icons',
    '',
    `The ${icons.length} icons, each \`.vc-icon--<name>\` beside \`.vc-icon\`, \`--vc-svg-<name>\` and \`#vc-<name>\` in \`dist/vici-icons.svg\`: ${icons.map((n) => code(n)).join(', ')}.`,
    '',
  ].join('\n');
}
