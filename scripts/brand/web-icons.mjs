#!/usr/bin/env node
// Renders the raster set from the logo SVGs into assets/brand/icons/: favicon.ico (16, 32 and 48),
// apple-touch-icon.png (180), icon-192.png and icon-512.png for a web manifest, icon-maskable-512.png
// (the app icon, whose symbol stays inside the maskable safe zone), and PNGs of the lockups, the
// symbol and the monogram tile for places that take no SVG: email signatures, Office, social profiles.
// sources.json records the SHA-256 of each PNG's source SVG, so check-logo.mjs can tell when an SVG
// changed after its PNG was rendered. Run after any logo change:
//   NODE_PATH="$(npm root -g)" node scripts/brand/web-icons.mjs
// Needs Playwright with Chromium (the same as `npm run check:render`).
// Part of Victor Pflüger's personal brand: not MIT-licensed (see LICENSE, section 2).
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../lib/files.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const OUT = 'assets/brand/icons';
// [file, source SVG, width, height or null for the SVG's own aspect ratio]
const PNGS = [
  ['favicon-16.png', 'assets/logo/favicon.svg', 16, 16],
  ['favicon-32.png', 'assets/logo/favicon.svg', 32, 32],
  ['favicon-48.png', 'assets/logo/favicon.svg', 48, 48],
  ['apple-touch-icon.png', 'assets/logo/vertex/tile.svg', 180, 180],
  ['icon-192.png', 'assets/logo/vertex/tile.svg', 192, 192],
  ['icon-512.png', 'assets/logo/vertex/tile.svg', 512, 512],
  ['icon-maskable-512.png', 'assets/logo/vertex/tile.svg', 512, 512],
  ['vertex-512.png', 'assets/logo/vertex/color.svg', 512, null],
  ['monogram-tile-512.png', 'assets/logo/monogram/tile.svg', 512, 512],
  ['lockup-1200.png', 'assets/logo/vertex/lockup.svg', 1200, null],
  ['lockup-dark-1200.png', 'assets/logo/vertex/lockup-dark.svg', 1200, null],
  ['lockup-stacked-800.png', 'assets/logo/vertex/lockup-stacked.svg', 800, null],
];

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

/** An ICO file that holds PNG images (Windows Vista and later, every current browser). */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  const entries = [];
  let offset = 6 + 16 * images.length;
  for (const { size, png } of images) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(png.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += png.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...images.map((i) => i.png)]);
}

mkdirSync(join(ROOT, OUT), { recursive: true });
const browser = await chromium.launch();
const sources = {};
const rendered = {};
for (const [file, src, w, h] of PNGS) {
  const svgText = readFileSync(join(ROOT, src), 'utf8');
  const [, , vbW, vbH] = svgText.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const height = h ?? Math.round((w * vbH) / vbW);
  const page = await browser.newPage({ viewport: { width: w, height }, deviceScaleFactor: 1 });
  const dataUrl = 'data:image/svg+xml;base64,' + Buffer.from(svgText).toString('base64');
  await page.setContent(`<html><body style="margin:0;background:transparent"><img src="${dataUrl}" style="display:block;width:${w}px;height:${height}px"></body></html>`);
  await page.waitForFunction(() => document.images[0].complete);
  const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: w, height } });
  await page.close();
  writeFileSync(join(ROOT, OUT, file), png);
  rendered[file] = png;
  sources[file] = { source: src, sourceSha256: sha(Buffer.from(svgText)), width: w, height };
}
await browser.close();

writeFileSync(join(ROOT, OUT, 'favicon.ico'), ico([16, 32, 48].map((size) => ({ size, png: rendered[`favicon-${size}.png`] }))));
sources['favicon.ico'] = { source: 'assets/logo/favicon.svg', sourceSha256: sources['favicon-32.png'].sourceSha256, sizes: [16, 32, 48] };

writeFileSync(
  join(ROOT, OUT, 'site.webmanifest'),
  JSON.stringify(
    {
      name: 'Vici',
      short_name: 'Vici',
      icons: [
        { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      theme_color: '#250010',
      background_color: '#250010',
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
writeFileSync(join(ROOT, OUT, 'sources.json'), JSON.stringify(sources, null, 2) + '\n');
console.log(`Rendered ${PNGS.length} PNGs and favicon.ico into ${OUT}/.`);
