/**
 * Interface language — the language the app *explains in*, as opposed to the
 * language it teaches.
 *
 * These are two independent axes and conflating them is the classic mistake:
 * a Moroccan learner studies English while being explained to in Arabic, and
 * the page then contains both a RTL interface and LTR foreign-language
 * fragments at the same time. Every helper here exists to keep those apart.
 *
 * Numerals stay Western (0-9) in both locales: Morocco writes them that way,
 * unlike the Mashriq. Switching to ٠١٢٣ would look foreign to the audience.
 */

import { readRaw, writeRaw } from './storage.js';

const KEY = 'locale';

export const LOCALES = {
  fr: { id: 'fr', name: 'Français', native: 'Français', dir: 'ltr', flag: '🇫🇷' },
  ar: { id: 'ar', name: 'Arabe', native: 'العربية', dir: 'rtl', flag: '🇲🇦' },
};

const DEFAULT = 'fr';

/** Loaded string tables, keyed by locale id. Populated by `loadLocale`. */
const tables = {};
const listeners = new Set();

export function getLocale() {
  const stored = readRaw(KEY);
  return LOCALES[stored] ? stored : DEFAULT;
}

export function getLocaleInfo() {
  return LOCALES[getLocale()];
}

/** Writing direction of the *interface*, not of the language being taught. */
export function dir() {
  return LOCALES[getLocale()].dir;
}

export function isRTL() {
  return dir() === 'rtl';
}

export async function setLocale(id) {
  if (!LOCALES[id] || id === getLocale()) return;
  writeRaw(KEY, id);
  await loadLocale(id);
  applyDocumentLocale();
  listeners.forEach((fn) => fn(id));
}

export function onLocaleChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Stamps the locale on <html>. The inline script in index.html does this too,
 * before first paint; this keeps it true after a runtime switch.
 */
export function applyDocumentLocale() {
  const info = getLocaleInfo();
  const root = document.documentElement;
  root.lang = info.id;
  root.dir = info.dir;
  root.dataset.locale = info.id;
}

/** Content phrase tables, keyed by the French source text. See locales/ar-content.js. */
const contentTables = {};

/** String tables are fetched on demand so a French user never downloads Arabic. */
export async function loadLocale(id = getLocale()) {
  if (tables[id]) return tables[id];
  const module = await import(`./locales/${id}.js`);
  tables[id] = module.strings;

  // French *is* the content, so it needs no phrase table.
  if (id !== DEFAULT) {
    try {
      const extra = await import(`./locales/${id}-content.js`);
      contentTables[id] = extra.content;
    } catch {
      // A locale may ship interface strings before any content is translated.
      contentTables[id] = {};
    }
  }
  return tables[id];
}

/**
 * Translates a *content* string — a question prompt, a lesson heading — from
 * its French source text.
 *
 * Unknown phrases come back unchanged, so a partially translated table shows
 * Arabic where it can and French where it cannot, instead of breaking.
 *
 * @param {string} text French source text
 */
export function tc(text) {
  if (!text || typeof text !== 'string') return text;
  return contentTables[getLocale()]?.[text] ?? text;
}

/**
 * Looks a string up. Missing keys fall back to French rather than to the raw
 * key: a half-translated build should read as a mixed-language app, not as a
 * screen full of `home.title`.
 *
 * @param {string} key
 * @param {Record<string, string|number>} [vars] `{n}` placeholders
 */
export function t(key, vars) {
  const locale = getLocale();
  const value = tables[locale]?.[key] ?? tables[DEFAULT]?.[key] ?? key;
  if (!vars) return value;
  return value.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match
  );
}

/**
 * Translates the *gloss* of an item, and only the gloss.
 *
 * The rule is already encoded in the data and costs nothing to apply: a string
 * carrying `lang` is in the language being taught and must never be touched;
 * a string without it is French explanation, and can be translated.
 *
 * That distinction matters more than it looks. "orange" is a French gloss and
 * an English word; translating by text alone would turn the English option
 * "orange" into Arabic and break the question.
 *
 * @param {{text: string, lang?: string}} item
 */
export function gloss(item) {
  if (!item) return '';
  return item.lang ? item.text : tc(item.text);
}

/**
 * Like `t()`, but falls back to a caller-supplied string instead of to the key.
 *
 * Needed wherever the French text is the source of truth and the translation is
 * an *override* — level titles live in `data/curriculum.js`, not in the string
 * tables, so a missing Arabic key must show the French title rather than
 * `curriculum.es-1-vocab.title`.
 */
export function tOr(key, fallback) {
  const locale = getLocale();
  return tables[locale]?.[key] ?? fallback;
}

/**
 * Picks a plural form. Arabic has six grammatical numbers; the app only ever
 * counts small quantities of questions and levels, so `one` / `other` covers
 * every string we actually have. Kept as a function so adding `few` later
 * does not mean hunting down call sites.
 */
export function plural(key, n, vars) {
  const form = n === 1 ? `${key}.one` : `${key}.other`;
  return t(form, { n, ...vars });
}
