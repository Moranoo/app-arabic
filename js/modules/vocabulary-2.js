// Vocabulary Level 2 : Mots du Coran (noms et verbes par theme)
import { el, render, createTopBar } from '../ui/renderer.js';
import { QURANIC_WORDS, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderFlashcard } from '../engine/flashcard.js';
import { renderMatching } from '../engine/matching.js';
import { playArabicSound } from '../engine/audio-player.js';
import { createExplanationCard } from '../ui/explanation.js';

// ─── THEME LABELS ────────────────────────────────────────────────────────────

const THEME_LABELS = {
  divine: 'Le divin',
  faith: 'La foi',
  knowledge: 'La connaissance',
  creation: 'La creation',
  guidance: 'La guidance',
  revelation: 'La revelation',
  judgment: 'Le jugement',
  action: "L'action",
  time: 'Le temps',
  people: 'Les gens',
  dua: 'Invocations & du\u02bfa',
  mosque: 'Mosquee & sermons',
  prayer: 'Priere (formules)',
  nature: 'La nature',
  family: 'La famille',
  body: 'Le corps & les sens',
  emotions: 'Emotions & etats'
};

const THEME_ICONS = {
  divine: '\u2728', faith: '\uD83D\uDD4C', knowledge: '\uD83D\uDCD6', creation: '\uD83C\uDF0D',
  guidance: '\uD83D\uDCA1', revelation: '\uD83D\uDCDC', judgment: '\u2696\uFE0F', action: '\u26A1',
  time: '\u23F3', people: '\uD83D\uDC65', dua: '\uD83E\uDD32', mosque: '\uD83D\uDD4C',
  prayer: '\uD83D\uDE4F', nature: '\uD83C\uDF3F', family: '\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67\u200D\uD83D\uDC66',
  body: '\uD83E\uDEC0', emotions: '\u2764\uFE0F'
};

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function renderVocabulary2Level(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Group by theme
  const wordsByTheme = {};
  QURANIC_WORDS.forEach(w => {
    const theme = w.theme || 'other';
    if (!wordsByTheme[theme]) wordsByTheme[theme] = [];
    wordsByTheme[theme].push(w);
  });

  // Detail box for selected word
  const detailBox = el('div', {
    className: 'card',
    id: 'word-detail',
    style: { padding: 'var(--space-md)', display: 'none', position: 'sticky', top: '60px', zIndex: '10' }
  });

  function showWordDetail(word) {
    detailBox.innerHTML = '';
    detailBox.style.display = 'block';

    const parts = [
      el('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-xs)' } },
        el('div', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5' } }, word.arabic),
        el('div', { style: { fontSize: 'var(--font-size-md)', fontWeight: '600' } }, word.meaning),
        word.phonetic ? el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, word.phonetic) : null
      )
    ];

    const meta = [];
    if (word.root) meta.push(`Racine : ${word.root}`);
    if (word.category) meta.push(`Type : ${word.category === 'noun' ? 'Nom' : word.category === 'verb' ? 'Verbe' : word.category}`);
    if (word.derived && word.derived.length > 0) meta.push(`Derives : ${word.derived.join(' \u2022 ')}`);
    if (word.theme) meta.push(`Theme : ${THEME_LABELS[word.theme] || word.theme}`);

    if (meta.length > 0) {
      parts.push(el('div', {
        style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', whiteSpace: 'pre-line', textAlign: 'center', marginTop: 'var(--space-sm)' }
      }, meta.join('\n')));
    }

    detailBox.appendChild(el('div', {}, ...parts));
  }

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      // Intro
      el('div', { className: 'section' },
        el('p', {
          style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' }
        }, `Decouvrez les ${QURANIC_WORDS.length} mots coraniques les plus frequents, organises par theme.`),
        createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['quranic-words'])
      ),

      // Sticky detail box
      detailBox,

      // Themes
      ...Object.keys(wordsByTheme).map(theme =>
        el('div', { className: 'section' },
          el('h3', { className: 'section__title' },
            el('span', { style: { marginRight: 'var(--space-xs)' } }, THEME_ICONS[theme] || ''),
            THEME_LABELS[theme] || theme,
            el('span', {
              style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', marginLeft: 'var(--space-xs)' }
            }, `(${wordsByTheme[theme].length})`)
          ),
          el('div', {
            style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
          },
            ...wordsByTheme[theme].map(w =>
              el('div', {
                className: 'card',
                style: {
                  padding: 'var(--space-sm) var(--space-md)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  minWidth: '80px'
                },
                onClick: () => { playArabicSound(w.arabic); showWordDetail(w); }
              },
                el('div', {
                  className: 'arabic',
                  style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5', textAlign: 'center' }
                }, w.arabic),
                el('div', {
                  style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' }
                }, w.meaning)
              )
            )
          )
        )
      ),

      // Start exercises
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = '#/level/vocabulary-2/exercise'; }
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
    levelId: 'vocabulary-2',
    levelTitle: level.title,
    levelColor: level.color
  });
  engine.start();
}

