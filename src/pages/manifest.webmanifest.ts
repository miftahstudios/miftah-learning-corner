import type { APIRoute } from 'astro';
import { url } from '../lib/url';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: 'Miftah Studios',
      short_name: 'Miftah',
      description: 'Islamic radio, music, games and a dhikr counter.',
      start_url: url('/') + '?utm_source=homescreen',
      scope: url('/'),
      display: 'standalone',
      background_color: '#06170f',
      theme_color: '#06170f',
      icons: [
        { src: url('/icons/icon-192.png'), sizes: '192x192', type: 'image/png' },
        { src: url('/icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
        { src: url('/icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
      shortcuts: [
        { name: 'Dhikr counter', url: url('/dhikr/') },
        { name: 'Listen', url: url('/listen/') },
      ],
    }),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
