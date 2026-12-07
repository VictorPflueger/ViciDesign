#!/usr/bin/env node
// The craft floor that Hallmark's audit of the landing starter found in the stylesheet (Task 19), held for every
// file in src/css. Each rule names the audit's gate:
//   10a  a transition moves only what DESIGN.md's Paint Only Rule names: colour, background, a border's colour,
//        an outline's or a text decoration's colour, fill, stroke, opacity, visibility, shadow, transform, translate,
//        scale and rotate, and the discrete display, overlay and content-visibility of an entry or exit; never a
//        size, an offset, a padding, a margin, a gap, a type size or `all`, which make the browser lay the page out
//        again on every frame;
//   34   no 100vw: on a desk the scrollbar is part of the viewport's width, so a box that wide makes the page
//        scroll sideways (a fixed or top-layer box takes 100 % of the viewport instead);
//   67   no capitals set by the stylesheet and no tracking past 0.03em: labels, captions and table heads are the
//        text face a step smaller, in sentence case (an avatar's initials are capitals by nature);
//   7a, 48  no colour written out: every colour comes from a token (src/tokens), white included;
//   39a  a disabled control that fades also says no to the pointer: cursor: not-allowed on the rule, on its
//        host for a pseudo-element, or no pointer at all (pointer-events: none);
//   17   a tooltip shown on focus doesn't wait as hover does: a rule that shows on both sets no delay;
//   25   running text is set to 75 characters at most (a source line under an exhibit is one line of small type).
// A self-test first proves the scanner catches planted violations and passes clean rules.
import { join } from 'node:path';
import { listFiles, read } from './lib/files.mjs';
import { cssRules, splitTop } from './lib/shape.mjs';

// What a transition may move (the Paint Only Rule), and the words of a transition that name no property.
const PAINT_PROPS = /^(?:none|initial|inherit|unset|revert(?:-layer)?|color|background(?:-color)?|border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?-color|outline-color|text-decoration-color|fill|stroke|opacity|visibility|box-shadow|transform|translate|scale|rotate|display|overlay|content-visibility)$/;
const NOT_PROPERTY = /^(?:-?[\d.]+m?s|ease(?:-in|-out|-in-out)?|linear|step-start|step-end|allow-discrete|normal|(?:cubic-bezier|steps|linear|var)\(.*\))$/i;
const TRACKED_ALLOWED = ['.vc-avatar'];             // initials: two capitals, never a label
const MEASURE_ALLOWED = ['.vc-exhibit__source'];   // one line of small type under an exhibit
const MEASURE_MAX = 75;
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/;
const DISABLED = /:disabled\b|\[disabled\]|\[aria-disabled=['"]?true['"]?\]/;

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' ')); // keeps line numbers
const selectors = (selector) => splitTop(selector, ',');
const value = (rule, prop) => rule.declarations.filter(([p]) => p === prop).map(([, v]) => v).pop();
const allowed = (rule, list) => selectors(rule.selector).every((s) => list.some((a) => s.includes(a)));

