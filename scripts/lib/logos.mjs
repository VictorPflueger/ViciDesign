// Victor Pflüger's logo (Square Vertex), wordmarks, monogram and the archived concepts,
// generated from geometry so every variant stays exact. The symbol is the node-path "V" of
// the personal website mark: a start node, a checkpoint at the apex and a goal the path hasn't
// quite reached. Vici 1.x drew the nodes as hexagons; 2.0 is square, so the nodes are squares,
// the arms run at exactly 60° and every arm end is cut flat, parallel to the nodes' faces.
// The wordmarks are Source Serif 4 outlines with square dots (scripts/brand/wordmark.py).
// This file is part of Victor Pflüger's personal brand and is not MIT-licensed: its coordinates
// and colours are the designs. All rights reserved (see LICENSE, section 2).

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const C = {
  ink: '#250010', // merlot-950 — the base colour
  wine: '#5c1230', // merlot-800
  rose: '#8f2f42', // merlot-700
  dusty: '#c77d74', // merlot-500
  blush: '#f4b9bb', // merlot-300
  petal: '#fcd2d5', // merlot-200
  linen: '#f3ebe7', // neutral-100
  paper: '#fbf7f5', // neutral-50
  lilac: '#dbc6f0', // lilac-300
  apricot: '#f3c6a4', // apricot-300
};

const r2 = (n) => Math.round(n * 100) / 100;
const deg = (a) => (a * Math.PI) / 180;

/** Hexagon corner points; flat-top by default (a vertex at 0°). */
export function hexPoints(cx, cy, r, pointy = false) {
  const off = pointy ? 30 : 0;
  return [0, 60, 120, 180, 240, 300].map((a) => [r2(cx + r * Math.cos(deg(a + off))), r2(cy + r * Math.sin(deg(a + off)))]);
}
const pts = (p) => p.map(([x, y]) => `${x},${y}`).join(' ');
const pathOf = (p) => 'M' + p.map(([x, y]) => `${x} ${y}`).join(' L') + ' Z';
const ring = (cx, cy, r, t, pointy = false) => `${pathOf(hexPoints(cx, cy, r, pointy))} ${pathOf(hexPoints(cx, cy, r - t / Math.cos(deg(30)), pointy))}`;

function svg(viewBox, body, { title, width, height, extraAttrs = '' } = {}) {
  const [, , w, h] = viewBox.split(' ').map(Number);
  const size = width ? ` width="${width}" height="${height ?? r2((width * h) / w)}"` : '';
  const t = title ? `<title>${title}</title>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${size}${title ? ' role="img"' : ' aria-hidden="true" focusable="false"'}${extraAttrs}>${t}${body}</svg>\n`;
}

// ----------------------------------------------------------- 1 · Square Vertex
// Coordinates on a 256 grid. L, A and R are the centres of the start node, the apex node and
// the goal node; the arms run between them at 60° and stop a gap short of each node, and the
// right arm stops further from the goal than anywhere else: the goal isn't reached yet.
const T60 = Math.tan(deg(60));
const SQ_HALF = 86; // half the V's width, node centre to node centre
const SQ = {
  // regular cut: ring nodes with counters, from 48 px upwards
  regular: { arm: 25, start: 30, apex: 34, apexRing: 10, goal: 44, goalRing: 11, gap: 8, reach: 2.2 },
  // small cut for 16–32 px: heavier arms, solid nodes, no counters
  small: { arm: 38, start: 44, apex: 46, apexRing: 0, goal: 56, goalRing: 0, gap: 9, reach: 1.2 },
};

const sqPath = (cx, cy, s) => {
  const h = s / 2;
  return `M${r2(cx - h)} ${r2(cy - h)}H${r2(cx + h)}V${r2(cy + h)}H${r2(cx - h)}Z`;
};
// clockwise outer square and counter-clockwise inner one, so the counter is a hole with either fill rule
const sqRing = (cx, cy, s, t) => {
  const h = s / 2 - t;
  return `${sqPath(cx, cy, s)} M${r2(cx - h)} ${r2(cy - h)}V${r2(cy + h)}H${r2(cx + h)}V${r2(cy - h)}Z`;
};
/** A 60° arm from p (top) to q (bottom), `w` wide measured horizontally, both ends cut flat. */
const arm = (p, q, w) => `M${r2(p[0] - w / 2)} ${r2(p[1])}H${r2(p[0] + w / 2)}L${r2(q[0] + w / 2)} ${r2(q[1])}H${r2(q[0] - w / 2)}Z`;

