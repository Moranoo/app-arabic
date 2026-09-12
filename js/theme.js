/**
 * Gestion du thème dark/light
 * Persistance via localStorage('theme')
 */

const STORAGE_KEY = 'theme';

export function getTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'light';
  } catch {
    return 'light';
  }
}

export function setTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage blocked (private mode, locked-down browser) — the app still
    // works for this session, it just won't remember the choice next visit.
  }
  document.documentElement.setAttribute('data-theme', theme);
  const mc = document.getElementById('meta-theme-color');
  if (mc) mc.content = theme === 'dark' ? '#1A1A2E' : '#F5F0EB';
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}

export function isDark() {
  return getTheme() === 'dark';
}
