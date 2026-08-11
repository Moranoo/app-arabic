/**
 * Service worker lifecycle: registration, version read-back, and the
 * "new version available" banner.
 *
 * A cache-first worker means a deployed change is invisible until the new
 * worker takes over. Rather than let the learner sit on stale content without
 * knowing, the update is surfaced as an explicit, dismissible choice — never
 * a reload pulled out from under someone mid-exercise.
 */

import { el, render } from './ui/renderer.js';
import { t } from './i18n.js';

let registration = null;
let version = null;
const versionListeners = new Set();

export function getVersion() {
  return version;
}

export function onVersion(fn) {
  versionListeners.add(fn);
  if (version) fn(version);
  return () => versionListeners.delete(fn);
}

/** Asks the active worker which cache generation it is serving. */
function askVersion(worker) {
  if (!worker) return;
  const channel = new MessageChannel();
  channel.port1.onmessage = (event) => {
    if (event.data?.version) {
      version = event.data.version;
      versionListeners.forEach((fn) => fn(version));
    }
  };
  worker.postMessage({ type: 'GET_VERSION' }, [channel.port2]);
}

function showBanner(waiting) {
  const root = document.getElementById('banner-root');
  if (!root) return;

  const dismiss = () => render(root);

  render(
    root,
    el(
      'div.banner',
      { role: 'status' },
      el('p.banner__text', 'Une nouvelle version est disponible.'),
      el(
        'button.btn.btn--primary',
        {
          type: 'button',
          onclick: () => {
            // The worker activates, then `controllerchange` reloads the page.
            waiting.postMessage({ type: 'SKIP_WAITING' });
            dismiss();
          },
        },
        t('update.action')
      ),
      el(
        'button.icon-btn.icon-btn--plain',
        { type: 'button', 'aria-label': 'Plus tard', onclick: dismiss },
        el('span', { 'aria-hidden': 'true' }, '✕')
      )
    )
  );
}

function watch(reg) {
  if (reg.waiting && navigator.serviceWorker.controller) showBanner(reg.waiting);

  reg.addEventListener('updatefound', () => {
    const installing = reg.installing;
    if (!installing) return;
    installing.addEventListener('statechange', () => {
      // An install with no existing controller is the very first visit:
      // there is nothing to update *from*, so no banner.
      if (installing.state === 'installed' && navigator.serviceWorker.controller) {
        showBanner(installing);
      }
    });
  });
}

export function initServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;
    reloading = true;
    location.reload();
  });

  addEventListener('load', async () => {
    try {
      registration = await navigator.serviceWorker.register('sw.js', { scope: './' });
      watch(registration);
      askVersion(navigator.serviceWorker.controller || registration.active);
      navigator.serviceWorker.ready.then((ready) => askVersion(ready.active));
    } catch (error) {
      // Offline support is a bonus, not a prerequisite: file:// and some
      // privacy modes refuse registration and the app must still run.
      console.info('Service worker indisponible :', error?.message || error);
    }
  });
}

/** Manual check, offered in the settings screen. */
export async function checkForUpdate() {
  if (!registration) return false;
  await registration.update();
  return Boolean(registration.waiting);
}