// Light on dark reads heavier than dark on light (irradiation): reversed drawings take arms 5 %
// narrower and ring nodes 10 % thinner, so both versions look the same weight.
const REVERSED = { arm: 0.95, ring: 0.9 };

function squareVertexParts(cut = 'regular', reversed = false) {
  const base = SQ[cut];
  const k = reversed ? { ...base, arm: base.arm * REVERSED.arm, apexRing: base.apexRing * REVERSED.ring, goalRing: base.goalRing * REVERSED.ring } : base;
  const L = [128 - SQ_HALF, 0];
  const R = [128 + SQ_HALF, 0];
  const A = [128, SQ_HALF * T60];
  // left arm: from under the start node down to above the apex node
  const y1 = L[1] + k.start / 2 + k.gap;
  const y2 = A[1] - k.apex / 2 - k.gap;
  const left = arm([L[0] + (y1 - L[1]) / T60, y1], [A[0] - (A[1] - y2) / T60, y2], k.arm);
  // right arm: from above the apex node up to a wider gap under the goal (drawn bottom-up)
  const y4 = R[1] + k.goal / 2 + k.gap * k.reach;
  const right = arm([R[0] - (y4 - R[1]) / T60, y4], [A[0] + (A[1] - y2) / T60, y2], k.arm);
  const box = { x: L[0] - k.start / 2, y: Math.min(L[1] - k.start / 2, R[1] - k.goal / 2), x2: R[0] + k.goal / 2, y2: A[1] + k.apex / 2 };
  return { k, L, A, R, left, right, box };
}

function squareVertexBody({ ink, goal, reversed = false }, cut = 'regular') {
  const g = squareVertexParts(cut, reversed);
  const { k } = g;
  const apex = k.apexRing ? sqRing(...g.A, k.apex, k.apexRing) : sqPath(...g.A, k.apex);
  const goalNode = k.goalRing ? sqRing(...g.R, k.goal, k.goalRing) : sqPath(...g.R, k.goal);
  return `<path d="${g.left} ${g.right} ${sqPath(...g.L, k.start)} ${apex}" fill="${ink}" fill-rule="evenodd"/><path d="${goalNode}" fill="${goal}" fill-rule="evenodd"/>`;
}

const boxOf = (cut, pad = 4) => {
  const { box } = squareVertexParts(cut);
  return { x: r2(box.x - pad), y: r2(box.y - pad), w: r2(box.x2 - box.x + 2 * pad), h: r2(box.y2 - box.y + 2 * pad) };
};
const VERTEX_BOX = boxOf('regular');
const vb = (b) => `${b.x} ${b.y} ${b.w} ${b.h}`;

const VERTEX_COLORS = {
  color: { ink: C.ink, goal: C.dusty },
  dark: { ink: C.linen, goal: C.blush, reversed: true },
  mono: { ink: '#000000', goal: '#000000' },
  white: { ink: '#ffffff', goal: '#ffffff', reversed: true },
};
const VARIANT_NAMES = { color: '', dark: ', dark', mono: ', one colour', white: ', one colour white' };

function vertexSymbol(variant, cut = 'regular') {
  const title = `Vertex${cut === 'small' ? ', small-size cut' : ''}${VARIANT_NAMES[variant]} — Victor Pflüger`;
  return svg(vb(boxOf(cut)), squareVertexBody(VERTEX_COLORS[variant], cut), { title });
}

/** The symbol centred in a square merlot tile of side 120; `fill` is its share of the tile's width. */
function vertexInTile(cut, fill, title) {
  const { box } = squareVertexParts(cut);
  const w = box.x2 - box.x;
  const h = box.y2 - box.y;
  const s = (120 * fill) / w;
  const tx = 60 - (box.x + w / 2) * s;
  const ty = 60 - (box.y + h / 2) * s - 1.5; // optical centre: a touch above the middle
  const tile = `<path d="M0 0H120V120H0Z" fill="${C.ink}"/>`;
  return svg('0 0 120 120', `${tile}<g transform="translate(${r2(tx)} ${r2(ty)}) scale(${r2(s * 10000) / 10000})">${squareVertexBody(VERTEX_COLORS.dark, cut)}</g>`, { title });
}
// 0.58 of the width keeps every node inside the maskable safe zone, a circle of 40 % of the tile
const vertexTile = () => vertexInTile('regular', 0.58, 'Vertex app icon');
// Small-size cut for favicons (16–32 px): heavier arms, solid nodes, no counters, a fuller tile.
const vertexFavicon = () => vertexInTile('small', 0.8, 'Vici');

