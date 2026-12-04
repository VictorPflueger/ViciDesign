// Small file helpers shared by the check scripts.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url));

const SKIP = /^(\.git|node_modules|\.unlazy)$/;
// Working records at the repository root, not site pages: the rework plan and its specimens, the archived
// plans, and the design tools' own folders. A walk that starts inside one of them still lists it.
const ROOT_SKIP = /^(rework|history|\.impeccable|\.hallmark)$/;

/** All files under dir (relative to ROOT, POSIX separators) that match the filter. */
export function listFiles(dir = '', filter = () => true) {
  const out = [];
  const walk = (rel) => {
    for (const entry of readdirSync(join(ROOT, rel))) {
      if (SKIP.test(entry) || (rel === '' && ROOT_SKIP.test(entry))) continue;
      const r = rel ? `${rel}/${entry}` : entry;
      const abs = join(ROOT, r);
      if (statSync(abs).isDirectory()) walk(r);
      else if (filter(r)) out.push(r.split(sep).join('/'));
    }
  };
  walk(dir);
  return out.sort();
}

export const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

// integrations/ holds exports for other tools; the vici plugin's references there keep copies of the starters for a
// page to copy, which link into a vici/ folder of their own, so they are not pages of this site.
const builtHtml = () => listFiles('', (r) => r.endsWith('.html') && !r.startsWith('src/') && !r.startsWith('dist/') && !r.startsWith('assets/') && !r.startsWith('integrations/'));
/** A redirect page: the build writes one at the address of a page that moved, and it refreshes at once. */
const isRedirect = (rel) => /<meta http-equiv="refresh"/i.test(read(rel));

/** Generated documentation pages and starters. Redirect pages are not among them: a browser leaves one the
 *  moment it loads, so the checks that render pages would measure its successor; check-docs checks them. */
export function sitePages() {
  return builtHtml().filter((r) => !isRedirect(r));
}

/** The redirect pages the build writes at moved addresses (src/docs/redirects.json). */
export function redirectPages() {
  return builtHtml().filter(isRedirect);
}

export function rel(abs) {
  return relative(ROOT, abs).split(sep).join('/');
}
