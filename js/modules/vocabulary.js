import { el, render, createTopBar } from '../ui/renderer.js';
import { PARTICLES, PRONOUNS, QURANIC_WORDS, ROOT_FAMILIES, VOCABULARY_LEVEL_EXPLANATION, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';
import { renderFlashcard } from '../engine/flashcard.js';
import { renderMatching } from '../engine/matching.js';
import { renderBuilder } from '../engine/builder.js';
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

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function renderVocabularyLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // Group QURANIC_WORDS by theme
  const wordsByTheme = {};
  QURANIC_WORDS.forEach(w => {
    const theme = w.theme || 'other';
    if (!wordsByTheme[theme]) wordsByTheme[theme] = [];
    wordsByTheme[theme].push(w);
  });

  // Pick 3 random root families for the roots section
  const rootSample = pickRandom(ROOT_FAMILIES, 3);

  // Split pronouns into independent and attached
  const independentPronouns = PRONOUNS.filter(p => p.type === 'independent');
  const attachedPronouns = PRONOUNS.filter(p => p.type === 'attached');

  // Explanation card for vocabulary level (high-level context)
  const explanationCard = createExplanationCard(VOCABULARY_LEVEL_EXPLANATION);

  // Detail box for a selected Quranic word
  const quranicDetailBox = el(
    'div',
    {
      className: 'card',
      style: {
        padding: 'var(--space-md)',
        marginTop: 'var(--space-md)'
      }
    },
    el('h4', { style: { fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-xs)' } }, 'Détails du mot coranique'),
    el(
      'p',
      { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } },
      'Sélectionnez un mot coranique pour voir plus de détails (racine, dérivés, etc.).'
    )
  );

  function updateQuranicWordDetail(word) {
    if (!word) return;

    quranicDetailBox.innerHTML = '';

    const header = el(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginBottom: 'var(--space-sm)'
        }
      },
      el(
        'div',
        {
          className: 'arabic',
          style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '2.5', textAlign: 'center' }
        },
        word.arabic
      ),
      el(
        'div',
        {
          style: {
            fontSize: 'var(--font-size-xs)',
            color: 'var(--color-text-light)',
            marginTop: 'var(--space-xs)'
          }
        },
        word.phonetic
      )
    );

    const extraLines = [];
    if (word.root) {
      extraLines.push(`Racine : ${word.root}`);
    }
    if (word.derived && word.derived.length > 0) {
      extraLines.push(`Dérivés fréquents : ${word.derived.join(' - ')}`);
    }
    if (word.theme) {
      const themeLabel = THEME_LABELS[word.theme] || word.theme;
      extraLines.push(`Thème coranique : ${themeLabel}`);
    }

    const extrasNode =
      extraLines.length > 0
        ? el(
            'p',
            {
              style: {
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-light)',
                whiteSpace: 'pre-line',
                textAlign: 'center'
              }
            },
            extraLines.join('\n')
          )
        : null;

    const content = el('div', {}, header, extrasNode);
    quranicDetailBox.appendChild(content);
  }

  const vocabularySection = el(
    'div',
    { className: 'section' },
    el('h3', { className: 'section__title' }, 'Vocabulaire coranique'),
    ...Object.keys(wordsByTheme).map(theme =>
      el(
        'div',
        { style: { marginBottom: 'var(--space-md)' } },
        el(
          'h4',
          {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              marginBottom: 'var(--space-sm)'
            }
          },
          THEME_LABELS[theme] || theme
        ),
        el(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              justifyContent: 'center'
            }
          },
          ...wordsByTheme[theme].map(w =>
            el(
              'div',
              {
                className: 'card',
                style: {
                  padding: 'var(--space-sm) var(--space-md)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  minWidth: '80px'
                },
                onClick: () => {
                  playArabicSound(w.arabic);
                  updateQuranicWordDetail(w);
                }
              },
              el(
                'div',
                {
                  className: 'arabic',
                  style: {
                    fontSize: 'var(--arabic-exercise-size)',
                    lineHeight: '2.5',
                    textAlign: 'center'
                  }
                },
                w.arabic
              ),
              el(
                'div',
                {
                  style: {
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-light)'
                  }
                },
                w.meaning
              )
            )
          )
        )
      )
    ),
    quranicDetailBox
  );

  const view = el(
    'div',
    {},
    topBar,
    el(
      'div',
      { className: 'content' },
      el(
        'div',
        { className: 'section' },
        el(
          'p',
          {
            style: {
              color: 'var(--color-text-light)',
              marginBottom: 'var(--space-md)',
              textAlign: 'center'
            }
          },
          'Apprenez les mots les plus frequents du Coran : particules, pronoms, noms et verbes essentiels.'
        ),
        explanationCard
      ),
      // Mots-outils section
      el(
        'div',
        { className: 'section' },
        el('h3', { className: 'section__title' }, 'Mots-outils'),
        el(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              justifyContent: 'center'
            }
          },
          ...PARTICLES.map(p =>
            el(
              'div',
              {
                className: 'card',
                style: {
                  padding: 'var(--space-sm) var(--space-md)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  minWidth: '70px'
                },
                onClick: () => playArabicSound(p.arabic)
              },
              el(
                'div',
                {
                  className: 'arabic',
                  style: {
                    fontSize: 'var(--arabic-exercise-size)',
                    lineHeight: '2.5',
                    textAlign: 'center'
                  }
                },
                p.arabic
              ),
              el(
                'div',
                {
                  style: {
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-light)'
                  }
                },
                p.meaning
              )
            )
          )
        ),
        createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['particles'])
      ),
      // Pronoms section
      el(
        'div',
        { className: 'section' },
        el('h3', { className: 'section__title' }, 'Pronoms'),
        // Pronoms independants
        el(
          'h4',
          {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              marginBottom: 'var(--space-sm)',
              marginTop: 'var(--space-xs)'
            }
          },
          'Independants'
        ),
        el(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              justifyContent: 'center',
              marginBottom: 'var(--space-md)'
            }
          },
          ...independentPronouns.map(p =>
            el(
              'div',
              {
                className: 'card',
                style: {
                  padding: 'var(--space-xs) var(--space-sm)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  minWidth: '60px'
                },
                onClick: () => playArabicSound(p.arabic)
              },
              el(
                'div',
                {
                  className: 'arabic',
                  style: {
                    fontSize: 'var(--arabic-exercise-size)',
                    lineHeight: '2',
                    textAlign: 'center'
                  }
                },
                p.arabic
              ),
              el(
                'div',
                {
                  style: {
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-light)'
                  }
                },
                p.meaning
              )
            )
          )
        ),
        // Pronoms attaches
        el(
          'h4',
          {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              marginBottom: 'var(--space-sm)'
            }
          },
          'Attaches (suffixes)'
        ),
        el(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-sm)',
              justifyContent: 'center'
            }
          },
          ...attachedPronouns.map(p =>
            el(
              'div',
              {
                className: 'card',
                style: {
                  padding: 'var(--space-xs) var(--space-sm)',
                  textAlign: 'center',
                  cursor: 'pointer',
                  minWidth: '60px'
                },
                onClick: () => playArabicSound(p.arabic)
              },
              el(
                'div',
                {
                  className: 'arabic',
                  style: {
                    fontSize: 'var(--arabic-exercise-size)',
                    lineHeight: '2',
                    textAlign: 'center'
                  }
                },
                p.arabic
              ),
              el(
                'div',
                {
                  style: {
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-text-light)'
                  }
                },
                p.meaning
              )
            )
          ),
          createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['pronouns'])
        )
      ),
      // Vocabulaire coranique par themes (divin, foi, invocations, mosquee, priere, etc.)
      vocabularySection,
      // Racines section
      el(
        'div',
        { className: 'section' },
        el('h3', { className: 'section__title' }, 'Racines'),
        el(
          'p',
          {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              textAlign: 'center',
              marginBottom: 'var(--space-md)'
            }
          },
          'En arabe, les mots derivent de racines triliteres. Voici quelques familles :'
        ),
        createExplanationCard(VOCABULARY_CATEGORY_EXPLANATIONS['roots']),
        ...rootSample.map(family =>
          el(
            'div',
            {
              className: 'card',
              style: { padding: 'var(--space-md)', marginBottom: 'var(--space-sm)' }
            },
            el(
              'div',
              {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 'var(--space-sm)',
                  marginBottom: 'var(--space-sm)'
                }
              },
              el(
                'span',
                {
                  className: 'arabic',
                  style: {
                    fontSize: 'var(--arabic-exercise-size)',
                    fontWeight: '700',
                    color: 'var(--color-primary)'
                  }
                },
                family.root
              ),
              el(
                'span',
                {
                  style: {
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-light)'
                  }
                },
                `(${family.meaning})`
              )
            ),
            el(
              'div',
              {
                style: {
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-xs)',
                  justifyContent: 'center'
                }
              },
              ...family.words.map(w =>
                el(
                  'div',
                  {
                    style: {
                      padding: 'var(--space-xs) var(--space-sm)',
                      background: 'var(--color-bg-elevated, var(--color-bg))',
                      borderRadius: 'var(--radius-sm, 4px)',
                      textAlign: 'center',
                      cursor: 'pointer',
                      border: '1px solid var(--color-border, #e0e0e0)'
                    },
                    onClick: () => playArabicSound(w.arabic)
                  },
                  el(
                    'div',
                    {
                      className: 'arabic',
                      style: { fontSize: 'var(--font-size-md)', lineHeight: '1.8' }
                    },
                    w.arabic
                  ),
                  el(
                    'div',
                    {
                      style: {
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-light)'
                      }
                    },
                    w.meaning
                  )
                )
              )
            )
          )
        )
      ),
      // --- Dictionnaire Section ---
      (function() {
        const dictSection = el('div', { className: 'section', id: 'dictionary' });
        const titleEl = el('h3', { className: 'section__title' }, 'Dictionnaire Complet');
        
        // Collect all distinct words
        const dictWordsMap = new Map();
        const addWord = (w, cat) => {
          if(!dictWordsMap.has(w.arabic)) {
            dictWordsMap.set(w.arabic, { ...w, category: cat });
          }
        };
        PARTICLES.forEach(w => addWord(w, 'Mots-outils'));
        PRONOUNS.forEach(w => addWord(w, 'Pronoms'));
        QURANIC_WORDS.forEach(w => addWord(w, 'Coran'));
        ROOT_FAMILIES.forEach(f => {
          f.words.forEach(w => addWord(w, 'Racines'));
        });
        
        const allWords = Array.from(dictWordsMap.values()).sort((a,b) => a.arabic.localeCompare(b.arabic, 'ar'));

        const resultsContainer = el('div', { 
          style: { 
            display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', 
            justifyContent: 'center', maxHeight: '400px', overflowY: 'auto' 
          }
        });

        const renderDict = (filterStr = '') => {
          resultsContainer.innerHTML = '';
          const filtered = allWords.filter(w => 
            w.arabic.toLowerCase().includes(filterStr) || 
            w.meaning.toLowerCase().includes(filterStr) ||
            (w.phonetic && w.phonetic.toLowerCase().includes(filterStr))
          );
          
          filtered.forEach(w => {
            const card = el('div', {
              className: 'card',
              style: {
                padding: 'var(--space-sm)',
                textAlign: 'center',
                cursor: 'pointer',
                minWidth: '80px',
                border: '1px solid var(--color-border)'
              },
              onClick: () => playArabicSound(w.arabic)
            },
              el('div', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)', lineHeight: '1.8' } }, w.arabic),
              el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, w.meaning)
            );
            resultsContainer.appendChild(card);
          });
        };
        
        // initial render
        renderDict('');

        const searchInput = el('input', {
          type: 'text',
          placeholder: 'Rechercher un mot (arabe, phonétique ou français)...',
          style: {
            width: '100%',
            padding: 'var(--space-sm)',
            marginBottom: 'var(--space-md)',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--color-border)',
            fontSize: 'var(--font-size-md)'
          },
          onInput: (e) => renderDict(e.target.value.toLowerCase())
        });

        dictSection.appendChild(titleEl);
        dictSection.appendChild(searchInput);
        dictSection.appendChild(resultsContainer);
        
        return dictSection;
      })(),
      // Start exercises button
      el(
        'div',
        { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el(
          'button',
          {
            className: 'btn btn--primary btn--large',
            onClick: () => {
              window.location.hash = '#/level/vocabulary/exercise';
            }
          },
          'Commencer les exercices'
        )
      )
    )
  );

  render(container, view);
}

