# Miftah Studios website

Static Astro site for GitHub Pages, built to reach Muslim youth aged 14–30 in the West: phone-first, fast, shareable and search-ready.
Design: Direction B, "Thumb-first". Open decisions are listed in **[OPEN-ITEMS.md](OPEN-ITEMS.md)**.

## Run it on your computer
Requires Node.js LTS.
```
npm install
npm run dev        # live preview at http://localhost:4321/miftah-learning-corner/
npm run build      # share images + site + content-rule scan → dist/
npm run preview    # serve the built site
```
`npm run build` **fails on purpose** if a page breaks a content rule: "Allah loves", "vocals-only", Mufti Menk, video counts, Shaykh Gilles "classes", wrong title or description length, more than one H1, or a link that would break on GitHub Pages.

## Put it online (one time)
1. Create the repo `miftahstudios/miftah-learning-corner` on GitHub and push this folder to `main`.
2. Repo **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`). The site appears at `https://miftahstudios.github.io/miftah-learning-corner/`.

Keep the old site live until this one is reviewed and the domain works.

## The switches (`src/config/site.ts`)
| Setting | What it does |
|---|---|
| `SITE_STATUS` | `'preview'` keeps every page out of search (noindex). Set `'live'` at launch. |
| `STREAM.status` / `STREAM.backOn` | Drives every live/off-air badge. Never set `'live'` unless the stream is running. |
| `GOATCOUNTER_CODE` | Cookieless visit counting (see Measuring reach). |

## Launch checklist
1. Pick a domain → set `SITE_URL` and `BASE_PATH = '/'` in `src/config/deploy.mjs`, and add the domain under Settings → Pages.
2. Clear the blocking items in OPEN-ITEMS.md (playlists, brand files, dhikr wording).
3. Set `SITE_STATUS = 'live'`, push.
4. **Google Search Console**: add the domain, verify, submit `sitemap-index.xml`.
5. **Bing Webmaster Tools**: import from Search Console. This also feeds ChatGPT search and Copilot.
6. Share a link in a private chat and check the preview card shows the right image and text.

## Getting found
- **Search**: each page has its own title and description written for what teens search ("Islamic games for teens", "dhikr counter online", "English madih"…), plus schema.org data (Organization, MusicAlbum, Article, BreadcrumbList) and a sitemap.
- **AI assistants**: `/llms.txt` explains the site and names (Miftah Studios / Miftah Learning Corner / MIFTAH) in plain language. Every fact is in the HTML, not in images.
- **Social**: every page has a 1200×630 share card. Album, articles, playtest and dhikr counter have a **Share** button (the phone's share sheet). Shared links carry `?utm_source=share`.
- **Link in bio**: put `…/start/` in the Instagram and Threads bio. It's one fast page with the album, radio, games, playtest and counter.
- **Return visits**: the site installs to a phone's home screen, and the dhikr counter works offline.
- **Speed**: no Twitch or YouTube code loads until someone taps play. Fonts are self-hosted and images resized automatically.

## Measuring reach (cookieless)
1. Create a free site at goatcounter.com (no cookies or personal data, so no consent banner is needed for teen visitors).
2. Put its code in `GOATCOUNTER_CODE`, push.
3. Tag the links you post so you can see which platform works:
   `…/album/unlock-your-heart/?utm_source=instagram&utm_campaign=album-reel-1`
   Use one `utm_source` per platform: `instagram`, `threads`, `tiktok`, `whatsapp`, `twitch`, `youtube`.
   Clicks out to Spotify, Apple Music, Suno, Twitch and the games are counted automatically as `out-…` events.

## Editing content
- **Links, album, games, playlists**: `src/data/links.ts` (verified data only).
- **Articles**: `src/content/articles/*.md`. Keep `draft: true` until the body is sourced from your library and religiously reviewed. Drafts stay out of search and the sitemap.
- **Dhikr**: `src/data/dhikr.ts` (sourced wording only).
- **Boilerplate**: `src/data/boilerplate.ts`.
- **The Keystone Valley Wiki** (`/wiki/`): its pages and pictures are made from the game's own data, in the game's project (`node tools/wiki-export.mjs <this folder> <pictures folder>`), which writes `src/data/wiki/` and `public/wiki/img/`. Never change those by hand. How they look is in `src/components/wiki/`, `src/layouts/Wiki.astro` and `src/styles/wiki.css`.
- **Share images and icons**: `scripts/og-images.mjs` (runs on build). When the brand files arrive, add them to `brand/` and composite them there, as the exact files and never redrawn.

## Ideas for more reach (not built)
- A Ramadan hub page ready by January, with content from your sourced library only. Ramadan is the year's biggest search and share peak for this audience.
- Short clips (TikTok, Reels, Shorts) that each link to one specific page: a track, a game, the counter.
