// The move from Vici 1.x to 2.0. src/tokens/renamed.json names every class and custom property of 1.x that 2.0
// renames or removes, with what replaces each; src/tokens/names-1x.json records every name 1.x shipped. The docs make
// the migration guide's tables from the same entries (start/migration.html), check-docs holds the two files to each
// other, to dist/vici.css and to the guide, and a page moving to 2.0 finds the 1.x names it still uses with
// legacyNameProblems() (the vici skill's scripts/check-page.mjs runs it).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const json = (rel) => JSON.parse(readFileSync(fileURLToPath(new URL(`../../${rel}`, import.meta.url)), 'utf8'));
const own = (group) => Object.entries(group || {}).filter(([key]) => !key.startsWith('$'));

/** What 2.0 renames or removes, as src/tokens/renamed.json records it. */
export const RENAMED = json('src/tokens/renamed.json');
/** Every class, custom property and knob 1.x shipped, as src/tokens/names-1x.json records it. */
export const NAMES_1X = json('src/tokens/names-1x.json');

/** A name as the guide and the checks write it: a class as its selector, a custom property as it is. */
export const display = (kind, name) => (kind === 'class' ? `.${name}` : name);

/**
 * The entries of renamed.json, one per 1.x name or ramp: { kind: 'class' | 'property', name, group, to, use, prefix }.
 * `to` is the 2.0 name of a rename, `use` what replaces a removed name, and `prefix` marks a colour ramp, whose
 * `name` is the steps' common start (`--vc-coral-`): every step is renamed to the same step of `to`.
 */
export function migrationEntries(renamed = RENAMED) {
  const out = [];
  for (const [from, to] of own(renamed.families)) out.push({ kind: 'property', group: 'ramps', name: `--vc-${from}-`, prefix: true, to: `--vc-${to}-` });
  for (const [from, use] of own(renamed.removedFamilies)) out.push({ kind: 'property', group: 'ramps', name: `--vc-${from}-`, prefix: true, use });
  for (const [from, to] of own(renamed.icons)) {
    out.push({ kind: 'class', group: 'icons', name: `vc-icon--${from}`, to: `vc-icon--${to}`, icon: from });
    out.push({ kind: 'property', group: 'icons', name: `--vc-svg-${from}`, to: `--vc-svg-${to}`, icon: from });
  }
  for (const [from, to] of own(renamed.classes)) out.push({ kind: 'class', group: 'classes', name: from, to });
  for (const [from, use] of own(renamed.removedClasses)) out.push({ kind: 'class', group: 'classes', name: from, use });
  for (const [from, to] of own(renamed.properties)) out.push({ kind: 'property', group: 'properties', name: from, to });
  for (const [from, use] of own(renamed.removed)) out.push({ kind: 'property', group: 'properties', name: from, use });
  return out;
}

/** Does entry e stand for the 1.x name (of kind) given? A ramp stands for its numbered steps. */
const covers = (e, kind, name) => e.kind === kind && (e.prefix ? name.startsWith(e.name) && /^\d+$/.test(name.slice(e.name.length)) : e.name === name);
/** The entry that says what became of a 1.x name, or undefined when renamed.json has none. */
export const entryFor = (kind, name, entries = migrationEntries()) => entries.find((e) => covers(e, kind, name));
/** The 2.0 name a 1.x name is renamed to through entry e; null when e removes it. */
export const renamedTo = (e, name) => (e.to ? (e.prefix ? e.to + name.slice(e.name.length) : e.to) : null);
/** How the guide and the checks write an entry: a ramp as its steps' common start with a star. */
export const label = (e) => display(e.kind, e.name) + (e.prefix ? '*' : '');

/** The classes a stylesheet styles and the custom properties it declares or reads, comments left out. */
export function shippedNames(css) {
  const code = css.replace(/\/\*[\s\S]*?\*\//g, '');
  return {
    classes: new Set([...code.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => m[1])),
    properties: new Set([...code.matchAll(/(--vc-[a-z0-9-]+)\s*:/g), ...code.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)].map((m) => m[1])),
  };
}

/**
 * The vc- classes in a page's class attributes, written in double or single quotes. Only whole names count: a token
 * that a script's template builds (`vc-icon--${icon}`, 'vc-tag--' + status) holds a character no class name has and is
 * left out, as is any name a script puts together while it runs.
 */
