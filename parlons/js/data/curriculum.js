/**
 * The table of contents for both languages.
 *
 * This file carries metadata only — titles, order, whether the content has
 * shipped. The actual lessons and question pools live in `data/<lang>/` and
 * are loaded on demand, so opening the app does not download all four levels
 * of two languages.
 */

import { tOr } from '../i18n.js';

export const CURRICULUM = {
  es: [
    {
      id: 'es-1-pron',
      level: 1,
      title: 'Prononciation et accent tonique',
      desc: 'Une lettre, un son. Puis la vraie difficulté : où appuyer dans le mot.',
      emoji: '🗣️',
      ready: true,
    },
    {
      id: 'es-1-vocab',
      level: 1,
      title: 'Vocabulaire essentiel',
      desc: 'Les mots les plus fréquents d’abord, puis par thème.',
      emoji: '📚',
      ready: true,
    },
    {
      id: 'es-2-genre',
      level: 2,
      title: 'Genre, articles et accords',
      desc: 'el / la / los / las, et les genres qui ne suivent pas le français.',
      emoji: '⚖️',
      ready: true,
    },
    {
      id: 'es-2-serestar',
      level: 2,
      title: 'Ser ou Estar',
      desc: 'Deux verbes pour « être ». Le piège central du francophone.',
      emoji: '🔀',
      ready: true,
    },
    {
      id: 'es-3-pasados',
      level: 3,
      title: 'Présent et passés',
      desc: 'Indefinido ou imperfecto : ce que le français ne distingue pas pareil.',
      emoji: '⏳',
      ready: true,
    },
    {
      id: 'es-3-fauxamis',
      level: 3,
      title: 'Faux-amis français / espagnol',
      desc: 'embarazada, salir, largo, ropa… les mots qui trahissent.',
      emoji: '🎭',
      ready: true,
    },
    {
      id: 'es-3-arabismos',
      level: 3,
      title: 'Mots espagnols venus de l’arabe',
      desc: 'azúcar, aceite, almacén… des milliers de mots que vous connaissez déjà.',
      emoji: '🔗',
      ready: true,
    },
    {
      id: 'es-4-subjonctif',
      level: 4,
      title: 'Futur, conditionnel, subjonctif',
      desc: 'Exprimer le doute, le souhait, l’hypothèse.',
      emoji: '🌱',
      ready: true,
    },
    {
      id: 'es-4-conversation',
      level: 4,
      title: 'Conversation en situation',
      desc: 'Commander, demander son chemin, se présenter, téléphoner.',
      emoji: '💬',
      ready: true,
    },
  ],
  en: [
    {
      id: 'en-1-pron',
      level: 1,
      title: 'Prononciation',
      desc: 'Orthographe irrégulière, th, h aspiré, voyelles longues et courtes.',
      emoji: '🗣️',
      ready: true,
    },
    {
      id: 'en-1-vocab',
      level: 1,
      title: 'Vocabulaire essentiel',
      desc: 'Les mots les plus fréquents d’abord, puis par thème.',
      emoji: '📚',
      ready: true,
    },
    {
      id: 'en-2-articles',
      level: 2,
      title: 'Articles a / an / the',
      desc: 'Quand l’anglais ne met rien là où le français met « le ».',
      emoji: '🔤',
      ready: true,
    },
    {
      id: 'en-2-temps',
      level: 2,
      title: 'Temps du présent et du passé',
      desc: 'Present perfect ou prétérit : la question qui revient sans cesse.',
      emoji: '⏳',
      ready: true,
    },
    {
      id: 'en-3-phrasal',
      level: 3,
      title: 'Phrasal verbs',
      desc: 'Groupés par verbe de base : get, take, put, go, look.',
      emoji: '🧩',
      ready: true,
    },
    {
      id: 'en-3-fauxamis',
      level: 3,
      title: 'Faux-amis français / anglais',
      desc: 'actually, eventually, library, sensible, attend, deceive…',
      emoji: '🎭',
      ready: true,
    },
    {
      id: 'en-4-modaux',
      level: 4,
      title: 'Modaux et conditionnels',
      desc: 'can, must, should, would : nuancer ce qu’on dit.',
      emoji: '🌱',
      ready: true,
    },
    {
      id: 'en-4-conversation',
      level: 4,
      title: 'Conversation en situation',
      desc: 'Commander, demander son chemin, se présenter, téléphoner.',
      emoji: '💬',
      ready: true,
    },
  ],
};

