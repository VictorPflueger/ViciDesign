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
 * and custom properties its styles and scripts read or set. Names in its prose and in code shown as text don't count.
 */
export function legacyNameProblems(html, renamed = RENAMED) {
  const entries = migrationEntries(renamed);
  const used = new Map();
  const note = (kind, name) => {
    const e = entries.find((x) => covers(x, kind, name));
    if (e && !used.has(display(kind, name))) used.set(display(kind, name), { e, name });
  };
  for (const m of html.matchAll(/(?<![\w-])class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (c.startsWith('vc-')) note('class', c);
  const code = [
    ...[...html.matchAll(/<(style|script)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => m[2]),
    ...[...html.matchAll(/\sstyle="([^"]*)"/g)].map((m) => m[1]),
  ].join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of code.matchAll(/(?<![\w-])(vc-[a-z0-9_-]+)/g)) note('class', m[1]);
  for (const m of code.matchAll(/--vc-[a-z0-9-]+/g)) note('property', m[0]);
  for (const m of html.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)) note('property', m[1]);
  return [...used.values()].map(({ e, name }) => {
    const to = renamedTo(e, name);
    const instead = e.use && e.use.startsWith('nothing') ? e.use.replace(/^nothing/, 'nothing replaces it') : `use ${e.use}`;
    return `uses ${display(e.kind, name)} from 1.x: ${to ? `2.0 renames it ${display(e.kind, to)}` : `2.0 removes it; ${instead}`}`;
  });
}
