import { el, render, createTopBar } from '../ui/renderer.js';
import { LETTERS, LETTER_GROUPS, CONFUSION_SETS } from '../data/alphabet.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, generateDistractors, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { playArabicSound } from '../engine/audio-player.js';

export function renderAlphabetLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Build grouped letter sections
  const groupSections = LETTER_GROUPS.map(group => {
    const groupLetters = group.letters.map(id => LETTERS.find(l => l.id === id)).filter(Boolean);
    const cells = groupLetters.map(letter =>
      el('button', {
        className: 'letter-cell',
        type: 'button',
        'aria-label': `Écouter "${letter.letter}" (${letter.name})`,
        onClick: () => playArabicSound(letter.letter)
      },
        el('div', { className: 'letter-cell__arabic' }, letter.letter),
        el('div', { className: 'letter-cell__name' }, letter.name)
      )
    );

    return el('div', { className: 'section' },
      el('h3', { className: 'section__title', style: { fontSize: 'var(--font-size-md)', marginBottom: 'var(--space-sm)' } },
        `${group.name} — ${group.description}`
      ),
      el('div', { className: 'letter-grid stagger-children' }, ...cells)
    );
  });

  // Confusion warning section
  const confusionSection = el('div', { className: 'section' },
    el('h3', { className: 'section__title', style: { fontSize: 'var(--font-size-md)', color: 'var(--color-warning)' } },
      'Lettres souvent confondues'
    ),
    el('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' } },
      ...CONFUSION_SETS.map(set => {
        const letters = set.ids.map(id => LETTERS.find(l => l.id === id)).filter(Boolean);
        return el('div', {
          className: 'card',
          style: { padding: 'var(--space-sm) var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }
        },
          el('div', {
            style: { fontFamily: 'var(--font-arabic)', fontSize: 'var(--arabic-exercise-size)', direction: 'rtl', display: 'flex', gap: 'var(--space-md)' }
          }, ...letters.map(l => el('span', {}, l.letter))),
          el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, set.description)
        );
      })
    )
  );

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' } },
          'Appuyez sur une lettre pour entendre sa prononciation'
        )
      ),
      ...groupSections,
      confusionSection,
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/alphabet/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateAlphabetExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'alphabet',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateAlphabetExercises(count) {
  const selectedLetters = pickWithoutImmediateRepeat(LETTERS, count);
  const exercises = [];

  selectedLetters.forEach((letter, i) => {
    const type = i % 5;

    if (type === 0) {
      // Quiz: Show letter, pick the name
      const distractors = generateDistractors(letter, LETTERS, 3);
      const choices = buildChoices(letter.name, distractors.map(d => d.name));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quel est le nom de cette lettre ?',
            display: letter.letter,
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: letter.letter
          }, onAnswer, onNext);
        }
      });
    } else if (type === 1) {
      // Quiz: Show name, pick the letter
      const distractors = generateDistractors(letter, LETTERS, 3);
      const choices = buildChoices(letter.letter, distractors.map(d => d.letter));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Trouvez la lettre "${letter.name}"`,
            display: letter.name,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });
    } else if (type === 2) {
      // Quiz: Show letter, pick phonetic
      const distractors = generateDistractors(letter, LETTERS, 3);
      const choices = buildChoices(letter.phonetic, distractors.map(d => d.phonetic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Comment se prononce cette lettre ?',
            display: letter.letter,
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: letter.letter
          }, onAnswer, onNext);
        }
      });
    } else if (type === 3) {
      // Confusion discrimination: pick the correct letter among confusable ones
      const confSet = CONFUSION_SETS.find(s => s.ids.includes(letter.id));
      if (confSet && confSet.ids.length >= 2) {
        const confLetters = confSet.ids.map(id => LETTERS.find(l => l.id === id)).filter(Boolean);
        const choices = shuffle(confLetters.map(l => ({ label: l.letter, correct: l.id === letter.id })));
        // Pad to 4 if needed
        while (choices.length < 4) {
          const extra = pickRandom(LETTERS.filter(l => !confSet.ids.includes(l.id)), 1)[0];
          if (extra) choices.push({ label: extra.letter, correct: false });
        }

        exercises.push({
          render: (container, onAnswer, onNext) => {
            renderQuiz(container, {
              prompt: `Laquelle est "${letter.name}" ?`,
              display: letter.name,
              displayClass: 'exercise__display--name',
              choices: choices.slice(0, 4),
              isArabicChoice: true
            }, onAnswer, onNext);
          }
        });
      } else {
        // Fallback: simple name quiz
        const distractors = generateDistractors(letter, LETTERS, 3);
        const choices = buildChoices(letter.name, distractors.map(d => d.name));
        exercises.push({
          render: (container, onAnswer, onNext) => {
            renderQuiz(container, {
              prompt: 'Quel est le nom de cette lettre ?',
              display: letter.letter,
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: letter.letter
            }, onAnswer, onNext);
          }
        });
      }
    } else {
      // Type 4: Name this confusable letter (show letter, harder distractors from confusion set)
      const confSet = CONFUSION_SETS.find(s => s.ids.includes(letter.id));
      if (confSet) {
        const confLetters = confSet.ids.map(id => LETTERS.find(l => l.id === id)).filter(Boolean);
        const distractorNames = confLetters.filter(l => l.id !== letter.id).map(l => l.name);
        while (distractorNames.length < 3) {
          const extra = pickRandom(LETTERS.filter(l => !confSet.ids.includes(l.id)), 1)[0];
          if (extra) distractorNames.push(extra.name);
        }
        const choices = buildChoices(letter.name, distractorNames.slice(0, 3));

        exercises.push({
          render: (container, onAnswer, onNext) => {
            renderQuiz(container, {
              prompt: 'Quel est le nom de cette lettre ?',
              display: letter.letter,
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: letter.letter
            }, onAnswer, onNext);
          }
        });
      } else {
        const distractors = generateDistractors(letter, LETTERS, 3);
        const choices = buildChoices(letter.phonetic, distractors.map(d => d.phonetic));
        exercises.push({
          render: (container, onAnswer, onNext) => {
            renderQuiz(container, {
              prompt: 'Comment se prononce cette lettre ?',
              display: letter.letter,
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: letter.letter
            }, onAnswer, onNext);
          }
        });
      }
    }
  });

  return exercises;
}
