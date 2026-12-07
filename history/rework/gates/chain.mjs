#!/usr/bin/env node
// G19 and G20: the repository's own check chains pass. Runs `npm run check` (mode "check") or
// `npm run check:render` (mode "render") from the root; each is a chain joined by &&, so exit 0 means
// every step passed. The marker is printed only on exit 0; on failure the chain's last lines are shown.
import { ROOT, run, fail } from './lib.mjs';

const MODES = { check: ['check', 'NPM RUN CHECK PASSED'], render: ['check:render', 'NPM RUN CHECK:RENDER PASSED'] };
const mode = MODES[process.argv[2]];
if (!mode) fail('usage: node chain.mjs check|render');

const pkg = JSON.parse((await import('node:fs')).readFileSync(`${ROOT}/package.json`, 'utf8'));
const chain = pkg.scripts?.[mode[0]];
if (!chain) fail(`package.json has no "${mode[0]}" script`);
const steps = chain.split('&&').map((s) => s.trim()).filter(Boolean);

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const r = run(npm, ['run', '--silent', mode[0]], ROOT);
if (r.status !== 0) fail(`npm run ${mode[0]} exited ${r.status}`, r.out.trim().split('\n').slice(-25).join('\n'));
console.log(`npm run ${mode[0]}: all ${steps.length} steps passed.`);
console.log(mode[1]);
