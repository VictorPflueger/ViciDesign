#!/usr/bin/env node
// Render oracles in Chromium, measured on the built pages from disk. They read words, links, landmarks
// and computed styles rather than Vici's class names, so they stay valid when classes are renamed.
//   vertex       (G5)  Vertex keeps its goal node: wherever the themed inline copy appears its goal ring
//                      renders #c77d74 in light and dark, and every docs page and the landing starter show
//                      Vertex in their header (the themed copy, or an unchanged file from assets/logo/vertex/)
//   byline       (G8)  every page and starter carries a visible byline: "Built by" (or "Erstellt von"),
//                      Victor's name, the LinkedIn and website links from profile.json with rel="author";
//                      never inside a dialog; in the footer, at the end of a sidebar, after the main content,
//                      or in a strip under the header of a page that doesn't scroll; and the Streamlit helper's
//                      HTML carries the same parts
//   third-party  (G13) no page or starter requests anything but local files, and a vendored copy of dist/
//                      and assets/ renders offline with every @font-face family loaded
//   trunk        (G27) the trunk test on one page of each type: at 1280 px site, page name, sections, local
//                      options, you-are-here and search without interaction; at 375 px site, page name and
//                      location without interaction, sections and search at most one tap away
import { cpSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, read, exists, fail, finish, playwright, sitePages, fileUrl, profile, tmpDir, run } from './lib.mjs';

const mode = process.argv[2];
const { chromium } = playwright();
const browser = await chromium.launch();
const problems = [];
const lines = [];
const PROTOTYPE_STARTERS = ['starters/app.html', 'starters/dashboard.html', 'starters/blank.html'];

