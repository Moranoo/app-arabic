/**
 * Progress, keyed by language then level id.
 *
 * Scores are stored as a ratio rather than a raw count so that changing how
 * many questions a level generates never invalidates old results. The kid
 * profile writes `seen` only: no score is ever recorded for children.
 */

import { readJson, writeJson } from './storage.js';

const KEY = 'progress';
const listeners = new Set();

const EMPTY_ENTRY = {
  lessonDone: false,
  runs: 0,
  best: 0,
  last: 0,
  updatedAt: null,
};

function readAll() {
  const data = readJson(KEY, {});
  return data && typeof data === 'object' ? data : {};
}

export function getEntry(lang, levelId) {
  const entry = readAll()?.[lang]?.[levelId];
  return { ...EMPTY_ENTRY, ...(entry || {}) };
}

function update(lang, levelId, patch) {
  const all = readAll();
  if (!all[lang]) all[lang] = {};
  all[lang][levelId] = {
    ...EMPTY_ENTRY,
    ...(all[lang][levelId] || {}),
    ...patch,
    updatedAt: Date.now(),
  };
  writeJson(KEY, all);
  listeners.forEach((fn) => fn(lang, levelId));
  return all[lang][levelId];
}

export function markLessonDone(lang, levelId) {
  return update(lang, levelId, { lessonDone: true });
}

/**
 * @param {number} ratio  correct / total, in [0,1]
 */
export function recordRun(lang, levelId, ratio) {
  const previous = getEntry(lang, levelId);
  const clamped = Math.max(0, Math.min(1, ratio));
  return update(lang, levelId, {
    runs: previous.runs + 1,
    last: clamped,
    best: Math.max(previous.best, clamped),
  });
}

/** Kid profile: record that the activity was played, never how well. */
export function markPlayed(lang, levelId) {
  const previous = getEntry(lang, levelId);
  return update(lang, levelId, { runs: previous.runs + 1 });
}

/** 0 → untouched, 1 → lesson read and exercises mastered. */
export function levelCompletion(lang, levelId) {
  const entry = getEntry(lang, levelId);
  return Math.max(0, Math.min(1, (entry.lessonDone ? 0.3 : 0) + entry.best * 0.7));
}

export function languageCompletion(lang, levelIds) {
  if (!levelIds.length) return 0;
  const total = levelIds.reduce((sum, id) => sum + levelCompletion(lang, id), 0);
  return total / levelIds.length;
}

export function onProgressChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function resetLanguage(lang) {
  const all = readAll();
  delete all[lang];
  writeJson(KEY, all);
  listeners.forEach((fn) => fn(lang, null));
}