// ------------------------------------------------- archive · Vertex in hexagons (Vici 1.x)
// A V drawn as a path through three hexagonal data nodes: a solid start, a ring at the
// apex and a pastel ring as the goal — the website mark, rebuilt on the honeycomb lattice.
function vertexGeometry(cx, cy, len) {
  // apex at the bottom, arms at ±60° (an equilateral V)
  const ax = cx;
  const ay = cy + (len * Math.sin(deg(60))) / 2;
  const L = [ax - len / 2, ay - len * Math.sin(deg(60))];
  const R = [ax + len / 2, ay - len * Math.sin(deg(60))];
  return { A: [ax, ay], L, R };
}

function vertexParts({ len = 52, cx = 60, cy = 52, k = 1, pointy = true } = {}) {
  const { A, L, R } = vertexGeometry(cx, cy, len);
  const sw = 6.2 * k;
  const rStart = 8.6 * k;
  const rApex = 8.6 * k;
  const tApex = 4 * k;
  const rGoal = 12 * k;
  const tGoal = 4 * k;
  const unit = [Math.cos(deg(60)), Math.sin(deg(60))]; // direction from L down to A
  // Pointy-top nodes: the 60° arms meet their faces at right angles.
  const inner = (r) => r * Math.cos(deg(30)); // apothem
  const leftFrom = [L[0] + unit[0] * inner(rStart) * 0.5, L[1] + unit[1] * inner(rStart) * 0.5];
  const leftTo = [A[0] - unit[0] * (inner(rApex) - 0.6), A[1] - unit[1] * (inner(rApex) - 0.6)];
  const rightFrom = [A[0] + unit[0] * (inner(rApex) - 0.6), A[1] - unit[1] * (inner(rApex) - 0.6)];
  const gap = inner(rGoal) + 3.6 * k;
  const rightTo = [R[0] - unit[0] * gap, R[1] + unit[1] * gap];
  const box = {
    x: L[0] - rStart * (pointy ? Math.cos(deg(30)) : 1),
    y: Math.min(L[1] - rStart, R[1] - rGoal),
    x2: R[0] + rGoal * (pointy ? Math.cos(deg(30)) : 1),
    y2: A[1] + rApex,
  };
  return { A, L, R, sw, rStart, rApex, tApex, rGoal, tGoal, leftFrom, leftTo, rightFrom, rightTo, pointy, box };
}

function vertexBody({ stroke, start, apex, goal, ...geo }) {
  const g = vertexParts(geo);
  const line = (a, b) => `<path d="M${r2(a[0])} ${r2(a[1])} L${r2(b[0])} ${r2(b[1])}" fill="none" stroke="${stroke}" stroke-width="${r2(g.sw)}" stroke-linecap="butt"/>`;
  return [
    line(g.leftFrom, g.leftTo),
    line(g.rightFrom, g.rightTo),
    `<polygon points="${pts(hexPoints(g.L[0], g.L[1], g.rStart, g.pointy))}" fill="${start}"/>`,
    `<path d="${ring(g.A[0], g.A[1], g.rApex, g.tApex, g.pointy)}" fill="${apex}" fill-rule="evenodd"/>`,
    `<path d="${ring(g.R[0], g.R[1], g.rGoal, g.tGoal, g.pointy)}" fill="${goal}" fill-rule="evenodd"/>`,
  ].join('');
}

const HEX_VERTEX_BOX = (() => {
  const { box } = vertexParts();
  const pad = 2;
  return { x: r2(box.x - pad), y: r2(box.y - pad), w: r2(box.x2 - box.x + 2 * pad), h: r2(box.y2 - box.y + 2 * pad) };
})();

