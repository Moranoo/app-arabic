/**
 * Gestion du profil (adulte / enfant)
 * Persistance via localStorage('app-profile')
 * Contrairement au thème, l'absence de valeur est un état à part entière :
 * elle déclenche l'écran de choix de profil au tout premier lancement.
 */

const STORAGE_KEY = 'app-profile';

export function getProfile() {
  return localStorage.getItem(STORAGE_KEY);
}

export function hasProfile() {
  return getProfile() !== null;
}

export function setProfile(profile) {
  localStorage.setItem(STORAGE_KEY, profile);
  document.documentElement.setAttribute('data-profile', profile);
}

export function clearProfile() {
  localStorage.removeItem(STORAGE_KEY);
  document.documentElement.removeAttribute('data-profile');
}

export function isKid() {
  return getProfile() === 'kid';
}
