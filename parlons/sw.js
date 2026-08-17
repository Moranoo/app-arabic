/* eslint-env serviceworker */

/**
 * Cache-first service worker.
 *
 * CACHE_VERSION is the ONLY cache-busting lever in this project. Cache keys
 * are full URLs, so no `?v=` query is ever appended to an import — doing that
 * would fork every module URL and defeat the point. Bumping this constant
 * renames the cache, which drops every stale entry on activation.
 *
 * Do not edit it by hand: `bump.mjs` (and the pre-commit hook) own it.
 */
const CACHE_VERSION = 'v10';

const CACHE_NAME = `parlons-${CACHE_VERSION}`;

/** Everything needed to boot and run offline. Kept in sync by bump.mjs --list. */
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',

  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',

  'fonts/atkinson-400-latin.woff2',
  'fonts/atkinson-700-latin.woff2',
  'fonts/noto-naskh-arabic.woff2',

  'css/reset.css',
  'css/variables.css',
  'css/layout.css',
  'css/components.css',
  'css/exercises.css',
  'css/rtl.css',
  'css/animations.css',

  'js/app.js',
  'js/router.js',
  'js/storage.js',
  'js/theme.js',
  'js/profile.js',
  'js/progress.js',
  'js/changelog.js',
  'js/i18n.js',
  'js/locales/fr.js',
  'js/locales/ar.js',
  'js/locales/ar-content.js',
  'js/update.js',

  'js/ui/renderer.js',
  'js/ui/controls.js',
  'js/ui/inline.js',
  'js/ui/art.js',
  'js/ui/lesson-view.js',
  'js/ui/shell.js',
  'js/ui/screens.js',

  'js/audio/speech.js',

  'js/engine/index.js',
  'js/engine/session.js',
  'js/engine/random.js',
  'js/engine/distractors.js',
  'js/engine/text.js',
  'js/engine/feedback.js',
  'js/engine/qcm.js',
  'js/engine/flashcards.js',
  'js/engine/listening.js',
  'js/engine/match.js',
  'js/engine/gap.js',
  'js/engine/sort.js',
  'js/engine/build.js',

  'js/modules/define-level.js',
  'js/modules/define-kid-level.js',
  'js/modules/es-1-pron.js',
  'js/modules/es-1-vocab.js',
  'js/modules/es-2-genre.js',
  'js/modules/es-2-serestar.js',
  'js/modules/es-3-pasados.js',
  'js/modules/es-3-fauxamis.js',
  'js/modules/es-3-arabismos.js',
  'js/modules/es-4-subjonctif.js',
  'js/modules/es-4-conversation.js',
  'js/modules/es-kids.js',
  'js/modules/en-1-pron.js',
  'js/modules/en-1-vocab.js',
  'js/modules/en-2-articles.js',
  'js/modules/en-2-temps.js',
  'js/modules/en-3-phrasal.js',
  'js/modules/en-3-fauxamis.js',
  'js/modules/en-4-modaux.js',
  'js/modules/en-4-conversation.js',
  'js/modules/en-kids.js',

  'js/data/curriculum.js',
  'js/data/es/pronunciation.js',
  'js/data/es/vocabulary.js',
  'js/data/es/gender.js',
  'js/data/es/ser-estar.js',
  'js/data/es/past-tenses.js',
  'js/data/es/false-friends.js',
  'js/data/es/arabismos.js',
  'js/data/es/subjunctive.js',
  'js/data/es/conversation.js',
  'js/data/es/kids.js',

  'js/data/en/pronunciation.js',
  'js/data/en/vocabulary.js',
  'js/data/en/articles.js',
  'js/data/en/tenses.js',
  'js/data/en/phrasal.js',
  'js/data/en/false-friends.js',
  'js/data/en/modals.js',
  'js/data/en/conversation.js',
  'js/data/en/kids.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // `cache: 'reload'` bypasses the browser's own HTTP cache. Without it a
      // freshly bumped generation can be filled with the very files it was
      // bumped to replace — the bug this whole scheme exists to prevent.
      await Promise.all(
        PRECACHE.map(async (path) => {
          const request = new Request(path, { cache: 'reload' });
          const response = await fetch(request);
          if (response.ok || response.type === 'opaque') {
            await cache.put(path, response);
          }
        })
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith('parlons-') && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations always resolve to the shell: the router lives in the hash, so
  // every in-app URL is the same document.
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        return (
          (await cache.match('index.html')) ||
          (await cache.match('./')) ||
          fetch(request)
        );
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const hit = await cache.match(request, { ignoreSearch: false });
      if (hit) return hit;

      try {
        const response = await fetch(request);
        if (response.ok && url.origin === self.location.origin) {
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        // Offline and never cached: fail honestly rather than serve a wrong file.
        return new Response('', { status: 504, statusText: 'Hors connexion' });
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  const type = event.data?.type;
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (type === 'GET_VERSION') {
    event.ports?.[0]?.postMessage({ version: CACHE_VERSION });
  }
});
