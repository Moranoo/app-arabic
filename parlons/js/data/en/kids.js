/**
 * English, kid profile — the same six themes as the Spanish side.
 *
 * Deliberately a mirror of `data/es/kids.js`: a child switching languages
 * should meet a screen they already know how to use, with only the words
 * changed. Same constraints — no dense text, no score, and a picture that
 * identifies its word without a caption.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'en';

export const themes = [
  {
    id: 'animals',
    title: 'Les animaux',
    emoji: '🐶',
    words: [
      { en: 'dog', fr: 'chien', art: '🐶' },
      { en: 'cat', fr: 'chat', art: '🐱' },
      { en: 'bird', fr: 'oiseau', art: '🐦' },
      { en: 'fish', fr: 'poisson', art: '🐠' },
      { en: 'horse', fr: 'cheval', art: '🐴' },
      { en: 'cow', fr: 'vache', art: '🐮' },
      { en: 'pig', fr: 'cochon', art: '🐷' },
      { en: 'elephant', fr: 'éléphant', art: '🐘' },
      { en: 'lion', fr: 'lion', art: '🦁' },
      { en: 'bear', fr: 'ours', art: '🐻' },
      { en: 'rabbit', fr: 'lapin', art: '🐰' },
      { en: 'frog', fr: 'grenouille', art: '🐸' },
    ],
  },
  {
    id: 'colours',
    title: 'Les couleurs',
    emoji: '🎨',
    words: [
      { en: 'red', fr: 'rouge', art: { color: '#dc2626' } },
      { en: 'blue', fr: 'bleu', art: { color: '#2563eb' } },
      { en: 'green', fr: 'vert', art: { color: '#16a34a' } },
      { en: 'yellow', fr: 'jaune', art: { color: '#facc15' } },
      { en: 'orange', fr: 'orange', art: { color: '#ea580c' } },
      { en: 'pink', fr: 'rose', art: { color: '#ec4899' } },
      { en: 'purple', fr: 'violet', art: { color: '#7c3aed' } },
      { en: 'brown', fr: 'marron', art: { color: '#92400e' } },
      { en: 'black', fr: 'noir', art: { color: '#111827' } },
      { en: 'white', fr: 'blanc', art: { color: '#f8fafc' } },
    ],
  },
  {
    id: 'numbers',
    title: 'Les chiffres',
    emoji: '🔢',
    words: [
      { en: 'one', fr: '1', art: { pips: 1 } },
      { en: 'two', fr: '2', art: { pips: 2 } },
      { en: 'three', fr: '3', art: { pips: 3 } },
      { en: 'four', fr: '4', art: { pips: 4 } },
      { en: 'five', fr: '5', art: { pips: 5 } },
      { en: 'six', fr: '6', art: { pips: 6 } },
      { en: 'seven', fr: '7', art: { pips: 7 } },
      { en: 'eight', fr: '8', art: { pips: 8 } },
      { en: 'nine', fr: '9', art: { pips: 9 } },
      { en: 'ten', fr: '10', art: { pips: 10 } },
    ],
  },
  {
    id: 'family',
    title: 'La famille',
    emoji: '👨‍👩‍👧',
    words: [
      { en: 'daddy', fr: 'papa', art: '👨' },
      { en: 'mummy', fr: 'maman', art: '👩' },
      { en: 'grandpa', fr: 'papi', art: '👴' },
      { en: 'grandma', fr: 'mamie', art: '👵' },
      { en: 'brother', fr: 'frère', art: '👦' },
      { en: 'sister', fr: 'sœur', art: '👧' },
      { en: 'baby', fr: 'bébé', art: '👶' },
    ],
  },
  {
    id: 'body',
    title: 'Le corps',
    emoji: '✋',
    words: [
      { en: 'eye', fr: 'œil', art: '👁️' },
      { en: 'nose', fr: 'nez', art: '👃' },
      { en: 'mouth', fr: 'bouche', art: '👄' },
      { en: 'ear', fr: 'oreille', art: '👂' },
      { en: 'hand', fr: 'main', art: '✋' },
      { en: 'foot', fr: 'pied', art: '🦶' },
      { en: 'leg', fr: 'jambe', art: '🦵' },
      { en: 'arm', fr: 'bras', art: '💪' },
      { en: 'tooth', fr: 'dent', art: '🦷' },
      { en: 'tongue', fr: 'langue', art: '👅' },
    ],
  },
  {
    id: 'food',
    title: 'À manger',
    emoji: '🍎',
    words: [
      { en: 'apple', fr: 'pomme', art: '🍎' },
      { en: 'banana', fr: 'banane', art: '🍌' },
      { en: 'grapes', fr: 'raisins', art: '🍇' },
      { en: 'carrot', fr: 'carotte', art: '🥕' },
      { en: 'bread', fr: 'pain', art: '🍞' },
      { en: 'cheese', fr: 'fromage', art: '🧀' },
      { en: 'milk', fr: 'lait', art: '🥛' },
      { en: 'egg', fr: 'œuf', art: '🥚' },
      { en: 'rice', fr: 'riz', art: '🍚' },
      { en: 'tomato', fr: 'tomate', art: '🍅' },
      { en: 'chicken', fr: 'poulet', art: '🍗' },
      { en: 'cake', fr: 'gâteau', art: '🍰' },
    ],
  },
];

export function findTheme(id) {
  return themes.find((theme) => theme.id === id) || null;
}

/* --------------------------------------------------------------- activités */

export function buildKidQuestions(themeId) {
  const theme = findTheme(themeId);
  if (!theme) return [];
  return shuffle([...pointing(theme), ...pairing(theme), ...cards(theme)]);
}

/** Hear the word, tap the right picture. */
function pointing(theme) {
  return theme.words.map((word) => {
    const others = sample(
      theme.words.filter((other) => other.en !== word.en),
      3
    );
    return {
      type: 'listen',
      id: `en-kid-point-${theme.id}-${word.en}`,
      mode: 'choose',
      kicker: 'Écoute, puis touche la bonne image',
      audio: { text: word.en, lang: LANG },
      options: shuffle([
        { text: word.fr, art: word.art, correct: true },
        ...others.map((other) => ({
          text: other.fr,
          art: other.art,
          why: t('explain.kidWrong', { a: other.fr, b: other.en }),
        })),
      ]),
      explain: t('explain.thatIs', { a: word.en, b: word.fr }),
      reviewLabel: word.en,
      reviewLang: LANG,
    };
  });
}

/** Four pictures, four words, join them up. */
function pairing(theme) {
  const chunks = [];
  const list = shuffle(theme.words);
  for (let i = 0; i + 4 <= list.length; i += 4) {
    const slice = list.slice(i, i + 4);
    chunks.push({
      type: 'match',
      id: `en-kid-pair-${theme.id}-${i}`,
      kicker: 'Relie chaque image à son mot',
      pairs: slice.map((word) => ({
        a: { text: word.fr, art: word.art },
        b: { text: word.en, lang: LANG },
      })),
      explain: 'Bien joué !',
      reviewLabel: theme.title,
    });
  }
  return chunks;
}

/** Look, say it out loud, then check. */
function cards(theme) {
  return sample(theme.words, Math.min(6, theme.words.length)).map((word) => ({
    type: 'flashcard',
    id: `en-kid-card-${theme.id}-${word.en}`,
    front: { text: word.fr, art: word.art },
    hint: 'Dis-le en anglais !',
    back: { text: word.en, lang: LANG },
    audio: { text: word.en, lang: LANG },
    reviewLabel: word.en,
    reviewLang: LANG,
  }));
}
