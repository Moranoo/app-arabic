import { Router } from './router.js';
import { render, el } from './ui/renderer.js';
import { renderLevelSelect } from './modules/level-select.js';
import { renderAlphabetLevel } from './modules/alphabet.js';
import { renderLetterFormsLevel } from './modules/letter-forms.js';
import { renderVowelsLevel } from './modules/vowels.js';
import { renderSolarLunarLevel } from './modules/solar-lunar.js';
import { renderReadingLevel } from './modules/reading.js';
import { renderTajwidLevel } from './modules/tajwid.js';
import { renderVocabularyLevel } from './modules/vocabulary.js';
import { renderGrammarLevel } from './modules/grammar.js';

// Level configuration
export const LEVELS = [
  {
    id: 'alphabet',
    title: "L'alphabet arabe",
    subtitle: 'Les 28 lettres de base',
    icon: 'alif-ba',
    color: 'var(--color-level-1)',
    emoji: '\u0623',
  },
  {
    id: 'letter-forms',
    title: 'Les formes des lettres',
    subtitle: 'Debut, milieu et fin de mot',
    icon: 'forms',
    color: 'var(--color-level-2)',
    emoji: '\u0628\u0640',
  },
  {
    id: 'vowels',
    title: 'Les voyelles (tashkeel)',
    subtitle: 'Fatha, damma, kasra...',
    icon: 'vowels',
    color: 'var(--color-level-3)',
    emoji: '\u0628\u064E',
  },
  {
    id: 'solar-lunar',
    title: 'Solaires et lunaires',
    subtitle: "Les regles de \u0627\u0644 (al-)",
    icon: 'sun-moon',
    color: 'var(--color-level-4)',
    emoji: '\u2600\u263D',
  },
  {
    id: 'reading',
    title: 'Lecture',
    subtitle: 'Mots et phrases',
    icon: 'reading',
    color: 'var(--color-level-5)',
    emoji: '\uD83D\uDCD6',
  },
  {
    id: 'tajwid',
    title: 'Tajwid essentiel',
    subtitle: 'Regles de recitation',
    icon: 'tajwid',
    color: 'var(--color-level-6)',
    emoji: '\uD83C\uDFA4',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulaire coranique',
    subtitle: 'Mots frequents et racines',
    icon: 'vocabulary',
    color: 'var(--color-level-7)',
    emoji: '\uD83D\uDCDD',
  },
  {
    id: 'grammar',
    title: 'Grammaire fondamentale',
    subtitle: 'Nom, verbe, particule et phrases',
    icon: 'grammar',
    color: 'var(--color-level-8)',
    emoji: '\uD83D\uDCD0',
  }
];

// Module renderers mapped by level ID
const LEVEL_RENDERERS = {
  'alphabet': renderAlphabetLevel,
  'letter-forms': renderLetterFormsLevel,
  'vowels': renderVowelsLevel,
  'solar-lunar': renderSolarLunarLevel,
  'reading': renderReadingLevel,
  'tajwid': renderTajwidLevel,
  'vocabulary': renderVocabularyLevel,
  'grammar': renderGrammarLevel,
};

// Initialize app
const app = document.getElementById('app');
const router = new Router();

router
  .add('/', () => {
    renderLevelSelect(app, LEVELS, router);
  })
  .add('/level/:id', (params) => {
    const level = LEVELS.find(l => l.id === params.id);
    if (!level) {
      router.navigate('/');
      return;
    }
    const renderer = LEVEL_RENDERERS[params.id];
    if (renderer) {
      renderer(app, level, 'lesson', router);
    }
  })
  .add('/level/:id/exercise', (params) => {
    const level = LEVELS.find(l => l.id === params.id);
    if (!level) {
      router.navigate('/');
      return;
    }
    const renderer = LEVEL_RENDERERS[params.id];
    if (renderer) {
      renderer(app, level, 'exercise', router);
    }
  })
  .start();
