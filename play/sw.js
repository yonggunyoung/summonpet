// SummonPet v2.5.1 Network-First PWA Service Worker (iOS Safari Home Screen & Mobile Web)
// Always prefers live network for HTML/JS so updates NEVER serve stale cached bundles!
const CACHE_NAME = 'summonpet-pwa-v5';
const PRECACHE_URLS = ['./manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => /^summonpet-pwa-v[1-4]$/.test(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!req.url.startsWith(self.registration.scope) || url.search) return;
  if (url.pathname.includes('/api/')) return;

  // Always network-first so fresh HTML & Vite hashed chunks load immediately (offline fallback only!)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { cacheName: CACHE_NAME }))
  );
});
