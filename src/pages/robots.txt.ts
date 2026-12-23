import type { APIRoute } from 'astro';
import { abs } from '../lib/url';

// NOTE: crawlers only read robots.txt at the root of a domain. On the GitHub Pages
// project address this file sits under /miftah-learning-corner/ and is ignored —
// it starts working once a custom domain is set (BASE_PATH = '/').
const AI_AGENTS = ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Google-Extended', 'PerplexityBot'];
const aiGroups = AI_AGENTS.map((agent) => `User-agent: ${agent}\nAllow: /\n\n`).join('');

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\n${aiGroups}Sitemap: ${abs('/sitemap-index.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