function hexVertexSymbol(variant) {
  const scheme = {
    color: { stroke: C.ink, start: C.ink, apex: C.ink, goal: C.dusty },
    dark: { stroke: C.linen, start: C.linen, apex: C.linen, goal: C.blush },
    mono: { stroke: C.ink, start: C.ink, apex: C.ink, goal: C.ink },
  }[variant];
  return svg(vb(HEX_VERTEX_BOX), vertexBody(scheme), { title: 'Vertex in hexagons, 1.x — Victor Pflüger' });
}

// ------------------------------------------------------------------ 2 · Facet
// Three rhombi of one hexagon — the isometric "data cube". The two lower faces meet in a V,
// the top face is lifted out in pastel: a building block, seen from above.
function facetBody({ left, right, top, gap = 2.4 }) {
  const cx = 52;
  const cy = 60;
  const r = 50;
  const P = hexPoints(cx, cy, r, true); // pointy-top: [0]=30°(lower right) ... order: 30,90,150,210,270,330
  // name the corners
  const lowerRight = P[0];
  const bottom = P[1];
  const lowerLeft = P[2];
  const upperLeft = P[3];
  const top0 = P[4];
  const upperRight = P[5];
  const C0 = [cx, cy];
  // shrink each face towards its own centroid to open hairline gaps between facets
  const shrink = (poly) => {
    const gx = poly.reduce((s, p) => s + p[0], 0) / poly.length;
    const gy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
    return poly.map(([x, y]) => {
      const dx = x - gx;
      const dy = y - gy;
      const d = Math.hypot(dx, dy);
      const k = (d - gap) / d;
      return [r2(gx + dx * k), r2(gy + dy * k)];
    });
  };
  const faceTop = shrink([top0, upperRight, C0, upperLeft]);
  const faceLeft = shrink([upperLeft, C0, bottom, lowerLeft]);
  const faceRight = shrink([C0, upperRight, lowerRight, bottom]);
  return `<polygon points="${pts(faceTop)}" fill="${top}"/><polygon points="${pts(faceLeft)}" fill="${left}"/><polygon points="${pts(faceRight)}" fill="${right}"/>`;
}

function facetSymbol(variant) {
  const scheme = {
    color: { left: C.ink, right: C.rose, top: C.blush },
    dark: { left: C.petal, right: C.dusty, top: C.lilac },
    mono: { left: C.ink, right: C.ink, top: C.ink },
  }[variant];
  return svg('8.7 8 86.6 104', facetBody(scheme), { title: 'Facet — Victor Pflüger' });
}

// --------------------------------------------------------------- 3 · Honeycomb
// Five cells of a honeycomb laid out as a V, fading from the base colour to pastel —
// a path through data, one cell at a time.
function honeycombBody(colors) {
  const s = 15; // cell circumradius (pointy-top cells so the arms run at 60°)
  const w = Math.sqrt(3) * s; // cell width
  const rowH = 1.5 * s;
  const cells = [
    [0, 0],
    [1, 1],
    [2, 2],
    [3, 1],
    [4, 0],
  ];
  const ox = w / 2 + 4;
  const oy = s + 4;
  const g = 1.6; // visual gap
  return cells
    .map(([col, row], i) => {
      const cx = ox + (col * w) / 2 + col * 0;
      const cy = oy + row * rowH;
      return `<polygon points="${pts(hexPoints(cx, cy, s - g, true))}" fill="${colors[i]}"/>`;
    })
    .join('');
}

function honeycombSymbol(variant) {
  const scheme = {
    color: [C.ink, C.wine, C.rose, C.dusty, C.blush],
    dark: [C.paper, C.petal, C.blush, C.dusty, C.rose],
    mono: [C.ink, C.ink, C.ink, C.ink, C.ink],
  }[variant];
  const s = 15;
  const w = Math.sqrt(3) * s;
  const width = r2(w * 3 + 8);
  const height = r2(2 * 1.5 * s + 2 * s + 8);
  return svg(`0 0 ${width} ${height}`, honeycombBody(scheme), { title: 'Honeycomb — Victor Pflüger' });
}

// ---------------------------------------------------------------- 4 · Monogram
// VP in the wordmark's face, Source Serif 4, closed by Vertex's goal node as its full stop:
// a rose square on the baseline. Victor's short signature, for avatars, corners and watermarks.
const MONO_COLORS = {
  color: { ink: C.ink, point: C.dusty },
  dark: { ink: C.linen, point: C.blush },
  mono: { ink: '#000000', point: '#000000' },
  white: { ink: '#ffffff', point: '#ffffff' },
  tile: { ink: C.linen, point: C.blush },
};