export function craftProblems(css, file = 'stylesheet') {
  const problems = [];
  const text = stripComments(css);
  const rules = cssRules(css);
  // 10a: transitions on layout
  for (const rule of rules) {
    for (const [prop, val] of rule.declarations) {
      if (prop !== 'transition' && prop !== 'transition-property') continue;
      for (const part of splitTop(val)) {
        const name = splitTop(part.trim(), ' ').find((word) => word && !NOT_PROPERTY.test(word))?.toLowerCase();
        if (name && !PAINT_PROPS.test(name)) problems.push(`${file}: ${rule.selector} transitions ${name}: only paint and transform move, never what lays the page out (10a)`);
      }
    }
  }
  // 34: 100vw
  for (const line of text.split('\n')) if (/(?:^|[^\w.-])100vw\b/.test(line)) problems.push(`${file}: 100vw is wider than the page where a scrollbar shows: "${line.trim()}" (34)`);
  // 67: capitals and tracking
  for (const rule of rules) {
    if (allowed(rule, TRACKED_ALLOWED)) continue;
    for (const [prop, val] of rule.declarations) {
      const v = val.toLowerCase();
      if (prop === 'text-transform' && /\buppercase\b/.test(v)) problems.push(`${file}: ${rule.selector} sets its text in capitals (67)`);
      if ((prop === 'font-variant' || prop === 'font-variant-caps') && /small-caps/.test(v)) problems.push(`${file}: ${rule.selector} sets small capitals (67)`);
      if (prop === 'letter-spacing') {
        if (/var\(--vc-tracking-caps\b/.test(v)) problems.push(`${file}: ${rule.selector} tracks its letters for capitals (67)`);
        const em = v.match(/^([\d.]+)em$/);
        if (em && Number(em[1]) > 0.03) problems.push(`${file}: ${rule.selector} tracks its letters ${em[1]}em apart (67)`);
      }
    }
  }
  // 7a, 48: colours written out
  text.split('\n').forEach((line, i) => {
    const m = line.match(COLOUR);
    if (m) problems.push(`${file}:${i + 1}: a colour written out, "${line.trim()}", where a token belongs (7a, 48)`);
  });
  // 39a: a faded disabled control that still invites the pointer
  const notAllowed = rules.filter((r) => /^not-allowed$/.test(value(r, 'cursor') ?? '')).flatMap((r) => selectors(r.selector));
  for (const rule of rules) {
    if (!DISABLED.test(rule.selector)) continue;
    const opacity = Number.parseFloat(value(rule, 'opacity') ?? '1');
    if (!(opacity < 1)) continue;
    if (/^not-allowed$/.test(value(rule, 'cursor') ?? '') || /^none$/.test(value(rule, 'pointer-events') ?? '')) continue;
    const bare = selectors(rule.selector).filter((s) => !/::?(?:before|after)\s*$/.test(s) || !notAllowed.includes(s.replace(/::?(?:before|after)\s*$/, '')));
    if (bare.length) problems.push(`${file}: ${bare.join(', ')} fades a disabled control without cursor: not-allowed (39a)`);
  }
  // 17: focus waiting for the hover delay
  for (const rule of rules) {
    const list = selectors(rule.selector);
    const positive = list.map((s) => s.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, ''));   // :not(:focus-within) asks for no focus
    if (!positive.some((s) => /:hover\b/.test(s)) || !positive.some((s) => /:focus(?:-within|-visible)?\b/.test(s))) continue;
    const delay = value(rule, 'transition-delay');
    if (delay && splitTop(delay).some((d) => !/^0(?:\.0+)?m?s$/.test(d.trim()))) problems.push(`${file}: ${rule.selector} shows on focus after the hover's delay (${delay}) (17)`);
  }
  // 25: the measure
  for (const rule of rules) {
    if (allowed(rule, MEASURE_ALLOWED)) continue;
    const mw = value(rule, 'max-width') ?? '';
    for (const m of mw.matchAll(/(\d+(?:\.\d+)?)ch\b/g)) if (Number(m[1]) > MEASURE_MAX) problems.push(`${file}: ${rule.selector} sets a measure of ${m[1]}ch, past ${MEASURE_MAX} (25)`);
  }
  return problems;
}

