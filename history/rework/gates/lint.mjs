#!/usr/bin/env node
// G0: the ledger states outcomes that can fail. Finds the unlazy skill's gate-lint.mjs (the folder in
// UNLAZY_DIR, or the skill folders Claude syncs under ~/.claude) and runs it on the ledger named in the
// arguments; gate-lint prints LINT OK itself, and its exit status passes through.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { ROOT, run, fail } from './lib.mjs';

const ledger = process.argv[2];
if (!ledger) fail('usage: node lint.mjs <ledger>');

function findLinter() {
  if (process.env.UNLAZY_DIR) return join(process.env.UNLAZY_DIR, 'scripts/gate-lint.mjs');
  const roots = [join(homedir(), '.claude/skills'), join(homedir(), '.claude/plugins')];
  const queue = roots.filter(existsSync).map((r) => [r, 0]);
  while (queue.length) {
    const [dir, depth] = queue.shift();
    const candidate = join(dir, 'scripts/gate-lint.mjs');
    if (dir.endsWith('unlazy') && existsSync(candidate)) return candidate;
    if (depth >= 6) continue;
    let entries = [];
    try { entries = readdirSync(dir); } catch { continue; }
    for (const e of entries) {
      const p = join(dir, e);
      try { if (statSync(p).isDirectory() && !e.startsWith('.git') && e !== 'node_modules') queue.push([p, depth + 1]); } catch { /* skip */ }
    }
  }
  return null;
}

const linter = findLinter();
if (!linter || !existsSync(linter)) fail('the unlazy skill (scripts/gate-lint.mjs) was not found; set UNLAZY_DIR');
const r = run(process.execPath, [linter, ledger], ROOT);
process.stdout.write(r.out);
process.exit(r.status ?? 2);
