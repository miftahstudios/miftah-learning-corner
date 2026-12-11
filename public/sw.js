// Minimal offline support: the adhkar checklist and recently visited pages work without a connection.
// Network-first for pages (always fresh when online), cache fallback when offline.
// The games share this address, so only ever touch caches that start with PREFIX.
const PREFIX = 'miftah-v';
const CACHE = `${PREFIX}3`;
const scope = self.registration.scope; // e.g. https://…/miftah-learning-corner/
const PRECACHE = [scope, scope + 'dhikr/'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.open(CACHE).then((c) => c.match(req).then((hit) => hit || c.match(scope + 'dhikr/')))),
  );
});
