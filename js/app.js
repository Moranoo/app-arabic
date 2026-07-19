import { Router } from './router.js?v=2';
import { render, el } from './ui/renderer.js?v=4';
import { renderLevelSelect } from './modules/level-select.js?v=5';
import { renderAlphabetLevel } from './modules/alphabet.js?v=3';
import { renderLetterFormsLevel } from './modules/letter-forms.js?v=3';
import { renderVowelsLevel } from './modules/vowels.js?v=3';
import { renderSolarLunarLevel } from './modules/solar-lunar.js?v=3';
import { renderReadingLevel } from './modules/reading.js?v=3';
import { renderTajwidLevel } from './modules/tajwid.js?v=3';
import { renderVocabulary1Level } from './modules/vocabulary-1.js?v=2';
import { renderVocabulary2Level } from './modules/vocabulary-2.js?v=2';
import { renderVocabulary3Level } from './modules/vocabulary-3.js?v=2';
import { renderGrammarLevel } from './modules/grammar.js?v=3';
import { renderPrayerLevel } from './modules/prayer.js?v=9';
import { renderHistoryQuizLevel } from './modules/history-quiz.js?v=3';
import { renderConjugationLevel } from './modules/conjugation.js?v=1';
import { renderDictionaryPage } from './modules/dictionary.js?v=1';
import { renderProfilePicker } from './modules/profile-picker.js?v=1';
import { renderKidsHome } from './modules/kids-home.js?v=2';
import { renderKidsGarden, renderKidsLetterView } from './modules/kids-alphabet.js?v=3';
import { renderKidsVocabThemes, renderKidsVocabTheme } from './modules/kids-vocabulary.js?v=1';
import { renderKidsLetterGame } from './modules/kids-letter-game.js?v=1';
import { renderKidsNameGame } from './modules/kids-name-game.js?v=2';
import { hasProfile, isKid } from './profile.js?v=1';
import { CURRICULUM } from './data/curriculum.js?v=5';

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
  'vocabulary-1': renderVocabulary1Level,
  'vocabulary-2': renderVocabulary2Level,
  'vocabulary-3': renderVocabulary3Level,
  'prayer': renderPrayerLevel,
  'grammar': renderGrammarLevel,
  'conjugation': renderConjugationLevel,
  'history-quiz': renderHistoryQuizLevel,
};

// Initialize app
const app = document.getElementById('app');
const router = new Router();

router
  .add('/', () => {
    if (isKid()) {
      router.navigate('/kids');
      return;
    }
    renderLevelSelect(app, LEVELS, router);
  })
  .add('/dictionary', () => {
    renderDictionaryPage(app, router);
  })
  .add('/kids', () => {
    renderKidsHome(app, router);
  })
  .add('/kids/letters', () => {
    renderKidsGarden(app, router);
  })
  .add('/kids/letter/:id', (params) => {
    renderKidsLetterView(app, params.id, router);
  })
  .add('/kids/letters/game', () => {
    renderKidsLetterGame(app, router);
  })
  .add('/kids/vocab', () => {
    renderKidsVocabThemes(app, router);
  })
  .add('/kids/vocab/:themeId', (params) => {
    renderKidsVocabTheme(app, params.themeId, router);
  })
  .add('/kids/name', () => {
    renderKidsNameGame(app, router);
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
  });

if (hasProfile()) {
  router.start();
} else {
  renderProfilePicker(app, () => router.start());
}