function monogramParts(root, pointScale = 1) {
  const wm = wordmarks(root).initials;
  const s = 0.9 * wm.point.d * pointScale; // the square's side: the type's own stop, squared like the wordmarks' dots
  const cx = wm.point.cx - 0.2 * s; // where the typeface sets its stop, nudged in: a square reads wider than a round dot
  const point = sqPath(cx, -s / 2, s); // standing on the baseline
  return { wm, point, box: { x: wm.bbox[0], y: -wm.capHeight, x2: cx + s / 2, y2: 0 } };
}

function monogramSvg(root, variant) {
  // the tile is mostly seen at 24 to 40 px, where the stop would shrink to a speck: it is drawn 40 % larger
  const m = monogramParts(root, variant === 'tile' ? 1.4 : 1);
  const colors = MONO_COLORS[variant];
  const title = `Monogram VP${variant === 'tile' ? ', tile' : VARIANT_NAMES[variant]} — Victor Pflüger`;
  const body = `<path d="${m.wm.d}" fill="${colors.ink}"/><path d="${m.point}" fill="${colors.point}"/>`;
  const b = m.box;
  if (variant !== 'tile') {
    const pad = 40;
    return svg(`${r2(b.x - pad)} ${r2(b.y - pad)} ${r2(b.x2 - b.x + 2 * pad)} ${r2(b.y2 - b.y + 2 * pad)}`, body, { title });
  }
  // Tile: the avatar and app-icon version, the letters in a square merlot tile.
  const w = b.x2 - b.x;
  const h = b.y2 - b.y;
  const s = Math.min((120 * 0.74) / w, (120 * 0.5) / h);
  const tx = 60 - (b.x + w / 2) * s;
  const ty = 60 - (b.y + h / 2) * s;
  return svg('0 0 120 120', `<path d="M0 0H120V120H0Z" fill="${C.ink}"/><g transform="translate(${r2(tx)} ${r2(ty)}) scale(${r2(s * 100000) / 100000})">${body}</g>`, { title });
}

// ---------------------------------------------------------------- 5 · Wordmark
function wordmarks(root) {
  return JSON.parse(readFileSync(join(root, 'src/brand/wordmarks.json'), 'utf8'));
}

function wordmarkSvg(wm, fill, title) {
  // the outline's own bounds (font units, y down) plus a margin of a fifth of the cap height
  const pad = Math.round(wm.capHeight / 5);
  const [x0, y0, x1, y1] = wm.bbox;
  const vbox = `${r2(x0 - pad)} ${r2(y0 - pad)} ${r2(x1 - x0 + 2 * pad)} ${r2(y1 - y0 + 2 * pad)}`;
  return svg(vbox, `<path d="${wm.d}" fill="${fill}"/>`, { title });
}

function lockupSvg(colors, wm, title) {
  // Horizontal lockup: the symbol about twice the cap height, the name's caps centred on it,
  // and a gap between them of a little more than half the cap height.
  const cap = wm.capHeight;
  const box = VERTEX_BOX;
  const s = (cap * 2.05) / box.h;
  const symW = box.w * s;
  const symH = box.h * s;
  const textX = symW + cap * 0.6;
  const baseline = symH / 2 + cap / 2;
  const top = Math.min(0, baseline + wm.bbox[1]) - 10;
  const bottom = Math.max(symH, baseline + wm.bbox[3]) + 10;
  const width = textX + wm.bbox[2] + 30;
  const body = `<g transform="scale(${r2(s * 10000) / 10000}) translate(${-box.x} ${-box.y})">${squareVertexBody(colors)}</g><g transform="translate(${r2(textX)} ${r2(baseline)})"><path d="${wm.d}" fill="${colors.ink}"/></g>`;
  return svg(`0 ${r2(top)} ${r2(width)} ${r2(bottom - top)}`, body, { title });
}

