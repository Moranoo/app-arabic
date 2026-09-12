// Service worker — offline support for the static app shell.
//
// CACHE_VERSION is the app's ONLY cache-busting knob: bumping it makes every
// client drop its old caches and re-fetch everything (see the activate handler).
// Run `node bump.mjs` before each deploy rather than editing it by hand — the
// imports carry no `?v=` query, so forgetting this line ships stale JS.
const CACHE_VERSION = 'v22';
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(
      // `cache: 'reload'` skips the browser's own HTTP cache, so a fresh
      // CACHE_VERSION can't be populated with files the HTTP cache still
      // considers valid (GitHub Pages serves assets with a max-age).
      APP_SHELL.map((url) => new Request(url, { cache: 'reload' }))
    ))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Ne supprimer QUE nos propres générations. Un `key !== CACHE_NAME` effacerait
      // aussi le cache de /parlons/, qui vit sur la même origine et gère ses versions
      // tout seul : chaque mise à jour de l'arabe le laisserait hors ligne.
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('arabic-app-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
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

  // /parlons/ est une seconde application, avec son propre service worker et son
  // propre CACHE_VERSION. Ne rien intercepter là-bas : sinon ses fichiers seraient
  // figés dans NOTRE cache jusqu'au prochain bump arabe, ce qui annulerait son
  // cache-busting, et une navigation hors ligne y renverrait le shell arabe.
  if (url.pathname.includes('/parlons/')) return;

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

  // JS/CSS/fonts/audio/icons: serve from cache first, populate the cache on first
  // fetch. That first fetch also bypasses the HTTP cache, for the same reason as
  // the install handler above: whatever lands here is frozen until CACHE_VERSION
  // changes, so it had better not already be stale.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request, { cache: 'reload' }).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
