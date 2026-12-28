/* Kadr — minimal service worker: makes the installed icon open standalone.
   Pass-through fetch (no caching) so updates always show. */
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(fetch(req).catch(() => caches.match(req).then((r) => r || Response.error())));
});
