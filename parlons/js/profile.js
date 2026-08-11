/**
 * The two choices made at launch: which language, and which profile.
 * Both are independent of progress, which is stored per language.
 */

import { readRaw, writeRaw } from './storage.js';
import { t } from './i18n.js';

/**
 * Structural facts about each language. Display names are NOT stored here:
 * "Espagnol" and "الإسبانية" are the same language, and hard-coding one of
 * them would force a French word into an Arabic sentence. Use `langName()`.
 */
export const LANGS = {
  es: {
    id: 'es',
    flag: '🇪🇸',
    /** BCP-47 tag for `lang=` attributes and speech synthesis. */
    tag: 'es-ES',
    /** Accepted voice prefixes, best first. */
    voicePrefixes: ['es-ES', 'es-MX', 'es-US', 'es-AR', 'es'],
    hello: '¡Hola!',
  },
  en: {
    id: 'en',
    flag: '🇬🇧',
    tag: 'en-GB',
    voicePrefixes: ['en-GB', 'en-US', 'en-AU', 'en-IE', 'en'],
    hello: 'Hello!',
  },
};

export const PROFILES = {
  adult: { id: 'adult', emoji: '🎓' },
  kid: { id: 'kid', emoji: '🧸' },
};

/** Localised display name of a studied language. */
export function langName(id = getLang()) {
  return id ? t(`lang.${id}`) : '';
}

/** Localised display name of a profile. */
export function profileName(id = getProfile()) {
  return id ? t(`profile.${id}`) : '';
}

const listeners = new Set();

export function getLang() {
  const value = readRaw('lang');
  return LANGS[value] ? value : null;
}

export function getLangInfo() {
  return LANGS[getLang()] || null;
}

export function setLang(id) {
  if (!LANGS[id]) return;
  writeRaw('lang', id);
  document.documentElement.dataset.lang = id;
  notify();
}

export function getProfile() {
  const value = readRaw('profile');
  return PROFILES[value] ? value : null;
}

export function setProfile(id) {
  if (!PROFILES[id]) return;
  writeRaw('profile', id);
  document.documentElement.dataset.profile = id;
  notify();
}

export function isKid() {
  return getProfile() === 'kid';
}

/** True once both choices exist; the app routes to onboarding otherwise. */
export function isConfigured() {
  return Boolean(getLang() && getProfile());
}

export function onProfileChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach((fn) => fn({ lang: getLang(), profile: getProfile() }));
}

export function initProfile() {
  const lang = getLang();
  const profile = getProfile();
  if (lang) document.documentElement.dataset.lang = lang;
  if (profile) document.documentElement.dataset.profile = profile;
}
