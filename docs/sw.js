/* Written by scripts/build-site.mjs. Do not edit; rebuild instead. */
const VERSION = 'nbcc-6c10eed047b5';
const FILES = ["./","manifest.webmanifest","icons/mark-948a685d.svg","icons/mark-948a685d-32.png","icons/mark-948a685d-192.png","icons/mark-948a685d-512.png","icons/mark-948a685d-maskable.png","icons/mark-948a685d-180.png","img/gate-1360.avif","fonts/amiri-700-arabic.woff2","fonts/amiri-700-latin.woff2","fonts/plex-mono-400-latin.woff2","fonts/plex-mono-500-latin.woff2","fonts/plex-sans-arabic-400-arabic.woff2","fonts/plex-sans-arabic-400-latin.woff2","fonts/plex-sans-arabic-500-arabic.woff2","fonts/plex-sans-arabic-500-latin.woff2","fonts/plex-sans-arabic-600-arabic.woff2","fonts/plex-sans-arabic-600-latin.woff2","fonts/source-serif-4-600-latin.woff2"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put('./', copy));
      }
      return response;
    }).catch(() => caches.match('./')));
    return;
  }
  event.respondWith(caches.match(request, { ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
