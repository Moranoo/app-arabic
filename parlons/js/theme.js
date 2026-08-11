/**
 * Theme. The initial value is applied by an inline script in index.html
 * before first paint; this module only owns changes made afterwards.
 */

import { readRaw, writeRaw } from './storage.js';
import { t } from './i18n.js';

const KEY = 'theme';
export const THEME_ORDER = ['auto', 'light', 'dark'];
const ORDER = THEME_ORDER;
const listeners = new Set();
const media = matchMedia('(prefers-color-scheme: dark)');

/** Localised label. A function, not a table: the locale changes at runtime. */
export function themeLabel(pref) {
  return t(`theme.${pref}`);
}

export function getThemePreference() {
  const value = readRaw(KEY, 'auto');
  return ORDER.includes(value) ? value : 'auto';
}

export function getEffectiveTheme() {
  const pref = getThemePreference();
  if (pref !== 'auto') return pref;
  return media.matches ? 'dark' : 'light';
}

export function setTheme(pref) {
  writeRaw(KEY, ORDER.includes(pref) ? pref : 'auto');
  apply();
}

/** Cycles auto → clair → sombre → auto, for the single header button. */
export function cycleTheme() {
  const next = ORDER[(ORDER.indexOf(getThemePreference()) + 1) % ORDER.length];
  setTheme(next);
  return next;
}

export function onThemeChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function apply() {
  const theme = getEffectiveTheme();
  document.documentElement.dataset.theme = theme;
  // Keep the browser UI (address bar, task switcher) in step with the app.
  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (meta) meta.content = theme === 'dark' ? '#131319' : '#f6f5f1';
  listeners.forEach((fn) => fn(theme));
}

export function initTheme() {
  // Only relevant while the preference is 'auto'; apply() re-reads it anyway.
  media.addEventListener('change', () => {
    if (getThemePreference() === 'auto') apply();
  });
  apply();
}
