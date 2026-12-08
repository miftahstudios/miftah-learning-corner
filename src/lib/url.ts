import { SITE_URL, BASE_PATH } from '../config/deploy.mjs';

/** Site-relative link that respects the base path: url('/album/unlock-your-heart/') */
export function url(path = '/'): string {
  const base = BASE_PATH.replace(/\/$/, '');
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${base}${p}`;
}

/** Absolute URL for canonicals, OG tags, JSON-LD, llms.txt. */
export function abs(path = '/'): string {
  return `${SITE_URL.replace(/\/$/, '')}${url(path)}`;
}
