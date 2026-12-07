// Extracts every docs demo from the BUILT pages of the repository given as argv[2] (read-only), with the
// section it belongs to, its layout options and its rendered preview markup; writes demos.json here.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { loadPlaywright } from './lib/playwright.mjs';
const { chromium } = loadPlaywright();
const repo = process.argv[2];
const pages = process.argv.slice(3);
const browser = await chromium.launch();
const out = {};
for (const rel of pages) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(pathToFileURL(join(repo, rel)).href + '?guide=0', { waitUntil: 'load' });
  out[rel] = await page.evaluate(() => {
    const main = document.querySelector('main') || document.body;
    const inDemo = (e) => !!e.closest('.doc-demo');
    const heads = [...main.querySelectorAll('h1, h2, h3')].filter((h) => !inDemo(h)).map((h) => ({ level: Number(h.tagName[1]), id: h.id, text: h.textContent.replace(/\s+/g, ' ').trim() }));
    const lede = main.querySelector('.doc-hero .vc-lead')?.textContent.replace(/\s+/g, ' ').trim() || '';
    const demos = [];
    for (const d of main.querySelectorAll('.doc-demo')) {
      let h2 = null, h3 = null;
      // the nearest preceding headings outside demos
      const all = [...main.querySelectorAll('h2, h3')].filter((h) => !inDemo(h));
      for (const h of all) {
        if (h.compareDocumentPosition(d) & Node.DOCUMENT_POSITION_FOLLOWING) {
          if (h.tagName === 'H2') { h2 = h; h3 = null; } else h3 = h;
        }
      }
      const previews = [...d.querySelectorAll(':scope .doc-demo__preview')];
      // static variants: overlays drawn open, as a script or the browser would show them
      const variant = (fn) => { if (!previews[0]) return ''; const c = previews[0].cloneNode(true); fn(c); return c.innerHTML; };
      const dialogOpen = variant((c) => { for (const x of c.querySelectorAll('dialog')) { x.setAttribute('open', ''); x.classList.add('ds-static'); } });
      const popoverOpen = variant((c) => { for (const x of c.querySelectorAll('[popover]')) { x.removeAttribute('popover'); x.classList.add('ds-static'); } });
      const tooltipShown = variant((c) => { for (const x of c.querySelectorAll('.vc-tooltip')) { x.removeAttribute('popover'); x.classList.add('ds-shown'); } });
      demos.push({ dialogOpen, popoverOpen, tooltipShown,
        h2: h2 ? { id: h2.id, text: h2.textContent.replace(/\s+/g, ' ').trim() } : null,
        h3: h3 ? { id: h3.id, text: h3.textContent.replace(/\s+/g, ' ').trim() } : null,
        options: [...d.classList].filter((c) => c.startsWith('doc-demo--')).map((c) => c.slice(10)),
        split: !!d.querySelector('.doc-demo__split'),
        html: previews[0] ? previews[0].innerHTML : '',
        previewTheme: previews[0]?.getAttribute('data-theme') || null,
      });
    }
    return { title: document.querySelector('h1')?.textContent.trim(), lede, heads, demos };
  });
  await page.close();
}
await browser.close();
writeFileSync('demos.json', JSON.stringify(out, null, 1));
for (const [p, v] of Object.entries(out)) console.log(p, v.demos.length, 'demos', v.heads.filter((h) => h.level === 2).length, 'h2');
