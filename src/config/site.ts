/**
 * THE switches. Flip these, rebuild, push.
 *
 * SITE_STATUS
 *   'preview' → every page carries noindex,nofollow (search engines stay away)
 *   'live'    → pages are indexable. Flip only at launch.
 *
 * STREAM.status drives every live/off-air display on the site.
 *   'live'        → "On air now"
 *   'offair'      → "Off air right now" (+ optional backOn text)
 *   'maintenance' → "Off air for maintenance" (+ optional backOn text)
 * Never set 'live' unless the stream is actually running.
 */
export const SITE_STATUS: 'preview' | 'live' = 'preview';

export const STREAM: {
  status: 'live' | 'offair' | 'maintenance';
  /** Plain-language return date, e.g. "Sunday, January 4". Leave '' if unknown. */
  backOn: string;
} = {
  status: 'offair',
  backOn: '',
};

/**
 * What leads the home page.
 *   'stream'   → the 24/7 radio player is the hero (current choice, Dec 8 2026).
 *   'articles' → the latest published article is the hero. Falls back to the
 *                stream automatically while no article is published (draft: false).
 */
export const HOME_FEATURE: 'stream' | 'articles' = 'stream';

/**
 * The Merch shop (Fourthwall, print-on-demand).
 *   status 'coming-soon' → the Merch tab shows the products and prices with NO buy links.
 *                          Keep it here until Hannah has approved the samples: Fourthwall's
 *                          "Coming Soon" page does NOT block purchases through direct links.
 *   status 'open'        → each product gets its "Buy on the Miftah shop" button (productUrl
 *                          in src/data/merch.ts) and the returns note is shown.
 *   shopUrl              → the Fourthwall shop address. Empty = the "Get notified of drops"
 *                          button is hidden. After the domain is connected:
 *                          'https://shop.miftahstudios.com'
 *   launchText           → plain wording for when the shop opens, e.g. 'January' or 'January 16'.
 */
export const MERCH: {
  status: 'coming-soon' | 'open';
  shopUrl: string;
  launchText: string;
} = {
  status: 'coming-soon',
  shopUrl: '',
  launchText: 'January',
};

/**
 * Cookieless analytics (GoatCounter — free, no cookies, no personal data).
 * Create a site at goatcounter.com, then put its code here, e.g. 'miftahstudios'.
 * Empty = no analytics script is loaded at all.
 */
export const GOATCOUNTER_CODE = '';

export const ORG = {
  name: 'Miftah Studios',
  artist: 'MIFTAH',
  channel: 'Miftah Learning Corner',
  tagline: 'Knowledge is the key to success.',
  mission:
    'Our mission is to help youth in the West keep themselves rooted in Islam. Music and games from an Islamic theme and perspective show teens they don’t have to give in to western media for everything.',
  founder: 'Hannah Belayachi',
};

export function streamLabel(): { text: string; tone: 'live' | 'off' } {
  if (STREAM.status === 'live') return { text: 'On air now', tone: 'live' };
  const base = STREAM.status === 'maintenance' ? 'Off air for maintenance' : 'Off air right now';
  return { text: STREAM.backOn ? `${base} — back ${STREAM.backOn}` : base, tone: 'off' };
}
