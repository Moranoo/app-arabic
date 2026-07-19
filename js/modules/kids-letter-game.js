import { el, render, createTopBar } from '../ui/renderer.js';
import { LETTERS } from '../data/alphabet.js';
import { WORDS } from '../data/reading.js';
import { pickRandom, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';
import { playArabicSound } from '../engine/audio-player.js';
import { renderProfileSwitchButton } from './kids-shared.js';

function stripDiacritics(text) {
  return text.replace(/[ً-ٰٟ]/g, '');
}

/** Words whose first/last base letter (diacritics stripped) is one of the
 * 28 standard letters — a handful of words end in taa marbuta/hamza/alif
 * maqsura, which aren't in that set, so those are skipped. */
function buildWordLetterPool() {
  return WORDS
    .map(w => {
      const stripped = stripDiacritics(w.text);
      const first = LETTERS.find(l => l.letter === stripped[0]);
      const last = LETTERS.find(l => l.letter === stripped[stripped.length - 1]);
      if (!first || !last) return null;
      return { word: w.text, meaning: w.meaning, first, last };
    })
    .filter(Boolean);
}

/**
 * Endless recognition game: "which letter is at the START/END of this
 * word?" — reuses the same quiz engine as the adult app (retry on wrong,
 * no forced-order penalty), just no score/summary screen — the point is
 * free practice, not evaluation.
 */
export function renderKidsLetterGame(container, router) {
  const topBar = createTopBar('🎮 Début ou fin ?', () => router.navigate('/kids/letters'));
  topBar.appendChild(renderProfileSwitchButton());

  const questionContainer = el('div', { className: 'kid-game-question' });

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kids-letter-view' }, questionContainer)
  );
  render(container, view);

  const pool = buildWordLetterPool();
  let lastWord = null;

  function pickEntry() {
    let entry = pickRandom(pool, 1)[0];
    if (pool.length > 1) {
      while (entry.word === lastWord) {
        entry = pickRandom(pool, 1)[0];
      }
    }
    lastWord = entry.word;
    return entry;
  }

  function playRound() {
    questionContainer.innerHTML = '';
    const entry = pickEntry();
    const askStart = Math.random() < 0.5;
    const correctLetter = askStart ? entry.first : entry.last;

    const distractorPool = LETTERS.filter(l => l.id !== correctLetter.id);
    const distractors = pickRandom(distractorPool, 3);
    const choices = buildChoices(correctLetter.letter, distractors.map(d => d.letter));

    renderQuiz(questionContainer, {
      prompt: askStart ? 'Quelle lettre est au DÉBUT de ce mot ?' : 'Quelle lettre est à la FIN de ce mot ?',
      display: entry.word,
      displayClass: 'exercise__display--with-tashkeel',
      choices: choices.map(c => ({ label: c.value, correct: c.correct })),
      isArabicChoice: true
    }, () => {}, playRound);

    playArabicSound(entry.word);
  }

  playRound();
}