// ─── EXERCISE GENERATOR ──────────────────────────────────────────────────────

function generateExercises(count) {
  const pool = QURANIC_WORDS.filter(w => w.category !== 'expression');
  const selected = pickRandom(pool, count);
  const exercises = [];

  for (let i = 0; i < selected.length; i++) {
    const word = selected[i];
    const type = i % 6;

    if (type === 0) {
      // Show Arabic -> pick French meaning
      const distractors = pickRandom(pool.filter(w => w.meaning !== word.meaning), 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));
      exercises.push({
        render: (container, onAnswer) => {
          renderQuiz(container, {
            prompt: 'Que signifie ce mot coranique ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer);
        }
      });

    } else if (type === 1) {
      // Show French meaning -> pick Arabic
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
      // Flashcard: front = Arabic, back = meaning + root + derived
      const backParts = [word.meaning];
      if (word.root) backParts.push(`Racine : ${word.root}`);
      if (word.derived && word.derived.length > 0) backParts.push(`Derives : ${word.derived.join(' - ')}`);
      exercises.push({
        render: (container, onAnswer) => {
          renderFlashcard(container, {
            prompt: 'Connaissez-vous ce mot ?',
            front: { text: word.arabic },
            back: { text: backParts.join('\n') },
            audioText: word.arabic
          }, onAnswer);
        }
      });

    } else if (type === 4) {
      // Fill in the blank: use word's example context
      const wordsWithExamples = pool.filter(w => w.derived && w.derived.length > 0);
      if (wordsWithExamples.length > 0) {
        const w = wordsWithExamples[i % wordsWithExamples.length];
        const distractors = pickRandom(pool.filter(x => x.meaning !== w.meaning), 3);
        const choices = buildChoices(w.meaning, distractors.map(d => d.meaning));
        exercises.push({
          render: (container, onAnswer) => {
            const derivedStr = w.derived.slice(0, 3).join(' \u2022 ');
            renderQuiz(container, {
              prompt: `Ce mot et ses derives (${derivedStr}) signifient :`,
              display: w.arabic,
              displayClass: 'exercise__display--with-tashkeel',
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: w.arabic
            }, onAnswer);
          }
        });
      }

    } else {
      // Classify: noun or verb?
      const nouns = pool.filter(w => w.category === 'noun');
      const verbs = pool.filter(w => w.category === 'verb');
      if (nouns.length > 0 && verbs.length > 0) {
        const isNoun = word.category === 'noun';
        const choices = shuffle([
          { label: 'Nom (اسم)', correct: isNoun },
          { label: 'Verbe (فعل)', correct: !isNoun && word.category === 'verb' },
          { label: 'Expression', correct: word.category === 'expression' },
          { label: 'Particule (حرف)', correct: false }
        ]);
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
  }

  return exercises;
}
