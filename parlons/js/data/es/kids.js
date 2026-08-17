/**
 * Spanish, kid profile — one short themed activity per screen.
 *
 * Design constraints that shape everything here:
 *  - the Latin alphabet is already known, so nothing traces letters;
 *  - no dense text, no score, no penalty — a wrong tap simply invites another;
 *  - a picture must identify its word on its own. Anything that needs a
 *    caption to be understood is not used as a picture.
 *
 * Colours are shown as actual colours and numbers as countable dots, which is
 * why `art` is a spec object rather than always an emoji.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'es';

export const themes = [
  {
    id: 'animales',
    title: 'Les animaux',
    emoji: '🐶',
    words: [
      { es: 'perro', fr: 'chien', art: '🐶' },
      { es: 'gato', fr: 'chat', art: '🐱' },
      { es: 'pájaro', fr: 'oiseau', art: '🐦' },
      { es: 'pez', fr: 'poisson', art: '🐠' },
      { es: 'caballo', fr: 'cheval', art: '🐴' },
      { es: 'vaca', fr: 'vache', art: '🐮' },
      { es: 'cerdo', fr: 'cochon', art: '🐷' },
      { es: 'elefante', fr: 'éléphant', art: '🐘' },
      { es: 'león', fr: 'lion', art: '🦁' },
      { es: 'oso', fr: 'ours', art: '🐻' },
      { es: 'conejo', fr: 'lapin', art: '🐰' },
      { es: 'rana', fr: 'grenouille', art: '🐸' },
    ],
  },
  {
    id: 'colores',
    title: 'Les couleurs',
    emoji: '🎨',
    words: [
      { es: 'rojo', fr: 'rouge', art: { color: '#dc2626' } },
      { es: 'azul', fr: 'bleu', art: { color: '#2563eb' } },
      { es: 'verde', fr: 'vert', art: { color: '#16a34a' } },
      { es: 'amarillo', fr: 'jaune', art: { color: '#facc15' } },
      { es: 'naranja', fr: 'orange', art: { color: '#ea580c' } },
      { es: 'rosa', fr: 'rose', art: { color: '#ec4899' } },
      { es: 'morado', fr: 'violet', art: { color: '#7c3aed' } },
      { es: 'marrón', fr: 'marron', art: { color: '#92400e' } },
      { es: 'negro', fr: 'noir', art: { color: '#111827' } },
      { es: 'blanco', fr: 'blanc', art: { color: '#f8fafc' } },
    ],
  },
  {
    id: 'numeros',
    title: 'Les chiffres',
    emoji: '🔢',
    words: [
      { es: 'uno', fr: '1', art: { pips: 1 } },
      { es: 'dos', fr: '2', art: { pips: 2 } },
      { es: 'tres', fr: '3', art: { pips: 3 } },
      { es: 'cuatro', fr: '4', art: { pips: 4 } },
      { es: 'cinco', fr: '5', art: { pips: 5 } },
      { es: 'seis', fr: '6', art: { pips: 6 } },
      { es: 'siete', fr: '7', art: { pips: 7 } },
      { es: 'ocho', fr: '8', art: { pips: 8 } },
      { es: 'nueve', fr: '9', art: { pips: 9 } },
      { es: 'diez', fr: '10', art: { pips: 10 } },
    ],
  },
  {
    id: 'familia',
    title: 'La famille',
    emoji: '👨‍👩‍👧',
    words: [
      { es: 'padre', fr: 'papa', art: '👨' },
      { es: 'madre', fr: 'maman', art: '👩' },
      { es: 'abuelo', fr: 'papi', art: '👴' },
      { es: 'abuela', fr: 'mamie', art: '👵' },
      { es: 'hermano', fr: 'frère', art: '👦' },
      { es: 'hermana', fr: 'sœur', art: '👧' },
      { es: 'bebé', fr: 'bébé', art: '👶' },
    ],
  },
  {
    id: 'cuerpo',
    title: 'Le corps',
    emoji: '✋',
    words: [
      { es: 'ojo', fr: 'œil', art: '👁️' },
      { es: 'nariz', fr: 'nez', art: '👃' },
      { es: 'boca', fr: 'bouche', art: '👄' },
      { es: 'oreja', fr: 'oreille', art: '👂' },
      { es: 'mano', fr: 'main', art: '✋' },
      { es: 'pie', fr: 'pied', art: '🦶' },
      { es: 'pierna', fr: 'jambe', art: '🦵' },
      { es: 'brazo', fr: 'bras', art: '💪' },
      { es: 'diente', fr: 'dent', art: '🦷' },
      { es: 'lengua', fr: 'langue', art: '👅' },
    ],
  },
  {
    id: 'comida',
    title: 'À manger',
    emoji: '🍎',
    words: [
      { es: 'manzana', fr: 'pomme', art: '🍎' },
      { es: 'plátano', fr: 'banane', art: '🍌' },
      { es: 'uvas', fr: 'raisins', art: '🍇' },
      { es: 'zanahoria', fr: 'carotte', art: '🥕' },
      { es: 'pan', fr: 'pain', art: '🍞' },
      { es: 'queso', fr: 'fromage', art: '🧀' },
      { es: 'leche', fr: 'lait', art: '🥛' },
      { es: 'huevo', fr: 'œuf', art: '🥚' },
      { es: 'arroz', fr: 'riz', art: '🍚' },
      { es: 'tomate', fr: 'tomate', art: '🍅' },
      { es: 'pollo', fr: 'poulet', art: '🍗' },
      { es: 'pastel', fr: 'gâteau', art: '🍰' },
    ],
  },
];

export function findTheme(id) {
  return themes.find((theme) => theme.id === id) || null;
}

/* --------------------------------------------------------------- activités */

