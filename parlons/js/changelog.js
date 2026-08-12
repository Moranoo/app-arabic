/**
 * Human-written release notes, newest first.
 *
 * The version *number* is not stored here: it comes from the service worker's
 * CACHE_VERSION, which is the single cache-busting lever. This file only says
 * what changed, in the learner's language rather than in commit-speak.
 *
 * Each entry carries only a date and a key. The text lives in the locale
 * tables, under `news.<key>.title` and `news.<key>.items` — the items being one
 * string split on `|`. Keeping the prose out of here is what stops the
 * changelog from being the one screen that never gets translated.
 */

import { t, tOr } from './i18n.js';

const ENTRIES = [
  { key: 'en', date: '2026-08-10' },
  { key: 'es', date: '2026-07-29' },
  { key: 'kids', date: '2026-07-27' },
  { key: 'first', date: '2026-07-27' },
];

/** Resolved against the current locale, so it follows a language switch. */
export function changelog() {
  return ENTRIES.map(({ key, date }) => ({
    date,
    title: t(`news.${key}.title`),
    items: tOr(`news.${key}.items`, t(`news.${key}.items`)).split('|'),
  }));
}
