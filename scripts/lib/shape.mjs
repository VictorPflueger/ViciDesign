// The form rule of Vici 2.0: square corners. No box is rounded or clipped to a circle, an ellipse, a
// rounded inset or a polygon. Round is allowed for three parts only, the radio dot, the switch thumb and
// the spinner (decision D4), whose shape carries their meaning, and for one drawn line, the ring's orbit (Plan,
// section 2, C15), a hairline circle in a figure rather than a box. The 1.x hexagon geometry is allowed only in
// the files still waiting for their restyle (HEXAGON_PENDING), each named with the task that removes it.
//
// Flat grounds (rule R19): paper and merlot fields are flat. A gradient may change colour only at a hard
// stop, as the highlighter's band (decision D5), a slider's fill or a striped track do; a gradient that
// blends one colour into another is a soft ground and fails. So does glass (a blur filter) and a glow (a
// shadow with no offset that blurs). Masks shape a part and paint nothing, so they are left out.

/**
 * Selectors that may be round: every selector of a rule must match one of these. The three controls of
 * decision D4, and the ring's orbit: the one drawn circle, a hairline in a figure rather than a box (Plan,
 * section 2, C15), named by its own pseudo-element so no box can turn round under its name.
 */
export const ROUND_ALLOWED = [
  ['radio dot', /\.vc-radio\b|input\[type=['"]?radio['"]?\]/],
  ['switch thumb', /\.vc-switch(?:__thumb\b|\b[^,]*::?after\b)/],
  ['spinner', /\.vc-spinner\b/],
  ['ring orbit', /^\.vc-ring__cells::before$/],
];

/** Glyphs drawn with a polygon clip, not boxes: each may keep its polygon. */
export const DRAWN_GLYPHS = [
  ["the horizon strip's arrowhead", /\.vc-horizon__lanes::after\b/],
];

/**
 * Files that still carry 1.x hexagon geometry, with the restyle that removes it. A file leaves this list
 * in the task that restyles it; check-shape fails when a listed file no longer needs its entry, so the
 * list only shrinks. Empty since Task 12, which took the docs' last hexagons and the transitional --vc-hex
 * geometry away: no file may carry a hexagon now.
 */
export const HEXAGON_PENDING = {};

const RADIUS_PROP = /^border(?:-(?:top|bottom|start|end)-(?:left|right|start|end))?-radius$/;
const ROUND_SHAPE = /\b(?:circle|ellipse)\(|\binset\([^)]*\bround\b|radial-gradient\(/;
const POLYGON = /\bpolygon\(|var\(--vc-hex\b|var\(--vc-hex-ratio\b|aspect-ratio\s*:\s*1\.1547\b/;

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

/**
 * Rules of a stylesheet as { selector, declarations: [[property, value]], context }, at any depth of @media,
 * @layer, @supports or nesting; `context` lists the preludes of the at-rules around a rule, outermost first. An
 * at-rule's block is walked, never reported as a selector, unless `atBlocks` asks for the at-rules that hold
 * declarations themselves (@page and its margin boxes, @font-face), each reported with its prelude as the selector.
 */
const GROUPING = /^@(?:media|supports|layer|container|starting-style|scope|document)\b/i;
export function cssRules(css, { atBlocks = false } = {}) {
  const text = stripComments(css);
  const rules = [];
  const stack = [];
  const context = [];
  let buf = '';
  let current = null;
  const flush = () => {
    const d = buf.trim();
    buf = '';
    if (!d || !current) return;
    const i = d.indexOf(':');
    if (i > 0) current.declarations.push([d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim()]);
  };
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"' || c === "'") { // a string is copied whole: braces and semicolons in it are text
      let j = i + 1;
      while (j < text.length && text[j] !== c) j += text[j] === '\\' ? 2 : 1;
      buf += text.slice(i, j + 1);
      i = j;
      continue;
    }
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (depth > 0) { buf += c; continue; }
    if (c === '{') {
      const prelude = buf.trim().replace(/\s+/g, ' ');
      buf = '';
      const at = prelude.startsWith('@');
      const rule = !at || (atBlocks && !GROUPING.test(prelude)) ? { selector: prelude, declarations: [], context: [...context] } : null;
      if (rule) rules.push(rule);
      stack.push([current, at]);
      if (at) context.push(prelude);
      current = rule;
    } else if (c === '}') {
      flush();
      const [outer, at] = stack.pop() ?? [null, false];
      if (at) context.pop();
      current = outer;
    } else if (c === ';') {
      flush();
    } else buf += c;
  }
  return rules;
}

const allowedRound = (selector) => selector.split(',').map((s) => s.trim()).filter(Boolean)
  .every((s) => ROUND_ALLOWED.some(([, re]) => re.test(s)));

/**
 * Whether a border-radius value draws a curve, given the radius tokens (name → value, e.g. md → "0px").
 * Returns null when every part resolves to zero, else the reason.
 */
export function roundedValue(value, radius = {}) {
  let v = value.trim().toLowerCase();
  if (/^(inherit|initial|unset|revert|revert-layer|0|0px|none)$/.test(v)) return null;
  if (/var\(--vc-radius-round\)/.test(v)) return 'uses --vc-radius-round';
  v = v.replace(/var\(--vc-radius-([\w-]+)\)/g, (m, name) => (name in radius ? radius[name] : m));
  if (/var\(/.test(v)) return null; // a private variable: the rendered-shape test in check-render measures it
  const parts = [];
  for (let i = 0, d = 0, start = 0; i <= v.length; i++) {
    const c = v[i];
    if (c === '(') d++;
    if (c === ')') d--;
    if (i === v.length || (d === 0 && /[\s/]/.test(c))) { if (i > start) parts.push(v.slice(start, i)); start = i + 1; }
  }
  for (const p of parts) {
    if (p.startsWith('calc(')) {
      const expr = p.slice(5, -1);
      if (!/^[\d.\spx+-]+$/.test(expr)) return `${p} cannot be shown to be 0`;
      const sum = [...expr.matchAll(/([+-]?)\s*([\d.]+)px/g)].reduce((s, m) => s + (m[1] === '-' ? -1 : 1) * Number(m[2]), 0);
      if (sum > 0) return `${p} is ${sum}px`;
    } else if (/^[a-z-]+\(/.test(p)) return `${p} cannot be shown to be 0`;
    else if (parseFloat(p) !== 0 && !Number.isNaN(parseFloat(p))) return `${p} is not 0`;
  }
  return null;
}

/** Splits a value at the top-level occurrences of sep (',' or whitespace), outside parentheses and strings. */
export function splitTop(value, sep = ',') {
  const parts = [];
  let depth = 0;
  let quote = null;
  let start = 0;
  const isSep = (c) => (sep === ' ' ? /\s/.test(c) : c === sep);
  for (let i = 0; i <= value.length; i++) {
    const c = value[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '(') depth++;
    if (c === ')') depth--;
    if (i === value.length || (depth === 0 && isSep(c))) {
      const part = value.slice(start, i).trim();
      if (part) parts.push(part);
      start = i + 1;
    }
  }
  return parts;
}

const GRADIENT = /\b((?:repeating-)?(?:linear|radial|conic)-gradient)\(/g;
const ZERO = /^[-+]?0(?:\.0+)?(?:%|px|deg|turn|rad|grad|em|rem)?$/;
// A first argument that sets the direction, the shape or the centre rather than a colour: `to right`,
// `90deg`, `from 45deg`, `circle at top`, or a var() whose fallback is one of these.
const LEAD = /^(?:to\s|from\s|at\s|circle\b|ellipse\b|closest-|farthest-|[-+]?[\d.]+(?:deg|turn|rad|grad)\b)/;
const leadArg = (a) => LEAD.test(a) || /^var\(\s*--[\w-]+\s*,\s*(?:to\s|from\s|[-+]?[\d.]+(?:deg|turn|rad|grad)\b)/.test(a);

/**
 * The blends in a gradient's arguments: pairs of neighbouring colour stops of different colours with a run
 * between them. A hard stop (the next colour starts where the last one ends, or at 0, which the browser
 * clamps to it) and two stops of the same colour don't blend. A lone position between stops is a colour
 * hint, which blends.
 */
export function gradientBlends(args) {
  const stops = leadArg(args[0] || '') ? args.slice(1) : args;
  const parsed = stops.map((s) => {
    const tokens = splitTop(s, ' ');
    return /^[-+]?[\d.]/.test(tokens[0]) || /^calc\(/.test(tokens[0]) ? { hint: true, positions: tokens } : { colour: tokens[0].toLowerCase(), positions: tokens.slice(1) };
  });
  const blends = [];
  for (let i = 0; i + 1 < parsed.length; i++) {
    const a = parsed[i];
    const b = parsed[i + 1];
    if (a.hint || b.hint) { blends.push('a colour hint'); continue; }
    if (a.colour === b.colour) continue;
    const from = a.positions[a.positions.length - 1];
    const to = b.positions[0];
    if (to && (to === from || ZERO.test(to))) continue;
    blends.push(`${a.colour}${from ? ' ' + from : ''} → ${b.colour}${to ? ' ' + to : ''}`);
  }
  return blends;
}

/** Every gradient in a value, as { name, args }, at any depth (inside var() fallbacks or a layered background). */
export function gradients(value) {
  const found = [];
  for (const m of value.matchAll(GRADIENT)) {
    let depth = 0;
    let end = m.index + m[0].length;
    for (; end < value.length; end++) {
      if (value[end] === '(') depth++;
      if (value[end] === ')') { if (depth === 0) break; depth--; }
    }
    found.push({ name: m[1], args: splitTop(value.slice(m.index + m[0].length, end)) });
  }
  return found;
}

const PAINTS = /^(background|background-image|border-image|border-image-source|list-style|list-style-image|content)$/;

/** Glass and glow: a blur filter, or a shadow layer with no offset that blurs. */
function glowOrBlur(prop, value) {
  if (/^(-webkit-)?(backdrop-)?filter$/.test(prop) && /\bblur\(/.test(value)) return 'a blur filter (glass)';
  if (prop === 'box-shadow' || prop === 'text-shadow') {
    for (const layer of splitTop(value)) {
      const lengths = splitTop(layer, ' ').filter((t) => /^[-+]?[\d.]+(?:px|rem|em)?$/.test(t));
      if (lengths.length >= 3 && ZERO.test(lengths[0]) && ZERO.test(lengths[1]) && parseFloat(lengths[2]) > 0) return `a glow (${layer.slice(0, 50)}): a shadow with no offset that blurs`;
    }
  }
  return null;
}

/** Problems in one stylesheet; file is its repository path (for HEXAGON_PENDING), radius its tokens. */
export function shapeProblems(css, { file = 'stylesheet', radius = {} } = {}) {
  const problems = [];
  const pending = file in HEXAGON_PENDING;
  for (const { selector, declarations } of cssRules(css)) {
    const round = allowedRound(selector);
    const glyph = DRAWN_GLYPHS.some(([, re]) => re.test(selector));
    for (const [prop, value] of declarations) {
      const where = `${file}: ${selector} { ${prop}: ${value.slice(0, 70)} }`;
      if (PAINTS.test(prop) || prop.startsWith('--')) {
        for (const g of gradients(value)) {
          const blends = gradientBlends(g.args);
          if (blends.length) problems.push(`${where}: a ${g.name} that blends (${blends[0]}); grounds are flat, and a gradient changes colour only at a hard stop (R19, D5)`);
        }
      }
      const gb = glowOrBlur(prop, value);
      if (gb) problems.push(`${where}: ${gb}; grounds are flat (R19)`);
      if (RADIUS_PROP.test(prop) && !round) {
        const why = roundedValue(value, radius);
        if (why) problems.push(`${where}: rounded corners (${why}); boxes are square, round only for the radio dot, the switch thumb, the spinner and the ring's orbit`);
      }
      if (prop.startsWith('--') && /var\(--vc-radius-round\)/.test(value) && !round) problems.push(`${where}: carries --vc-radius-round outside the radio dot, the switch thumb, the spinner and the ring's orbit`);
      if (/^(clip-path|shape-outside|offset-path|(-webkit-)?mask(-image)?)$/.test(prop) && ROUND_SHAPE.test(value) && !round) problems.push(`${where}: a round shape`);
      if (!pending && !glyph && POLYGON.test(`${prop}: ${value}`)) problems.push(`${where}: polygon or hexagon geometry; boxes are square`);
    }
  }
  return problems;
}

/** Problems in an HTML page: its style attributes and <style> blocks, and its inline SVG. */
export function htmlShapeProblems(html, { file = 'page', radius = {} } = {}) {
  const problems = [];
  for (const m of html.matchAll(/\sstyle="([^"]*)"/g)) problems.push(...shapeProblems(`[style] { ${m[1]} }`, { file, radius }));
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) problems.push(...shapeProblems(m[1], { file, radius }));
  problems.push(...svgShapeProblems(html, { file }));
  return problems;
}

/** Circles, ellipses and pills drawn in SVG (icons, the sprite, inline SVG, data URIs in CSS). */
export function svgShapeProblems(text, { file = 'svg' } = {}) {
  const hits = [];
  for (const m of text.matchAll(/<(circle|ellipse)\b/gi)) hits.push(`<${m[1]}>`);
  for (const m of text.matchAll(/<rect\b[^>]*>/gi)) {
    const tag = m[0];
    const rx = parseFloat((tag.match(/\brx="([\d.]+)"/) || [])[1]);
    const h = parseFloat((tag.match(/\bheight="([\d.]+)"/) || [])[1]);
    const w = parseFloat((tag.match(/\bwidth="([\d.]+)"/) || [])[1]);
    if (rx && ((h && rx >= h / 2 - 0.01) || (w && rx >= w / 2 - 0.01))) hits.push(tag.slice(0, 80));
  }
  return hits.map((h) => `${file}: ${h}: a circle or pill in SVG`);
}

/** Radius tokens: every one is 0 except round, which is 50 % and exists. */
export function radiusTokenProblems(radius) {
  const problems = [];
  if (!radius.round) problems.push("tokens.json: radius.round is missing (the radio dot, the switch thumb, the spinner and the ring's orbit use it)");
  else if (radius.round !== '50%') problems.push(`tokens.json: radius.round is ${radius.round}, not 50%`);
  for (const [k, v] of Object.entries(radius)) if (k !== 'round' && parseFloat(v) !== 0) problems.push(`tokens.json: radius.${k} is ${v}; every radius but round is 0`);
  return problems;
}

/** Pending entries whose file is gone or carries no hexagon geometry any more. */
export function stalePending(read, exists) {
  const problems = [];
  for (const [file, owner] of Object.entries(HEXAGON_PENDING)) {
    if (!exists(file)) { problems.push(`HEXAGON_PENDING lists ${file}, which does not exist`); continue; }
    const css = stripComments(read(file));
    if (!POLYGON.test(css)) problems.push(`${file} has no hexagon geometry left: remove it from HEXAGON_PENDING in scripts/lib/shape.mjs (${owner})`);
  }
  return problems;
}
