import { el, render, createTopBar } from '../ui/renderer.js';
import {
  WORD_CATEGORIES,
  NOMINAL_SENTENCE,
  VERBAL_SENTENCE,
  PREPOSITIONS,
  CLASSIFY_WORDS
} from '../data/grammar.js';
import { ExerciseEngine, shuffle, pickRandom, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';
import { renderFillBlank } from '../engine/fill-blank.js';
import { renderMatching } from '../engine/matching.js';
import { renderSentenceReader } from '../engine/sentence-reader.js';

// ============================================================
// Grammar Level Module
// ============================================================

export function renderGrammarLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ------------------------------------------------------------
// Color constants
// ------------------------------------------------------------
const CATEGORY_COLORS = {
  ism:  { border: '#4CAF50', bg: '#E8F5E9' },
  fil:  { border: '#2196F3', bg: '#E3F2FD' },
  harf: { border: '#FF9800', bg: '#FFF3E0' }
};

const CATEGORY_LABELS = {
  ism:  { label: 'Nom',       labelAr: 'اسم',  color: '#4CAF50' },
  fil:  { label: 'Verbe',     labelAr: 'فعل',  color: '#2196F3' },
  harf: { label: 'Particule', labelAr: 'حرف',  color: '#FF9800' }
};

/**
 * Return a color based on the grammatical role of a word
 */
function roleColor(role) {
  if (!role) return '#9C27B0';
  if (role.includes('\u0645\u064F\u0628\u0652\u062A\u062F\u064E\u0623\u064C') || role.includes('sujet'))      return '#4CAF50';
  if (role.includes('\u062E\u064E\u0628\u064E\u0631\u064C') || role.includes('predicat'))        return '#2196F3';
  if (role.includes('\u0641\u0650\u0639\u0652\u0644\u064C') || role.includes('verbe'))           return '#F44336';
  if (role.includes('\u0641\u064E\u0627\u0639\u0650\u0644\u064C'))                               return '#4CAF50';
  if (role.includes('\u0645\u064E\u0641\u0652\u0639\u064F\u0648\u0644\u064C') || role.includes('complement'))   return '#FF9800';
  if (role.includes('\u0636\u064E\u0645\u0650\u064A\u0631') || role.includes('pronom'))          return '#9C27B0';
  if (role.includes('\u0628\u064E\u062F\u064E\u0644') || role.includes('apposition'))            return '#795548';
  if (role.includes('\u0634\u0650\u0628\u0652\u0647') || role.includes('semi-phrase'))           return '#607D8B';
  if (role.includes('\u062C\u064E\u0627\u0631') || role.includes('prepositionnel'))              return '#FF9800';
  return '#9C27B0';
}

// ============================================================
// LESSON VIEW
// ============================================================

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // --- Section 1: Les 3 categories ---
  const categoryCards = WORD_CATEGORIES.map(cat => {
    const colors = CATEGORY_COLORS[cat.id] || { border: '#999', bg: '#F5F5F5' };

    const indicatorsList = el('ul', {
      style: { margin: '0', paddingLeft: 'var(--space-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' }
    },
      ...cat.indicators.map(ind => el('li', { style: { marginBottom: '2px' } }, ind))
    );

    const examplesEl = el('div', {
      style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', marginTop: 'var(--space-sm)' }
    },
      ...cat.examples.map(ex =>
        el('span', {
          className: 'arabic',
          style: {
            background: colors.bg,
            padding: '2px 8px',
            borderRadius: 'var(--radius-sm)',
            fontSize: 'var(--arabic-table-size)'
          }
        }, `${ex.arabic} (${ex.meaning})`)
      )
    );

    return el('div', {
      className: 'card',
      style: {
        padding: 'var(--space-lg)',
        marginBottom: 'var(--space-md)',
        borderLeft: `4px solid ${colors.border}`
      }
    },
      el('div', {
        style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' }
      },
        el('span', {
          className: 'arabic',
          style: { fontSize: '1.5rem', color: colors.border }
        }, cat.nameAr),
        el('h3', { style: { margin: '0' } }, cat.nameFr)
      ),
      el('p', {
        style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)' }
      }, cat.description),
      indicatorsList,
      examplesEl
    );
  });

  // --- Section 2: Phrase nominale ---
  const nominalExamples = NOMINAL_SENTENCE.examples.slice(0, 3).map(ex => buildSentenceCard(ex));

  // --- Section 3: Phrase verbale ---
  const verbalExamples = VERBAL_SENTENCE.examples.slice(0, 3).map(ex => buildSentenceCard(ex));

  // --- Section 4: Prepositions ---
  const prepGrid = el('div', {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
      gap: 'var(--space-sm)'
    }
  },
    ...PREPOSITIONS.map(prep =>
      el('div', {
        className: 'card',
        style: { padding: 'var(--space-sm)', textAlign: 'center' }
      },
        el('div', {
          className: 'arabic',
          style: { fontSize: 'var(--arabic-exercise-size)', marginBottom: '2px' }
        }, prep.arabic),
        el('div', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' }
        }, prep.meaning)
      )
    )
  );

  // --- Assemble view ---
  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      // Section 1: Categories
      el('h2', { style: { marginBottom: 'var(--space-md)' } }, 'Les 3 categories de mots'),
      ...categoryCards,

      // Section 2: Phrase nominale
      el('h2', { style: { margin: 'var(--space-lg) 0 var(--space-sm)' } }, 'Phrase nominale'),
      el('p', {
        style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)' }
      }, NOMINAL_SENTENCE.description),
      el('div', {
        style: { marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)', fontStyle: 'italic' }
      }, `Structure : ${NOMINAL_SENTENCE.structure.join(' + ')}`),
      ...nominalExamples,

      // Section 3: Phrase verbale
      el('h2', { style: { margin: 'var(--space-lg) 0 var(--space-sm)' } }, 'Phrase verbale'),
      el('p', {
        style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)' }
      }, VERBAL_SENTENCE.description),
      el('div', {
        style: { marginBottom: 'var(--space-sm)', fontSize: 'var(--font-size-sm)', fontStyle: 'italic' }
      }, `Structure : ${VERBAL_SENTENCE.structure.join(' + ')}`),
      ...verbalExamples,

      // Section 4: Prepositions
      el('h2', { style: { margin: 'var(--space-lg) 0 var(--space-sm)' } }, 'Prepositions'),
      prepGrid,

      // Start exercises button
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = '#/level/grammar/exercise'; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

