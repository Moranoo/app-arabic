import { el, render, createTopBar } from '../ui/renderer.js';
import { VERBS, VERB_FORMS, USEFUL_PHRASES, CONJUGATION_PRONOUNS, CONJUGATION_LEVEL_EXPLANATION } from '../data/conjugation.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { renderFillBlank } from '../engine/fill-blank.js';
import { renderMatching } from '../engine/matching.js';
import { renderBuilder } from '../engine/builder.js';
import { playArabicSound } from '../engine/audio-player.js';
import { createExplanationCard } from '../ui/explanation.js';

const PERSON_ORDER = ['huwa', 'hiya', 'anta', 'anti', 'ana', 'nahnu', 'hum'];

export function renderConjugationLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

// ─── LESSON VIEW ─────────────────────────────────────────────────────────────

function buildVerbTable(verb) {
  const rows = PERSON_ORDER.map(key => {
    const pronoun = CONJUGATION_PRONOUNS[key];
    const amrValue = (verb.amr && key === 'anta') ? verb.amr.anta
      : (verb.amr && key === 'anti') ? verb.amr.anti
      : '';
    return el('tr', {},
      el('td', { className: 'arabic', style: { fontWeight: '600' } }, pronoun.ar),
      el('td', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, pronoun.fr),
      el('td', { className: 'arabic' },
        el('button', {
          className: 'conjugation-table__cell',
          type: 'button',
          'aria-label': `Écouter "${verb.madi[key]}"`,
          onClick: () => playArabicSound(verb.madi[key])
        }, verb.madi[key])
      ),
      el('td', { className: 'arabic' },
        el('button', {
          className: 'conjugation-table__cell',
          type: 'button',
          'aria-label': `Écouter "${verb.mudari[key]}"`,
          onClick: () => playArabicSound(verb.mudari[key])
        }, verb.mudari[key])
      ),
      el('td', { className: 'arabic' }, amrValue || '—')
    );
  });

  if (verb.amr && verb.amr.antum) {
    rows.push(
      el('tr', {},
        el('td', { className: 'arabic', style: { fontWeight: '600' } }, 'أَنْتُمْ'),
        el('td', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, 'vous'),
        el('td', {}, '—'),
        el('td', {}, '—'),
        el('td', { className: 'arabic' }, verb.amr.antum)
      )
    );
  }

  return el('table', { className: 'conjugation-table', style: { width: '100%', fontSize: 'var(--font-size-sm)' } },
    el('thead', {},
      el('tr', {},
        el('th', {}, ''), el('th', {}, ''),
        el('th', {}, 'Madi (passé)'), el('th', {}, 'Mudari\' (présent)'), el('th', {}, 'Amr (impératif)')
      )
    ),
    el('tbody', {}, ...rows)
  );
}

function buildVerbCard(verb) {
  let expanded = false;
  const table = buildVerbTable(verb);
  table.style.display = 'none';

  const header = el('button', {
    type: 'button',
    'aria-expanded': 'false',
    style: { display: 'flex', width: '100%', textAlign: 'inherit', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }
  },
    el('div', {},
      el('div', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)', lineHeight: '1.8' } }, verb.madi.huwa),
      el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, `${verb.meaning} — racine ${verb.root} — Forme ${verb.form}`)
    ),
    el('span', { style: { fontSize: '1.2rem', color: 'var(--color-text-light)' } }, '▾')
  );

  header.addEventListener('click', () => {
    expanded = !expanded;
    table.style.display = expanded ? 'table' : 'none';
    header.setAttribute('aria-expanded', String(expanded));
  });

  const noteEl = verb.note
    ? el('p', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', marginTop: 'var(--space-sm)', fontStyle: 'italic' } }, verb.note)
    : null;

  const exampleEl = el('div', {
    style: { marginTop: 'var(--space-sm)', padding: 'var(--space-sm)', background: 'var(--color-bg-elevated, var(--color-bg))', borderRadius: 'var(--radius-sm, 4px)' }
  },
    el('button', {
      className: 'arabic',
      type: 'button',
      'aria-label': `Écouter "${verb.example.text}"`,
      style: { display: 'block', width: '100%', fontSize: 'var(--font-size-md)', lineHeight: '1.8', textAlign: 'center', cursor: 'pointer' },
      onClick: () => playArabicSound(verb.example.text)
    }, verb.example.text),
    el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', textAlign: 'center', marginTop: '4px' } }, verb.example.meaning)
  );

  return el('div', { className: 'card', style: { padding: 'var(--space-md)', marginBottom: 'var(--space-sm)' } },
    header, table, noteEl, exampleEl
  );
}

