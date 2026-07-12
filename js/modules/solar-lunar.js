import { el, render, createTopBar } from '../ui/renderer.js';
import { SOLAR_LETTERS, LUNAR_LETTERS, AL_RULES, AL_WORDS, SOLAR_LUNAR_LEVEL_EXPLANATION, SOLAR_LUNAR_EXPLANATIONS } from '../data/solar-lunar.js';
import { createExplanationCard } from '../ui/explanation.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';
import { renderClassify } from '../engine/classify.js';

export function renderSolarLunarLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  const levelExplanationCard = createExplanationCard(SOLAR_LUNAR_LEVEL_EXPLANATION);
  const solarExplanationCard = createExplanationCard(SOLAR_LUNAR_EXPLANATIONS['solar']);
  const lunarExplanationCard = createExplanationCard(SOLAR_LUNAR_EXPLANATIONS['lunar']);

  // Solar letters list
  const solarList = el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' } },
    ...SOLAR_LETTERS.map(l =>
      el('span', {
        className: 'arabic',
        style: { background: '#FFF3E0', padding: '4px 10px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--arabic-table-size)' }
      }, l.letter)
    )
  );

  // Lunar letters list
  const lunarList = el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' } },
    ...LUNAR_LETTERS.map(l =>
      el('span', {
        className: 'arabic',
        style: { background: '#E8EAF6', padding: '4px 10px', borderRadius: 'var(--radius-sm)', fontSize: 'var(--arabic-table-size)' }
      }, l.letter)
    )
  );

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      levelExplanationCard,
      // Solar
      el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' } },
        el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' } },
          el('span', { style: { fontSize: '2rem' } }, '\u2600\uFE0F'),
          el('h3', {}, 'Lettres solaires (14)')
        ),
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)' } },
          AL_RULES.solar.rule
        ),
        solarList,
        el('div', { style: { marginTop: 'var(--space-md)', padding: 'var(--space-sm)', background: '#FFF3E0', borderRadius: 'var(--radius-sm)' } },
          el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, AL_RULES.solar.example.word),
          ` = ${AL_RULES.solar.example.pronunciation} (${AL_RULES.solar.example.meaning})`
        ),
        solarExplanationCard
      ),
      // Lunar
      el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' } },
        el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' } },
          el('span', { style: { fontSize: '2rem' } }, '\uD83C\uDF19'),
          el('h3', {}, 'Lettres lunaires (14)')
        ),
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)' } },
          AL_RULES.lunar.rule
        ),
        lunarList,
        el('div', { style: { marginTop: 'var(--space-md)', padding: 'var(--space-sm)', background: '#E8EAF6', borderRadius: 'var(--radius-sm)' } },
          el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, AL_RULES.lunar.example.word),
          ` = ${AL_RULES.lunar.example.pronunciation} (${AL_RULES.lunar.example.meaning})`
        ),
        lunarExplanationCard
      ),
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/solar-lunar/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateSolarLunarExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'solar-lunar',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateSolarLunarExercises(count) {
  const allLetters = [
    ...SOLAR_LETTERS.map(l => ({ ...l, type: 'solar' })),
    ...LUNAR_LETTERS.map(l => ({ ...l, type: 'lunar' }))
  ];
  const exercises = [];

  // Pre-select items so no letter/word repeats until the whole pool has been seen once
  const selectedLetters = pickWithoutImmediateRepeat(allLetters, count);
  const selectedWords = pickWithoutImmediateRepeat(AL_WORDS, count);

  for (let i = 0; i < count; i++) {
    const type = i % 3;

    if (type === 0) {
      // Classify: show a letter, solar or lunar?
      const letter = selectedLetters[i];
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderClassify(container, {
            prompt: 'Cette lettre est-elle solaire ou lunaire ?',
            display: letter.letter,
            subtitle: letter.name,
            options: [
              { label: 'Solaire', icon: '☀️', variantClass: 'classify-btn--solar', value: 'solar' },
              { label: 'Lunaire', icon: '🌙', variantClass: 'classify-btn--lunar', value: 'lunar' }
            ],
            correctValue: letter.type
          }, onAnswer, onNext);
        }
      });
    } else if (type === 1) {
      // Quiz: Show word with al-, pick pronunciation
      const word = selectedWords[i];
      const wrongWords = AL_WORDS.filter(w => w.type !== word.type);
      const distractors = pickRandom(wrongWords, 2);
      const sameTypeWrong = AL_WORDS.filter(w => w !== word && w.type === word.type);
      if (sameTypeWrong.length > 0) {
        distractors.push(pickRandom(sameTypeWrong, 1)[0]);
      } else {
        distractors.push(pickRandom(wrongWords, 1)[0]);
      }
      const choices = buildChoices(word.pronunciation, distractors.map(d => d.pronunciation));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Comment se prononce ce mot ?',
            display: word.word,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });
    } else {
      // Quiz: Show word, is it solar or lunar?
      const word = selectedWords[i];
      const choices = shuffle([
        { label: `Solaire \u2600\uFE0F`, correct: word.type === 'solar' },
        { label: `Lunaire \uD83C\uDF19`, correct: word.type === 'lunar' }
      ]);

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Le mot "${word.meaning}" contient une lettre...`,
            display: word.word,
            displayClass: 'exercise__display--with-tashkeel',
            choices
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}

