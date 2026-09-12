/**
 * Gestion de la progression de l'utilisateur
 * Persistance via localStorage('arabic-progress')
 * Structure : { levelId: { stars: 1-3, score: 7, total: 10, completedAt: ISO } }
 */

const STORAGE_KEY = 'arabic-progress';

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function save(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage blocked or full — progress just won't persist this session.
  }
}

export function getProgress() {
  return load();
}

export function getLevelProgress(levelId) {
  return load()[levelId] || null;
}

export function saveLevelProgress(levelId, score, total) {
  const data = load();
  const percentage = Math.round((score / total) * 100);
  let stars = 1;
  if (percentage >= 80) stars = 3;
  else if (percentage >= 50) stars = 2;

  // Conserver le meilleur score uniquement
  const existing = data[levelId];
  if (!existing || stars > existing.stars || (stars === existing.stars && score > existing.score)) {
    data[levelId] = {
      stars,
      score,
      total,
      percentage,
      completedAt: new Date().toISOString()
    };
    save(data);
  }

  return data[levelId];
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clean up if storage was never reachable.
  }
}
