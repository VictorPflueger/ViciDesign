// Oracles for history/review/GATES.md: the review of Vici 2.0 after PR 58.
// Usage: node history/review/check.mjs <gate>   (run from the repository root)
// Opens the built pages as file:// with the global Playwright (local servers are blocked in the sandbox).
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_PATH || '/opt/node22/lib/node_modules/playwright';
const { chromium } = require(PW);
const root = process.cwd();
const url = (p) => 'file://' + path.join(root, p);
const gate = process.argv[2];
const fail = (msg) => { console.error('FAIL ' + gate + ': ' + msg); process.exit(1); };

// Characters on each rendered line of an element's text
const linesOf = (el) => {
  const r = document.createRange(); const rows = new Map();
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) for (let i = 0; i < n.length; i++) {
    r.setStart(n, i); r.setEnd(n, i + 1); const b = r.getClientRects()[0]; if (!b) continue;
    const k = Math.round(b.top / 4); rows.set(k, (rows.get(k) || 0) + 1);
  }
  return [...rows.values()];
};

const b = await chromium.launch();
const page = async (p, w, h, scheme = 'light') => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, bypassCSP: true });
  const pg = await ctx.newPage(); await pg.goto(url(p)); await pg.waitForTimeout(300);
  return pg;
};
try {
  if (gate === 'home-get-vici') {
    const pg = await page('index.html', 1280, 800);
    const r = await pg.evaluate(() => {
      const h = document.getElementById('get-vici'); if (!h) return 'no #get-vici heading';
      const cover = document.querySelector('.doc-home-cover');
      const sec = [...document.querySelectorAll('main h2')];
      if (sec[0] !== h) return 'Get Vici is not the first section after the cover';
      const code = [...document.querySelectorAll('main pre code')].map((c) => c.textContent).join('\n');
      if (!/git clone[^\n]+ViciDesign\.git/.test(code) || !/cp -R [^\n]*dist[^\n]*assets vici\//.test(code)) return 'no clone and copy commands';
      if (!document.querySelector('main a[href*="releases/latest"]')) return 'no link to the latest release (the ZIP)';
      if (!document.querySelector('main a[href$="getting-started.html#get-vici"], main a[href$="getting-started.html"]')) return 'no link to Getting started';
      if (!cover.querySelector('a[href="#get-vici"]')) return 'the lede does not point to Get Vici';
      return 'ok';
    });
    if (r !== 'ok') fail(r);
    console.log('HOME GET VICI OK');
  } else if (gate === 'home-measure') {
    for (const w of [1280, 1440, 1920]) {
      const pg = await page('index.html', w, 900);
      const lines = await pg.evaluate(`(${linesOf})(document.querySelector('.doc-home-cover .vc-lead'))`);
      const max = Math.max(...lines);
      if (max > 76) fail(`lede line of ${max} characters at ${w} px`);
      if (lines.length < 2) fail('lede measured as one line, the measurement is broken');
      console.log(`${w}px: lede lines ${lines.join(',')}`);
    }
    console.log('HOME MEASURE OK');
  } else if (gate === 'landing-claim') {
    for (const w of [1280, 1440, 1920]) {
      const pg = await page('starters/landing.html', w, 720);
      const px = await pg.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.cover .vc-claim')).fontSize));
      const six = await pg.evaluate(() => { const d = document.createElement('div'); d.style.fontSize = 'var(--vc-font-size-6xl)'; document.body.append(d); const v = parseFloat(getComputedStyle(d).fontSize); d.remove(); return v; });
      console.log(`${w}px: claim ${px}px, ramp 6xl ${six}px`);
      if (px > 64) fail(`claim ${px}px at ${w}, brief says about 58`);
      if (Math.abs(px - six) > 0.5) fail('claim is off the type ramp');
    }
    console.log('LANDING CLAIM OK');
  } else if (gate === 'landing-close') {
    for (const w of [320, 390, 1280]) {
      const pg = await page('starters/landing.html', w, 844);
      const r = await pg.evaluate(() => [...document.querySelectorAll('#contact .vc-button')].map((a) => { const s = getComputedStyle(a); const box = a.getBoundingClientRect(); return { left: Math.round(box.left), top: Math.round(box.top), edge: s.borderTopStyle !== 'none' && s.borderTopColor !== 'rgba(0, 0, 0, 0)' || s.backgroundColor !== 'rgba(0, 0, 0, 0)' }; }));
      if (r.length < 3) fail('close actions not found');
      if (r.some((x) => !x.edge)) fail(`a close action has no visible edge at ${w}px`);
      const rows = new Map(); for (const x of r) { if (!rows.has(x.top)) rows.set(x.top, x.left); }
      const starts = [...rows.values()];
      if (new Set(starts).size > 1) fail(`rows of close actions start at ${starts.join(', ')} at ${w}px`);
      console.log(`${w}px: ${rows.size} row(s), all start at ${starts[0]}`);
    }
    console.log('LANDING CLOSE OK');
  } else if (gate === 'app-flags') {
    for (const [w, h] of [[1280, 720], [1440, 900], [1200, 800]]) {
      const pg = await page('starters/app.html', w, h); await pg.keyboard.press('Escape');
      const r = await pg.evaluate(() => {
        const out = { wrapped: [], scroll: 0 };
        for (const th of document.querySelectorAll('.flags tbody th')) {
          const t = th.firstChild; const rg = document.createRange(); rg.selectNodeContents(t);
          const tops = new Set([...rg.getClientRects()].map((x) => Math.round(x.top)));
          if (th.offsetParent && tops.size > 1) out.wrapped.push(t.textContent);
        }
        for (const wrap of document.querySelectorAll('.flags .vc-table-wrap, .flags .vc-table')) out.scroll = Math.max(out.scroll, wrap.scrollWidth - wrap.clientWidth);
        out.page = document.documentElement.scrollWidth - innerWidth;
        return out;
      });
      if (r.wrapped.length) fail(`invoice names wrap at ${w}px: ${r.wrapped.join('; ')}`);
      if (r.scroll > 1 || r.page > 0) fail(`the flags table overflows at ${w}px (${r.scroll}px, page ${r.page}px)`);
      console.log(`${w}x${h}: no invoice name wraps, no overflow`);
    }
    console.log('APP FLAGS OK');
  } else if (gate === 'bars-axis') {
    let axes = 0;
    for (const p of ['starters/app.html', 'starters/dashboard.html', 'components/exhibits.html', 'starters/report.html'].filter((f) => fs.existsSync(f)))
      for (const w of [1024, 1200, 1280, 1440, 390, 320]) {
        const pg = await page(p, w, 800); await pg.keyboard.press('Escape');
        const r = await pg.evaluate(() => [...document.querySelectorAll('.vc-bars__axis')].filter((a) => a.offsetParent).map((a) => {
          const shown = [...a.children].filter((c) => getComputedStyle(c).visibility !== 'hidden').map((c) => c.getBoundingClientRect());
          let overlap = 0; for (let i = 1; i < shown.length; i++) overlap = Math.max(overlap, shown[i - 1].right + 4 - shown[i].left);
          return { overlap, shown: shown.length };
        }));
        for (const x of r) { axes++; if (x.overlap > 0) fail(`${p} at ${w}px: tick numbers overlap by ${x.overlap.toFixed(1)}px`); if (x.shown < 2) fail(`${p} at ${w}px: fewer than two tick numbers`); }
        await pg.context().close();
      }
    if (axes < 10) fail(`only ${axes} axes measured`);
    console.log(`BARS AXIS OK: ${axes} axes, no tick numbers closer than 4 px`);
  } else if (gate === 'axe') {
    const axe = fs.readFileSync(process.env.AXE_PATH || '/tmp/review/node_modules/axe-core/axe.min.js', 'utf8');
    const files = process.argv.slice(3);
    if (!files.length) fail('no pages given');
    let total = 0, runs = 0;
    for (const p of files) for (const scheme of ['light', 'dark']) for (const [w, h] of [[1280, 800], [390, 844]]) {
      const pg = await page(p, w, h, scheme); await pg.keyboard.press('Escape'); await pg.waitForTimeout(150);
      await pg.addScriptTag({ content: axe });
      const v = await pg.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => x.id + ' ' + x.nodes.map((n) => n.target.join(' ')).slice(0, 2).join(' | ')));
      runs++; total += v.length; for (const x of v) console.log(`${p} ${scheme} ${w}: ${x}`);
      await pg.context().close();
    }
    if (runs < files.length * 4) fail('not every page ran');
    if (total) fail(`${total} axe violation(s)`);
    console.log(`AXE OK: ${files.length} pages x 4 renders, 0 violations`);
  } else fail('unknown gate');
} finally { await b.close(); }
