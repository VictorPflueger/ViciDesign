// Writes each card's measured height (the larger of light and dark at 880 px) into its preview's marker.
import { readFileSync, writeFileSync } from 'node:fs';
const r = JSON.parse(readFileSync('out/render.json', 'utf8'));
for (const [card, m] of Object.entries(r)) {
  const p = `out/project/components/${card}/preview.html`;
  const h = Math.min(4000, Math.max(40, m.height.light, m.height.dark));
  const s = readFileSync(p, 'utf8');
  writeFileSync(p, s.replace(/^<!-- @dsCard group="([^"]+)" height=\d+ -->/, `<!-- @dsCard group="$1" height=${h} -->`));
}
console.log('heights set for', Object.keys(r).length, 'cards');