/**
 * Build a sentence breakdown card for the lesson view.
 * Each word is shown in a color-coded span based on its grammatical role.
 */
function buildSentenceCard(example) {
  const wordsRow = el('div', {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-xs)',
      justifyContent: 'center',
      direction: 'rtl',
      marginTop: 'var(--space-sm)'
    }
  },
    ...example.parts.map(part => {
      const color = roleColor(part.role);
      return el('span', {
        style: {
          display: 'inline-block',
          padding: '4px 10px',
          borderRadius: 'var(--radius-sm)',
          border: `2px solid ${color}`,
          background: `${color}15`,
          textAlign: 'center'
        }
      },
        el('div', {
          className: 'arabic',
          style: { fontSize: 'var(--arabic-table-size)', marginBottom: '2px' }
        }, part.text),
        el('div', {
          style: { fontSize: '0.7rem', color, fontWeight: '600' }
        }, part.meaning),
        el('div', {
          style: { fontSize: '0.65rem', color: 'var(--color-text-light)', fontStyle: 'italic' }
        }, part.role)
      );
    })
  );

  return el('div', {
    className: 'card',
    style: { padding: 'var(--space-md)', marginBottom: 'var(--space-sm)', textAlign: 'center' }
  },
    el('div', {
      className: 'arabic',
      style: { fontSize: 'var(--arabic-exercise-size)', direction: 'rtl', lineHeight: '2', marginBottom: 'var(--space-xs)' }
    }, example.arabic),
    wordsRow,
    el('div', {
      style: { marginTop: 'var(--space-sm)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' }
    }, example.fullMeaning)
  );
}

// ============================================================
// EXERCISE VIEW
// ============================================================