export function classTokens(html) {
  const out = new Set();
  for (const m of html.matchAll(/(?<![\w-])class\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) for (const c of (m[1] ?? m[2]).split(/\s+/)) if (/^vc-[\w-]+$/.test(c)) out.add(c);
  return out;
}

/** The text of a page's style attributes, written in double or single quotes. */
const styleAttributes = (html) => [...html.matchAll(/\sstyle\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => m[1] ?? m[2]);

/** A sprite reference in a stylesheet or a script: the sprite file's name, then # and the icon's id. */
const SPRITE_REF = /\.svg#(vc-[a-z0-9-]+)/g;

/**
 * The ids of the sprite's icons a page names: in a <use> element's href or xlink:href, and after ".svg#" in its
 * styles and scripts (url("vici/dist/vici-icons.svg#vc-check")). An id a script puts together isn't seen.
 */
export function spriteIds(html) {
  const ids = new Set();
  for (const tag of html.matchAll(/<use\b[^>]*>/gi)) for (const m of tag[0].matchAll(/(?:xlink:)?href\s*=\s*["']?[^"'\s>]*#(vc-[a-z0-9-]+)/gi)) ids.add(m[1]);
  for (const m of html.matchAll(SPRITE_REF)) ids.add(m[1]);
  return ids;
}

/**
 * Classes Vici reads that its stylesheet doesn't style: the inline Vertex and wordmark the build writes into a page
 * (scripts/lib/logos.mjs), the byline's "Built by", and the live-run dialog's parts that check-live finds by class.
 */
export const HOOKS = new Set(['vc-logo', 'vc-wordmark', 'vc-byline__label', 'vc-live__key', 'vc-live__research', 'vc-live__forget', 'vc-live__start']);

/** Names Vici's scripts use that are no class: the key vici-theme.js and vici.js keep the reader's theme under. */
export const SCRIPT_KEYS = new Set(['vc-theme']);

/**
 * The whole vc- names a script's code writes out (comments left out): classes as `vc-…` and custom properties as
 * `--vc-…`. A name the script finishes while it runs ('vc-tag--' + tone, `vc-icon--${icon}`) ends in - or _ before
 * the rest is added, so it is left out, as is a sprite id after # and a data-vc- attribute.
 */
export function scriptNames(code) {
  const text = code.replace(/\/\*[\s\S]*?\*\//g, ' ');
  return {
    classes: new Set([...text.matchAll(/(?<![\w#-])(vc-[a-z0-9_-]*[a-z0-9])(?![\w-]|\$\{)/g)].map((m) => m[1]).filter((n) => !SCRIPT_KEYS.has(n))),
    properties: new Set([...text.matchAll(/(--vc-[a-z0-9-]*[a-z0-9])(?![\w-]|\$\{)/g)].map((m) => m[1])),
  };
}

/**
 * The vc- names a page uses that the Vici whose stylesheet is `css` doesn't have, so a replacement that made a name
 * neither version has (vc-bg-grid from vc-bg-honeycomb) or a typo shows up: the classes in its class attributes and in
 * the selectors of its styles, the custom properties its styles declare, every custom property it reads with
 * var(), the whole names its scripts write out (scriptNames()), and the sprite ids it names (spriteIds()) that the
 * stylesheet draws no icon for. A 1.x name is left to legacyNameProblems(), which says what replaces it. A name a
 * script puts together while it runs isn't seen.
 */
export function unknownNameProblems(html, css, renamed = RENAMED) {
  const known = shippedNames(css);
  const entries = migrationEntries(renamed);
  const legacy = (kind, name) => entries.some((e) => covers(e, kind, name));
  const styles = [
    ...[...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]),
    ...styleAttributes(html),
  ].join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  const classes = classTokens(html);
  for (const m of styles.matchAll(/\.(vc-[a-z0-9_-]+)/g)) classes.add(m[1]);
  const properties = new Set([...styles.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  for (const m of html.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)) properties.add(m[1]);
  const scripts = scriptNames([...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n'));
  for (const c of scripts.classes) classes.add(c);
  for (const p of scripts.properties) properties.add(p);
  // An icon is in the sprite when the stylesheet draws it too: #vc-check beside --vc-svg-check.
  const sprites = [...spriteIds(html)].filter((id) => !known.properties.has(`--vc-svg-${id.slice(3)}`) && !own(renamed.icons).some(([from]) => `vc-${from}` === id));
  return [
    ...[...classes].filter((c) => !known.classes.has(c) && !HOOKS.has(c) && !legacy('class', c)).map((c) => `uses .${c}, which this Vici doesn't have`),
    ...[...properties].filter((p) => !known.properties.has(p) && !legacy('property', p)).map((p) => `uses ${p}, which this Vici doesn't have`),
    ...sprites.map((id) => `uses the sprite id #${id}, which this Vici doesn't have`),
  ];
}

/**
 * Problems with the record of the move: a 1.x name that 2.0 doesn't ship and renamed.json leaves out; an entry for a
 * name 1.x never shipped, or for one 2.0 still ships (an alias left in); a rename to a name 2.0 doesn't ship; and,
 * when the guide's HTML is given, an entry the guide doesn't name. `classes` and `properties` are what 2.0 ships
 * (shippedNames() of dist/vici.css).
 */
export function migrationProblems({ renamed = RENAMED, names = NAMES_1X, classes, properties, guide = null }) {
  const out = [];
  const entries = migrationEntries(renamed);
  const ships = (kind, name) => (kind === 'class' ? classes : properties).has(name);
  const old = { class: names.classes || [], property: [...(names.properties || []), ...(names.knobs || [])] };
  for (const kind of ['class', 'property']) {
    for (const name of old[kind]) {
      if (ships(kind, name)) continue;
      if (!entries.some((e) => covers(e, kind, name))) out.push(`${display(kind, name)} is gone from 2.0 without an entry in src/tokens/renamed.json`);
    }
  }
  for (const e of entries) {
    const olds = old[e.kind].filter((name) => covers(e, e.kind, name));
    if (!olds.length) { out.push(`src/tokens/renamed.json lists ${label(e)}, which 1.x never shipped`); continue; }
    for (const name of olds) {
      if (ships(e.kind, name)) out.push(`2.0 still ships ${display(e.kind, name)}, which src/tokens/renamed.json lists as renamed or removed`);
      const to = renamedTo(e, name);
      if (to && !ships(e.kind, to)) out.push(`${display(e.kind, name)} is renamed to ${display(e.kind, to)}, which 2.0 doesn't ship`);
    }
    // What replaces a removed name points only at names 2.0 ships; a family written with a star (--vc-control-*) is a pattern.
    for (const m of (e.use || '').matchAll(/(?<![\w-])(vc-[a-z0-9_-]+)/g)) if (!classes.has(m[1])) out.push(`${label(e)}: its replacement names .${m[1]}, which 2.0 doesn't ship`);
    for (const m of (e.use || '').matchAll(/--vc-[a-z0-9-]+(?![\w*-])/g)) if (!properties.has(m[0])) out.push(`${label(e)}: its replacement names ${m[0]}, which 2.0 doesn't ship`);
  }
  if (guide != null) for (const e of entries) if (!guide.includes(label(e))) out.push(`the migration guide doesn't name ${label(e)}`);
  // A class name is case-sensitive: a capitalised one (Vc-card) in the guide matches nothing a reader copies it into.
  if (guide != null) for (const m of guide.matchAll(/(?<![\w-])Vc-[a-z0-9_-]+/g)) out.push(`the migration guide capitalises the class ${m[0]}, which matches nothing`);
  return out;
}

/**
 * The 1.x names a page still uses, each with what replaces it: classes in its markup, its styles and its scripts,
 * custom properties its styles and scripts read or set, and the sprite's icon ids (spriteIds()). Names in its prose
 * and in code shown as text don't count.
 */
export function legacyNameProblems(html, renamed = RENAMED) {
  const entries = migrationEntries(renamed);
  const used = new Map();
  const note = (kind, name) => {
    const e = entries.find((x) => covers(x, kind, name));
    if (e && !used.has(display(kind, name))) used.set(display(kind, name), { e, name });
  };
  for (const c of classTokens(html)) note('class', c);
  // A sprite reference names an icon, not a class: it is read as an id and taken out before the classes are.
  const code = [
    ...[...html.matchAll(/<(style|script)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[2]),
    ...styleAttributes(html),
  ].join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(SPRITE_REF, '.svg#');
  for (const m of code.matchAll(/(?<![\w-])(vc-[a-z0-9_-]+)/g)) note('class', m[1]);
  for (const m of code.matchAll(/--vc-[a-z0-9-]+/g)) note('property', m[0]);
  for (const m of html.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)) note('property', m[1]);
  const icons = new Map(own(renamed.icons));
  const sprites = [...spriteIds(html)].filter((id) => icons.has(id.slice(3)))
    .map((id) => `uses the sprite id #${id} from 1.x: 2.0 renames it #vc-${icons.get(id.slice(3))}`);
  return [...[...used.values()].map(({ e, name }) => {
    const to = renamedTo(e, name);
    // An entry that says what to do ("remove the class: …") is printed as it is; one that names a replacement is used.
    const instead = /^(?:remove|nothing)\b/.test(e.use || '') ? e.use : `use ${e.use}`;
    return `uses ${display(e.kind, name)} from 1.x: ${to ? `2.0 renames it ${display(e.kind, to)}` : `2.0 removes it; ${instead}`}`;
  }), ...sprites];
}
