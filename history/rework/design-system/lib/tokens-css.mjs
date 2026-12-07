// Parses Vici's dist/vici-tokens.css into its blocks: the primitives on :root, the light theme on
// ":root, [data-theme='light']" and the dark theme on "[data-theme='dark'], …". Values are kept as written.
import { readFileSync } from 'node:fs';

/** The declarations of the first block whose selector list starts with `startsWith`, as [name, value] pairs. */
export function block(css, startsWith) {
  const i = css.indexOf(startsWith);
  if (i < 0) throw new Error(`no block starting with ${startsWith}`);
  const open = css.indexOf('{', i);
  let depth = 0, j = open;
  for (; j < css.length; j++) {
    if (css[j] === '{') depth++;
    else if (css[j] === '}') { depth--; if (depth === 0) break; }
  }
  const body = css.slice(open + 1, j).replace(/\/\*[\s\S]*?\*\//g, '');
  return [...body.matchAll(/(--vc-[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]);
}

export function parseTokens(path) {
  const css = readFileSync(path, 'utf8');
  return {
    root: block(css, ':root {'),
    light: block(css, ":root,\n  [data-theme='light'] {"),
    dark: block(css, "[data-theme='dark'],\n  .vc-footer--brand,"),
  };
}