function buildVerbFormsSection() {
  const cards = VERB_FORMS.map(vf =>
    el('div', { className: 'card', style: { padding: 'var(--space-md)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('span', { style: { fontWeight: '700', color: 'var(--color-primary)' } }, `Forme ${vf.form}`),
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, vf.nameAr)
      ),
      el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', marginBottom: 'var(--space-xs)' } }, vf.pattern),
      el('p', { style: { fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } }, vf.meaning),
      el('button', {
        type: 'button',
        'aria-label': `Écouter "${vf.example.madi}"`,
        style: { display: 'flex', width: '100%', textAlign: 'inherit', alignItems: 'center', gap: 'var(--space-sm)', padding: 'var(--space-xs) var(--space-sm)', background: 'var(--color-bg-elevated, var(--color-bg))', borderRadius: 'var(--radius-sm, 4px)', cursor: 'pointer' },
        onClick: () => playArabicSound(vf.example.madi)
      },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-md)' } }, `${vf.example.madi} / ${vf.example.mudari}`),
        el('span', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, `(${vf.example.meaning})`)
      )
    )
  );

  return el('div', { className: 'section' },
    el('h3', { className: 'section__title' }, 'Les formes verbales (الأوزان)'),
    ...cards
  );
}

function buildPhrasesSection() {
  const cards = USEFUL_PHRASES.map(p =>
    el('button', {
      className: 'card',
      type: 'button',
      'aria-label': `Écouter "${p.ar}"`,
      style: { padding: 'var(--space-sm) var(--space-md)', marginBottom: 'var(--space-xs)', cursor: 'pointer', display: 'flex', width: '100%', textAlign: 'inherit', justifyContent: 'space-between', alignItems: 'center' },
      onClick: () => playArabicSound(p.ar)
    },
      el('span', { style: { fontSize: 'var(--font-size-sm)' } }, p.fr),
      el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-md)' } }, p.ar)
    )
  );

  return el('div', { className: 'section' },
    el('h3', { className: 'section__title' }, 'Phrases utiles'),
    ...cards
  );
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', marginBottom: 'var(--space-md)', textAlign: 'center' } },
          "Découvrez comment un verbe arabe change de forme selon qui fait l'action, et quand."
        ),
        createExplanationCard(CONJUGATION_LEVEL_EXPLANATION)
      ),
      el('div', { className: 'section' },
        el('h3', { className: 'section__title' }, 'Verbes de base'),
        el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' } },
          'Touchez un verbe pour voir sa conjugaison complète.'
        ),
        ...VERBS.map(buildVerbCard)
      ),
      buildVerbFormsSection(),
      buildPhrasesSection(),
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/conjugation/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

// ─── EXERCISE VIEW ───────────────────────────────────────────────────────────

