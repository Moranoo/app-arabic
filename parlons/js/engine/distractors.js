/**
 * Distractor generation.
 *
 * A multiple-choice question is only worth answering if the wrong options are
 * tempting. Random picks from the pool produce questions you can answer
 * without knowing anything ("elephant" among three colours). So candidates are
 * ranked by how confusable they are with the right answer, and the top ones
 * win — with a deliberate slice of randomness so two runs never look alike.
 *
 * Nothing here knows what language it is looking at: confusability is measured
 * on the strings and on tags the data provides.
 */

import { shuffle } from './random.js';
import { deaccent } from './text.js';

const norm = deaccent;

/** Cheap edit-distance-ish score: shared prefix + shared length. */
function similarity(a, b) {
  const x = norm(a);
  const y = norm(b);
  if (x === y) return -Infinity; // never offer a duplicate of the answer
  let prefix = 0;
  while (prefix < x.length && prefix < y.length && x[prefix] === y[prefix]) prefix++;
  let suffix = 0;
  while (
    suffix < x.length - prefix &&
    suffix < y.length - prefix &&
    x[x.length - 1 - suffix] === y[y.length - 1 - suffix]
  ) {
    suffix++;
  }
  const lengthPenalty = Math.abs(x.length - y.length) * 0.4;
  return prefix * 1.6 + suffix * 1.2 - lengthPenalty;
}

/**
 * @param {object} answer  The correct item.
 * @param {object[]} pool  All candidate items (may include the answer).
 * @param {object} [opts]
 * @param {number} [opts.count=3]
 * @param {(item:object)=>string} [opts.textOf]  Field compared for confusability.
 * @param {(item:object)=>string} [opts.groupOf] Same-group items are preferred.
 * @returns {object[]} distractor items, never containing the answer.
 */
export function pickDistractors(answer, pool, opts = {}) {
  const { count = 3, textOf = (x) => x.text, groupOf = (x) => x.group } = opts;
  const answerText = norm(textOf(answer));
  const answerGroup = groupOf(answer);

  const seen = new Set([answerText]);
  const candidates = [];
  for (const item of pool) {
    const text = norm(textOf(item));
    if (seen.has(text)) continue;
    seen.add(text);
    const sameGroup = answerGroup !== undefined && groupOf(item) === answerGroup;
    candidates.push({
      item,
      // Same semantic group dominates: "azul" against other colours is a real
      // question, "azul" against "hermano" is a giveaway.
      score: (sameGroup ? 6 : 0) + similarity(textOf(answer), textOf(item)),
    });
  }

  candidates.sort((a, b) => b.score - a.score);
  // Draw from a window twice the needed size so the same three distractors do
  // not follow the same word forever.
  const window = shuffle(candidates.slice(0, Math.max(count * 3, count + 2)));
  return window.slice(0, count).map((c) => c.item);
}

/** Same idea, for plain strings. */
export function pickStringDistractors(answer, pool, count = 3) {
  return pickDistractors({ text: answer }, pool.map((text) => ({ text })), {
    count,
    textOf: (x) => x.text,
    groupOf: () => undefined,
  }).map((x) => x.text);
}
