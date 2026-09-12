import { Router } from './router.js';
import { render, el } from './ui/renderer.js';
import { renderLevelSelect } from './modules/level-select.js';
import { renderAlphabetLevel } from './modules/alphabet.js';
import { renderLetterFormsLevel } from './modules/letter-forms.js';
import { renderVowelsLevel } from './modules/vowels.js';
import { renderSolarLunarLevel } from './modules/solar-lunar.js';
import { renderReadingLevel } from './modules/reading.js';
import { renderTajwidLevel } from './modules/tajwid.js';
import { renderVocabulary1Level } from './modules/vocabulary-1.js';
import { renderVocabulary2Level } from './modules/vocabulary-2.js';
import { renderVocabulary3Level } from './modules/vocabulary-3.js';
import { renderGrammarLevel } from './modules/grammar.js';
import { renderPrayerLevel } from './modules/prayer.js';
import { renderHistoryQuizLevel } from './modules/history-quiz.js';
import { renderConjugationLevel } from './modules/conjugation.js';
import { renderDictionaryPage } from './modules/dictionary.js';
import { renderPrayerTimesScreen } from './modules/prayer-times.js';
import { renderProfilePicker } from './modules/profile-picker.js';
import { renderKidsHome } from './modules/kids-home.js';
import { renderKidsGarden, renderKidsLetterView } from './modules/kids-alphabet.js';
import { renderKidsVocabThemes, renderKidsVocabTheme } from './modules/kids-vocabulary.js';
import { renderKidsLetterGame } from './modules/kids-letter-game.js';
import { renderKidsNameGame } from './modules/kids-name-game.js';
import { hasProfile, isKid } from './profile.js';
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
  .add('/prayer-times', () => {
    renderPrayerTimesScreen(app);
  })
  .add('/kids', () => {
    renderKidsHome(app, router);
  })
  .add('/kids/letters', () => {
    renderKidsGarden(app, router);
  })
  .add('/kids/letter/:id', (params) => {
    return renderKidsLetterView(app, params.id, router);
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
