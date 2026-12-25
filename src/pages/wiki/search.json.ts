import type { APIRoute } from 'astro';
import { searchIndex } from '../../lib/wiki';

/** Made once, when the site is built. The search box reads it the first time somebody types. */
export const GET: APIRoute = () => new Response(JSON.stringify(searchIndex()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
