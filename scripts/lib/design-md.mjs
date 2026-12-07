// DESIGN.md, Vici's one design contract (the brief): Impeccable's documenter writes it from the built world,
// in the DESIGN.md format, and its frontmatter carries the light theme's colours, each named after its
// semantic token (bg, text, accent, band, point, highlight, marker …). `node scripts/build.mjs --check` holds
// that block to src/tokens/tokens.json, so the contract can never describe colours the system doesn't ship.
import { cssRules as parseRules, splitTop } from './shape.mjs';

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
const MARK = '<!-- Written by scripts/build.mjs from what it builds out of src/tokens, src/css, src/docs and src/icons; change those sources, not this section. -->';

/** DESIGN.md with its reference written anew: the text above the reference's heading, then the reference. */
export function designWithReference(md, reference) {
  const at = md.indexOf(`\n${REFERENCE_HEADING}\n`);
  return `${(at >= 0 ? md.slice(0, at) : md).trimEnd()}\n\n${reference.trim()}\n`;
}

/**
 * The rules of a stylesheet (scripts/lib/shape.mjs reads them), each { selector, own, context }: `own` is its
 * declarations as text, without the rules nested in it, and `context` the at-rules around it. The at-rules that hold
 * declarations themselves (@page and its margin boxes) come as rules too, their prelude as the selector.
 */
function cssRules(css) {
  return parseRules(css, { atBlocks: true }).map((r) => ({ selector: r.selector, own: r.declarations.map(([p, v]) => `${p}: ${v};`).join('\n'), context: r.context }));
}

/** A selector with its :is() and :where() lists read as the selectors they stand for. */
function expandIs(selector) {
  const at = selector.search(/:(?:is|where)\(/);
  if (at < 0) return [selector];
  const open = selector.indexOf('(', at);
  let end = open;
  for (let depth = 0; end < selector.length; end++) {
    if (selector[end] === '(') depth++;
    else if (selector[end] === ')' && --depth === 0) break;
  }
  return splitTop(selector.slice(open + 1, end)).flatMap((alt) => expandIs(selector.slice(0, at) + alt + selector.slice(end + 1)));
}

/** The compound selectors of a selector, split at its combinators; what a :has() holds follows its compound. */
function compounds(selector) {
  const out = [];
  let buf = '';
  let depth = 0;
  let bracket = 0;
  const push = () => {
    if (!buf) return;
    const inner = [];
    let at = buf.indexOf(':has(');
    while (at >= 0) {
      let end = at + 4;
      for (let d = 0; end < buf.length; end++) {
        if (buf[end] === '(') d++;
        else if (buf[end] === ')' && --d === 0) break;
      }
      inner.push(...splitTop(buf.slice(at + 5, end)).flatMap(compounds));
      buf = buf.slice(0, at) + buf.slice(end + 1);
      at = buf.indexOf(':has(');
    }
    out.push(buf, ...inner);
    buf = '';
  };
  for (const ch of selector) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket--;
    if (!depth && !bracket && /[\s>+~]/.test(ch)) { push(); continue; }
    buf += ch;
  }
  push();
  return out;
}