/**
 * Three activity shapes, alternated so a session never feels like a drill:
 * hear-and-point, picture-word pairs, and picture cards to say out loud.
 */
export function buildKidQuestions(themeId) {
  const theme = findTheme(themeId);
  if (!theme) return [];
  return shuffle([...pointing(theme), ...pairing(theme), ...cards(theme)]);
}

/** Hear the word, tap the right picture. */
function pointing(theme) {
  return theme.words.map((word) => {
    const others = sample(
      theme.words.filter((other) => other.es !== word.es),
      3
    );
    return {
      type: 'listen',
      id: `kid-point-${theme.id}-${word.es}`,
      mode: 'choose',
      kicker: 'Écoute, puis touche la bonne image',
      audio: { text: word.es, lang: LANG },
      options: shuffle([
        { text: word.fr, art: word.art, correct: true },
        ...others.map((other) => ({
          text: other.fr,
          art: other.art,
          why: t('explain.kidWrong', { a: other.fr, b: other.es }),
        })),
      ]),
      explain: t('explain.thatIs', { a: word.es, b: word.fr }),
      reviewLabel: word.es,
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
      id: `kid-pair-${theme.id}-${i}`,
      kicker: 'Relie chaque image à son mot',
      pairs: slice.map((word) => ({
        a: { text: word.fr, art: word.art },
        b: { text: word.es, lang: LANG },
      })),
      explain: 'Bien joué !',
      reviewLabel: theme.title,
    });
  }
  return chunks;
}

/** Look, say it out loud, then check — the "écoute et répète" moment. */
function cards(theme) {
  return sample(theme.words, Math.min(6, theme.words.length)).map((word) => ({
    type: 'flashcard',
    id: `kid-card-${theme.id}-${word.es}`,
    front: { text: word.fr, art: word.art },
    hint: 'Dis-le en espagnol !',
    back: { text: word.es, lang: LANG },
    audio: { text: word.es, lang: LANG },
    reviewLabel: word.es,
    reviewLang: LANG,
  }));
}
