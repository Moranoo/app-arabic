/** The screens that are not levels: onboarding, home, settings, changelog. */

import { el, render, toast } from './renderer.js';
import { pageHeading, progressBar, backLink, speakButton } from './controls.js';
import {
  LANGS,
  PROFILES,
  getLang,
  getLangInfo,
  getProfile,
  setLang,
  setProfile,
  isKid,
  langName,
  profileName,
} from '../profile.js';
import { levelGroups, levelsFor, kidsFor, levelTitle, levelDesc } from '../data/curriculum.js';
import { levelCompletion, languageCompletion, getEntry, resetLanguage } from '../progress.js';
import { getThemePreference, setTheme, themeLabel, THEME_ORDER } from '../theme.js';
import { t, plural, LOCALES, getLocale, setLocale } from '../i18n.js';
import { getRate, setRate, pickVoice, hasVoice } from '../audio/speech.js';
import { changelog } from '../changelog.js';
import { checkForUpdate, getVersion } from '../update.js';
import { clearAll } from '../storage.js';
import { go } from '../router.js';

/* ----------------------------------------------------------------- welcome */

/**
 * Survives a re-render of the welcome screen. Picking the explanation language
 * redraws the whole route in that language — which is the clearest possible
 * confirmation — but a local `draft` would be reconstructed empty and silently
 * discard the choices already made.
 */
let welcomeDraft = null;

export function welcomeScreen(container, { onDone }) {
  const draft =
    welcomeDraft ?? (welcomeDraft = { lang: getLang(), profile: getProfile() });
  draft.locale = getLocale();

  const start = el(
    'button.btn.btn--primary.btn--lg',
    {
      type: 'button',
      disabled: true,
      onclick: () => {
        setLang(draft.lang);
        setProfile(draft.profile);
        welcomeDraft = null;
        onDone();
      },
    },
    t('welcome.start')
  );

  function refresh() {
    start.disabled = !(draft.lang && draft.profile);
    container.querySelectorAll('[data-pick]').forEach((node) => {
      const [group, value] = node.dataset.pick.split(':');
      node.setAttribute('aria-pressed', String(draft[group] === value));
    });
  }

  function pickGroup(group, entries, { onPick } = {}) {
    return el(
      'div.grid-two',
      { role: 'group' },
      entries.map((entry) =>
        el(
          'button.pick',
          {
            type: 'button',
            'aria-pressed': 'false',
            dataset: { pick: `${group}:${entry.value}` },
            onclick: () => {
              draft[group] = entry.value;
              refresh();
              onPick?.(entry.value);
            },
          },
          el('span.pick__emoji', { 'aria-hidden': 'true' }, entry.emoji),
          el('span', entry.label),
          entry.hint && el('span.pick__hint', entry.hint)
        )
      )
    );
  }

  render(
    container,
    el(
      'div.stack-lg.anim-screen',
      pageHeading(t('welcome.title'), { lede: t('welcome.lede') }),
      el(
        'section.stack',
        el('h2.section-title', t('welcome.askTarget')),
        pickGroup('lang', [
          { value: 'es', emoji: LANGS.es.flag, label: t('lang.es'), hint: '¡Hola!' },
          { value: 'en', emoji: LANGS.en.flag, label: t('lang.en'), hint: 'Hello!' },
        ])
      ),
      // The explanation language is a separate axis from the studied one, and
      // it takes effect immediately: the rest of this very screen is redrawn in
      // the chosen language, which is the clearest possible confirmation.
      el(
        'section.stack',
        el('h2.section-title', t('welcome.askLocale')),
        pickGroup(
          'locale',
          Object.values(LOCALES).map((locale) => ({
            value: locale.id,
            emoji: locale.flag,
            label: locale.native,
          })),
          { onPick: (value) => setLocale(value) }
        )
      ),
      el(
        'section.stack',
        el('h2.section-title', t('welcome.askProfile')),
        pickGroup('profile', [
          {
            value: 'adult',
            emoji: PROFILES.adult.emoji,
            label: t('profile.adult'),
            hint: t('profile.adultHint'),
          },
          {
            value: 'kid',
            emoji: PROFILES.kid.emoji,
            label: t('profile.kid'),
            hint: t('profile.kidHint'),
          },
        ])
      ),
      el('div.row', start)
    )
  );

  refresh();
}

/* -------------------------------------------------------------------- home */

export function homeScreen(container) {
  const lang = getLang();
  const info = getLangInfo();
  if (isKid()) {
    kidHome(container, lang, info);
    return;
  }

  const levels = levelsFor(lang);
  const overall = languageCompletion(lang, levels.map((level) => level.id));

  render(
    container,
    el(
      'div.stack-lg.anim-screen',
      el(
        'div.stack',
        { style: { '--flow': 'var(--space-2)' } },
        el(
          'div.row',
          el('h1.page-title', t('home.title', { lang: langName(lang) })),
          speakButton(info.hello, lang, { label: '' })
        ),
        el(
          'div.stack',
          { style: { '--flow': 'var(--space-2)' } },
          progressBar(overall, { label: t('home.progress'), ok: overall > 0.8 }),
          el('p.page-lede', progressSentence(overall))
        )
      ),
      levelGroups(lang).map(([number, group]) => renderGroup(number, group, lang))
    )
  );
}