function stackedLockupSvg(colors, wm, title) {
  // Stacked lockup for square spots: the symbol centred over the name, four and a half cap heights tall,
  // the gap between them one cap height.
  const cap = wm.capHeight;
  const box = VERTEX_BOX;
  const s = (cap * 4.5) / box.h;
  const symW = box.w * s;
  const symH = box.h * s;
  const [x0, y0, x1, y1] = wm.bbox;
  const textW = x1 - x0;
  const width = Math.max(symW, textW);
  const symX = (width - symW) / 2;
  const textX = (width - textW) / 2 - x0;
  const baseline = symH + cap + -y0; // the name's tallest ink (the ü's dots and the l) one cap height under the symbol
  const pad = cap * 0.25;
  const body = `<g transform="translate(${r2(symX)} 0) scale(${r2(s * 10000) / 10000}) translate(${-box.x} ${-box.y})">${squareVertexBody(colors)}</g><g transform="translate(${r2(textX)} ${r2(baseline)})"><path d="${wm.d}" fill="${colors.ink}"/></g>`;
  return svg(`${r2(-pad)} ${r2(-pad)} ${r2(width + 2 * pad)} ${r2(baseline + y1 + 2 * pad)}`, body, { title });
}

// ------------------------------------------------------------------ exports
/** Inline header mark that follows the page theme (uses Vici CSS variables). */
export function logoMarkSvg({ size = 32, title = true } = {}) {
  // under 48 px the small cut: in a band at 26 px the ring nodes' counters would close up
  const cut = size < 48 ? 'small' : 'regular';
  const box = boxOf(cut);
  const body = squareVertexBody({ ink: 'var(--vc-text)', goal: 'var(--vc-merlot-500)' }, cut).replace(/fill="(var\([^"]+\))"/g, 'style="fill:$1"');
  const height = size;
  const width = r2((size * box.w) / box.h);
  return svg(vb(box), body, { title: title ? 'Vici' : '', width, height, extraAttrs: ' class="vc-logo"' }).trim();
}

export function buildLogos({ root }) {
  const wm = wordmarks(root);
  const files = [];
  const add = (p, c) => files.push([`assets/logo/${p}`, c]);
  const WORD_FILL = { color: C.ink, dark: C.linen, mono: '#000000', white: '#ffffff' };
  for (const v of ['color', 'dark', 'mono', 'white']) {
    const name = VARIANT_NAMES[v];
    add(`vertex/${v}.svg`, vertexSymbol(v));
    add(`vertex/small-${v}.svg`, vertexSymbol(v, 'small'));
    add(`monogram/${v}.svg`, monogramSvg(root, v));
    add(`wordmark/${v}.svg`, wordmarkSvg(wm['victor-pflueger'], WORD_FILL[v], 'Victor Pflüger'));
    const suffix = v === 'color' ? '' : `-${v}`;
    add(`vertex/lockup${suffix}.svg`, lockupSvg(VERTEX_COLORS[v], wm['victor-pflueger'], `Victor Pflüger${name}`));
    add(`vertex/lockup-stacked${suffix}.svg`, stackedLockupSvg(VERTEX_COLORS[v], wm['victor-pflueger'], `Victor Pflüger, stacked${name}`));
  }
  for (const v of ['color', 'dark', 'mono']) {
    add(`archive/vertex-hex/${v}.svg`, hexVertexSymbol(v));
    add(`archive/facet/${v}.svg`, facetSymbol(v));
    add(`archive/honeycomb/${v}.svg`, honeycombSymbol(v));
  }
  add('monogram/tile.svg', monogramSvg(root, 'tile'));
  add('vertex/tile.svg', vertexTile());
  add('favicon.svg', vertexFavicon());
  add('wordmark/vici.svg', wordmarkSvg(wm.vici, C.ink, 'Vici'));
  return files;
}

/** Inline "Vici" wordmark (square tittles) in currentColor, for page headers. */
export function viciWordmarkSvg(root, { height = 22, title = 'Vici' } = {}) {
  const wm = wordmarks(root).vici;
  const [x0, y0, x1, y1] = wm.bbox;
  const pad = 8;
  const vbH = y1 - y0 + 2 * pad;
  const vbW = x1 - x0 + 2 * pad;
  const width = r2((height * vbW) / vbH);
  return svg(`${r2(x0 - pad)} ${r2(y0 - pad)} ${r2(vbW)} ${r2(vbH)}`, `<path d="${wm.d}" style="fill:currentColor"/>`, { title, width, height, extraAttrs: ' class="vc-wordmark"' }).trim();
}
