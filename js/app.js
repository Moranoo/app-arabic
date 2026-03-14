import { Router } from './router.js?v=2';
import { render, el } from './ui/renderer.js?v=2';
import { renderLevelSelect } from './modules/level-select.js?v=2';
import { renderAlphabetLevel } from './modules/alphabet.js?v=2';
import { renderLetterFormsLevel } from './modules/letter-forms.js?v=2';
import { renderVowelsLevel } from './modules/vowels.js?v=2';
import { renderSolarLunarLevel } from './modules/solar-lunar.js?v=2';
import { renderReadingLevel } from './modules/reading.js?v=2';
import { renderTajwidLevel } from './modules/tajwid.js?v=2';
import { renderVocabularyLevel } from './modules/vocabulary.js?v=2';
import { renderGrammarLevel } from './modules/grammar.js?v=2';
import { renderPrayerLevel } from './modules/prayer.js?v=2';
import { renderHistoryQuizLevel } from './modules/history-quiz.js?v=2';
import { CURRICULUM } from './data/curriculum.js?v=2';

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
  'history-quiz': renderHistoryQuizLevel,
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