/**
 * Kid home: one row of big picture tiles, no bars, no percentages, no
 * "bientôt" placeholders. A child does not need to be told what they cannot
 * play yet.
 */
function kidHome(container, lang, info) {
  const activities = kidsFor(lang).filter((activity) => activity.ready);

  render(
    container,
    el(
      'div.stack-lg.anim-screen',
      el(
        'div.row',
        el('h1.page-title', t('home.kidTitle')),
        speakButton(info.hello, lang, { label: '' })
      ),
      activities.length
        ? el(
            'div.grid-cards',
            activities.map((activity) =>
              el(
                'a.pick',
                { href: `#/level/${activity.id}/lesson` },
                el('span.pick__emoji', { 'aria-hidden': 'true' }, activity.emoji),
                el('span', levelTitle(activity))
              )
            )
          )
        : el('p.empty', t('home.kidEmpty', { lang: langName(lang) }))
    )
  );
}

function progressSentence(ratio) {
  const percent = Math.round(ratio * 100);
  if (percent === 0) return t('home.start');
  if (percent < 40) return t('home.began', { percent });
  if (percent < 80) return t('home.keepGoing', { percent });
  return t('home.almost', { percent });
}

function renderGroup(number, group, lang) {
  return el(
    'section.stack',
    el('h2.section-title', t('home.level', { n: number })),
    el(
      'div.grid-cards',
      group.map((level) => levelCard(level, lang))
    )
  );
}

function levelCard(level, lang) {
  if (!level.ready) {
    return el(
      'div.level-card',
      { style: { opacity: '0.6' } },
      el(
        'div.level-card__top',
        el('span', { 'aria-hidden': 'true', style: { fontSize: '1.6rem' } }, level.emoji),
        el('span.badge', t('home.soon'))
      ),
      el('h3.level-card__title', levelTitle(level)),
      el('p.level-card__desc', levelDesc(level))
    );
  }

  const entry = getEntry(lang, level.id);
  const done = levelCompletion(lang, level.id);

  return el(
    'a.level-card',
    { href: `#/level/${level.id}/lesson` },
    el(
      'div.level-card__top',
      el('span', { 'aria-hidden': 'true', style: { fontSize: '1.6rem' } }, level.emoji),
      entry.lessonDone && el('span.badge.badge--ok', t('home.lessonDone'))
    ),
    el('h3.level-card__title', levelTitle(level)),
    el('p.level-card__desc', levelDesc(level)),
    el(
      'div.stack',
      { style: { '--flow': 'var(--space-2)' } },
      progressBar(done, { label: `${t('home.progress')} — ${levelTitle(level)}`, ok: done > 0.8 }),
      entry.runs > 0 &&
        el(
          'p.level-card__desc',
          `${t('home.best', { percent: Math.round(entry.best * 100) })} · ${plural(
            'home.runs',
            entry.runs
          )}`
        )
    )
  );
}

/* ---------------------------------------------------------------- settings */

