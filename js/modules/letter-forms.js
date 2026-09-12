import { el, render, createTopBar } from '../ui/renderer.js';
import { LETTERS, NON_CONNECTING } from '../data/alphabet.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, generateDistractors, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderMatching } from '../engine/matching.js';

const POSITION_NAMES = {
  isolated: 'Isolee',
  initial: 'Debut de mot',
  medial: 'Milieu de mot',
  final: 'Fin de mot'
};

export function renderLetterFormsLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Forms table
  const table = el('table', { className: 'forms-table' },
    el('thead', {},
      el('tr', {},
        el('th', {}, 'Nom'),
        el('th', {}, 'Isolee'),
        el('th', {}, 'Debut'),
        el('th', {}, 'Milieu'),
        el('th', {}, 'Fin')
      )
    ),
    el('tbody', {},
      ...LETTERS.map(letter => {
        const isNonConnecting = NON_CONNECTING.includes(letter.id);
        return el('tr', { className: isNonConnecting ? 'forms-table__row--highlight' : '' },
          el('td', {}, letter.name),
          el('td', {}, letter.forms.isolated),
          el('td', {}, letter.forms.initial),
          el('td', {}, letter.forms.medial),
          el('td', {}, letter.forms.final)
        );
      })
    )
  );

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', textAlign: 'center' } },
          "Chaque lettre arabe change de forme selon sa position dans le mot."
        ),
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center', fontSize: 'var(--font-size-sm)' } },
          "Les lignes jaunes indiquent les lettres qui ne se connectent pas a gauche."
        )
      ),
      el('div', { className: 'section', style: { overflowX: 'auto' } }, table),
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/letter-forms/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateFormExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'letter-forms',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateFormExercises(count) {
  // Only use connectable letters (they have 4 distinct forms)
  const connectableLetters = LETTERS.filter(l => l.connectable);
  const selectedLetters = pickWithoutImmediateRepeat(connectableLetters, count);
  const exercises = [];
  const positions = ['initial', 'medial', 'final'];

  selectedLetters.forEach((letter, i) => {
    const type = i % 3;

    if (type === 0) {
      // Quiz: Show a form, identify the position
      const pos = positions[Math.floor(Math.random() * positions.length)];
      const form = letter.forms[pos];
      const correctAnswer = POSITION_NAMES[pos];
      const otherPositions = Object.keys(POSITION_NAMES).filter(p => p !== pos);
      const distractors = otherPositions.map(p => POSITION_NAMES[p]);

      const choices = shuffle([
        { label: correctAnswer, correct: true },
        ...distractors.map(d => ({ label: d, correct: false }))
      ]);

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Ou se trouve la lettre "${letter.name}" dans cette forme ?`,
            display: form,
            choices
          }, onAnswer, onNext);
        }
      });
    } else if (type === 1) {
      // Quiz: Given name + position, pick the correct form
      const pos = positions[Math.floor(Math.random() * positions.length)];
      const correctForm = letter.forms[pos];
      const distractors = generateDistractors(letter, connectableLetters, 3);
      const choices = buildChoices(correctForm, distractors.map(d => d.forms[pos]));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Quelle est la forme de "${letter.name}" en ${POSITION_NAMES[pos].toLowerCase()} ?`,
            display: letter.name,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });
    } else {
      // Matching: match isolated form to a positional form
      const matchLetters = pickRandom(connectableLetters, 4);
      const pos = positions[Math.floor(Math.random() * positions.length)];
      const pairs = matchLetters.map(l => ({
        id: l.id,
        left: l.forms.isolated,
        right: l.forms[pos]
      }));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderMatching(container, {
            prompt: `Associez les lettres isolees a leur forme en ${POSITION_NAMES[pos].toLowerCase()}`,
            pairs,
            leftIsArabic: true,
            rightIsArabic: true
          }, onAnswer, onNext);
        }
      });
    }
  });

  return exercises;
}
