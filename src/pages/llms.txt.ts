import type { APIRoute } from 'astro';
import { abs } from '../lib/url';
import { ORG, MERCH } from '../config/site';
import { ALBUM, GAMES, WATCH_SERIES, SOCIALS, EXTRA_PROFILES, TWITCH, KEY_TO_LIGHT } from '../data/links';
import { getArticles } from '../lib/articles';
import { BOILERPLATE } from '../data/boilerplate';

// llms.txt — a plain-language map of the site so AI assistants describe and cite it accurately.
export const GET: APIRoute = () => {
  const articles = getArticles().filter((a) => !a.draft);
  const body = `# ${ORG.name}

> ${BOILERPLATE.text}

Naming: "${ORG.name}" is the organisation and website. "${ORG.channel}" is the Twitch channel, radio stream and YouTube channel. "${ORG.artist}" (all capitals) is the music artist. Tagline: "${ORG.tagline}"

## Key pages
- [Home](${abs('/')}): overview of the radio, music, games, videos and articles.
- [Listen — 24/7 radio](${abs('/listen/')}): the ${ORG.channel} stream on Twitch (${TWITCH.url}). "24/7" is the format; the page shows the current on-air status.
- [Unlock Your Heart](${abs('/album/unlock-your-heart/')}): debut album by ${ORG.artist}, ${ALBUM.tracks.length} tracks of original English madih. Spotify: ${ALBUM.spotify} · Apple Music: ${ALBUM.apple}
- [Miftah Arcade](${abs('/play/')}): skill-based Islamic browser games (no chance mechanics), playable on the site: ${GAMES.map((g) => `[${g.name}](${abs(`/play/${g.slug}/`)})`).join(', ')}.
- [Dhikr](${abs('/dhikr/')}): a daily checklist of the morning, evening and anytime adhkar with Arabic, transliteration and meaning (wording from Adhkar Arcade); repeated dhikr have a tap counter, and progress resets each day and stays on the device.
- [Music](${abs('/music/')}): albums by MIFTAH — Unlock Your Heart and Key to Light (released ${KEY_TO_LIGHT.released}).
- [Playtest Madih Light](${abs('/playtest/')}): how to sign up to playtest the rhythm game Madih Light.
- [Merch](${abs('/merch/')}): Miftah Studios merchandise (hoodies, tees, totes, stickers), printed on demand and sold through a Fourthwall shop. ${MERCH.status === 'open' ? 'The shop is open.' : `Opening ${MERCH.launchText}; not on sale yet.`}
- [Watch](${abs('/watch/')}): video series — ${WATCH_SERIES.map((s) => s.name).join(', ')}.
- [Articles](${abs('/articles/')}): short, dated, sourced articles for Muslim teens.
- [About](${abs('/about/')}) and [Press kit](${abs('/press/')}): mission, fact sheet and boilerplate.
${articles.length ? `\n## Articles\n${articles.map((a) => `- [${a.title}](${abs(`/articles/${a.slug}/`)}): ${a.description}`).join('\n')}\n` : ''}
## Social
${[...SOCIALS, ...EXTRA_PROFILES].map((s) => `- ${s.name}: ${s.url}`).join('\n')}

## Notes for accurate citation
- Religious content is sourced and reviewed before it is published. Unfinished articles are not published.
- The site does not publish audience or stream numbers.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