export function settingsScreen(container) {
  const lang = getLang();

  function segmented(label, options, value, onPick) {
    return el(
      'div.stack',
      { style: { '--flow': 'var(--space-2)' } },
      el('h3.section-title', label),
      el(
        'div.segmented',
        { role: 'group', 'aria-label': label },
        options.map((option) =>
          el(
            'button.segmented__item',
            {
              type: 'button',
              'aria-pressed': String(option.value === value),
              onclick: () => onPick(option.value),
            },
            option.label
          )
        )
      )
    );
  }

  const rate = getRate();
  const rateOutput = el('output', { for: 'rate' }, `${rate.toFixed(1)}×`);

  render(
    container,
    el(
      'div.stack-lg.anim-screen',
      backLink('/', t('nav.back')),
      pageHeading(t('settings.title')),

      el(
        'div.card.stack',
        segmented(
          t('settings.target'),
          Object.values(LANGS).map((l) => ({ value: l.id, label: `${l.flag} ${langName(l.id)}` })),
          lang,
          (value) => {
            setLang(value);
            settingsScreen(container);
          }
        ),
        // Changing this one re-renders the entire app, so it does not call
        // settingsScreen itself: onLocaleChange in app.js re-runs the route.
        segmented(
          t('settings.locale'),
          Object.values(LOCALES).map((l) => ({ value: l.id, label: `${l.flag} ${l.native}` })),
          getLocale(),
          (value) => setLocale(value)
        ),
        segmented(
          t('settings.profile'),
          Object.values(PROFILES).map((p) => ({
            value: p.id,
            label: `${p.emoji} ${profileName(p.id)}`,
          })),
          getProfile(),
          (value) => {
            setProfile(value);
            settingsScreen(container);
          }
        ),
        segmented(
          t('settings.theme'),
          THEME_ORDER.map((value) => ({ value, label: themeLabel(value) })),
          getThemePreference(),
          (value) => {
            setTheme(value);
            settingsScreen(container);
          }
        )
      ),

      el(
        'div.card.stack',
        el('h3.section-title', t('settings.voice')),
        hasVoice(lang)
          ? el(
              'p.level-card__desc',
              t('settings.voiceFound', {
                name: `${pickVoice(lang)?.name || '—'} (${pickVoice(lang)?.lang || ''})`,
              })
            )
          : el('p.note', t('settings.voiceMissing')),
        el(
          'div.stack',
          { style: { '--flow': 'var(--space-2)' } },
          el('label', { for: 'rate' }, t('settings.rate')),
          el(
            'div.row',
            el('input', {
              id: 'rate',
              type: 'range',
              min: '0.4',
              max: '1.2',
              step: '0.1',
              value: String(rate),
              style: { flex: '1' },
              oninput: (event) => {
                const value = Number(event.target.value);
                setRate(value);
                rateOutput.textContent = `${value.toFixed(1)}×`;
              },
            }),
            rateOutput
          ),
          speakButton(LANGS[lang].hello, lang, { label: t('settings.testVoice') })
        )
      ),

      el(
        'div.card.stack',
        el('h3.section-title', t('settings.app')),
        el(
          'p.level-card__desc',
          t('settings.version', { version: getVersion() || t('unknown') })
        ),
        el(
          'div.row',
          el('a.btn.btn--ghost', { href: '#/nouveautes' }, t('nav.news')),
          el(
            'button.btn.btn--ghost',
            {
              type: 'button',
              onclick: async () => {
                const found = await checkForUpdate();
                toast(found ? t('settings.updateFound') : t('settings.upToDate'));
              },
            },
            t('settings.checkUpdate')
          )
        )
      ),

      el(
        'div.card.stack',
        el('h3.section-title', t('settings.progress')),
        el('p.level-card__desc', t('settings.progressNote')),
        el(
          'div.row',
          el(
            'button.btn.btn--ghost',
            {
              type: 'button',
              onclick: (event) =>
                confirmTwice(event.target, t('settings.progress'), () => {
                  resetLanguage(lang);
                  toast(t('settings.resetDone'));
                  settingsScreen(container);
                }),
            },
            t('settings.reset', { lang: langName(lang) })
          ),
          el(
            'button.btn.btn--quiet',
            {
              type: 'button',
              onclick: (event) =>
                confirmTwice(event.target, t('settings.resetAll'), () => {
                  clearAll();
                  location.hash = '#/';
                  location.reload();
                }),
            },
            t('settings.resetAll')
          )
        )
      )
    )
  );
}

/**
 * Destructive actions ask twice, in place. A native confirm() would work but
 * is blocked in some installed-PWA contexts and reads badly on mobile.
 */
function confirmTwice(button, label, action) {
  if (button.dataset.armed === 'true') {
    action();
    return;
  }
  const original = button.textContent;
  button.dataset.armed = 'true';
  button.textContent = t('settings.confirm', { action: label });
  setTimeout(() => {
    if (!button.isConnected) return;
    button.dataset.armed = 'false';
    button.textContent = original;
  }, 4000);
}

/* --------------------------------------------------------------- changelog */

export function changelogScreen(container) {
  render(
    container,
    el(
      'div.stack-lg.anim-screen',
      backLink('/', t('nav.back')),
      pageHeading(t('news.title'), {
        lede: t('news.installed', { version: getVersion() || t('unknown') }),
      }),
      changelog().map((entry) =>
        el(
          'section.card.stack',
          { style: { '--flow': 'var(--space-3)' } },
          el(
            'div.row.row--between',
            el('h2.section-title', entry.title),
            el('span.badge', formatDate(entry.date))
          ),
          el(
            'ul.lesson__list',
            entry.items.map((item) => el('li', item))
          )
        )
      )
    )
  );
}

function formatDate(iso) {
  const [year, month, day] = iso.split('-');
  return `${day}/${month}/${year}`;
}

/* --------------------------------------------------------------- not found */

export function notFoundScreen(container) {
  render(
    container,
    el(
      'div.center-screen.anim-screen',
      el('p', { style: { fontSize: '3rem' }, 'aria-hidden': 'true' }, '🧭'),
      el('h1.page-title', t('notFound.title')),
      el('p.page-lede', t('notFound.lede')),
      el(
        'button.btn.btn--primary',
        { type: 'button', onclick: () => go('/') },
        t('notFound.action')
      )
    )
  );
}
