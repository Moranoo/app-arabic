/**
 * Gestion du thème dark/light
 * Persistance via localStorage('theme')
 */

const STORAGE_KEY = 'theme';

export function getTheme() {
  return localStorage.getItem(STORAGE_KEY) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(STORAGE_KEY, theme);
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