// ─── EXERCISE VIEW ───────────────────────────────────────────────────────────

function renderExercises(container, level) {
  const exercises = generateVocabularyExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'vocabulary',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

// ─── EXERCISE GENERATOR ──────────────────────────────────────────────────────

function generateVocabularyExercises(count) {
  const exercises = [];

  // Build a combined pool of Arabic -> French items
  const allWords = [
    ...PARTICLES.map(p => ({ arabic: p.arabic, meaning: p.meaning, id: p.id })),
    ...QURANIC_WORDS.map(w => ({ arabic: w.arabic, meaning: w.meaning, id: w.id }))
  ];

  // Build a pool of root families that have words
  const rootFamilies = ROOT_FAMILIES.filter(f => f.words.length > 0);

  // Pre-select items so nothing repeats until the whole pool has been seen once
  const selectedWords = pickWithoutImmediateRepeat(allWords, count);
  const selectedQuranic = pickWithoutImmediateRepeat(QURANIC_WORDS, count);
  const selectedFamilies = pickWithoutImmediateRepeat(rootFamilies, count);

  for (let i = 0; i < Math.min(count, selectedWords.length); i++) {
    const type = i % 6;
    const word = selectedWords[i];

    if (type === 0) {
      // Quiz: show Arabic word, pick French meaning
      const distractorPool = allWords.filter(w => w.meaning !== word.meaning);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Que signifie ce mot ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Quiz: show French meaning, pick Arabic word (isArabicChoice)
      const distractorPool = allWords.filter(w => w.arabic !== word.arabic);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(word.arabic, distractors.map(d => d.arabic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Trouvez le mot arabe correspondant',
            display: word.meaning,
            displayClass: 'exercise__display--name',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });

    } else if (type === 2) {
      // Matching: 4 Arabic words <-> 4 French meanings
      const sample = pickRandom(allWords, 4);
      const pairs = sample.map(w => ({
        id: w.id,
        left: w.arabic,
        right: w.meaning
      }));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderMatching(container, {
            prompt: 'Associez chaque mot arabe a sa signification',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer, onNext);
        }
      });

    } else if (type === 3) {
      // Flashcard: Arabic on front, meaning + root + example on back (self-grade)
      const qw = selectedQuranic[i];
      const backParts = [qw.meaning];
      if (qw.root) backParts.push(`Racine : ${qw.root}`);
      if (qw.derived && qw.derived.length > 0) backParts.push(`Derives : ${qw.derived.join(' - ')}`);
      const backText = backParts.join('\n');

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderFlashcard(container, {
            prompt: 'Connaissez-vous ce mot ?',
            front: { text: qw.arabic },
            back: { text: backText },
            audioText: qw.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 4) {
      // Quiz (root): show a root, ask which word belongs to this root family
      const family = selectedFamilies[i];
      const correctWord = family.words[Math.floor(Math.random() * family.words.length)];

      // Build distractors from other root families
      const otherFamilies = rootFamilies.filter(f => f.root !== family.root);
      const distractorWords = pickRandom(
        otherFamilies.flatMap(f => f.words),
        3
      );
      const choices = buildChoices(correctWord.arabic, distractorWords.map(d => d.arabic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Quel mot appartient a la racine "${family.root}" (${family.meaning}) ?`,
            display: family.root,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });
    } else {
      // Builder: spell an Arabic word using letters
      const letters = [...word.arabic];

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderBuilder(container, {
            prompt: `Épelez ce mot en arabe : ${word.meaning}`,
            parts: letters,
            correctOrder: letters,
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
