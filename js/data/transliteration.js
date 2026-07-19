// Approximate French -> Arabic phonetic transliteration for the "mon prénom
// en arabe" kids game. This is a fun, rule-based sound approximation — not
// a certified linguistic transliteration standard. French orthography has
// too many exceptions to get perfect with a table, so the goal is "reads
// close enough out loud", not academic precision.
//
// Matching strategy: at each position in the (lowercased) input, try the
// longest pattern first (2 chars, then 1) — a classic "maximal munch"
// tokenizer, so e.g. "ch" is consumed as one unit before falling back to
// "c" + "h" separately.

// A word never starts with a bare alif in real Arabic orthography — an
// initial vowel always carries a hamza. Checked before the general rules,
// only at position 0. Kept to hamza + short-vowel diacritic (no extra
// long-vowel letter) so it can't visually double up with what follows.
const INITIAL_VOWEL_RULES = [
  ['an', 'أَنْ'], ['am', 'أَمْ'], ['en', 'أَنْ'], ['em', 'أَمْ'],
  ['au', 'أُو'], ['eau', 'أُو'], ['ou', 'أُو'], ['ai', 'إِي'],
  ['â', 'آ'], ['a', 'أَ'], ['à', 'أَ'],
  ['é', 'إِ'], ['è', 'إِ'], ['ê', 'إِ'], ['e', 'إِ'],
  ['î', 'إِ'], ['ï', 'إِ'], ['i', 'إِ'],
  ['ô', 'أُ'], ['o', 'أُ'],
  ['û', 'أُ'], ['ù', 'أُ'], ['u', 'أُ']
];

const RULES_2 = [
  ['ch', 'ش'], ['ph', 'ف'], ['th', 'ت'], ['gn', 'نْي'], ['qu', 'ك'],
  ['ou', 'و'], ['oi', 'وا'], ['au', 'و'], ['eu', 'و'],
  ['en', 'ان'], ['em', 'ام'],
  ['ie', 'ي'], ['ay', 'اي'], ['ey', 'اي'],
  ['ce', 'س'], ['ci', 'سي'], ['cy', 'سي'],
  ['ge', 'ج'], ['gi', 'جي'], ['gy', 'جي'],
  ['ss', 'س']
];

const RULES_1 = [
  ['a', 'ا'], ['à', 'ا'], ['â', 'ا'],
  ['b', 'ب'],
  ['c', 'ك'], ['ç', 'س'],
  ['d', 'د'],
  ['e', ''], ['é', 'ي'], ['è', 'ي'], ['ê', 'ي'], ['ë', 'ي'],
  ['f', 'ف'],
  ['g', 'غ'],
  ['h', ''],
  ['i', 'ي'], ['î', 'ي'], ['ï', 'ي'],
  ['j', 'ج'],
  ['k', 'ك'],
  ['l', 'ل'],
  ['m', 'م'],
  ['n', 'ن'],
  ['o', 'و'], ['ô', 'و'],
  ['p', 'ب'],
  ['q', 'ك'],
  ['r', 'ر'],
  ['s', 'س'],
  ['t', 'ت'],
  ['u', 'و'], ['û', 'و'], ['ù', 'و'],
  ['v', 'ف'],
  ['w', 'و'],
  ['x', 'كس'],
  ['y', 'ي'],
  ['z', 'ز'],
  [' ', ' '], ['-', ' '], ["'", '']
];

function matchAt(text, pos, rules) {
  for (const [pattern, replacement] of rules) {
    if (text.startsWith(pattern, pos)) {
      return { length: pattern.length, replacement };
    }
  }
  return null;
}

/**
 * Transliterate a French word/name into an approximate Arabic spelling.
 * @param {string} input
 * @returns {string} Arabic text, or '' if input has nothing translatable.
 */
export function transliterate(input) {
  if (!input) return '';
  const text = input.toLowerCase().trim();
  let result = '';
  let pos = 0;
  let wordStart = true;

  while (pos < text.length) {
    if (text[pos] === ' ') {
      result += ' ';
      pos += 1;
      wordStart = true;
      continue;
    }

    if (wordStart) {
      const initial = matchAt(text, pos, INITIAL_VOWEL_RULES);
      if (initial) {
        result += initial.replacement;
        pos += initial.length;
        wordStart = false;
        continue;
      }
    }
    wordStart = false;

    const m2 = matchAt(text, pos, RULES_2);
    if (m2) { result += m2.replacement; pos += m2.length; continue; }

    const m1 = matchAt(text, pos, RULES_1);
    if (m1) { result += m1.replacement; pos += m1.length; continue; }

    // Unknown character (digit, emoji, etc.) — skip it
    pos += 1;
  }

  return result.trim();
}
