/**
 * Text comparison shared by every engine that accepts typed answers.
 * Language-agnostic: it only knows about Unicode, never about vocabulary.
 */

/** Combining diacritical marks, written as escapes so the file stays ASCII. */
const COMBINING = new RegExp('[\\u0300-\\u036f]', 'g');

/** Lowercase, trimmed, single-spaced. Accents preserved. */
export function normalize(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/** Same, with accents stripped. Used to detect "right word, wrong accent". */
export function deaccent(value) {
  return normalize(value).normalize('NFD').replace(COMBINING, '').normalize('NFC');
}

/** Strips the punctuation that learners legitimately omit when typing. */
export function loose(value) {
  return deaccent(value).replace(/[.,!?;:¡¿'"()\-]/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Grades a typed answer against the expected string plus any accepted variants.
 * @returns {'exact'|'accent'|'loose'|'wrong'}
 *   'accent' means the letters are right but a written accent is missing or
 *   misplaced — worth its own message, since in Spanish that changes the word.
 */
export function gradeText(input, expected, alternatives = []) {
  const accepted = [expected, ...alternatives];
  if (accepted.some((a) => normalize(input) === normalize(a))) return 'exact';
  if (accepted.some((a) => deaccent(input) === deaccent(a))) return 'accent';
  if (accepted.some((a) => loose(input) === loose(a) && loose(a) !== '')) return 'loose';
  return 'wrong';
}
