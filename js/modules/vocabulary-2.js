// Vocabulary Level 2 : Mots du Coran (noms et verbes par theme)
import { el, render, createTopBar } from '../ui/renderer.js';
import { QURANIC_WORDS, VOCABULARY_CATEGORY_EXPLANATIONS } from '../data/vocabulary.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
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

const THEME_EXPLANATIONS = {
  divine: 'Les noms et attributs d\'Allah (عز وجل) sont parmi les mots les plus frequents du Coran. رَبّ (Seigneur) et اللَّه (Allah (عز وجل)) apparaissent des milliers de fois. Connaitre ces mots vous permet de reconnaitre immediatement les passages qui parlent de Dieu.',
  faith: 'La foi (الإِيمَان) et la mecreance (الكُفْر) sont les deux poles autour desquels s\'articule le message coranique. Ces mots decrivent la relation entre l\'homme et son Createur.',
  knowledge: 'Le Coran accorde une place centrale au savoir (عِلْم). Le premier mot revele fut اقْرَأْ (Lis !). Ces mots designent la verite, le livre sacre et les signes divins.',
  creation: 'Le Coran invite a contempler la creation comme preuve de l\'existence de Dieu : le ciel, la terre, l\'humanite. Le verbe خَلَقَ (creer) revient dans des dizaines de sourates.',
  guidance: 'La guidance (هُدًى) et l\'egarement sont un theme majeur. Le Coran se presente lui-meme comme un guide (هُدًى لِلنَّاسِ). La lumiere (نُور) symbolise la guidance, et les tenebres (ظُلُمَات) l\'egarement.',
  revelation: 'Ces mots decrivent le processus de revelation : نَزَّلَ (faire descendre/reveler), رَسُول (messager), نَبِيّ (prophete). Ils aident a comprendre comment le Coran a ete transmis.',
  judgment: 'Le jour du Jugement (يَوْم الدِّين) est un theme recurrent. Le paradis (جَنَّة), l\'enfer (نَار) et le chatiment (عَذَاب) sont des mots cles pour comprendre les passages eschatologiques.',
  action: 'Ces verbes d\'action tres frequents (dire, faire, venir, entrer, sortir) forment la base de presque tous les recits coraniques. قَالَ (il a dit) est le verbe le plus frequent du Coran.',
  time: 'Le Coran oppose constamment la vie d\'ici-bas (دُنْيَا) a l\'au-dela (آخِرَة). La vie (حَيَاة) et la mort (مَوْت) sont des themes centraux qui invitent a la reflexion.',
  people: 'Ces mots decrivent l\'etre humain dans sa dimension interieure : l\'ame (نَفْس), le coeur (قَلْب), le serviteur (عَبْد) et le peuple (قَوْم). Ils apparaissent dans les passages qui parlent de la nature humaine.',
  nature: 'Le Coran invite a observer la nature comme signe de Dieu : le soleil, la lune, l\'eau, les montagnes, les arbres. Ces mots reviennent dans les passages sur la creation et la gratitude.',
  family: 'Les liens familiaux sont sacres dans le Coran. Pere, mere, fils, fille, frere, soeur — ces mots apparaissent dans les recits des prophetes et les regles de vie en societe.',
  body: 'Les organes et sens (oeil, main, visage, ouie, vue) sont mentionnes comme bienfaits divins et seront interroges au Jour du Jugement. "L\'ouie et la vue et le coeur, de tout cela il sera demande compte" (17:36).',
  emotions: 'La crainte (خَوْف), la patience (صَبْر), la gratitude (شُكْر), le repentir (تَوْبَة) — ce sont les etats du coeur que le Coran encourage ou met en garde. Comprendre ces mots eclaire le message spirituel.',
  dua: 'Les invocations (دُعَاء) sont des formules que le croyant prononce pour se rapprocher d\'Allah (عز وجل). Beaucoup sont tirees directement du Coran, comme رَبَّنَا (Notre Seigneur !).',
  mosque: 'Ces expressions sont utilisees dans les sermons du vendredi (خُطْبَة) et la vie communautaire a la mosquee. Les connaitre aide a suivre les discours en arabe.',
  prayer: 'Les formules de la priere sont recitees quotidiennement par les musulmans. Connaitre leur sens transforme la priere en un acte conscient et non une simple repetition.'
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

      // ── INTRODUCTION PEDAGOGIQUE ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)' }
        },
          el('h3', { style: { textAlign: 'center', marginBottom: 'var(--space-md)', color: 'var(--color-primary)' } },
            'Le vocabulaire du Coran'
          ),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'Le Coran utilise environ 1 800 mots uniques. Parmi eux, une centaine de mots-cles reviennent si souvent qu\'en les maitrisant, vous comprendrez l\'essentiel du message coranique.'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' }
          }, 'Ces mots se repartissent en deux grandes categories :'),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Les noms (اسم) : ils designent des etres, des concepts ou des choses — comme رَبّ (Seigneur), جَنَّة (paradis), عِلْم (savoir).'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-md)' } },
            '\u2022 Les verbes (فعل) : ils expriment une action — comme خَلَقَ (creer), قَالَ (dire), آمَنَ (croire).'
          ),
          el('div', {
            style: {
              background: 'var(--color-bg-elevated, #f0f7ff)',
              borderRadius: 'var(--radius-sm)',
              padding: 'var(--space-md)',
              border: '1px solid var(--color-primary)'
            }
          },
            el('p', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600', marginBottom: 'var(--space-xs)' } },
              'Comment etudier cette lecon :'
            ),
            el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.6' } },
              '\u2022 Lisez l\'explication de chaque theme pour comprendre le contexte\n\u2022 Appuyez sur un mot pour entendre sa prononciation\n\u2022 Appuyez sur un mot pour voir sa racine et ses derives\n\u2022 Concentrez-vous d\'abord sur les themes "Le divin" et "La foi"'
            )
          )
        )
      ),

      // ── LE SAVIEZ-VOUS ? ──
      el('div', { className: 'section' },
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-md)', borderLeft: '4px solid var(--color-primary)' }
        },
          el('h4', { style: { marginBottom: 'var(--space-sm)' } }, 'Le saviez-vous ?'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-sm)' }
          }, 'Le mot اللَّه (Allah (عز وجل)) apparait 2 698 fois dans le Coran. Le mot رَبّ (Seigneur) apparait 970 fois. Le verbe قَالَ (il a dit) apparait plus de 1 600 fois. Ces trois mots a eux seuls representent une part enorme du texte.'),
          el('p', {
            style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', fontStyle: 'italic', color: 'var(--color-text-light)' }
          }, 'En apprenant les 100 mots les plus frequents, vous reconnaissez environ 50% de tous les mots du Coran.')
        )
      ),

      // Sticky detail box
      detailBox,

      // ── THEMES AVEC EXPLICATIONS ──
      ...Object.keys(wordsByTheme).map(theme =>
        el('div', { className: 'section' },
          el('h3', { className: 'section__title' },
            el('span', { style: { marginRight: 'var(--space-xs)' } }, THEME_ICONS[theme] || ''),
            THEME_LABELS[theme] || theme,
            el('span', {
              style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', marginLeft: 'var(--space-xs)' }
            }, `(${wordsByTheme[theme].length} mots)`)
          ),
          // Theme explanation paragraph
          THEME_EXPLANATIONS[theme] ? el('p', {
            style: {
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-light)',
              lineHeight: '1.6',
              marginBottom: 'var(--space-md)',
              padding: '0 var(--space-sm)'
            }
          }, THEME_EXPLANATIONS[theme]) : null,
          // Word cards
          el('div', {
            style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', justifyContent: 'center' }
          },
            ...wordsByTheme[theme].map(w =>
              el('button', {
                className: 'card',
                type: 'button',
                'aria-label': `Écouter "${w.arabic}" et voir le détail`,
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
            '\u2022 Chaque mot arabe derive d\'une racine de 3 lettres (vous les etudierez au niveau suivant).'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Un meme mot peut avoir des sens varies selon le contexte (ex: نُور = lumiere physique ou guidance divine).'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7', marginBottom: 'var(--space-xs)' } },
            '\u2022 Les noms et les verbes se declinent et se conjuguent — au contraire des particules qui sont fixes.'
          ),
          el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.7' } },
            '\u2022 Essayez de reperer ces mots dans votre prochaine lecture du Coran !'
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
  const selected = pickWithoutImmediateRepeat(pool, count);
  const wordsWithExamples = pickWithoutImmediateRepeat(pool.filter(w => w.derived && w.derived.length > 0), count);
  const exercises = [];

  for (let i = 0; i < selected.length; i++) {
    const word = selected[i];
    const type = i % 6;

    if (type === 0) {
      // Show Arabic -> pick French meaning
      const distractors = pickRandom(pool.filter(w => w.meaning !== word.meaning), 3);
      const choices = buildChoices(word.meaning, distractors.map(d => d.meaning));
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Que signifie ce mot coranique ?',
            display: word.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Show French meaning -> pick Arabic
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
      // Flashcard: front = Arabic, back = meaning + root + derived
      const backParts = [word.meaning];
      if (word.root) backParts.push(`Racine : ${word.root}`);
      if (word.derived && word.derived.length > 0) backParts.push(`Derives : ${word.derived.join(' - ')}`);
      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderFlashcard(container, {
            prompt: 'Connaissez-vous ce mot ?',
            front: { text: word.arabic },
            back: { text: backParts.join('\n') },
            audioText: word.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 4) {
      // Fill in the blank: use word's example context
      if (wordsWithExamples.length > 0) {
        const w = wordsWithExamples[i];
        const distractors = pickRandom(pool.filter(x => x.meaning !== w.meaning), 3);
        const choices = buildChoices(w.meaning, distractors.map(d => d.meaning));
        exercises.push({
          render: (container, onAnswer, onNext) => {
            const derivedStr = w.derived.slice(0, 3).join(' \u2022 ');
            renderQuiz(container, {
              prompt: `Ce mot et ses derives (${derivedStr}) signifient :`,
              display: w.arabic,
              displayClass: 'exercise__display--with-tashkeel',
              choices: choices.map(c => ({ label: c.value, correct: c.correct })),
              audioText: w.arabic
            }, onAnswer, onNext);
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
  }

  return exercises;
}
