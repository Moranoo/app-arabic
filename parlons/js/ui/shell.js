/** Persistent chrome: the header and the footer, redrawn on state changes. */

import { el, render, toast } from './renderer.js';
import {
  getLangInfo,
  getProfile,
  PROFILES,
  isKid,
  langName,
  profileName,
} from '../profile.js';
import { cycleTheme, getThemePreference, themeLabel } from '../theme.js';
import { onVersion, getVersion } from '../update.js';
import { t } from '../i18n.js';

const THEME_ICON = { auto: '🌗', light: '☀️', dark: '🌙' };

export function renderShell() {
  renderHeader();
  renderFooter();
}

function renderHeader() {
  const header = document.getElementById('app-header');
  if (!header) return;

  const lang = getLangInfo();
  const profile = PROFILES[getProfile()];
  const theme = getThemePreference();

  const themeButton = el(
    'button.icon-btn',
    {
      type: 'button',
      'aria-label': t('theme.change', { name: themeLabel(theme) }),
      title: t('theme.changed', { name: themeLabel(theme) }),
      onclick: () => {
        const next = cycleTheme();
        renderHeader();
        toast(t('theme.changed', { name: themeLabel(next) }));
        // Focus is lost when the header is redrawn; put it back where it was.
        document.querySelector('#app-header [data-theme-button]')?.focus();
      },
      dataset: { themeButton: '' },
    },
    el('span', { 'aria-hidden': 'true' }, THEME_ICON[theme])
  );

  /*
   * Way back to the Arabic application, which links here from its own top bar.
   * Without it the link is one-way: once in Parlons the only exit is the
   * browser's back button, and a learner who arrived through a bookmark or an
   * installed PWA has no exit at all.
   *
   * A real <a>, not a button: we are leaving the application, so middle-click,
   * "open in a new tab" and the hover preview must behave like any other link.
   *
   * The href is RELATIVE. Parlons is served from a subfolder of the Arabic app
   * (…/app-arabic/parlons/), so `../` is its parent whatever the site is
   * deployed under; an absolute `/` would point at the domain root, which on
   * moranoo.github.io is not this site.
   */
  const arabicLink = el(
    'a.icon-btn',
    { href: '../', 'aria-label': t('nav.arabicAria'), title: t('nav.arabic') },
    el('span', { 'aria-hidden': 'true' }, '🌐')
  );

  render(
    header,
    el(
      'div.app-header__inner',
      el(
        'a.brand',
        { href: '#/', 'aria-label': `${t('app.name')} — ${t('nav.home')}` },
        el('span.brand__mark', { 'aria-hidden': 'true' }, lang ? lang.flag : '💬'),
        el('span', t('app.name'))
      ),
      el(
        'div.header-actions',
        lang &&
          el(
            'a.btn.btn--quiet',
            {
              href: '#/reglages',
              'aria-label': `${t('settings.target')} : ${langName()}${
                profile ? `, ${t('settings.profile')} : ${profileName()}` : ''
              }`,
            },
            el('span', { 'aria-hidden': 'true' }, isKid() ? profile.emoji : lang.flag),
            el('span', isKid() ? profileName() : langName())
          ),
        arabicLink,
        themeButton,
        el(
          'a.icon-btn',
          { href: '#/reglages', 'aria-label': t('nav.settings') },
          el('span', { 'aria-hidden': 'true' }, '⚙️')
        )
      )
    )
  );
}

function renderFooter() {
  const footer = document.getElementById('app-footer');
  if (!footer) return;

  const version = getVersion();
  render(
    footer,
    el(
      'p',
      el('a', { href: '#/nouveautes' }, t('nav.news')),
      ' · ',
      el('a', { href: '#/reglages' }, t('nav.settings')),
      ' · ',
      // Spelled out here, not just as the header globe: an icon alone does not
      // tell a learner that the other application is one click away.
      el('a', { href: '../' }, t('nav.arabic')),
      version ? ' · ' : null,
      version ? el('span', { lang: 'en', dir: 'ltr' }, `v${version.replace(/^v/, '')}`) : null
    )
  );
}

/** The version arrives asynchronously from the worker; refresh when it does. */
onVersion(() => renderFooter());

export { renderHeader, renderFooter };
