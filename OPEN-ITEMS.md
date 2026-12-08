# Open items: Hannah's decisions and files

Every item below appears on the site as a visible gold **[OPEN …]**, **[DRAFT …]** or **[Source …]** placeholder. Nothing was invented to fill them.

## Before you flip the site to live
| # | What | Where it goes | Why it matters |
|---|------|---------------|----------------|
| 1 | **Connect the domain** (miftahstudios.com, if the Cloudflare registration is yours) | Cloudflare DNS: 4 A records + a `www` CNAME. Then set the domain in the repo's Pages settings, and set `SITE_URL` / `BASE_PATH` in `src/config/deploy.mjs` | Google and AI tools only read `robots.txt` and `llms.txt` at a domain's root. |
| 2 | **Go live** | `SITE_STATUS = 'live'` in `src/config/site.ts` | The site stays hidden from search engines (noindex) until you flip this. Do it once the domain is connected. |
| 3 | **GoatCounter site code** | `GOATCOUNTER_CODE` in `src/config/site.ts` | Turns on cookieless visit counts. |
| 4 | **Google Search Console**: add and verify the domain with DNS, then submit `sitemap-index.xml` | Your Google account | Gets the site indexed. |

## Content still needed
- **Dhikr sources**: every dhikr shows "[Source: to be added from Hannah's library]". Add each source by id in `DHIKR_SOURCES` in `src/data/dhikr.ts`. The build log counts how many are still missing.
- **Privacy wording**: the page is still a draft. The suggested line is "No cookies, no ads, no accounts; only anonymous, cookieless visit counts." It also needs a privacy contact.
- **Key to Light**: Spotify and Apple Music links, plus the cover art (`KEY_TO_LIGHT` in `src/data/links.ts`).
- **Spotify artist URL** (`ALBUM.spotifyArtist`).
- **Logo choice**: the site uses the circular Miftah Learning Corner logo. If you'd rather use one of the line-mark styles (watercolor, neon glow or engraved), send the file.
- **Partners**: logo files (with permission), and links for Kuttab Academy, Youth of Truth and Evidence and Proofs.
- **Fact sheet**: founding year and key milestones.
- **Stream status**: `STREAM.status` in `src/config/site.ts` is set to `offair`, so the site says "Off air right now". Set it to `live` while the 24/7 stream is running.

## Done (Dec 8 2026)
- **Brand files** are in `brand/`: header logo, favicon, app icons, share images (built from the exact files), and press downloads.
- **Home** leads with the stream. To make articles the highlight, set `HOME_FEATURE = 'articles'` in `src/config/site.ts`. The newest published article (`draft: false`) then takes the top spot.
- **Dhikr**: the Morning, Evening and Anytime sets are imported from Adhkar Arcade. To pick up changes, re-run `node scripts/import-adhkar.mjs`.
- **Arcade**: `/play/` is the lobby, and `/play/adhkar-arcade/` and `/play/madih-light/` play the games inside the site. 99 Names Memory and The Trail to Madinah are left off until they're published. To add one, add an entry to `GAMES` in `links.ts` and its art to `src/assets/games/`.
- **Watch**: videos are sorted into four series. See `VIDEO-REVIEW.md`.
- **Confirmed and on the site**: press email, Facebook page, About paragraph, the line saying you review religious content yourself, and the under-18 playtest note. The partners page is now public.

## Found while building
- **Madih Light URL**: the v2 brief gives `/madih-light/`, but that returns 404. `/miftah-light/` is live, so the site links there.
- **Game progress after the domain move**: once the site runs on its own domain, browsers keep progress inside the in-site game frame separate from progress on the game's own address. Players who always play through the site keep their progress.
- **tracks.json** labels the Test Your Knowledge videos "Islamic Class". The sort uses that label, but the site always calls them clips.
