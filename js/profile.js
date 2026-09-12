/**
 * Gestion du profil (adulte / enfant)
 * Persistance via localStorage('app-profile')
 * Contrairement au thème, l'absence de valeur est un état à part entière :
 * elle déclenche l'écran de choix de profil au tout premier lancement.
 */

const STORAGE_KEY = 'app-profile';

export function getProfile() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function hasProfile() {
  return getProfile() !== null;
}

export function setProfile(profile) {
  try {
    localStorage.setItem(STORAGE_KEY, profile);
  } catch {
    // Storage blocked — the profile picker will just show again next visit.
  }
  document.documentElement.setAttribute('data-profile', profile);
}

export function clearProfile() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clean up if storage was never reachable.
  }
  document.documentElement.removeAttribute('data-profile');
}

export function isKid() {
  return getProfile() === 'kid';
}