// ------------------------------------------------------------------ self-test
const planted = [
  ['.a { transition: width 200ms ease; }', /transitions width/],
  ['.a { transition: opacity 200ms, height 200ms; }', /transitions height/],
  ['.a { transition: all 0.2s; }', /transitions all/],
  ['.a { transition-property: top; }', /transitions top/],
  ['.a::details-content { transition: block-size 300ms, content-visibility 300ms allow-discrete; }', /transitions block-size/],
  ['.a { transition: max-inline-size 200ms; }', /transitions max-inline-size/],
  // Task 22, EGM round 4 (design-4-12): only what the Paint Only Rule names may move, so a padding, a margin, a gap, a
  // type size or a border's width fails as width does.
  ['.a { transition: padding 200ms; }', /transitions padding/],
  ['.a { transition: opacity 150ms, margin-inline-start 200ms; }', /transitions margin-inline-start/],
  ['.a { transition-property: gap; }', /transitions gap/],
  ['.a { transition: font-size 200ms; }', /transitions font-size/],
  ['.a { transition: border-width 150ms; }', /transitions border-width/],
  ['.a { width: calc(100vw - 2rem); }', /100vw/],
  ['.a { text-transform: uppercase; }', /capitals/],
  ['.a { font-variant-caps: all-small-caps; }', /small capitals/],
  ['.a { letter-spacing: var(--vc-tracking-caps); }', /tracks its letters for capitals/],
  ['.a { letter-spacing: 0.08em; }', /0\.08em apart/],
  ['.a { color: #fff; }', /colour written out/],
  ['@page { @top-center { color: #5c1230; } }', /colour written out/],
  ['.a { border-color: rgb(9 1 3 / 0.5); }', /colour written out/],
  ['.a input:disabled + span { opacity: 0.45; }', /without cursor: not-allowed/],
  ['.a:has(input:disabled)::after { opacity: 0.6; }', /without cursor: not-allowed/],
  ['.t:hover > .tip, .t:focus-within > .tip { opacity: 1; transition-delay: 120ms; }', /after the hover's delay/],
  ['.a p { max-width: 84ch; }', /84ch, past 75/],
];
const clean = [
  '.a { transition: opacity 200ms, translate 200ms, background-color 150ms; }',
  '.a { transition: transform var(--vc-duration-base) var(--vc-ease-enter); }',
  '.a { transition: none; }',
  '.a { transition: color 150ms, text-decoration-color 150ms, box-shadow 200ms, visibility 0s, scale 200ms, rotate 200ms; }',
  '.a { transition: opacity 200ms, display 200ms allow-discrete, overlay 200ms allow-discrete; }',
  '.a { width: 100%; height: 100dvh; }',
  '.vc-avatar { text-transform: uppercase; letter-spacing: 0.02em; }',
  '.a { letter-spacing: var(--vc-tracking-heading); }',
  '.a { color: var(--vc-neutral-0); background: Canvas; border-color: CanvasText; }',
  '.a input:disabled + span { opacity: 0.45; cursor: not-allowed; }',
  '.s:has(input:disabled) { cursor: not-allowed; } .s:has(input:disabled)::after { opacity: 0.6; }',
  '.m:disabled { opacity: 0.45; pointer-events: none; }',
  '.f > input:disabled { background-color: GrayText; opacity: 1; }',
  '.t:hover > .tip { transition-delay: 120ms; } .t:focus-within > .tip { transition-delay: 0s; }',
  '.t:hover > .tip, .t:focus-within > .tip { transition-delay: 0s; } .t:hover:not(:focus-within) > .tip { transition-delay: 120ms, 120ms, 0s; }',
  '.a p { max-width: 75ch; } .vc-exhibit__source { max-width: 90ch; }',
];
const selfTest = [];
for (const [css, re] of planted) if (!craftProblems(css).some((p) => re.test(p))) selfTest.push(`self-test: missed ${re} in ${css}`);
for (const css of clean) { const p = craftProblems(css); if (p.length) selfTest.push(`self-test: flagged a clean rule: ${p[0]}`); }
if (selfTest.length) { for (const p of selfTest) console.error(p); process.exit(1); }

// ------------------------------------------------------------------ the stylesheet
const files = listFiles('src/css', (r) => r.endsWith('.css'));
const problems = files.flatMap((f) => craftProblems(read(f), f));
if (problems.length) {
  for (const p of problems) console.error(p);
  console.error(`\n${problems.length} craft problem(s) in ${files.length} stylesheets.`);
  process.exit(1);
}
console.log(`Self-test: ${planted.length} planted violations caught, ${clean.length} clean rules passed.`);
console.log(`${files.length} stylesheets in src/css: transitions move paint and transform only, no 100vw, no capitals or tracking set by the stylesheet (an avatar's initials aside), no colour written out, a faded disabled control turns the pointer away, a tooltip shows on focus at once, and running text keeps to ${MEASURE_MAX} characters.`);
console.log('CRAFT OK');
