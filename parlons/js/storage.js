/**
 * localStorage behind a guard. Safari in private mode and locked-down
 * corporate profiles throw on access, and a learning app losing its progress
 * is far better than one that refuses to boot.
 */

const PREFIX = 'parlons.';
let memory = new Map();
let available = null;

function usable() {
  if (available !== null) return available;
  try {
    const probe = `${PREFIX}__probe`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    available = true;
  } catch {
    available = false;
  }
  return available;
}

export function readRaw(key, fallback = null) {
  if (!usable()) return memory.has(key) ? memory.get(key) : fallback;
  const value = localStorage.getItem(PREFIX + key);
  return value === null ? fallback : value;
}

export function writeRaw(key, value) {
  if (!usable()) {
    memory.set(key, value);
    return;
  }
  try {
    localStorage.setItem(PREFIX + key, value);
  } catch {
    // Quota exceeded: degrade to session memory rather than crash mid-exercise.
    memory.set(key, value);
  }
}

export function readJson(key, fallback) {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return parsed === null ? fallback : parsed;
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  writeRaw(key, JSON.stringify(value));
}

export function remove(key) {
  memory.delete(key);
  if (usable()) localStorage.removeItem(PREFIX + key);
}

/** Used by "tout effacer" in the settings screen. */
export function clearAll() {
  memory = new Map();
  if (!usable()) return;
  const doomed = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) doomed.push(key);
  }
  doomed.forEach((key) => localStorage.removeItem(key));
}
