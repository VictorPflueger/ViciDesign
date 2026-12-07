#!/usr/bin/env node
// Checks history/logo/AUDIT.md: ten scored dimensions (1–5) and every finding fixed, kept with a reason, or handed off.
import { readFileSync } from 'node:fs';
const md = readFileSync(new URL('./AUDIT.md', import.meta.url), 'utf8');
const fail = (m) => { console.error('✗ ' + m); process.exitCode = 1; };
const DIMS = ['Idea', 'Simplicity', 'Distinction', 'Memorability', 'Relevance / tone', 'Craft', 'Versatility', 'Longevity', 'Colour', 'Typography'];
let total = 0;
for (const d of DIMS) {
  const m = md.match(new RegExp(`^\\| ${d.replace('/', '\\/')} \\| ([1-5]) \\| .{20,}\\|$`, 'm'));
  if (!m) fail(`dimension "${d}" has no score with evidence`); else total += Number(m[1]);
}
const stated = md.match(/Total (\d+) \/ 50/);
if (!stated || Number(stated[1]) !== total) fail(`stated total ${stated?.[1]} does not match the scores (${total})`);
const findings = [...md.matchAll(/^\| (F\d+) \| (.+) \| (.+) \| (.+) \|$/gm)];
if (findings.length < 5) fail(`only ${findings.length} findings`);
for (const [, id, , , status] of findings) if (!/^(Fixed|Kept|Handed to Victor)\b/.test(status)) fail(`${id} has no outcome: ${status}`);
if (!process.exitCode) console.log(`10 dimensions scored (${total}/50), ${findings.length} findings each fixed, kept with a reason or handed off.\nAUDIT COMPLETE`);
