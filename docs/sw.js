/* Written by scripts/build-site.mjs. Do not edit; rebuild instead. */
const VERSION = 'nbcc-ce12bde1ebf5';
const FILES = ["./","manifest.webmanifest","about/guide.css","about/guide.js","icons/mark-948a685d.svg","icons/mark-948a685d-32.png","icons/mark-948a685d-192.png","icons/mark-948a685d-512.png","icons/mark-948a685d-maskable.png","icons/mark-948a685d-180.png","fonts/amiri-700-arabic.woff2","fonts/amiri-700-latin.woff2","fonts/plex-mono-400-latin.woff2","fonts/plex-mono-500-latin.woff2","fonts/plex-sans-arabic-400-arabic.woff2","fonts/plex-sans-arabic-400-latin.woff2","fonts/plex-sans-arabic-500-arabic.woff2","fonts/plex-sans-arabic-500-latin.woff2","fonts/plex-sans-arabic-600-arabic.woff2","fonts/plex-sans-arabic-600-latin.woff2","fonts/source-serif-4-600-latin.woff2"];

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
  // The film is fetched by the browser in ranges and is never kept for use
  // offline, so its requests go to the network exactly as the browser made them.
  if (request.destination === 'video' || request.destination === 'audio' || request.headers.has('range')) return;
  if (request.mode === 'navigate') {
    // Each edition is kept under its own address, so /ar opens in Arabic with
    // no connection. Only pages are kept: a PDF opened in a tab is a navigation
    // too, and it must never stand in for the workbench.
    const key = new URL(url.pathname, url.origin).href;
    event.respondWith(fetch(request).then((response) => {
      if (response.ok && (response.headers.get('content-type') || '').includes('text/html')) {
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(key, copy));
      }
      return response;
    }).catch(() => caches.match(key).then((hit) => hit || caches.match('./'))));
    return;
  }
  event.respondWith(caches.match(request, { ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
