#!/usr/bin/env node
// G22: no generated file was edited by hand. Exports the committed tree (HEAD) into a temporary folder,
// with nothing from the working tree, and runs `node scripts/build.mjs --check` there: every generated
// file must match what its sources build. Uncommitted changes are reported, since they aren't covered.
import { spawnSync, execFileSync } from 'node:child_process';
import { ROOT, git, run, fail, tmpDir } from './lib.mjs';

const dir = tmpDir('vici-fresh');
const tar = execFileSync('git', ['archive', '--format=tar', 'HEAD'], { cwd: ROOT, maxBuffer: 512 * 1024 * 1024 });
const x = spawnSync('tar', ['-x', '-C', dir], { input: tar });
if (x.status !== 0) fail(`could not unpack HEAD: ${x.stderr}`);
const r = run(process.execPath, ['scripts/build.mjs', '--check'], dir);
if (r.status !== 0 || !r.out.includes('BUILD UP TO DATE')) fail('the committed tree does not rebuild to its own generated files', r.out.trim().split('\n').slice(-20).join('\n'));
const head = git(['rev-parse', '--short', 'HEAD']);
const dirty = git(['status', '--porcelain']).split('\n').filter(Boolean).length;
console.log(r.out.trim().split('\n').filter((l) => /match their sources/.test(l)).join('\n'));
console.log(`Fresh export of HEAD (${head}) rebuilds to its committed generated files.${dirty ? ` ${dirty} uncommitted path(s) are not covered until committed.` : ''}`);
console.log('FRESH BUILD MATCHES');
