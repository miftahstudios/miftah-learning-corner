// Post-build checks on dist/. Fails the build on content-rule or SEO violations.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BASE_PATH } from '../src/config/deploy.mjs';

const siteTs = readFileSync('src/config/site.ts', 'utf8');
const LIVE = /SITE_STATUS[^=]*=\s*'live'/.test(siteTs);

const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})('dist');

const errors = [], warnings = [];
const BANNED = [
  [/allah\s+loves/i, '"Allah loves" (approved phrasing is "Allah accepts")'],
  [/vocals?[-\s]only/i, '"vocals-only" (the stream is not vocals-only)'],
  [/mufti\s+menk/i, 'Mufti Menk is not a source'],
  [/\b\d[\d,]*\s+(videos|clips|episodes)\b/i, 'a video count in copy'],
  [/\bclass(es)?\b.{0,40}shaykh gilles|shaykh gilles.{0,40}\bclass(es)?\b/i, 'Shaykh Gilles items are clips, never classes'],
];

for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const rel = f.replace(/^dist[\\/]/, '').replace(/\\/g, '/');
  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');

  for (const [re, why] of BANNED) if (re.test(text)) errors.push(`${rel}: contains ${why}`);

  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${rel}: ${h1s} <h1> elements (need exactly 1)`);

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const t = title.replace(/&amp;/g, '&');
  if (!t || t.length > 60) errors.push(`${rel}: title ${t.length} chars (max 60): "${t}"`);

  const desc = ((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#39;/g, "'");
  if (desc.length < 140 || desc.length > 155) errors.push(`${rel}: meta description ${desc.length} chars (need 140–155)`);

  if (!/<link rel="canonical"/.test(html)) errors.push(`${rel}: no canonical`);

  // Every internal href/src must go through the base path (root paths break on GitHub Pages).
  if (BASE_PATH !== '/') {
    for (const m of html.matchAll(/(?:href|src)="(\/[^"/][^"]*)"/g)) {
      if (!m[1].startsWith(BASE_PATH)) errors.push(`${rel}: link not under base path: ${m[1]}`);
    }
  }

  const noindex = /content="noindex, nofollow"/.test(html);
  const opens = (text.match(/\[(OPEN|DRAFT)/g) || []).length;
  if (LIVE && opens && !noindex) warnings.push(`${rel}: ${opens} OPEN/DRAFT placeholder(s) on an indexable page`);
}

// Dhikr wording is published with its source; flag every one still missing.
{
  const dsrc = readFileSync('src/data/dhikr.ts', 'utf8');
  const filled = new Set([...dsrc.matchAll(/^\s*'([\w-]+)':\s*['"`]/gm)].map((m) => m[1]));
  const ids = JSON.parse(readFileSync('src/data/dhikr.json', 'utf8')).dhikr.map((d) => d.id);
  const missing = ids.filter((id) => !filled.has(id));
  if (missing.length) warnings.push(`dhikr: ${missing.length} of ${ids.length} still need a source in src/data/dhikr.ts (DHIKR_SOURCES)`);
}

for (const w of warnings) console.warn('WARN  ' + w);
for (const e of errors) console.error('ERROR ' + e);
console.log(`Content scan: ${files.length} pages, ${errors.length} error(s), ${warnings.length} warning(s). Site status: ${LIVE ? 'LIVE' : 'preview (noindex)'}`);
if (errors.length) process.exit(1);
