// Vocabulary Level 3 : Racines et derivation
import { el, render, createTopBar } from '../ui/renderer.js';
import { ROOT_FAMILIES, QURANIC_WORDS, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderMatching } from '../engine/matching.js';
import { playArabicSound } from '../engine/audio-player.js';
import { createExplanationCard } from '../ui/explanation.js';

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────

export function renderVocabulary3Level(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },

      // ── INTRODUCTION PEDAGOGIQUE ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }
        },
          el('h3', { style: { textAlign: 'center', marginBottom: 'var(--space-md)', color: 'var(--color-primary)' } },
            'Le secret de la langue arabe : les racines'
          ),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'L\'arabe est une langue fascinante car presque tous ses mots derivent de racines de 3 lettres (parfois 4). C\'est le systeme des racines triliteres (الجُذُور الثُّلاثِيَّة).'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'En apprenant UNE racine, vous comprenez automatiquement toute une famille de mots. C\'est comme avoir une cle qui ouvre plusieurs portes en meme temps.'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', fontStyle: 'italic', color: 'var(--color-text-light)' }
          }, 'Si vous connaissez les 50 racines les plus frequentes du Coran, vous pouvez reconnaitre et deviner le sens de la majorite des mots coraniques.')
        )
      ),

      // ── COMMENT CA MARCHE ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }
        },
          el('h3', { style: { marginBottom: 'var(--space-md)' } }, 'Comment fonctionne une racine ?'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'Prenons un exemple concret. La racine ك-ت-ب (k-t-b) porte l\'idee d\'"ecrire". A partir de ces 3 lettres, on forme :'),
          el('div', {
            style: {
              background: 'var(--color-bg-elevated)',
              borderRadius: 'var(--radius-sm)',
              padding: 'var(--space-md)',
              marginBottom: 'var(--space-md)'
            }
          },
            el('div', { style: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' } },
              el('div', { className: 'arabic', style: { fontSize: '2rem', color: 'var(--color-primary)', fontWeight: '700' } }, 'ك-ت-ب'),
              el('div', { style: { fontSize: '1.5rem' } }, '\u2192')
            ),
            el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' } },
              ...['كَتَبَ = il a ecrit', 'كِتَاب = livre', 'كَاتِب = ecrivain', 'مَكْتُوب = ecrit/destin', 'مَكْتَبَة = bibliotheque'].map(item =>
                el('div', {
                  style: {
                    padding: 'var(--space-xs) var(--space-sm)',
                    background: 'var(--color-surface)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    fontSize: 'var(--font-size-sm)'
                  }
                }, item)
              )
            )
          ),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'Remarquez que les 3 lettres k-t-b sont toujours presentes, dans le meme ordre. Ce qui change, ce sont les voyelles et les lettres ajoutees autour (prefixes, suffixes, modeles).'),

          el('h4', { style: { marginBottom: 'var(--space-sm)', marginTop: 'var(--space-md)' } }, 'Les modeles (الأَوْزَان)'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-sm)' }
          }, 'La grammaire arabe utilise des "modeles" (اوزان) pour transformer une racine en differents types de mots :'),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 فَعَلَ (fa\'ala) = le verbe au passe ("il a fait l\'action")'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 فَاعِل (fa\'il) = celui qui fait l\'action (le participe actif)'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 مَفْعُول (maf\'ul) = celui qui subit l\'action (le participe passif)'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' } },
            '\u2022 فِعَالَة / فُعُول (masdar) = le nom d\'action (l\'acte lui-meme)'
          )
        )
      ),

      // ── ASTUCE ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', borderLeft: '4px solid var(--color-primary)', marginBottom: 'var(--space-md)' }
        },
          el('h4', { style: { marginBottom: 'var(--space-sm)' } }, 'Astuce de memorisation'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' }
          }, 'Quand vous rencontrez un mot inconnu dans le Coran, essayez d\'identifier ses 3 lettres-racines. Puis cherchez si vous connaissez deja un mot de la meme famille. Souvent, le sens general sera proche. Par exemple, si vous connaissez عِلْم (savoir), vous pouvez deviner que عَالِم signifie "savant" et que عَلِيم signifie "Omniscient".')
        )
      ),

      // ── LES FAMILLES DE RACINES ──
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, `Les ${ROOT_FAMILIES.length} familles de racines`),
        el('p', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)', lineHeight: '1.6' }
        }, 'Appuyez sur un mot pour entendre sa prononciation. Les mots de chaque famille partagent toujours les 3 memes lettres-racines.')
      ),

      // Root families
      ...ROOT_FAMILIES.map((family, idx) =>
        el('div', { className: 'section' },
          el('div', {
            className: 'card',
            style: { padding: 'var(--space-md)', marginBottom: 'var(--space-sm)' }
          },
            // Root header with number
            el('div', {
              style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }
            },
              el('span', {
                style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', background: 'var(--color-bg-elevated, #f0f0f0)', padding: '2px 8px', borderRadius: '50%' }
              }, `${idx + 1}`),
              el('span', {
                className: 'arabic',
                style: { fontSize: 'var(--arabic-exercise-size)', fontWeight: '700', color: 'var(--color-primary)' }
              }, family.root),
              el('span', {
                style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' }
              }, `(${family.meaning})`)
            ),
            el('p', {
              style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-sm)' }
            }, `${family.words.length} mots derives`),
            // Derived words
            el('div', {
              style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' }
            },
              ...family.words.map(w =>
                el('button', {
                  type: 'button',
                  'aria-label': `Écouter "${w.arabic}"`,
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
                  el('div', { className: 'arabic', style: { fontSize: 'var(--font-size-md)', lineHeight: '1.8' } }, w.arabic),
                  el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, w.meaning)
                )
              )
            )
          )
        )
      ),

      // ── RECAPITULATIF ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: {
            padding: 'var(--space-lg)',
            background: 'var(--color-bg-elevated, #f0f7ff)',
            border: '1px solid var(--color-primary)'
          }
        },
          el('h3', { style: { textAlign: 'center', marginBottom: 'var(--space-sm)' } }, 'A retenir'),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Une racine = 3 lettres qui portent un sens fondamental.'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Les modeles (اوزان) transforment la racine en verbe, nom, adjectif, etc.'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Connaitre une racine = comprendre 5 a 10 mots d\'un coup.'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' } },
            '\u2022 C\'est LA methode la plus efficace pour elargir votre vocabulaire coranique.'
          )
        )
      ),

      // Start exercises
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = '#/level/vocabulary-3/exercise'; }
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
    levelId: 'vocabulary-3',
    levelTitle: level.title,
    levelColor: level.color
  });
  engine.start();
}

