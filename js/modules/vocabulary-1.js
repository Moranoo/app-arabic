// Vocabulary Level 1 : Mots-outils (Particules + Pronoms)
import { el, render, createTopBar } from '../ui/renderer.js';
import { PARTICLES, PRONOUNS, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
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

const CATEGORY_EXPLANATIONS = {
  'préposition': 'Les prepositions indiquent un rapport de lieu, de temps ou de relation entre les mots. En arabe coranique, elles sont omnipresentes et souvent collees au mot suivant.',
  'conjonction': 'Les conjonctions relient les mots et les phrases entre eux. La plus frequente dans le Coran est وَ (wa = et) qui apparait des milliers de fois.',
  'négation': 'Les particules de negation transforment le sens d\'une phrase en la rendant negative. Chacune a un usage precis selon le temps et le contexte.',
  'particule d\'emphase': 'Ces particules renforcent le sens de la phrase. إِنَّ (inna) signifie "certes, en verite" et donne un poids solennel a l\'affirmation.',
  'particule verbale': 'Ces particules modifient le sens d\'un verbe, par exemple قَدْ (qad) peut signifier "deja" ou "peut-etre" selon le contexte.',
  'pronom relatif': 'Les pronoms relatifs introduisent une proposition relative. الَّذِي (alladhi) signifie "celui qui / lequel".',
  'pronom relatif / négation': 'مَا (ma) est polyvalent : il peut signifier "ce que" (pronom relatif) ou "ne...pas" (negation) selon le contexte.',
  'particule interrogative': 'Les particules interrogatives servent a poser des questions. هَلْ (hal) = "est-ce que...?"',
  'particule temporelle': 'Ces particules indiquent le temps ou la condition. إِذَا (idha) = "quand, lorsque".',
  'quantifieur': 'Les quantifieurs expriment la quantite. كُلّ (kull) = "chaque, tout, tous".'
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
    return el('button', {
      className: 'card',
      type: 'button',
      'aria-label': `Écouter "${item.arabic}"`,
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

  function renderExampleBox(item) {
    if (!item.example) return null;
    return el('button', {
      type: 'button',
      'aria-label': `Écouter l'exemple "${item.example.text}"`,
      style: {
        display: 'block',
        width: '100%',
        textAlign: 'inherit',
        background: 'var(--color-bg-elevated, #f5f5f5)',
        borderRadius: 'var(--radius-sm)',
        padding: 'var(--space-sm) var(--space-md)',
        marginTop: 'var(--space-xs)',
        cursor: 'pointer',
        borderLeft: '3px solid var(--color-primary)'
      },
      onClick: () => playArabicSound(item.example.text)
    },
      el('div', { className: 'arabic', style: { fontSize: 'var(--font-size-md)', lineHeight: '2', textAlign: 'right' } }, item.example.text),
      el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', marginTop: '2px' } }, item.example.meaning)
    );
  }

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
            'Pourquoi apprendre les mots-outils ?'
          ),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'En arabe coranique, une poignee de petits mots reviennent dans presque chaque verset. Ces "mots-outils" — prepositions, conjonctions, pronoms, particules — representent a eux seuls pres de 50% de tout le texte du Coran.'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'En les maitrisant, vous comprendrez deja la moitie de chaque verset que vous lirez. C\'est le meilleur investissement pour un debutant.'),
          el('div', {
            style: {
              background: 'var(--color-bg-elevated, #f0f7ff)',
              borderRadius: 'var(--radius-sm)',
              padding: 'var(--space-md)',
              border: '1px solid var(--color-primary)',
              marginTop: 'var(--space-sm)'
            }
          },
            el('p', {
              style: { fontSize: 'var(--font-size-sm)', fontWeight: '600', marginBottom: 'var(--space-xs)' }
            }, 'Ce que vous allez apprendre :'),
            el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.6' } },
              `\u2022 ${PARTICLES.length} particules et mots-outils classes par fonction\n\u2022 ${independentPronouns.length} pronoms independants (je, tu, il...)\n\u2022 ${attachedPronouns.length} pronoms attaches (suffixes : -hu, -ha, -hum...)\n\u2022 Des exemples coraniques pour chaque mot`
            )
          )
        )
      ),

      // ── LECON 1 : LES PARTICULES ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }
        },
          el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Les particules (حُرُوف)'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'En grammaire arabe, les mots se divisent en 3 categories : le nom (اسم), le verbe (فعل) et la particule (حرف). Les particules ne se conjuguent pas et ne se declinent pas — elles sont invariables. Elles servent de "colle" entre les noms et les verbes.'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', fontStyle: 'italic', color: 'var(--color-text-light)' }
          }, 'Astuce : Beaucoup de particules arabes n\'ont qu\'une ou deux lettres (فِي ، مِنْ ، بِ ، لِ). Malgre leur petite taille, elles changent completement le sens de la phrase !')
        )
      ),

      // Particles grouped by function with explanations
      ...Object.keys(particlesByCategory).map(cat =>
        el('div', { className: 'section' },
          el('h3', { className: 'section__title' }, CATEGORY_LABELS[cat] || cat),
          CATEGORY_EXPLANATIONS[cat] ? el('p', {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              lineHeight: '1.6',
              marginBottom: 'var(--space-md)',
              padding: '0 var(--space-sm)'
            }
          }, CATEGORY_EXPLANATIONS[cat]) : null,
          el('div', {
            style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
          },
            ...particlesByCategory[cat].map(p => renderWordCard(p))
          ),
          // Show example for the first particle of each category
          particlesByCategory[cat][0] ? renderExampleBox(particlesByCategory[cat][0]) : null
        )
      ),

      // ── LECON 2 : LES PRONOMS ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }
        },
          el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Les pronoms (الضَّمَائِر)'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-sm)' }
          }, 'Les pronoms sont indispensables pour comprendre QUI fait l\'action dans une phrase coranique. L\'arabe distingue deux types :'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' }
          }, '\u2022 Les pronoms independants : ils s\'ecrivent seuls et servent de sujet. Exemple : هُوَ اللَّهُ أَحَدٌ = "Lui, Allah (عز وجل), est Un".'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' }
          }, '\u2022 Les pronoms attaches (suffixes) : ils se collent a la fin d\'un nom, verbe ou preposition. Exemple : رَبُّنَا = "notre Seigneur" (ربّ + نا).')
        )
      ),

      // Pronouns - independent
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Pronoms independants'),
        el('p', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', padding: '0 var(--space-sm)', lineHeight: '1.6' }
        }, 'Ces pronoms s\'ecrivent comme des mots a part entiere. Ils servent de sujet dans la phrase. Notez que l\'arabe distingue le masculin et le feminin meme au "tu" et au "vous".'),
        el('div', {
          style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
        },
          ...independentPronouns.map(p => renderWordCard(p, '60px'))
        )
      ),

      // Pronouns - attached
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Pronoms attaches (suffixes)'),
        el('p', {
          style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', padding: '0 var(--space-sm)', lineHeight: '1.6' }
        }, 'Ces suffixes se collent a la fin d\'un mot. Ils sont tres frequents dans le Coran car ils remplacent a la fois "son", "sa", "leur", "notre", etc. Exemple : كِتَابُهُ = son livre, رَبَّنَا = notre Seigneur.'),
        el('div', {
          style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
        },
          ...attachedPronouns.map(p => renderWordCard(p, '60px'))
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
            '\u2022 Les particules ne changent jamais de forme (invariables).'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Apprenez d\'abord les 5 plus frequentes : وَ (et), فِي (dans), مِنْ (de), إِلَى (vers), عَلَى (sur).'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Les pronoms attaches sont la cle pour comprendre "a qui" appartient quelque chose.'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' } },
            '\u2022 Entraiez-vous a reconnaitre ces mots en lisant la sourate Al-Fatiha !'
          )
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

  const selected = pickWithoutImmediateRepeat(pool, count);
  const wordsWithExamples = pickWithoutImmediateRepeat(PARTICLES.filter(p => p.example), count);
  const exercises = [];

  for (let i = 0; i < selected.length; i++) {
    const word = selected[i];
    const type = i % 5;

    if (type === 0) {
      // Show Arabic -> pick French meaning
      const distractors = pickRandom(pool.filter(w => w.meaning !== word.meaning), 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Que signifie ce mot-outil ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Show French -> pick Arabic
      const distractors = pickRandom(pool.filter(w => w.arabic !== word.arabic), 3);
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
      // Matching: 4 words
      const sample = pickRandom(pool, 4);
      const pairs = sample.map(w => ({ id: w.id, left: w.arabic, right: w.meaning }));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderMatching(container, {
            prompt: 'Associez chaque mot a sa signification',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer, onNext);
        }
      });

    } else if (type === 3) {
      // Context: show example sentence, find meaning of the highlighted word
      if (wordsWithExamples.length > 0) {
        const item = wordsWithExamples[i];
        const distractors = pickRandom(pool.filter(w => w.meaning !== item.meaning), 3);
        const choices = buildChoices(item.meaning, distractors.map(d => d.meaning));
        exercises.push({
          render: (container, onAnswer, onNext) => {
            renderQuiz(container, {
              prompt: `Dans "${item.example.meaning}", que signifie le mot souligne ?`,
              display: item.arabic,
              displayClass: 'exercise__display--with-tashkeel',
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: item.arabic
            }, onAnswer, onNext);
          }
        });
      }

    } else {
      // Classify: is this a preposition, conjunction, negation, or pronoun?
      const categories = ['préposition', 'conjonction', 'négation', 'pronom'];
      const wordCat = categories.includes(word.category) ? word.category : categories[0];
      const choices = shuffle(categories.map(c => ({ label: c, correct: c === wordCat })));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quelle est la nature de ce mot ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices,
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
