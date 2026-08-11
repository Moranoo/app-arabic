/**
 * Tiny inline markup for lesson data.
 *
 *   *tónica*   → highlighted syllable (the stressed one)
 *   ~h~        → struck-through letter (silent in speech)
 *
 * Data files need to point at *part* of a word — the tonic syllable, the mute
 * h — without embedding HTML. Two markers cover every case in the curriculum,
 * and `plain()` recovers the clean string for `lang=` text and speech.
 */

import { el } from './renderer.js';

const TOKEN = /(\*[^*]+\*|~[^~]+~)/g;

/** Marked-up string → array of nodes/strings. */
export function inline(source) {
  const parts = String(source ?? '').split(TOKEN);
  return parts.filter(Boolean).map((part) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return el('span.tonic', part.slice(1, -1));
    }
    if (part.startsWith('~') && part.endsWith('~')) {
      // Still announced: the learner needs the spelling even though the
      // letter is not pronounced.
      return el('span.silent', part.slice(1, -1));
    }
    return part;
  });
}

/** Marked-up string → the plain word, safe to speak or to put in `lang=`. */
export function plain(source) {
  return String(source ?? '').replace(/[*~]/g, '');
}
