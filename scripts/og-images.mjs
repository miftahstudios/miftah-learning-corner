// Builds share-preview images (1200×630), app icons and press downloads into public/.
// Brand rule: the branding key and logos are NEVER redrawn — the exact files in brand/
// are composited as-is (resized only).
import sharp from 'sharp';
import { mkdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';

mkdirSync('public/og', { recursive: true });
mkdirSync('public/icons', { recursive: true });
mkdirSync('public/press', { recursive: true });

const GREEN = '#06170f', GOLD = '#c9a227', CREAM = '#f5f0dd';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const B = (f) => `brand/${f}`;
const LOGO_DARK = B('miftah-learning-corner-logo-dark-transparent.png');
const KEY = B('miftah-branding-key.png');

const text = (lines) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${lines}</svg>`);

// Base card: deep green, the branding key on the right (exact file, cover-cropped), gold rule.
async function baseCard() {
  const key = await sharp(KEY).resize(560, 630, { fit: 'cover', position: 'center' }).toBuffer();
  const fade = text(`<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0.45" stop-color="${GREEN}"/><stop offset="0.62" stop-color="${GREEN}" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/>`);
  return sharp({ create: { width: 1200, height: 630, channels: 4, background: GREEN } })
    .composite([{ input: key, left: 640, top: 0 }, { input: fade, left: 0, top: 0 }])
    .png().toBuffer();
}

async function card(out, { eyebrow, title, sub, art }) {
  const base = await baseCard();
  const logo = await sharp(LOGO_DARK).resize(120, 120).toBuffer();
  const titleLines = Array.isArray(title) ? title : [title];
  const words = text(`
    <text x="80" y="220" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" letter-spacing="4" fill="${GOLD}">${esc(eyebrow)}</text>
    ${titleLines.map((t, i) => `<text x="80" y="${300 + i * 78}" font-family="Arial, Helvetica, sans-serif" font-size="68" font-weight="700" fill="${CREAM}">${esc(t)}</text>`).join('')}
    <text x="80" y="${330 + titleLines.length * 78}" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="${CREAM}" opacity="0.85">${esc(sub)}</text>
    <rect x="0" y="606" width="1200" height="24" fill="${GOLD}"/>`);
  const layers = [{ input: logo, left: 80, top: 50 }, { input: words, left: 0, top: 0 }];
  if (art) layers.push({ input: await sharp(art).resize(460, 460, { fit: 'cover' }).toBuffer(), left: 690, top: 70 });
  await sharp(base).composite(layers).png().toFile(`public/og/${out}.png`);
}

await card('default', { eyebrow: 'MIFTAH STUDIOS', title: ['Miftah Studios'], sub: 'Islamic radio, music, games & reminders' });
await card('unlock-your-heart', { eyebrow: 'ALBUM · MIFTAH', title: ['Unlock', 'Your Heart'], sub: 'English madih by MIFTAH', art: 'src/assets/unlock-your-heart-album-cover.jpg' });
await card('arcade', { eyebrow: 'MIFTAH ARCADE', title: ['Islamic games', 'to play free'], sub: 'Skill-based games, right in your browser' });
await card('merch', { eyebrow: 'MIFTAH MERCH', title: ['Miftah Merch'], sub: 'Hoodies, tees, totes & stickers' });
for (const [slug, name] of [['adhkar-arcade', 'Adhkar Arcade'], ['madih-light', 'Madih Light'], ['naqsh', 'Naqsh'], ['souk-sums', 'Souk Sums'], ['qanat', 'Qanat'], ['dune-rider', 'Dune Rider'], ['just-rule', 'Just Rule'], ['guard-the-lanterns', ['Guard the', 'Lanterns']], ['sirocco-rush', 'Sirocco Rush'], ['sharbat-stall-classic', ['The Sharbat', 'Stall']], ['masjid-valley', 'Masjid Valley'], ['fanous', ['Fanous: The', 'Lantern Maze']], ['hisn', ['Hisn: The', 'Sealed Fortress']]]) {
  const art = `src/assets/games/${slug}.jpg`;
  await card(slug, { eyebrow: 'MIFTAH ARCADE', title: [name].flat(), sub: 'Play free in your browser', art: existsSync(art) ? art : undefined });
}

// App icons + favicon from the official favicon (derived from the light logo).
const fav = B('miftah-learning-corner-favicon-512.png');
await sharp(fav).resize(512, 512).png().toFile('public/icons/icon-512.png');
await sharp(fav).resize(192, 192).png().toFile('public/icons/icon-192.png');
await sharp(fav).resize(180, 180).flatten({ background: '#ffffff' }).png().toFile('public/icons/apple-touch-icon.png');
copyFileSync(B('miftah-learning-corner-favicon-64.png'), 'public/icons/favicon-64.png');
if (existsSync('public/icons/favicon.svg')) rmSync('public/icons/favicon.svg');

// Press kit downloads: exact files, copied untouched.
for (const f of ['miftah-learning-corner-logo-dark-transparent.png', 'miftah-learning-corner-logo-light-transparent.png', 'miftah-branding-key.png', 'miftah-branding-key-transparent.png']) {
  copyFileSync(B(f), `public/press/${f}`);
}
copyFileSync('src/assets/unlock-your-heart-album-cover.jpg', 'public/press/unlock-your-heart-album-cover.jpg');

console.log('Share images, icons and press downloads written to public/');
