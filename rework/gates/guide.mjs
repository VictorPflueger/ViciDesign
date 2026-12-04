#!/usr/bin/env node
// G9: the app, dashboard and blank starters open with the How it works guide and keep its standard.
// Runs the repository's guide check (content: titles, chapters, presenting path, key figures) and its
// browser test for each starter (opens once per tab, focus, Escape, ?guide=0 and ?guide=present, full
// screen on a phone). Every run must exit 0.
import { ROOT, run, finish, exists } from './lib.mjs';

const STARTERS = ['starters/app.html', 'starters/dashboard.html', 'starters/blank.html'];
const problems = [];
const lines = [];
for (const s of STARTERS) if (!exists(s)) problems.push(`${s} is missing`);

const content = run(process.execPath, ['scripts/check-guide.mjs'], ROOT);
if (content.status !== 0) problems.push(`scripts/check-guide.mjs exited ${content.status}:\n${content.out.trim().split('\n').slice(-10).join('\n')}`);
else lines.push('scripts/check-guide.mjs passed: ' + (content.out.trim().split('\n').find((l) => /starters? open/.test(l)) || 'ok'));

for (const s of STARTERS) {
  const r = run(process.execPath, ['scripts/check-guide-render.mjs', '.', s], ROOT);
  if (r.status !== 0) problems.push(`check-guide-render ${s} exited ${r.status}:\n${r.out.trim().split('\n').slice(-10).join('\n')}`);
  else lines.push(`${s}: the guide's browser test passed.`);
}
finish(problems, lines, 'GUIDE STARTERS OK');
