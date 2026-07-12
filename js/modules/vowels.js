import { el, render, createTopBar } from '../ui/renderer.js';
import { TASHKEEL, BASE_LETTERS_FOR_TASHKEEL } from '../data/vowels.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, generateDistractors, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';

export function renderVowelsLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Tashkeel cards
  const tashkeelCards = TASHKEEL.map(t => {
    const examplesText = t.examples.map(ex =>
      el('span', { style: { marginRight: '12px' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', marginRight: '4px' } }, ex.text),
        el('span', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, `(${ex.phonetic})`)
      )
    );

    return el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-sm)' } },
        el('span', {
          className: 'arabic',
          style: { fontSize: 'var(--arabic-large-size)', lineHeight: '2.5' }
        }, `\u0628${t.symbol}`),
        el('div', {},
          el('div', { style: { fontWeight: '600', fontSize: 'var(--font-size-lg)' } }, t.name),
          el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, t.description)
        )
      ),
      el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' } }, ...examplesText),
      t.wordExample ? el('div', { style: { marginTop: 'var(--space-sm)', padding: 'var(--space-sm)', background: 'var(--color-bg)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-sm)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, t.wordExample.word),
        ` = ${t.wordExample.phonetic} (${t.wordExample.meaning})`
      ) : null
    );
  });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' } },
          "Les voyelles courtes (tashkeel) sont des signes places au-dessus ou en-dessous des lettres pour indiquer la prononciation."
        )
      ),
      el('div', { className: 'stagger-children' }, ...tashkeelCards),
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/vowels/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateVowelExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'vowels',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateVowelExercises(count) {
  // Focus on the main 5 tashkeel for exercises (fatha, damma, kasra, sukun, shadda)
  const mainTashkeel = TASHKEEL.filter(t => ['fatha', 'damma', 'kasra', 'sukun', 'shadda'].includes(t.id));
  const exercises = [];

  // Pre-select unique (tashkeel, baseLetter) combinations to avoid repetition
  const allCombinations = [];
  for (const t of mainTashkeel) {
    for (const b of BASE_LETTERS_FOR_TASHKEEL) {
      allCombinations.push({ tashkeel: t, baseLetter: b });
    }
  }
  const selectedCombos = pickWithoutImmediateRepeat(allCombinations, count);

  for (let i = 0; i < selectedCombos.length; i++) {
    const { tashkeel, baseLetter } = selectedCombos[i];
    const type = i % 3;

    if (type === 0) {
      // Show diacritized letter, identify the vowel name
      const display = baseLetter + tashkeel.symbol;
      const distractors = generateDistractors(tashkeel, mainTashkeel, 3);
      const choices = buildChoices(tashkeel.name, distractors.map(d => d.name));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quel signe voyelle est present ?',
            display: display,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });
    } else if (type === 1) {
      // Show vowel name, pick the correct diacritized letter
      const correctDisplay = baseLetter + tashkeel.symbol;
      const distractors = generateDistractors(tashkeel, mainTashkeel, 3);
      const choices = buildChoices(correctDisplay, distractors.map(d => baseLetter + d.symbol));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Trouvez la lettre avec "${tashkeel.name}" (${tashkeel.description.split("'")[1] || tashkeel.sound})`,
            display: tashkeel.name,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });
    } else {
      // Show diacritized letter, pick the sound
      const display = baseLetter + tashkeel.symbol;
      const distractors = generateDistractors(tashkeel, mainTashkeel, 3);
      const choices = buildChoices(tashkeel.sound, distractors.map(d => d.sound));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quel son produit cette voyelle ?',
            display: display,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
