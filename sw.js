// Service worker — offline support for the static app shell.
// Bump CACHE_VERSION to force every client to drop old caches and re-fetch everything.
const CACHE_VERSION = 'v16';
const CACHE_NAME = `arabic-app-${CACHE_VERSION}`;

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/reset.css',
  './css/variables.css',
  './css/layout.css',
  './css/components.css',
  './css/exercises.css',
  './css/rtl.css',
  './css/animations.css',
  './css/kids.css',
  './css/fonts.css',
  './fonts/amiri-400-arabic.woff2',
  './fonts/amiri-400-latin.woff2',
  './fonts/amiri-700-arabic.woff2',
  './fonts/amiri-700-latin.woff2',
  './fonts/inter-latin.woff2',
  './fonts/noto-naskh-arabic.woff2',
  './fonts/noto-naskh-latin.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  // Don't skipWaiting here: a new worker should sit in "waiting" until the
  // page asks it to take over, so the update-available banner has something
  // to offer instead of silently swapping the app out from under the user.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data === 'GET_VERSION' && event.ports[0]) {
    event.ports[0].postMessage(CACHE_VERSION);
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    // HTML: prefer a fresh copy, fall back to cache (then to the shell) when offline
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  // JS/CSS/fonts/audio/icons: serve from cache first, populate the cache on first fetch
  // (this also naturally caches versioned imports like app.js?v=17 under their own key)
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