/** The at-rule conditions a rule holds under that a page can meet: media, container and support queries. */
const conditionsOf = (rule) => rule.context.filter((c) => /^@(?:media|container|supports)\b/.test(c));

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
  const knob = (name) => { if (!knobs.has(name)) knobs.set(name, { fallbacks: new Map(), sets: [], readers: new Set() }); return knobs.get(name); };
  // Who reads a knob: the blocks in a rule's selector; for an at-rule's own declarations, the @page they print on.
  const readers = (rule) => {
    if (rule.selector.startsWith('@')) return [[...rule.context, rule.selector].find((s) => s.startsWith('@page')) || rule.selector];
    const found = [...rule.selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => `.${blockOf(m[1])}`).filter((c) => c !== `.${SCRIPT_CLASS}`);
    return found.length ? found : [rule.selector.split(',')[0].trim()];
  };
  // Where a value is set: the rule's selector, and the conditions it holds under.
  const where = (rule) => `${code(rule.selector)}${conditionsOf(rule).length ? ` under ${conditionsOf(rule).map(code).join(' and ')}` : ''}`;
  for (const rule of rules) {
    for (const [name, fallback] of varReads(rule.own)) {
      if (!isKnob(name)) continue;
      const k = knob(name);
      const by = readers(rule);
      for (const r of by) k.readers.add(r);
      if (fallback !== null) { if (!k.fallbacks.has(fallback)) k.fallbacks.set(fallback, new Set()); k.fallbacks.get(fallback).add(by[0]); }
    }
    for (const m of rule.own.matchAll(/(--vc-[a-z0-9-]+)\s*:\s*([^;]+)/g)) if (isKnob(m[1]) && !/^var\(--_/.test(m[2].trim())) knob(m[1]).sets.push([m[2].trim(), rule]);
  }
  // The default is what the readers fall back to when nothing sets the knob, by reader where they differ; a knob
  // read without a fallback takes the value its own block sets on itself. Every other value is set elsewhere.
  const knobRows = [...knobs].sort(([a], [b]) => a.localeCompare(b)).map(([name, k]) => {
    let sets = k.sets;
    let fallback;
    if (k.fallbacks.size === 1) fallback = code([...k.fallbacks.keys()][0]);
    else if (k.fallbacks.size) fallback = [...k.fallbacks].map(([v, by]) => `${code(v)} in ${[...by].map(code).join(', ')}`).join('; ');
    else {
      const own = sets.filter(([, rule]) => /^\.vc-[a-z0-9-]+$/.test(rule.selector) && k.readers.has(rule.selector) && !conditionsOf(rule).length);
      fallback = own.length ? own.map(([v]) => code(v)).join(', ') : 'unset';
      sets = sets.filter((s) => !own.includes(s));
    }
    const elsewhere = [...new Set(sets.map(([v, rule]) => `${code(v)} on ${where(rule)}`))].join('; ') || '—';
    return cellRow(`| ${code(name)} | ${fallback} | ${elsewhere} | ${[...k.readers].sort().map((r) => code(r)).join(', ') || '—'} |`);
  });

  // Blocks: every class the stylesheet styles, grouped under its block, with the states written onto it.
  const blocks = new Map();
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
  }
  // States: every attribute, `.is-` class and control state in a selector, outside :not(), on the block itself, on one
  // of its parts or variants (__cell[aria-pressed='true']) or on an element in it (th[aria-sort], input:checked); a
  // state on an element belongs to the nearest block before it in the selector, or else the first one after it
  // ([aria-sort='ascending'] > .vc-table__sort). :is() and :where() lists are read as the selectors they stand for,
  // and what a :has() holds as part of the selector. Attributes that say what an element is (type, role, popover), not
  // what state it is in, count only beside a state, and [style*=…] reads a knob from the markup, no state a page writes.
  const CONTROL = /:(?:checked|disabled|indeterminate|invalid|read-only|placeholder-shown|popover-open|open|modal|empty)\b/g;
  const STRUCTURE = /^\[(?:type|role|popover|popovertarget|href|id|class|lang|dir|for|style|data-theme|data-vc-print|data-vc-margin-boxes)\b/;
  for (const rule of rules) {
    if (rule.selector.startsWith('@')) continue;
    for (const part of splitTop(rule.selector).flatMap((s) => expandIs(s.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, '')))) {
      const parts = compounds(part).map((c) => {
        const vc = [...c.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => m[1]).find((n) => blockOf(n) !== SCRIPT_CLASS);
        const attrs = c.match(/\[[^\]]+\]/g) || [];
        const states = [...attrs.filter((a) => !STRUCTURE.test(a)), ...(c.match(/\.is-[a-z-]+/g) || []), ...(c.match(CONTROL) || [])];
        if (/\[data-theme|\[data-vc-print|\[data-vc-margin/.test(c)) states.length = 0;
        const subject = vc ? vc.slice(blockOf(vc).length) : (c.match(/^[a-z][a-z0-9]*/) || [''])[0];
        const label = `${subject}${attrs.filter((a) => !a.startsWith('[style')).join('')}${(c.match(/\.is-[a-z-]+/g) || []).join('')}${(c.match(CONTROL) || []).join('')}`;
        return { block: vc && blockOf(vc), state: states.length ? label.replace(/"/g, "'") : null };
      });
      parts.forEach((p, i) => {
        if (!p.state) return;
        const owner = p.block || parts.slice(0, i).map((q) => q.block).filter(Boolean).at(-1) || parts.slice(i + 1).map((q) => q.block).find(Boolean);
        if (owner && blocks.has(owner)) blocks.get(owner).states.add(p.state);
      });
    }
  }

  // Breakpoints: every width and height the stylesheet queries, with the blocks the rules under it style.
  const queries = new Map();
  for (const rule of rules) {
    const sizes = rule.context.filter((c) => /^@(?:media|container)\b/.test(c) && /\b(?:min-|max-)?(?:width|height|inline-size|block-size)\b/.test(c));
    if (!sizes.length) continue;
    const key = sizes.join(' and ');
    if (!queries.has(key)) queries.set(key, new Set());
    for (const m of rule.selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)) if (blockOf(m[1]) !== SCRIPT_CLASS) queries.get(key).add(`.${blockOf(m[1])}`);
  }
  const firstSize = (q) => { const m = q.match(/(\d+(?:\.\d+)?)(px|em|rem)/); return m ? Number(m[1]) * (m[2] === 'px' ? 1 : 16) : 0; };
  const queryRows = [...queries].filter(([, b]) => b.size).sort(([a], [b]) => firstSize(a) - firstSize(b) || a.localeCompare(b))
    .map(([q, b]) => cellRow(`| ${code(q)} | ${[...b].sort().map(code).join(', ')} |`));
  // A utility, a class the utilities layer styles and no other layer, is shown in Layout & spacing's Utility classes,
  // wherever else pages happen to use it.
  const layersOf = new Map();
  for (const rule of rules) {
    const layer = (rule.context.find((c) => /^@layer\b/.test(c)) || '').replace(/^@layer\s+/, '').trim();
    for (const m of rule.selector.matchAll(/\.(vc-[a-z0-9_-]+)/g)) {
      const b = blockOf(m[1]);
      if (!layersOf.has(b)) layersOf.set(b, new Set());
      layersOf.get(b).add(layer);
    }
  }
  const utility = (block) => layersOf.get(block)?.size === 1 && layersOf.get(block).has('vici.utilities');
  const pageOf = (block) => {
    if (utility(block)) return '[Utility classes](guidelines/layout.html#utility-classes)';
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
    `What Vici ships, name by name, as the build writes it from the files a page links: every custom property, the knobs a page sets, every block with its parts, variants and states and the docs page that shows its markup, every breakpoint, and the ${icons.length} icons. The sections above say what each is for.`,
    '',
    '### Colours by theme',
    '',
    `The ${themed.length} custom properties each theme sets, from \`dist/vici-tokens.css\`: the light theme on \`:root\` and \`[data-theme='light']\`; night when the system prefers dark and the page doesn't name light, and on \`[data-theme='dark']\`; the night values are also always those of the band (\`.vc-band\`, \`.vc-header\`), the brand footer and the guide's header, and \`.vc-surface-inverse\` takes one set or the other (Using Vici, Themes). Each value is resolved to its colour, with the primitive it reads in brackets.`,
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
    'The custom properties a component reads that are no token, so a page sets them on the element to change it. The default is what the component falls back to when nothing sets the knob, by reader where readers differ, or, for a knob read without a fallback, what its block sets on itself; every other value Vici sets is listed with the selector that sets it and the condition it holds under. `--value` takes 0 to 100, `--vc-step-fill` and `--vc-slider-value` 0 to 1, and `--vc-bars-ticks` counts the intervals of the axis; `--value` is the one without the `--vc-` prefix.',
    '',
    '| Knob | Default | Set elsewhere | Read by |',
    '| --- | --- | --- | --- |',
    ...knobRows,
    '',
    '### Blocks',
    '',
    `Every class \`dist/vici.css\` styles, ${blocks.size} blocks with their parts (\`__\`) and variants (\`--\`), the states written onto them (attributes, \`.is-\` classes and the states of controls, on the block, on a part or variant, or on an element in it), and a section of the docs that shows its markup. One class is left out: \`.vc-js\`, which \`vici.js\` sets on \`<html>\` while it runs, so its rules apply only with the script.`,
    '',
    '| Block | Parts | Variants | States | Shown on |',
    '| --- | --- | --- | --- | --- |',
    ...blockRows,
    '',
    '### Breakpoints',
    '',
    `Every width and height \`dist/vici.css\` queries, ${queryRows.length} media and container queries, with the blocks whose rules hold under each; Layout says what changes at the main ones.`,
    '',
    '| Query | Blocks |',
    '| --- | --- |',
    ...queryRows,
    '',
    '### Icons',
    '',
    `The ${icons.length} icons, each \`.vc-icon--<name>\` beside \`.vc-icon\`, \`--vc-svg-<name>\` and \`#vc-<name>\` in \`dist/vici-icons.svg\`: ${icons.map((n) => code(n)).join(', ')}.`,
    '',
  ].join('\n');
}
