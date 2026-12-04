// The icon rule of Vici 2.0 (Plan, Task 8): every glyph is drawn with a ruler on a 24 px grid. One
// stroke of 1.6 with flat ends and mitred corners; straight segments only, so nothing is round (decision
// D4: arcs and curves would bring the circle back); every point on the half-pixel grid inside the live
// area 2–22; solid marks (dots, wheels) are closed shapes filled with currentColor; and no hexagon, the
// 1.x cell that the Exhibit world drops (decision D3). The sprite and the stylesheet carry the same set.

/** The set's drawing constants: the sources, the sprite and the build all use these. */
export const ICON = { size: 24, stroke: '1.6', linecap: 'butt', linejoin: 'miter', live: [2, 22], step: 0.5 };

/** The root attributes every source file and every sprite symbol carries. */
export const ICON_ATTRS = {
  viewBox: `0 0 ${ICON.size} ${ICON.size}`,
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': ICON.stroke,
  'stroke-linecap': ICON.linecap,
  'stroke-linejoin': ICON.linejoin,
};
export const ICON_ATTR_STRING = Object.entries(ICON_ATTRS).map(([k, v]) => `${k}="${v}"`).join(' ');

/** 1.x icons that 2.0 redraws under a new name (the migration guide lists them). */
export const RENAMED_ICONS = { hexagon: 'square', honeycomb: 'grid', 'globe-hex': 'globe' };

/** The size of the set: 1.x had 86, and 2.0 keeps every concept. */
export const ICON_COUNT = 86;

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((m) => [m[1], m[2]]));
const onGrid = (n) => Math.abs(n / ICON.step - Math.round(n / ICON.step)) < 1e-9;

/**
 * Parses path data made of straight segments into subpaths of absolute points. Returns
 * { subpaths: [{ points, closed }], bad: [commands that are not M, L, H, V or Z] }.
 */
export function straightPath(d) {
  const bad = [];
  const tokens = [...d.matchAll(/([a-zA-Z])|(-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?)/g)].map((m) => m[1] || Number(m[2]));
  const subpaths = [];
  let cur = null;
  let x = 0, y = 0, sx = 0, sy = 0, cmd = null;
  const take = () => (typeof tokens[0] === 'number' ? tokens.shift() : NaN);
  while (tokens.length) {
    if (typeof tokens[0] === 'string') cmd = tokens.shift();
    else if (!cmd) { tokens.shift(); continue; }
    const rel = cmd === cmd.toLowerCase();
    switch (cmd.toUpperCase()) {
      case 'M': {
        const nx = take(), ny = take();
        x = rel ? x + nx : nx; y = rel ? y + ny : ny; sx = x; sy = y;
        cur = { points: [[x, y]], closed: false };
        subpaths.push(cur);
        cmd = rel ? 'l' : 'L'; // further pairs after a move are lines
        break;
      }
      case 'L': { const nx = take(), ny = take(); x = rel ? x + nx : nx; y = rel ? y + ny : ny; cur?.points.push([x, y]); break; }
      case 'H': { const nx = take(); x = rel ? x + nx : nx; cur?.points.push([x, y]); break; }
      case 'V': { const ny = take(); y = rel ? y + ny : ny; cur?.points.push([x, y]); break; }
      case 'Z': { if (cur) cur.closed = true; x = sx; y = sy; cmd = null; break; }
      default:
        bad.push(cmd);
        // skip this command's numbers
        while (tokens.length && typeof tokens[0] === 'number') tokens.shift();
        cmd = null;
    }
  }
  return { subpaths, bad };
}

/** True when a closed subpath is a hexagon: six corners, convex, every turn near 60° (corners near 120°). */
export function isHexagon({ points, closed }) {
  let pts = points.slice();
  if (!closed && pts.length > 1) {
    const [a, b] = [pts[0], pts[pts.length - 1]];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6) return false;
  }
  // drop a repeated closing point and points on a straight run
  if (pts.length > 1 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 1e-6) pts.pop();
  const turn = (p, q, r) => {
    const a1 = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const a2 = Math.atan2(r[1] - q[1], r[0] - q[0]);
    let t = ((a2 - a1) * 180) / Math.PI;
    while (t > 180) t -= 360;
    while (t <= -180) t += 360;
    return t;
  };
  let changed = true;
  while (changed && pts.length > 2) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[(i - 1 + pts.length) % pts.length], q = pts[i], r = pts[(i + 1) % pts.length];
      if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1e-6 || Math.abs(turn(p, q, r)) < 1e-6) { pts.splice(i, 1); changed = true; break; }
    }
  }
  if (pts.length !== 6) return false;
  const turns = pts.map((q, i) => turn(pts[(i + 5) % 6], q, pts[(i + 1) % 6]));
  const sign = Math.sign(turns[0]);
  return turns.every((t) => Math.sign(t) === sign && Math.abs(t) >= 48 && Math.abs(t) <= 72);
}

