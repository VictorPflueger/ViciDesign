// Puts the uploaded assets' ids into the system: /_blob/<id> for every {{asset:…}} placeholder, and the index
// (project/design-system.json) with each group's records. Matches uploads to files by the source sha256.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const [repo, refLabel, by] = process.argv.slice(2);
const OUT = 'out/project';
const ids = new Map();
for (const f of readdirSync('uploads').filter((f) => /^ids-\d+\.txt$/.test(f))) for (const l of readFileSync(`uploads/${f}`, 'utf8').trim().split('\n')) {
  const [id, sha, size] = l.trim().split(/\s+/);
  if (!/^[0-9a-f]{32}$/.test(id) || !/^[0-9a-f]{64}$/.test(sha)) throw new Error(`bad line in ${f}: ${l}`);
  ids.set(sha, { id, size: Number(size) });
}
const uploads = JSON.parse(readFileSync('out/uploads.json', 'utf8'));
const keyOf = (name) => name.replace(/[^A-Za-z0-9_./-]/g, (c) => [...Buffer.from(c)].map((b) => `~${b.toString(16).padStart(2, '0')}`).join(''));
const TILE = { Logos: 'l', Monograms: 'm', Icons: 's', Portrait: 'm', Marks: 's' };
const groups = ['Logos', 'Monograms', 'Icons', 'Portrait', 'Marks'];
const assetGroups = Object.fromEntries(groups.map((g) => [g, { name: g, tile: TILE[g], order: [], files: {} }]));
const blobOf = new Map();
for (const u of uploads) {
  const sha = createHash('sha256').update(readFileSync(join(repo, u.from))).digest('hex');
  const hit = ids.get(sha);
  if (!hit) throw new Error(`no upload recorded for ${u.from} (${sha})`);
  assetGroups[u.group].order.push(u.name);
  assetGroups[u.group].files[keyOf(u.name)] = { name: u.name, blob: hit.id, size: hit.size, type: u.type };
  blobOf.set(`${u.group}/${u.name}`, hit.id);
}
if (blobOf.size !== uploads.length) throw new Error('an upload is missing');
// placeholders
const walk = (d) => readdirSync(d).flatMap((e) => (statSync(join(d, e)).isDirectory() ? walk(join(d, e)) : [join(d, e)]));
let replaced = 0;
for (const f of walk(OUT).filter((f) => /\.(md|html|json|css)$/.test(f))) {
  const s = readFileSync(f, 'utf8');
  if (!s.includes('{{asset:')) continue;
  const t = s.replace(/\{\{asset:([^}]+)\}\}/g, (a, k) => { const id = blobOf.get(k); if (!id) throw new Error(`${f}: no asset ${k}`); replaced++; return `/_blob/${id}`; });
  writeFileSync(f, t);
}
for (const f of walk(OUT)) if (/\.(md|html|json|css)$/.test(f) && readFileSync(f, 'utf8').includes('{{')) {
  const left = readFileSync(f, 'utf8').match(/\{\{[^}]*\}\}/g).filter((x) => !/\{\{n\}\}|\{\{total\}\}|\{n\}|\{total\}/.test(x));
  if (left.length) console.log(`${f}: ${left.slice(0, 3).join(' ')}`);
}
const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const index = {
  v: 3,
  layout: 'files',
  createdOnFiles: { v: 1, at: now },
  title: 'Vici',
  namespace: 'Vici',
  libraries: [],
  sections: {},
  groups,
  assetGroups,
  blobs: {},
  docs: { readme: 'project/README.md', sections: [] },
  lastChange: { by, at: now, via: `GitHub · VictorPflueger/ViciDesign@${refLabel.split('@')[1]}`, note: `First sync from ${refLabel}: 168 colours in light and dark, 16 type styles, 8 font files, 68 components with static previews, 22 docs sections, 123 assets.` },
};
writeFileSync(join(OUT, 'design-system.json'), JSON.stringify(index, null, 2) + '\n');
console.log(`${replaced} placeholders replaced; index written with ${uploads.length} asset records in ${groups.length} groups`);
