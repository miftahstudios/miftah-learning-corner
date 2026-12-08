// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { SITE_URL, BASE_PATH } from './src/config/deploy.mjs';

// SITE_URL / BASE_PATH live in src/config/deploy.mjs.
// When a custom domain is chosen: set SITE_URL to it and BASE_PATH to '/'.

// Pages that carry noindex stay out of the sitemap too.
const draftArticles = readdirSync('./src/content/articles')
  .filter((f) => f.endsWith('.md') && /^draft:\s*true/m.test(readFileSync(`./src/content/articles/${f}`, 'utf8')))
  .map((f) => `/articles/${f.replace(/\.md$/, '')}/`);
const excluded = ['/start/', '/404/', ...draftArticles];

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !excluded.some((p) => new URL(page).pathname.endsWith(p)),
    }),
  ],
  build: { format: 'directory' },
});