/** Problems in one icon's source: its root, its elements and every point it draws. */
export function iconProblems(name, svg) {
  const problems = [];
  const at = (msg) => problems.push(`src/icons/${name}.svg: ${msg}`);
  const root = svg.match(/^\s*<svg\b[^>]*>/);
  if (!root || !/<\/svg>\s*$/.test(svg)) { at('not a single <svg> element'); return problems; }
  const ra = attrs(root[0]);
  for (const [k, v] of Object.entries(ICON_ATTRS)) if (ra[k] !== v) at(`${k} is ${ra[k] === undefined ? 'missing' : `"${ra[k]}"`}, not "${v}"`);
  const inner = svg.slice(root[0].length).replace(/<\/svg>\s*$/, '');
  const tags = [...inner.matchAll(/<\s*([a-zA-Z][\w:-]*)\b[^>]*>/g)];
  if (!tags.length) at('draws nothing');
  for (const t of tags) {
    const tag = t[1];
    if (tag !== 'path') { at(`<${tag}>: draw with <path> only (straight segments; nothing round)`); continue; }
    const a = attrs(t[0]);
    for (const k of Object.keys(a)) if (!['d', 'fill', 'stroke'].includes(k)) at(`a path sets ${k}: the set has one stroke, flat ends and mitred corners`);
    const solid = a.fill === 'currentColor';
    if (a.fill !== undefined && !['none', 'currentColor'].includes(a.fill)) at(`a path fills with "${a.fill}"; marks are currentColor`);
    if (solid && a.stroke !== 'none') at('a solid mark must set stroke="none"');
    if (!solid && a.stroke !== undefined && a.stroke !== 'currentColor') at(`a path strokes with "${a.stroke}"`);
    const { subpaths, bad } = straightPath(a.d || '');
    if (!a.d) at('a path without d');
    for (const c of new Set(bad)) at(`uses the "${c}" command: straight segments only (M, L, H, V, Z), so nothing is round`);
    for (const sp of subpaths) {
      for (const [px, py] of sp.points) {
        for (const n of [px, py]) {
          if (!Number.isFinite(n)) { at('a coordinate that is not a number'); continue; }
          if (!onGrid(n)) at(`point (${px}, ${py}) is off the half-pixel grid`);
          if (n < ICON.live[0] || n > ICON.live[1]) at(`point (${px}, ${py}) is outside the live area ${ICON.live[0]}–${ICON.live[1]}`);
        }
      }
      if (solid && !sp.closed) at('a solid mark is not a closed shape');
      if (isHexagon(sp)) at(`draws a hexagon (${sp.points.map((p) => p.join(',')).join(' ')}): the 1.x cell is gone`);
    }
  }
  return [...new Set(problems)];
}

/** Problems with the set as a whole: its size and the three renamed icons. */
export function iconSetProblems(names) {
  const problems = [];
  if (names.length !== ICON_COUNT) problems.push(`src/icons holds ${names.length} icons, not ${ICON_COUNT}`);
  for (const [from, to] of Object.entries(RENAMED_ICONS)) {
    if (names.includes(from)) problems.push(`src/icons/${from}.svg is a 1.x icon: 2.0 draws it as ${to}`);
    if (!names.includes(to)) problems.push(`src/icons/${to}.svg is missing (it replaces ${from})`);
  }
  return problems;
}

/** Problems in the built sprite: one symbol per icon, each with the set's attributes. */
export function spriteProblems(sprite, names, file = 'dist/vici-icons.svg') {
  const problems = [];
  const symbols = [...sprite.matchAll(/<symbol\b[^>]*>/g)].map((m) => attrs(m[0]));
  const ids = symbols.map((s) => (s.id || '').replace(/^vc-/, ''));
  for (const n of names) if (!ids.includes(n)) problems.push(`${file}: no symbol vc-${n}`);
  for (const id of ids) if (!names.includes(id)) problems.push(`${file}: symbol vc-${id} has no source in src/icons`);
  if (new Set(ids).size !== ids.length) problems.push(`${file}: a symbol id appears twice`);
  for (const s of symbols) for (const [k, v] of Object.entries(ICON_ATTRS)) if (s[k] !== v) problems.push(`${file}: vc-${(s.id || '').replace(/^vc-/, '')} has ${k}="${s[k] ?? ''}", not "${v}"`);
  if (!/<path\b/.test(sprite)) problems.push(`${file}: draws nothing`);
  return problems;
}

/**
 * Problems in a built stylesheet (decoded): every icon has its custom property and class, the renamed
 * ones don't, and every glyph drawn in a data URI with a stroke uses the set's stroke, ends and corners.
 */
export function stylesheetIconProblems(css, names, file = 'dist/vici.css') {
  const problems = [];
  for (const n of names) {
    if (!css.includes(`--vc-svg-${n}:`)) problems.push(`${file}: --vc-svg-${n} is not declared`);
    if (!new RegExp(`\\.vc-icon--${n.replace(/-/g, '\\-')}\\s*\\{`).test(css)) problems.push(`${file}: no .vc-icon--${n}`);
  }
  for (const from of Object.keys(RENAMED_ICONS)) {
    if (css.includes(`--vc-svg-${from}:`)) problems.push(`${file}: still declares --vc-svg-${from} (2.0 calls it --vc-svg-${RENAMED_ICONS[from]})`);
    if (new RegExp(`\\.vc-icon--${from}\\b(?!-)`).test(css)) problems.push(`${file}: still styles .vc-icon--${from}`);
  }
  for (const m of css.matchAll(/<svg\b[^>]*>/g)) {
    const a = Object.fromEntries([...m[0].matchAll(/([\w:-]+)\s*=\s*['"]([^'"]*)['"]/g)].map((x) => [x[1], x[2]]));
    if (a['stroke-width'] === undefined) continue;
    for (const k of ['stroke-width', 'stroke-linecap', 'stroke-linejoin']) {
      if (a[k] !== ICON_ATTRS[k]) problems.push(`${file}: a glyph drawn in a data URI has ${k}="${a[k] ?? ''}", not "${ICON_ATTRS[k]}": ${m[0].slice(0, 90)}`);
    }
  }
  return [...new Set(problems)];
}