function renderExercises(container, level) {
  const exercises = generateConjugationExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'conjugation',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function personChoicesFor(verb, tenseKey, correctPerson) {
  const otherPersons = PERSON_ORDER.filter(p => p !== correctPerson);
  const distractorPersons = pickRandom(otherPersons, 3);
  return buildChoices(
    verb[tenseKey][correctPerson],
    distractorPersons.map(p => verb[tenseKey][p])
  );
}

function generateConjugationExercises(count) {
  const exercises = [];
  const numTypes = 6;
  const neededPerType = Math.ceil(count / numTypes);

  const selectedForMadi = pickWithoutImmediateRepeat(VERBS, neededPerType);
  const selectedForMudari = pickWithoutImmediateRepeat(VERBS, neededPerType);
  const selectedForMatching = pickWithoutImmediateRepeat(VERBS, neededPerType);
  const selectedForBuilder = pickWithoutImmediateRepeat(VERBS, neededPerType);
  const selectedForPhrases = pickWithoutImmediateRepeat(USEFUL_PHRASES, neededPerType);

  // Only verbs whose Quranic example contains an exact conjugated form can be
  // safely used for fill-blank (avoids mismatches with jussive/attached-pronoun forms)
  const fillBlankCapableVerbs = VERBS.filter(v => findExampleBlankIndex(v) !== -1);
  const selectedForFillBlank = pickWithoutImmediateRepeat(
    fillBlankCapableVerbs.length > 0 ? fillBlankCapableVerbs : VERBS,
    neededPerType
  );

  let madiIdx = 0, mudariIdx = 0, matchIdx = 0, builderIdx = 0, phraseIdx = 0, fillIdx = 0;

  for (let i = 0; i < count; i++) {
    const type = i % numTypes;

    if (type === 0) {
      // Quiz: pronoun + meaning -> pick the correct Madi form
      const verb = selectedForMadi[madiIdx++ % selectedForMadi.length];
      const person = PERSON_ORDER[Math.floor(Math.random() * PERSON_ORDER.length)];
      const pronoun = CONJUGATION_PRONOUNS[person];
      const choices = personChoicesFor(verb, 'madi', person);

      exercises.push({
        render: (c, onAnswer, onNext) => {
          renderQuiz(c, {
            prompt: `Comment conjugue-t-on "${verb.meaning}" au passé avec "${pronoun.ar} (${pronoun.fr})" ?`,
            display: verb.meaning,
            displayClass: 'exercise__display--text',
            choices: choices.map(ch => ({ label: ch.value, correct: ch.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Quiz: pronoun + meaning -> pick the correct Mudari' form
      const verb = selectedForMudari[mudariIdx++ % selectedForMudari.length];
      const person = PERSON_ORDER[Math.floor(Math.random() * PERSON_ORDER.length)];
      const pronoun = CONJUGATION_PRONOUNS[person];
      const choices = personChoicesFor(verb, 'mudari', person);

      exercises.push({
        render: (c, onAnswer, onNext) => {
          renderQuiz(c, {
            prompt: `Comment conjugue-t-on "${verb.meaning}" au présent avec "${pronoun.ar} (${pronoun.fr})" ?`,
            display: verb.meaning,
            displayClass: 'exercise__display--text',
            choices: choices.map(ch => ({ label: ch.value, correct: ch.correct })),
            isArabicChoice: true
          }, onAnswer, onNext);
        }
      });

    } else if (type === 2) {
      // Matching: 4 pronouns <-> their Madi form for one verb
      const verb = selectedForMatching[matchIdx++ % selectedForMatching.length];
      const persons = pickRandom(PERSON_ORDER, 4);
      const pairs = persons.map(p => ({
        id: p,
        left: CONJUGATION_PRONOUNS[p].ar,
        right: verb.madi[p]
      }));

      exercises.push({
        render: (c, onAnswer) => {
          renderMatching(c, {
            prompt: `Associez chaque pronom à sa forme conjuguée de "${verb.meaning}" (passé)`,
            pairs,
            leftIsArabic: true,
            rightIsArabic: true
          }, onAnswer);
        }
      });

    } else if (type === 3) {
      // Builder: spell a conjugated form (Mudari', 3rd person masc.) letter by letter
      const verb = selectedForBuilder[builderIdx++ % selectedForBuilder.length];
      const word = verb.mudari.huwa;
      const letters = [...word];

      exercises.push({
        render: (c, onAnswer) => {
          renderBuilder(c, {
            prompt: `Épelez : "${verb.meaning}" au présent (il/elle) — ${CONJUGATION_PRONOUNS.huwa.ar}`,
            parts: letters,
            correctOrder: letters,
            audioText: word
          }, onAnswer);
        }
      });

    } else if (type === 4) {
      // Fill-blank: complete a real Quranic-style example with the right conjugated form
      const verb = selectedForFillBlank[fillIdx++ % selectedForFillBlank.length];
      const blankIndex = findExampleBlankIndex(verb);
      const sentenceWords = verb.example.text.split(' ');

      if (blankIndex === -1) {
        // Shouldn't happen given the pre-filter, but fall back to a simple quiz if it does
        const person = PERSON_ORDER[Math.floor(Math.random() * PERSON_ORDER.length)];
        const choices = personChoicesFor(verb, 'madi', person);
        exercises.push({
          render: (c, onAnswer, onNext) => {
            renderQuiz(c, {
              prompt: `Quelle est la forme au passé de "${verb.meaning}" avec "${CONJUGATION_PRONOUNS[person].ar}" ?`,
              display: verb.meaning,
              displayClass: 'exercise__display--text',
              choices: choices.map(ch => ({ label: ch.value, correct: ch.correct })),
              isArabicChoice: true
            }, onAnswer, onNext);
          }
        });
      } else {
        const correctWord = sentenceWords[blankIndex];
        const allOtherForms = VERBS.flatMap(v => [...Object.values(v.madi), ...Object.values(v.mudari)])
          .filter(w => w !== correctWord);
        const distractors = pickRandom(allOtherForms, 3);
        const choices = buildChoices(correctWord, distractors);

        exercises.push({
          render: (c, onAnswer) => {
            renderFillBlank(c, {
              prompt: `Complétez : "${verb.example.meaning}"`,
              sentenceWords,
              blankIndex,
              choices: choices.map(ch => ({ label: ch.value, correct: ch.correct })),
              isArabic: true
            }, onAnswer);
          }
        });
      }

    } else {
      // Quiz: useful phrase, French -> Arabic
      const phrase = selectedForPhrases[phraseIdx++ % selectedForPhrases.length];
      const distractorPool = USEFUL_PHRASES.filter(p => p.id !== phrase.id);
      const distractors = pickRandom(distractorPool, 3);
      const choices = buildChoices(phrase.ar, distractors.map(d => d.ar));

      exercises.push({
        render: (c, onAnswer, onNext) => {
          renderQuiz(c, {
            prompt: 'Comment dit-on en arabe ?',
            display: phrase.fr,
            displayClass: 'exercise__display--text',
            choices: choices.map(ch => ({ label: ch.value, correct: ch.correct })),
            isArabicChoice: true,
            audioText: phrase.ar
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}

function findExampleBlankIndex(verb) {
  const words = verb.example.text.split(' ');
  const knownForms = new Set([
    ...Object.values(verb.madi),
    ...Object.values(verb.mudari),
    ...(verb.amr ? Object.values(verb.amr) : [])
  ]);
  return words.findIndex(w => knownForms.has(w));
}
