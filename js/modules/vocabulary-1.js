// Vocabulary Level 1 : Mots-outils (Particules + Pronoms)
import { el, render, createTopBar } from '../ui/renderer.js';
import { PARTICLES, PRONOUNS, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderMatching } from '../engine/matching.js';
import { playArabicSound } from '../engine/audio-player.js';
import { createExplanationCard } from '../ui/explanation.js';

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function renderVocabulary1Level(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ─── CATEGORY LABELS ─────────────────────────────────────────────────────────

const CATEGORY_LABELS = {
  'préposition': 'Prepositions',
  'conjonction': 'Conjonctions',
  'négation': 'Negation',
  'particule d\'emphase': 'Emphase',
  'particule verbale': 'Particules verbales',
  'pronom relatif': 'Pronoms relatifs',
  'pronom relatif / négation': 'Relatif / Negation',
  'particule interrogative': 'Interrogation',
  'particule temporelle': 'Temps',
  'quantifieur': 'Quantifieurs'
};

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Group particles by grammatical function
  const particlesByCategory = {};
  PARTICLES.forEach(p => {
    const cat = p.category || 'autre';
    if (!particlesByCategory[cat]) particlesByCategory[cat] = [];
    particlesByCategory[cat].push(p);
  });

  // Split pronouns
  const independentPronouns = PRONOUNS.filter(p => p.type === 'independent');
  const attachedPronouns = PRONOUNS.filter(p => p.type === 'attached');

  function renderWordCard(item, minW = '70px') {
    return el('div', {
      className: 'card',
      style: {
        padding: 'var(--space-sm) var(--space-md)',
        textAlign: 'center',
        cursor: 'pointer',
        minWidth: minW
      },
      onClick: () => playArabicSound(item.arabic)
    },
      el('div', {
        className: 'arabic',
        style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5', textAlign: 'center' }
      }, item.arabic),
      el('div', {
        style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' }
      }, item.meaning),
      item.example ? el('div', {
        style: {
          fontSize: 'var(--font-size-xs)',
          color: 'var(--color-text-light)',
          marginTop: 'var(--space-xs)',
          fontStyle: 'italic',
          borderTop: '1px solid var(--color-border, #e0e0e0)',
          paddingTop: 'var(--space-xs)'
        }
      }, item.example.meaning) : null
    );
  }

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      // Introduction
      el('div', { className: 'section' },
        el('p', {
          style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' }
        }, 'Les mots-outils sont les mots les plus frequents du Coran. Ils forment la structure de chaque phrase.'),
        createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['particles'])
      ),

      // Particles grouped by function
      ...Object.keys(particlesByCategory).map(cat =>
        el('div', { className: 'section' },
          el('h3', { className: 'section__title' }, CATEGORY_LABELS[cat] || cat),
          el('div', {
            style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
          },
            ...particlesByCategory[cat].map(p => renderWordCard(p))
          )
        )
      ),

      // Pronouns - independent
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Pronoms independants'),
        el('p', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' }
        }, 'Les pronoms independants servent de sujet dans la phrase.'),
        el('div', {
          style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
        },
          ...independentPronouns.map(p => renderWordCard(p, '60px'))
        ),
        createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['pronouns'])
      ),

      // Pronouns - attached
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Pronoms attaches (suffixes)'),
        el('p', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' }
        }, 'Les pronoms attaches se fixent a la fin des noms, verbes et prepositions.'),
        el('div', {
          style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
        },
          ...attachedPronouns.map(p => renderWordCard(p, '60px'))
        )
      ),

      // Start exercises button
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/vocabulary-1/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

// ─── EXERCISE VIEW ───────────────────────────────────────────────────────────

function renderExercises(container, level) {
  const exercises = generateExercises(10);
  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'vocabulary-1',
    levelTitle: level.title,
    levelColor: level.color
  });
  engine.start();
}

// ─── EXERCISE GENERATOR ──────────────────────────────────────────────────────

function generateExercises(count) {
  const pool = [
    ...PARTICLES.map(p => ({ arabic: p.arabic, meaning: p.meaning, id: p.id, category: p.category })),
    ...PRONOUNS.map(p => ({ arabic: p.arabic, meaning: p.meaning, id: p.id, category: 'pronom' }))
  ];

  const selected = pickRandom(pool, count);
  const exercises = [];

  for (let i = 0; i < selected.length; i++) {
    const word = selected[i];
    const type = i % 5;

    if (type === 0) {
      // Show Arabic -> pick French meaning
      const distractors = pickRandom(pool.filter(w => w.meaning !== word.meaning), 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));
      exercises.push({
        render: (container, onAnswer) => {
          renderQuiz(container, {
            prompt: 'Que signifie ce mot-outil ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer);
        }
      });

    } else if (type === 1) {
      // Show French -> pick Arabic
      const distractors = pickRandom(pool.filter(w => w.arabic !== word.arabic), 3);
      const choices = buildChoices(word.arabic, distractors.map(d => d.arabic));
      exercises.push({
        render: (container, onAnswer) => {
          renderQuiz(container, {
            prompt: 'Trouvez le mot arabe correspondant',
            display: word.meaning,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer);
        }
      });

    } else if (type === 2) {
      // Matching: 4 words
      const sample = pickRandom(pool, 4);
      const pairs = sample.map(w => ({ id: w.id, left: w.arabic, right: w.meaning }));
      exercises.push({
        render: (container, onAnswer) => {
          renderMatching(container, {
            prompt: 'Associez chaque mot a sa signification',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer);
        }
      });

    } else if (type === 3) {
      // Context: show example sentence, find meaning of the highlighted word
      const wordsWithExamples = PARTICLES.filter(p => p.example);
      if (wordsWithExamples.length > 0) {
        const item = wordsWithExamples[i % wordsWithExamples.length];
        const distractors = pickRandom(pool.filter(w => w.meaning !== item.meaning), 3);
        const choices = buildChoices(item.meaning, distractors.map(d => d.meaning));
        exercises.push({
          render: (container, onAnswer) => {
            renderQuiz(container, {
              prompt: `Dans "${item.example.meaning}", que signifie le mot souligne ?`,
              display: item.arabic,
              displayClass: 'exercise__display--with-tashkeel',
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: item.arabic
            }, onAnswer);
          }
        });
      }

    } else {
      // Classify: is this a preposition, conjunction, negation, or pronoun?
      const categories = ['préposition', 'conjonction', 'négation', 'pronom'];
      const wordCat = categories.includes(word.category) ? word.category : categories[0];
      const choices = shuffle(categories.map(c => ({ label: c, correct: c === wordCat })));
      exercises.push({
        render: (container, onAnswer) => {
          renderQuiz(container, {
            prompt: 'Quelle est la nature de ce mot ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices,
            audioText: word.arabic
          }, onAnswer);
        }
      });
    }
  }

  return exercises;
}