async function open(url, { width = 1280, height = 800, scheme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const requests = [];
  const failed = [];
  page.on('request', (r) => requests.push(r.url()));
  page.on('requestfailed', (r) => failed.push(`${r.url()} (${r.failure()?.errorText})`));
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(150);
  return { page, context, requests, failed };
}

try {
  if (mode === 'vertex') {
    // The goal ring's geometry comes from Victor's unchanged colour file, where it is the path filled #c77d74.
    const goalD = read('assets/logo/vertex/color.svg').match(/<path d="([^"]+)"[^>]*fill="#c77d74"/i)?.[1];
    if (!goalD) fail('could not find the goal ring (fill #c77d74) in assets/logo/vertex/color.svg');
    const pages = await sitePages();
    let themed = 0;
    for (const rel of pages) {
      for (const scheme of ['light', 'dark']) {
        const { page, context } = await open(fileUrl(rel), { scheme });
        const r = await page.evaluate(({ goalD, scheme }) => {
          if (scheme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
          const paths = [...document.querySelectorAll('path')].filter((p) => p.getAttribute('d') === goalD);
          const banner = (e) => e.closest('header, [role=banner]') && !e.closest('dialog');
          return {
            fills: paths.map((p) => getComputedStyle(p).fill),
            inHeader: paths.some(banner),
            files: [...document.querySelectorAll('img')].filter((i) => banner(i) && /assets\/logo\/vertex\//.test(i.getAttribute('src') || '')).length,
          };
        }, { goalD, scheme });
        await context.close();
        themed += r.fills.length;
        for (const f of r.fills) if (f !== 'rgb(199, 125, 116)') problems.push(`${rel} (${scheme}): Vertex's goal node renders ${f}, not #c77d74`);
        if (!PROTOTYPE_STARTERS.includes(rel) && !r.inHeader && !r.files) problems.push(`${rel} (${scheme}): no Vertex in the header`);
      }
    }
    finish(problems, [`${pages.length} pages and starters in light and dark: ${themed} themed Vertex goal nodes render #c77d74; every docs page and the landing starter show Vertex in the header.`], 'VERTEX GOAL NODE OK');
  } else if (mode === 'byline') {
    const p = profile();
    const pages = await sitePages();
    const probe = ({ p, strict }) => {
      const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
      const visible = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
      const rel = (a) => (a.getAttribute('rel') || '').split(/\s+/);
      const links = [...document.querySelectorAll('a[href]')];
      const li = links.filter((a) => a.getAttribute('href') === p.linkedin && rel(a).includes('author'));
      const web = links.filter((a) => a.getAttribute('href') === p.website && rel(a).includes('author'));
      const found = [];
      for (const a of li) for (const b of web) {
        let c = a.parentElement;
        while (c && !c.contains(b)) c = c.parentElement;
        if (!c) continue;
        const text = norm(c.textContent);
        if (!/Built by|Erstellt von/.test(text) || !text.includes(p.name)) continue;
        const why = [];
        if (!visible(a) || !visible(b)) why.push('a link is not visible');
        if (!(b.getAttribute('aria-label') || b.getAttribute('aria-labelledby') || norm(b.textContent))) why.push('the website link has no accessible name');
        if (strict) {
          if (c.closest('dialog')) why.push('inside a dialog');
          const after = (box) => [...box.querySelectorAll('*')].filter((e) => (c.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) && !c.contains(e) && e.getClientRects().length && norm(e.textContent));
          const footer = c.closest('footer, [role=contentinfo]');
          const side = c.closest('aside, [role=complementary], nav');
          const main = document.querySelector('main, [role=main]');
          const header = document.querySelector('header, [role=banner]');
          const scrolls = document.scrollingElement.scrollHeight > innerHeight + 2;
          const placed = footer
            || (side && !after(side).length)
            || (main && !main.contains(c) && (main.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING))
            || (!scrolls && header && header.nextElementSibling && header.nextElementSibling.contains(c));
          if (!placed) why.push('not at the end of the page, the end of a sidebar or in a strip under the header of a page that does not scroll');
        }
        found.push(why);
      }
      if (!found.length) return ['no byline with "Built by", the name and both links with rel="author"'];
      return found.some((w) => !w.length) ? [] : found.map((w) => w.join(', '));
    };
    for (const rel of pages) {
      const { page, context } = await open(fileUrl(rel));
      const why = await page.evaluate(probe, { p, strict: true });
      await context.close();
      if (why.length) problems.push(`${rel}: ${why.join('; ')}`);
    }
    // The Streamlit helper, rendered from its own Python.
    const py = run('python3', ['-c', 'import sys; sys.path.insert(0, "integrations/streamlit"); from vici_byline import vici_byline; print(vici_byline()); print("<hr>"); print(vici_byline(dark=True))'], ROOT);
    if (py.status !== 0) problems.push(`integrations/streamlit/vici_byline.py did not run: ${py.out.trim().split('\n').pop()}`);
    else {
      const context = await browser.newContext();
      const page = await context.newPage();
      for (const html of py.out.split('<hr>')) {
        await page.setContent(`<!doctype html><meta charset="utf-8"><body>${html}</body>`);
        const why = await page.evaluate(probe, { p, strict: false });
        if (why.length) problems.push(`Streamlit helper: ${why.join('; ')}`);
      }
      await context.close();
    }
    finish(problems, [`${pages.length} pages and starters and both Streamlit variants carry a visible, complete byline in an allowed place.`], 'BYLINE PRESENT EVERYWHERE');
  } else if (mode === 'third-party') {
    const pages = await sitePages();
    const local = (u) => /^(file|data|blob|about):/.test(u);
    let count = 0;
    for (const rel of pages) {
      for (const scheme of ['light', 'dark']) {
        const { page, context, requests, failed } = await open(fileUrl(rel), { scheme });
        await page.waitForTimeout(100);
        await context.close();
        count += requests.length;
        for (const u of requests) if (!local(u)) problems.push(`${rel} (${scheme}) requests ${u}`);
        for (const f of failed) problems.push(`${rel} (${scheme}): failed request ${f}`);
      }
    }
    // Nothing in the shipped files points at a remote host either.
    for (const f of ['dist/vici.css', 'dist/vici.min.css', 'dist/vici.js'].filter((x) => exists(x))) {
      const s = read(f);
      for (const m of s.matchAll(/(?:@import\s+(?:url\()?|url\(\s*)["']?(https?:)?\/\//g)) problems.push(`${f} refers to a remote address: ${s.slice(m.index, m.index + 80)}`);
    }
    // A vendored copy works offline: dist/ and assets/ copied side by side into vici/.
    const dir = tmpDir('vici-vendored');
    cpSync(join(ROOT, 'dist'), join(dir, 'vici/dist'), { recursive: true });
    cpSync(join(ROOT, 'assets'), join(dir, 'vici/assets'), { recursive: true });
    const css = readFileSync(join(ROOT, 'dist/vici.css'), 'utf8');
    // One sample per family, drawn from its unicode-range when it has one (the mask font covers bullets only).
    const samples = new Map();
    for (const m of css.matchAll(/@font-face\s*{([^}]*)}/g)) {
      const fam = m[1].match(/font-family:\s*["']?([^;"']+)["']?/)?.[1]?.trim();
      const start = m[1].match(/unicode-range:\s*U\+([0-9a-fA-F]+)/)?.[1];
      if (fam && !samples.has(fam)) samples.set(fam, start ? String.fromCodePoint(parseInt(start, 16) === 0 ? 0x41 : parseInt(start, 16)) : 'A');
    }
    const families = [...samples.keys()];
    if (!families.length) problems.push('dist/vici.css declares no @font-face family');
    writeFileSync(join(dir, 'index.html'), `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Vendored</title><link rel="stylesheet" href="vici/dist/vici.min.css"><script src="vici/dist/vici.js" defer></script></head><body><main><h1>Vendored copy</h1><p>Offline.</p></main></body></html>`);
    const { page, context, requests, failed } = await open(pathToFileURL(join(dir, 'index.html')).href);
    const loaded = await page.evaluate(async (pairs) => {
      const out = {};
      for (const [f, text] of pairs) { try { out[f] = (await document.fonts.load(`16px "${f}"`, text)).length > 0; } catch { out[f] = false; } }
      return out;
    }, [...samples]);
    await context.close();
    for (const [f, ok] of Object.entries(loaded)) if (!ok) problems.push(`vendored copy: the font family "${f}" did not load`);
    for (const u of requests) if (!local(u)) problems.push(`vendored copy requests ${u}`);
    for (const f of failed) problems.push(`vendored copy: failed request ${f}`);
    finish(problems, [
      `${pages.length} pages and starters in light and dark made ${count} requests, all to local files.`,
      `A vendored copy of dist/ and assets/ renders offline with ${families.length} font famil${families.length === 1 ? 'y' : 'ies'} loaded: ${families.join(', ')}.`,
    ], 'NO THIRD-PARTY REQUESTS');
  } else if (mode === 'trunk') {
    const home = 'index.html';
    const homeUrl = fileUrl(home);
    // Page types: home, each section the header links to, an inner page of each section, and 404.
    const { page: hp, context: hc } = await open(homeUrl);
    const sections = await hp.evaluate(() => {
      const nav = document.querySelector('header nav, [role=banner] nav');
      return nav ? [...nav.querySelectorAll('a[href]')].map((a) => a.href).filter((h) => h.startsWith('file:')) : [];
    });
    await hc.close();
    if (sections.length < 2) problems.push(`${home}: the header links to ${sections.length} section(s)`);
    const targets = new Map([[homeUrl, 'home']]);
    for (const s of sections) {
      const clean = s.split('#')[0];
      if (targets.has(clean)) continue;
      targets.set(clean, 'section');
      const { page, context } = await open(clean);
      // An inner page: the first page in the same folder that the local navigation links to.
      const inner = await page.evaluate((self) => {
        const folder = self.slice(0, self.lastIndexOf('/') + 1);
        const navs = [...document.querySelectorAll('nav, aside')].filter((n) => !n.closest('header, [role=banner]'));
        const links = navs.flatMap((n) => [...n.querySelectorAll('a[href]')]).map((a) => a.href.split('#')[0]).filter((h) => h.startsWith(folder) && h !== self && !h.slice(folder.length).includes('/'));
        return links[0] || null;
      }, clean);
      await context.close();
      if (inner && !targets.has(inner)) targets.set(inner, 'inner');
    }
    if (exists('404.html')) targets.set(fileUrl('404.html'), '404');
    const sectionUrls = [...new Set(sections.map((u) => u.split('#')[0]))].filter((u) => u !== homeUrl);
    const check = async (url, kind) => {
      const name = url.replace(pathToFileURL(ROOT).href + '/', '');
      const wide = await open(url);
      const w = await wide.page.evaluate(({ homeUrl, kind }) => {
        const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const visible = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
        const banner = document.querySelector('header, [role=banner]');
        const homeHrefs = [homeUrl, homeUrl.replace(/index\.html$/, '')];
        const site = !!banner && [...banner.querySelectorAll('a[href]')].some((a) => homeHrefs.includes(a.href) && visible(a) && a.querySelector('svg, img'));
        const h1s = [...document.querySelectorAll('h1')].filter(visible);
        const title = norm(document.title);
        const pageName = h1s.length === 1 && (kind === 'home' ? title.length > 0 : title.includes(norm(h1s[0].textContent)));
        const bnav = banner && banner.querySelector('nav');
        const sectionsOk = !!bnav && [...bnav.querySelectorAll('a[href]')].filter(visible).length >= 3;
        const current = [...document.querySelectorAll('[aria-current]:not([aria-current=false])')].filter(visible);
        const here = kind === 'home' || current.length > 0;
        const local = kind === 'home'
          ? [...document.querySelectorAll('main a[href], main button')].filter(visible).length >= 2
          : [...document.querySelectorAll('nav, aside')].filter((n) => !n.closest('header, [role=banner]') && visible(n)).some((n) => [...n.querySelectorAll('a[href]')].filter(visible).length >= 2);
        const searchEls = [...document.querySelectorAll('input[type=search], [role=search], button, a[href]')].filter((e) => visible(e) && !e.closest('main, [role=main]') && (e.matches('input[type=search], [role=search]') || /search|suche/i.test(e.getAttribute('aria-label') || e.textContent)));
        const sectionName = current.map((e) => norm(e.textContent)).find((t) => bnav && [...bnav.querySelectorAll('[aria-current]')].some((x) => norm(x.textContent) === t)) || '';
        return { site, pageName, sections: sectionsOk, here, local, search: searchEls.length > 0, sectionName };
      }, { homeUrl, kind });
      await wide.context.close();
      for (const [k, ok] of Object.entries(w)) if (k !== 'sectionName' && !ok) problems.push(`${name} at 1280 px: ${k} fails`);
      const phone = await open(url, { width: 375, height: 812 });
      const n = await phone.page.evaluate(({ homeUrl, kind, sectionName }) => {
        const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
        const visible = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
        const banner = document.querySelector('header, [role=banner]');
        const homeHrefs = [homeUrl, homeUrl.replace(/index\.html$/, '')];
        const site = !!banner && [...banner.querySelectorAll('a[href]')].some((a) => homeHrefs.includes(a.href) && visible(a));
        const pageName = [...document.querySelectorAll('h1')].filter(visible).length === 1;
        const location = kind === 'home' || [...document.querySelectorAll('[aria-current]:not([aria-current=false])')].some(visible)
          || (!!sectionName && !!banner && [...banner.querySelectorAll('button, a')].some((b) => visible(b) && norm(b.textContent).includes(sectionName)));
        return { site, pageName, location };
      }, { homeUrl, kind, sectionName: w.sectionName });
      for (const [k, ok] of Object.entries(n)) if (!ok) problems.push(`${name} at 375 px: ${k} fails without interaction`);
      // One tap: open the header's menu button if sections or search are hidden, then look again.
      const reach = async () => phone.page.evaluate((sectionUrls) => {
        const visible = (e) => { if (!e) return false; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden'; };
        const shown = new Set([...document.querySelectorAll('a[href]')].filter((a) => visible(a) && !a.closest('main, [role=main]')).map((a) => a.href.split('#')[0]));
        const sections = sectionUrls.filter((u) => shown.has(u)).length >= Math.min(3, sectionUrls.length);
        const search = [...document.querySelectorAll('input[type=search], [role=search], button, a[href]')].some((e) => visible(e) && !e.closest('main, [role=main]') && (e.matches('input[type=search], [role=search]') || /search|suche/i.test(e.getAttribute('aria-label') || e.textContent)));
        return { sections, search };
      }, sectionUrls);
      let r = await reach();
      if (!r.sections || !r.search) {
        const menu = await phone.page.$('header button[aria-expanded]:visible, header button[aria-controls]:visible, header summary:visible, [role=banner] button[aria-expanded]:visible');
        if (menu) { await menu.click(); await phone.page.waitForTimeout(200); }
        const after = await reach();
        r = { sections: r.sections || after.sections, search: r.search || after.search };
      }
      await phone.context.close();
      if (!r.sections) problems.push(`${name} at 375 px: sections are more than one tap away`);
      if (!r.search) problems.push(`${name} at 375 px: search is more than one tap away`);
      lines.push(`${name} (${kind}) checked at 1280 and 375 px.`);
    };
    for (const [url, kind] of targets) await check(url, kind);
    finish(problems, lines, 'TRUNK OK ON EVERY PAGE TYPE');
  } else {
    fail('usage: node render.mjs vertex|byline|third-party|trunk');
  }
} finally {
  await browser.close();
}
