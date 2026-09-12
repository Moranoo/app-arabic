import { el, render, createTopBar } from '../ui/renderer.js';
import { SYLLABLES, WORDS, SENTENCES } from '../data/reading.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderBuilder } from '../engine/builder.js';
import { playArabicSound } from '../engine/audio-player.js';

export function renderReadingLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Show some example syllables
  const syllableExamples = pickRandom(SYLLABLES, 12);
  const wordExamples = pickRandom(WORDS.filter(w => w.level <= 2), 6);

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' } },
          "Pratiquez la lecture en combinant tout ce que vous avez appris : lettres, formes et voyelles."
        )
      ),
      // Syllables section
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Syllabes'),
        el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' } },
          ...syllableExamples.map(s =>
            el('button', {
              className: 'card',
              type: 'button',
              'aria-label': `Écouter "${s.text}"`,
              style: { padding: 'var(--space-sm) var(--space-md)', textAlign: 'center', cursor: 'pointer' },
              onClick: () => playArabicSound(s.text)
            },
              el('div', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5', textAlign: 'center' } }, s.text),
              el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, s.phonetic)
            )
          )
        )
      ),
      // Words section
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Mots'),
        el('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' } },
          ...wordExamples.map(w =>
            el('button', {
              className: 'card',
              type: 'button',
              'aria-label': `Écouter "${w.text}"`,
              style: { padding: 'var(--space-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' },
              onClick: () => playArabicSound(w.text)
            },
              el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2' } }, w.text),
              el('div', { style: { textAlign: 'right' } },
                el('div', { style: { fontSize: 'var(--font-size-sm)' } }, w.phonetic),
                el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, w.meaning)
              )
            )
          )
        )
      ),
      // Sentences section
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Phrases'),
        el('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' } },
          ...pickRandom(SENTENCES, 4).map(s =>
            el('button', {
              className: 'card',
              type: 'button',
              'aria-label': `Écouter "${s.text}"`,
              style: { padding: 'var(--space-md)', cursor: 'pointer' },
              onClick: () => playArabicSound(s.text)
            },
              el('div', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5', direction: 'rtl', textAlign: 'center', marginBottom: 'var(--space-sm)' } }, s.text),
              el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-sm)' } },
                el('span', { style: { color: 'var(--color-text-light)' } }, s.phonetic),
                el('span', {}, s.meaning)
              )
            )
          )
        )
      ),
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/reading/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateReadingExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'reading',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateReadingExercises(count) {
  const exercises = [];

  // Pre-select items so nothing repeats until the whole pool has been seen once
  const selectedSyllables = pickWithoutImmediateRepeat(SYLLABLES, count);
  const selectedWords = pickWithoutImmediateRepeat(WORDS, count);
  const selectedSentences = pickWithoutImmediateRepeat(SENTENCES, count);
  const buildableWords = WORDS.filter(w => w.text.length >= 3 && w.text.length <= 6);
  const selectedBuildable = pickWithoutImmediateRepeat(buildableWords, count);

  for (let i = 0; i < count; i++) {
    const type = i % 5;

    if (type === 0) {
      // Read syllable: show syllable, pick phonetic
      const syllable = selectedSyllables[i];
      const distractorPool = SYLLABLES.filter(s => s.phonetic !== syllable.phonetic);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(syllable.phonetic, distractors.map(d => d.phonetic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Comment se lit cette syllabe ?',
            display: syllable.text,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: syllable.text
          }, onAnswer, onNext);
        }
      });
    } else if (type === 1) {
      // Read word: show word, pick phonetic
      const word = selectedWords[i];
      const distractorPool = WORDS.filter(w => w.phonetic !== word.phonetic);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(word.phonetic, distractors.map(d => d.phonetic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Comment se lit ce mot ?',
            display: word.text,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.text
          }, onAnswer, onNext);
        }
      });
    } else if (type === 2) {
      // Read word: show phonetic, find the Arabic word
      const word = selectedWords[i];
      const distractorPool = WORDS.filter(w => w.text !== word.text);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(word.text, distractors.map(d => d.text));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Trouvez le mot qui se prononce "${word.phonetic}"`,
            display: `${word.phonetic} (${word.meaning})`,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });
    } else if (type === 3) {
      // Sentence: show sentence, pick the correct meaning
      const sentence = selectedSentences[i];
      const distractorPool = SENTENCES.filter(s => s.meaning !== sentence.meaning);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(sentence.meaning, distractors.map(d => d.meaning));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Que signifie cette phrase ?',
            display: sentence.text,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: sentence.text
          }, onAnswer, onNext);
        }
      });
    } else {
      // Builder: Order syllables/letters to form the word
      const word = selectedBuildable[i];
      
      const characters = Array.from(word.text);
      let parts = [];
      for (let j = 0; j < characters.length; j++) {
        // Group diacritics with base letters
        if (characters[j].match(/[\u064B-\u065F\u0670]/)) {
          if (parts.length > 0) parts[parts.length - 1] += characters[j];
          else parts.push(characters[j]);
        } else {
          parts.push(characters[j]);
        }
      }

      // If parts is just 1 or 0, we can't really shuffle it. Discard and use a default word.
      if (parts.length < 2) {
         parts = ['بِ', 'سْ', 'مِ'];
         word.text = 'بِسْمِ';
      }

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderBuilder(container, {
            prompt: `Reconstituez le mot : ${word.meaning} (${word.phonetic})`,
            parts: parts,
            correctOrder: parts,
            audioText: word.text
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
