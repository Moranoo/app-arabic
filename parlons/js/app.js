/**
 * Entry point: wires the router, the shell, and the level id → view table.
 *
 * Level views are imported lazily. Sixteen levels of two languages is a lot of
 * vocabulary data to ship on first paint, and the service worker precaches
 * them anyway, so the network cost is paid once, in the background.
 */

import { route, setNotFound, onEachNavigation, start, refresh, go } from './router.js';
import { initTheme, onThemeChange } from './theme.js';
import { initProfile, isConfigured, onProfileChange } from './profile.js';
import { loadLocale, applyDocumentLocale, onLocaleChange, t } from './i18n.js';
import { initServiceWorker } from './update.js';
import { el, render } from './ui/renderer.js';
import { renderShell, renderHeader } from './ui/shell.js';
import {
  welcomeScreen,
  homeScreen,
  settingsScreen,
  changelogScreen,
  notFoundScreen,
} from './ui/screens.js';
import { findLevel } from './data/curriculum.js';

/**
 * Level id → view module. The only place a level id maps to code.
 * The six kid activities share one module: same view, different word list.
 */
const ES_KIDS = () => import('./modules/es-kids.js');
const EN_KIDS = () => import('./modules/en-kids.js');

const LEVEL_VIEWS = {
  'es-1-pron': () => import('./modules/es-1-pron.js'),
  'es-1-vocab': () => import('./modules/es-1-vocab.js'),
  'es-2-genre': () => import('./modules/es-2-genre.js'),
  'es-2-serestar': () => import('./modules/es-2-serestar.js'),
  'es-3-pasados': () => import('./modules/es-3-pasados.js'),
  'es-3-fauxamis': () => import('./modules/es-3-fauxamis.js'),
  'es-3-arabismos': () => import('./modules/es-3-arabismos.js'),
  'es-4-subjonctif': () => import('./modules/es-4-subjonctif.js'),
  'es-4-conversation': () => import('./modules/es-4-conversation.js'),
  'es-kid-animales': ES_KIDS,
  'es-kid-colores': ES_KIDS,
  'es-kid-numeros': ES_KIDS,
  'es-kid-familia': ES_KIDS,
  'es-kid-cuerpo': ES_KIDS,
  'es-kid-comida': ES_KIDS,

  'en-1-pron': () => import('./modules/en-1-pron.js'),
  'en-1-vocab': () => import('./modules/en-1-vocab.js'),
  'en-2-articles': () => import('./modules/en-2-articles.js'),
  'en-2-temps': () => import('./modules/en-2-temps.js'),
  'en-3-phrasal': () => import('./modules/en-3-phrasal.js'),
  'en-3-fauxamis': () => import('./modules/en-3-fauxamis.js'),
  'en-4-modaux': () => import('./modules/en-4-modaux.js'),
  'en-4-conversation': () => import('./modules/en-4-conversation.js'),
  'en-kid-animals': EN_KIDS,
  'en-kid-colours': EN_KIDS,
  'en-kid-numbers': EN_KIDS,
  'en-kid-family': EN_KIDS,
  'en-kid-body': EN_KIDS,
  'en-kid-food': EN_KIDS,
};

const main = document.getElementById('main');

/* ------------------------------------------------------------------ routes */

route('/', () => {
  if (!isConfigured()) {
    go('/bienvenue', { replace: true });
    return;
  }
  setTitle(t('nav.home'));
  homeScreen(main);
});

route('/bienvenue', () => {
  setTitle(t('welcome.title'));
  welcomeScreen(main, {
    onDone: () => {
      renderShell();
      go('/', { replace: true });
    },
  });
});

route('/reglages', () => {
  setTitle(t('nav.settings'));
  settingsScreen(main);
});

route('/nouveautes', () => {
  setTitle(t('nav.news'));
  changelogScreen(main);
});

route('/level/:id/:mode', async ({ id, mode }) => {
  const level = findLevel(id);
  const load = LEVEL_VIEWS[id];

  if (!level || !load || !['lesson', 'exercise'].includes(mode)) {
    notFoundScreen(main);
    return;
  }

  setTitle(level.title);
  render(main, el('p.empty', { role: 'status' }, t('nav.loading')));

  try {
    const module = await load();
    const view = module.default;
    view[mode](main, { level });
  } catch (error) {
    console.error(error);
    render(
      main,
      el(
        'div.center-screen',
        el('h1.page-title', t('level.loadFailed')),
        el('p.page-lede', t('level.loadFailedHint')),
        el('a.btn.btn--primary', { href: '#/' }, t('notFound.action'))
      )
    );
  }
});

setNotFound(() => {
  setTitle(t('notFound.title'));
  notFoundScreen(main);
});

/* ------------------------------------------------------------------- boot */

function setTitle(section) {
  document.title = `${section} · ${t('app.name')}`;
}

onEachNavigation(() => {
  // Each route change is a new page as far as the learner is concerned: send
  // focus to <main> so screen readers and the keyboard start from the top.
  scrollTo({ top: 0, behavior: 'instant' });
  main.focus({ preventScroll: true });
});

initTheme();
initProfile();
initServiceWorker();

// The header shows the language, the profile and the theme, so it has to
// follow every one of them.
onThemeChange(renderHeader);
onProfileChange(renderHeader);

/**
 * Nothing renders before the string table is in memory. `t()` is synchronous
 * everywhere else — making every caller await would spread async through the
 * whole render tree for a fetch that happens once — so the one await lives
 * here, at the boot, and the tables are guaranteed loaded from then on.
 *
 * French is loaded alongside as the fallback table: a key missing from Arabic
 * then shows French rather than a bare identifier.
 */
(async () => {
  applyDocumentLocale();
  await Promise.all([loadLocale('fr'), loadLocale()]);
  renderShell();
  start();
})();

// Switching the interface language rebuilds everything: the chrome, and the
// current screen, which was rendered with the previous table.
onLocaleChange(() => {
  applyDocumentLocale();
  renderShell();
  refresh();
});