function renderExercises(container, level) {
  const exercises = generateGrammarExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'grammar',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

/**
 * Generate 10 exercises cycling through 5 types
 */
function generateGrammarExercises(count) {
  const exercises = [];

  const allSentences = [
    ...NOMINAL_SENTENCE.examples.map(s => ({ ...s, type: 'nominale' })),
    ...VERBAL_SENTENCE.examples.map(s => ({ ...s, type: 'verbale' }))
  ];

  // Pre-select unique items to avoid repetition
  const selectedWords = pickRandom(CLASSIFY_WORDS, count);
  const selectedSentences = pickRandom(allSentences, count);
  const selectedPreps = pickRandom(PREPOSITIONS, count);

  for (let i = 0; i < count; i++) {
    const type = i % 5;

    if (type === 0) {
      // Type 0: 3-way classify (Nom / Verbe / Particule)
      const word = selectedWords[i % selectedWords.length];
      exercises.push({
        render: (container, onAnswer) => {
          renderClassify3Way(container, word, onAnswer);
        }
      });
    } else if (type === 1) {
      // Type 1: Quiz - Phrase nominale ou verbale?
      const sentence = selectedSentences[i % selectedSentences.length];
      const choices = shuffle([
        { label: 'Phrase nominale', correct: sentence.type === 'nominale' },
        { label: 'Phrase verbale', correct: sentence.type === 'verbale' }
      ]);

      exercises.push({
        render: (container, onAnswer) => {
          renderQuiz(container, {
            prompt: 'Phrase nominale ou verbale ?',
            display: sentence.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices
          }, onAnswer);
        }
      });
    } else if (type === 2) {
      // Type 2: Matching - 4 prepositions <-> 4 meanings
      const selected = pickRandom(PREPOSITIONS, 4);
      const pairs = selected.map((p, idx) => ({
        left: p.arabic,
        right: p.meaning,
        id: idx
      }));

      exercises.push({
        render: (container, onAnswer) => {
          renderMatching(container, {
            prompt: 'Associez chaque preposition a son sens',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer);
        }
      });
    } else if (type === 3) {
      // Type 3: Fill-blank - blank one word in a sentence
      const sentence = selectedSentences[i % selectedSentences.length];
      const sentenceWords = sentence.parts.map(p => p.text);
      const blankIndex = Math.floor(Math.random() * sentenceWords.length);
      const correctWord = sentenceWords[blankIndex];

      // Build distractors from other sentences' parts
      const otherWords = allSentences
        .filter(s => s.arabic !== sentence.arabic)
        .flatMap(s => s.parts.map(p => p.text))
        .filter(w => w !== correctWord);
      const distractors = pickRandom(otherWords, 3);

      const choices = shuffle([
        { label: correctWord, correct: true },
        ...distractors.map(d => ({ label: d, correct: false }))
      ]);

      exercises.push({
        render: (container, onAnswer) => {
          renderFillBlank(container, {
            prompt: 'Completez la phrase :',
            sentenceWords,
            blankIndex,
            choices,
            isArabic: true
          }, onAnswer);
        }
      });
    } else {
      // Type 4: Sentence reader - word-by-word discovery
      const sentence = selectedSentences[i % selectedSentences.length];
      const words = sentence.parts.map(p => ({
        arabic: p.text,
        phonetic: p.meaning,
        meaning: p.meaning,
        role: p.role
      }));

      exercises.push({
        render: (container, onAnswer) => {
          renderSentenceReader(container, {
            prompt: 'Decouvrez cette phrase mot par mot',
            words,
            fullMeaning: sentence.fullMeaning
          }, onAnswer);
        }
      });
    }
  }

  return exercises;
}

/**
 * Render a 3-way classify exercise (Nom / Verbe / Particule)
 */
function renderClassify3Way(container, word, onAnswer) {
  let answered = false;

  container.appendChild(
    el('div', { className: 'exercise__prompt' }, 'Quelle est la categorie de ce mot ?')
  );

  container.appendChild(
    el('div', { className: 'exercise__display' }, word.arabic)
  );

  container.appendChild(
    el('div', {
      style: {
        fontSize: 'var(--font-size-md)',
        color: 'var(--color-text-light)',
        textAlign: 'center',
        marginBottom: 'var(--space-md)'
      }
    }, word.meaning)
  );

  const btnsContainer = el('div', {
    className: 'classify-btns',
    style: { gridTemplateColumns: '1fr 1fr 1fr' }
  });

  const categories = ['ism', 'fil', 'harf'];

  const buttons = categories.map(catId => {
    const info = CATEGORY_LABELS[catId];

    const btn = el('button', {
      className: 'classify-btn',
      style: {
        background: `${info.color}18`,
        border: `2px solid ${info.color}`,
        color: info.color,
        fontWeight: '600',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-md)',
        cursor: 'pointer',
        fontSize: 'var(--font-size-md)',
        transition: 'opacity 0.3s, transform 0.15s'
      }
    },
      info.label,
      ' ',
      el('span', { className: 'arabic' }, info.labelAr)
    );

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const correct = word.category === catId;

      // Dim all buttons first
      buttons.forEach(b => { b.el.style.opacity = '0.4'; });
      btn.style.opacity = '1';

      if (correct) {
        btn.classList.add('answer-correct');
      } else {
        btn.classList.add('answer-incorrect');
        // Highlight the correct button
        const correctBtn = buttons.find(b => b.catId === word.category);
        if (correctBtn) {
          correctBtn.el.style.opacity = '1';
          correctBtn.el.classList.add('answer-correct');
        }
      }

      if (navigator.vibrate) navigator.vibrate(correct ? 10 : [10, 50, 10]);
      onAnswer({ correct });
    });

    return { el: btn, catId };
  });

  buttons.forEach(b => btnsContainer.appendChild(b.el));
  container.appendChild(btnsContainer);
}
