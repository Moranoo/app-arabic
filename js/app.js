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
import { renderPrayerLevel } from './modules/prayer.js';
import { CURRICULUM } from './data/curriculum.js';

// Niveaux issus du curriculum global
export const LEVELS = CURRICULUM.levels.filter(level => level.enabled !== false);

// Module renderers mapped by level ID
const LEVEL_RENDERERS = {
  'alphabet': renderAlphabetLevel,
  'letter-forms': renderLetterFormsLevel,
  'vowels': renderVowelsLevel,
  'solar-lunar': renderSolarLunarLevel,
  'reading': renderReadingLevel,
  'tajwid': renderTajwidLevel,
  'vocabulary': renderVocabularyLevel,
  'prayer': renderPrayerLevel,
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