// ─── EXERCISE GENERATOR ──────────────────────────────────────────────────────

function generateExercises(count) {
  const families = ROOT_FAMILIES.filter(f => f.words.length > 0);
  const allDerivedWords = families.flatMap(f => f.words.map(w => ({ ...w, root: f.root, rootMeaning: f.meaning })));
  const selected = pickWithoutImmediateRepeat(families, count);
  const exercises = [];

  for (let i = 0; i < selected.length; i++) {
    const family = selected[i];
    const type = i % 5;

    if (type === 0) {
      // Show a root -> pick which word belongs to it
      const correctWord = family.words[Math.floor(Math.random() * family.words.length)];
      const otherFamilies = families.filter(f => f.root !== family.root);
      const distractorWords = pickRandom(otherFamilies.flatMap(f => f.words), 3);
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

    } else if (type === 1) {
      // Show a word -> pick which root it comes from
      const correctWord = family.words[Math.floor(Math.random() * family.words.length)];
      const otherRoots = pickRandom(families.filter(f => f.root !== family.root), 3);
      const choices = buildChoices(
        `${family.root} (${family.meaning})`,
        otherRoots.map(f => `${f.root} (${f.meaning})`)
      );
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'De quelle racine est derive ce mot ?',
            display: correctWord.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: correctWord.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 2) {
      // Matching: 4 roots <-> 4 meanings
      const sample = pickRandom(families, 4);
      const pairs = sample.map(f => ({
        id: f.root,
        left: f.root,
        right: f.meaning
      }));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderMatching(container, {
            prompt: 'Associez chaque racine a sa signification',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer, onNext);
        }
      });

    } else if (type === 3) {
      // Find the intruder: 3 words from the same family + 1 from another
      const correctWords = pickRandom(family.words, 3);
      const otherFamily = pickRandom(families.filter(f => f.root !== family.root), 1)[0];
      const intruder = otherFamily.words[Math.floor(Math.random() * otherFamily.words.length)];
      const allOptions = shuffle([
        ...correctWords.map(w => ({ label: w.arabic, correct: false })),
        { label: intruder.arabic, correct: true }
      ]);
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Quel mot n'appartient PAS a la racine "${family.root}" (${family.meaning}) ?`,
            display: '\uD83D\uDD0D',
            choices: allOptions,
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });

    } else {
      // Show a derived word -> pick its meaning
      const word = family.words[Math.floor(Math.random() * family.words.length)];
      const otherWords = allDerivedWords.filter(w => w.meaning !== word.meaning);
      const distractors = pickRandom(otherWords, 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Que signifie ce derive de la racine "${family.root}" ?`,
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
