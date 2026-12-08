// One-off import (not part of the build): pulls the dhikr wording from Hannah's
// Adhkar Arcade repo and the games' cabinet art, and writes them into the site.
//   node scripts/import-adhkar.mjs
// Output: src/data/dhikr.json, src/assets/games/*.jpg — commit both.
// Source citations are NOT in the arcade data; every entry keeps source: null and the
// site shows a visible placeholder until Hannah adds the source from her library.
import fs from 'node:fs';
import vm from 'node:vm';
import sharp from 'sharp';

const RAW = 'https://raw.githubusercontent.com/miftahstudios';
const get = async (url, as = 'text') => {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return as === 'buf' ? Buffer.from(await r.arrayBuffer()) : r.text();
};

// 1. Dhikr data — evaluated in a sandbox with only a stub window.
const code = await get(`${RAW}/adhkar-arcade/main/content/data.js`);
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(`${code}\n;window.__shared = typeof DG_SHARED !== 'undefined' ? DG_SHARED : undefined;`, sandbox, { timeout: 2000 });
const C = sandbox.window.DG_CONTENT;
if (!C) throw new Error('window.DG_CONTENT not found in data.js');

// Find the morning / evening lists wherever the arcade keeps them.
const lists = {};
const walk = (o, path = []) => {
  if (Array.isArray(o)) {
    if (o.length && o[0] && typeof o[0] === 'object' && 'arabic' in o[0]) lists[path.join('.')] = o;
    return;
  }
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, [...path, k]);
};
walk(C);
console.log('Lists found:', Object.entries(lists).map(([k, v]) => `${k} (${v.length})`).join(', '));

const setOf = (key) => (/morning|sabah/i.test(key) ? 'morning' : /evening|masa/i.test(key) ? 'evening' : /practice/i.test(key) ? 'anytime' : null);
const byId = new Map();
const order = { morning: [], evening: [], anytime: [] };
for (const [key, arr] of Object.entries(lists)) {
  const set = setOf(key);
  if (!set) continue;
  for (const d of arr) {
    if (!order[set].includes(d.id)) order[set].push(d.id);
    const prev = byId.get(d.id);
    if (prev) continue;
    byId.set(d.id, {
      id: d.id,
      arabic: d.arabic,
      transliteration: d.transliteration ?? '',
      meaning: d.translation ?? d.meaning ?? '',
      // Daily-rhythm items use count: "3x" | null; practice items use target: 33.
      count: parseInt(d.target ?? d.count, 10) > 0 ? parseInt(d.target ?? d.count, 10) : 1,
      note: d.note ?? d.virtue ?? null,
      source: null,
    });
  }
}
if (!byId.size) throw new Error('No morning/evening lists matched — check the arcade data shape.');
const dhikr = [...byId.values()];
fs.writeFileSync('src/data/dhikr.json', JSON.stringify({ importedFrom: 'miftahstudios/adhkar-arcade content/data.js', importedOn: new Date().toISOString().slice(0, 10), sets: order, dhikr }, null, 1) + '\n');
console.log('dhikr.json:', dhikr.length, 'entries;', Object.entries(order).map(([k, v]) => `${k} ${v.length}`).join(', '));
const sample = dhikr.find((d) => d.count > 1);
console.log('sample with count:', sample && { id: sample.id, count: sample.count, translit: sample.transliteration.slice(0, 40) });

// 2. Cabinet art (the games' own files, resized only).
fs.mkdirSync('src/assets/games', { recursive: true });
await sharp(await get(`${RAW}/adhkar-arcade/main/arcade-header.jpg`, 'buf')).resize(960, 540, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('src/assets/games/adhkar-arcade.jpg');
const icon = await get(`${RAW}/miftah-light/main/icon.svg`, 'buf');
const glyph = await sharp(icon, { density: 400 }).resize(360, 360, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
await sharp({ create: { width: 960, height: 540, channels: 3, background: '#07101f' } })
  .composite([{ input: glyph, left: 300, top: 90 }]).jpeg({ quality: 85 }).toFile('src/assets/games/madih-light.jpg');
console.log('Cabinet art written to src/assets/games/');