/**
 * Kid activities are a separate track, not a simplified level list: children
 * get themed picture games, adults get a graded progression. Sharing one list
 * would force every level to pretend to be both.
 */
export const KIDS = {
  es: [
    { id: 'es-kid-animales', theme: 'animales', title: 'Les animaux', emoji: '🐶',
      desc: 'Touche une image pour entendre le mot.', ready: true },
    { id: 'es-kid-colores', theme: 'colores', title: 'Les couleurs', emoji: '🎨',
      desc: 'Touche une couleur pour entendre son nom.', ready: true },
    { id: 'es-kid-numeros', theme: 'numeros', title: 'Les chiffres', emoji: '🔢',
      desc: 'Compte les points et dis le chiffre.', ready: true },
    { id: 'es-kid-familia', theme: 'familia', title: 'La famille', emoji: '👨‍👩‍👧',
      desc: 'Papa, maman, papi, mamie…', ready: true },
    { id: 'es-kid-cuerpo', theme: 'cuerpo', title: 'Le corps', emoji: '✋',
      desc: 'Les yeux, le nez, la main…', ready: true },
    { id: 'es-kid-comida', theme: 'comida', title: 'À manger', emoji: '🍎',
      desc: 'Les fruits, le pain, le fromage…', ready: true },
  ],
  en: [
    { id: 'en-kid-animals', theme: 'animals', title: 'Les animaux', emoji: '🐶',
      desc: 'Touche une image pour entendre le mot.', ready: true },
    { id: 'en-kid-colours', theme: 'colours', title: 'Les couleurs', emoji: '🎨',
      desc: 'Touche une couleur pour entendre son nom.', ready: true },
    { id: 'en-kid-numbers', theme: 'numbers', title: 'Les chiffres', emoji: '🔢',
      desc: 'Compte les points et dis le chiffre.', ready: true },
    { id: 'en-kid-family', theme: 'family', title: 'La famille', emoji: '👨‍👩‍👧',
      desc: 'Papa, maman, papi, mamie…', ready: true },
    { id: 'en-kid-body', theme: 'body', title: 'Le corps', emoji: '✋',
      desc: 'Les yeux, le nez, la main…', ready: true },
    { id: 'en-kid-food', theme: 'food', title: 'À manger', emoji: '🍎',
      desc: 'Les fruits, le pain, le fromage…', ready: true },
  ],
};

/**
 * Localised title and description of a level.
 *
 * The French text stays here — it is the source of truth and what a new level
 * is written with. Translations are *overrides* keyed by level id in the locale
 * tables, so adding a level never requires touching them, and a level not yet
 * translated shows its French title rather than a raw key.
 */
export function levelTitle(level) {
  return tOr(`curriculum.${level.id}.title`, level.title);
}

export function levelDesc(level) {
  return tOr(`curriculum.${level.id}.desc`, level.desc);
}

export function levelsFor(lang) {
  return CURRICULUM[lang] || [];
}

export function kidsFor(lang) {
  return KIDS[lang] || [];
}

export function findLevel(levelId) {
  for (const levels of [...Object.values(CURRICULUM), ...Object.values(KIDS)]) {
    const found = levels.find((level) => level.id === levelId);
    if (found) return found;
  }
  return null;
}

/** Levels grouped by their numeric level, in order. */
export function levelGroups(lang) {
  const groups = new Map();
  for (const level of levelsFor(lang)) {
    if (!groups.has(level.level)) groups.set(level.level, []);
    groups.get(level.level).push(level);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]);
}
