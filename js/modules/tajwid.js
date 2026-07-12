import { el, render, createTopBar } from '../ui/renderer.js';
import {
  MAKHAARIJ, CONFUSION_PAIRS, MADD_RULES,
  NUN_SAKINAH_RULES, MIM_SAKINAH_RULES, QALQALAH
} from '../data/tajwid.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js?v=2';
import { renderQuiz } from '../engine/quiz.js';
import { renderFlashcard } from '../engine/flashcard.js';
import { renderMatching } from '../engine/matching.js';

export function renderTajwidLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // ── Points d'articulation ──────────────────────────────────────────────────
  const makhaarijCards = MAKHAARIJ.map(zone => {
    const letterBadges = zone.letters.map(l =>
      el('span', {
        className: 'arabic',
        style: {
          background: '#E3F2FD',
          padding: '4px 10px',
          borderRadius: 'var(--radius-sm)',
          fontSize: 'var(--arabic-table-size)'
        }
      }, l.letter)
    );

    return el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, zone.nameAr),
        el('strong', {}, zone.nameFr)
      ),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } },
        zone.description
      ),
      el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' } },
        ...letterBadges
      )
    );
  });

  const makhaarijSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, "Points d'articulation (Makhaarij)"),
    ...makhaarijCards
  );

  // ── Paires de confusion ────────────────────────────────────────────────────
  const confusionCards = CONFUSION_PAIRS.map(cp =>
    el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', {
        style: {
          display: 'flex', justifyContent: 'center', gap: 'var(--space-lg)',
          marginBottom: 'var(--space-sm)', fontSize: 'var(--arabic-display-size)',
          fontFamily: 'var(--font-arabic)', direction: 'rtl'
        }
      },
        el('span', { className: 'arabic' }, cp.pair[0]),
        el('span', { style: { color: 'var(--color-text-light)' } }, '/'),
        el('span', { className: 'arabic' }, cp.pair[1])
      ),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)' } }, cp.hint)
    )
  );

  const confusionSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Paires de confusion'),
    ...confusionCards
  );

  // ── Regles du Madd ─────────────────────────────────────────────────────────
  const maddCards = MADD_RULES.map(rule => {
    const exampleEls = rule.examples.map(ex =>
      el('div', { style: { padding: 'var(--space-xs) 0' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, ex.text),
        ` = ${ex.phonetic} (${ex.meaning})`
      )
    );

    return el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, rule.nameAr),
        el('strong', {}, rule.nameFr)
      ),
      el('div', {
        style: {
          display: 'inline-block', background: '#FFF3E0', padding: '2px 10px',
          borderRadius: 'var(--radius-sm)', fontSize: 'var(--font-size-sm)',
          marginBottom: 'var(--space-sm)'
        }
      }, rule.duration),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } },
        rule.description
      ),
      el('div', { style: { background: '#F5F5F5', borderRadius: 'var(--radius-sm)', padding: 'var(--space-sm)' } },
        ...exampleEls
      )
    );
  });

  const maddSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Regles du Madd (prolongation)'),
    ...maddCards
  );

  // ── Nun sakinah et tanwin ──────────────────────────────────────────────────
  const nunCards = NUN_SAKINAH_RULES.map(rule => {
    const triggerBadges = rule.triggerLetters.map(l =>
      el('span', {
        className: 'arabic',
        style: {
          background: '#E8F5E9', padding: '4px 10px',
          borderRadius: 'var(--radius-sm)', fontSize: 'var(--arabic-table-size)'
        }
      }, l)
    );

    return el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, rule.nameAr),
        el('strong', {}, rule.nameFr)
      ),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } },
        rule.description
      ),
      el('div', { style: { marginBottom: 'var(--space-xs)' } },
        el('span', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600' } }, 'Lettres declencheurs : ')
      ),
      el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' } },
        ...triggerBadges
      )
    );
  });

  const nunSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Nun sakinah et tanwin'),
    ...nunCards
  );

  // ── Mim sakinah ────────────────────────────────────────────────────────────
  const mimCards = MIM_SAKINAH_RULES.map(rule => {
    const triggerBadges = rule.triggerLetters.slice(0, 6).map(l =>
      el('span', {
        className: 'arabic',
        style: {
          background: '#F3E5F5', padding: '4px 10px',
          borderRadius: 'var(--radius-sm)', fontSize: 'var(--arabic-table-size)'
        }
      }, l)
    );

    const triggerLabel = rule.triggerLetters.length > 6
      ? `Lettres declencheurs (${rule.triggerLetters.length}) :`
      : 'Lettres declencheurs :';

    return el('div', { className: 'card', style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-sm)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-xs)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, rule.nameAr),
        el('strong', {}, rule.nameFr)
      ),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } },
        rule.description
      ),
      el('div', { style: { marginBottom: 'var(--space-xs)' } },
        el('span', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600' } }, triggerLabel)
      ),
      el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)', justifyContent: 'center' } },
        ...triggerBadges
      )
    );
  });

  const mimSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Mim sakinah'),
    ...mimCards
  );

  // ── Qalqalah ──────────────────────────────────────────────────────────────
  const qalqalahLetterBadges = QALQALAH.letters.map(l =>
    el('span', {
      className: 'arabic',
      style: {
        background: '#FFEBEE', padding: '8px 14px',
        borderRadius: 'var(--radius-sm)', fontSize: 'var(--arabic-display-size)'
      }
    }, l)
  );

  const qalqalahExamples = QALQALAH.examples.map(ex =>
    el('div', { style: { padding: 'var(--space-xs) 0' } },
      el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, ex.text),
      ` (${ex.meaning})`
    )
  );

  const qalqalahSection = el('div', { style: { marginBottom: 'var(--space-md)' } },
    el('h3', { style: { marginBottom: 'var(--space-sm)' } }, 'Qalqalah (vibration)'),
    el('div', { className: 'card', style: { padding: 'var(--space-lg)' } },
      el('div', { style: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' } },
        el('span', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)' } }, QALQALAH.nameAr),
        el('strong', {}, QALQALAH.nameFr)
      ),
      el('p', { style: { color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-sm)' } },
        QALQALAH.description
      ),
      el('div', {
        style: {
          display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)',
          justifyContent: 'center', marginBottom: 'var(--space-sm)'
        }
      }, ...qalqalahLetterBadges),
      el('div', {
        style: {
          textAlign: 'center', marginBottom: 'var(--space-sm)',
          padding: 'var(--space-sm)', background: '#FFF3E0', borderRadius: 'var(--radius-sm)'
        }
      },
        el('span', { style: { fontWeight: '600' } }, 'Moyen mnemotechnique : '),
        el('span', { className: 'arabic', style: { fontSize: 'var(--arabic-exercise-size)' } }, QALQALAH.mnemonic)
      ),
      el('div', { style: { background: '#F5F5F5', borderRadius: 'var(--radius-sm)', padding: 'var(--space-sm)' } },
        ...qalqalahExamples
      )
    )
  );

  // ── Assemble view ──────────────────────────────────────────────────────────
  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      makhaarijSection,
      confusionSection,
      maddSection,
      nunSection,
      mimSection,
      qalqalahSection,
      el('div', { style: { padding: 'var(--space-md) 0 var(--space-xl)' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = '#/level/tajwid/exercise'; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generateTajwidExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'tajwid',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

function generateTajwidExercises(count) {
  const exercises = [];
  const numTypes = 6;
  const neededPerType = Math.ceil(count / numTypes);

  // Collect all letters with their zone info for type 1
  const allLettersWithZone = [];
  MAKHAARIJ.forEach(zone => {
    zone.letters.forEach(l => {
      allLettersWithZone.push({ letter: l.letter, name: l.name, zoneFr: zone.nameFr, zoneId: zone.id });
    });
  });
  const allZoneNames = MAKHAARIJ.map(z => z.nameFr);
  const allArabicLetters = [...new Set(allLettersWithZone.map(l => l.letter))];
  const nonQalqalahLetters = allArabicLetters.filter(l => !QALQALAH.letters.includes(l));

  // Pre-select everything up front (no repeat until each pool is fully seen once)
  const selectedNunRules = pickWithoutImmediateRepeat(NUN_SAKINAH_RULES, neededPerType);
  const selectedMimRules = pickWithoutImmediateRepeat(MIM_SAKINAH_RULES, neededPerType);
  const selectedZoneLetters = pickWithoutImmediateRepeat(allLettersWithZone, neededPerType);
  const selectedConfusionPairs = pickWithoutImmediateRepeat(CONFUSION_PAIRS, neededPerType);
  const qalqalahPool = [
    ...QALQALAH.letters.map(letter => ({ letter, isQalqalah: true })),
    ...pickRandom(nonQalqalahLetters, QALQALAH.letters.length).map(letter => ({ letter, isQalqalah: false }))
  ];
  const selectedQalqalahItems = pickWithoutImmediateRepeat(qalqalahPool, neededPerType);

  let nunIdx = 0, mimIdx = 0, zoneIdx = 0, confusionIdx = 0, qalqalahIdx = 0;

  for (let i = 0; i < count; i++) {
    const type = i % numTypes;

    if (type === 0) {
      // Quiz: show Arabic example from NUN_SAKINAH_RULES, pick the rule name
      const rule = selectedNunRules[nunIdx++ % selectedNunRules.length];
      const example = rule.examples[Math.floor(Math.random() * rule.examples.length)];
      const distractorRules = NUN_SAKINAH_RULES.filter(r => r.id !== rule.id);
      const choices = buildChoices(rule.nameFr, pickRandom(distractorRules, 3).map(r => r.nameFr));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quelle regle du Nun sakinah s\'applique ici ?',
            display: example.text,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Quiz: show a letter, pick its articulation zone
      const item = selectedZoneLetters[zoneIdx++ % selectedZoneLetters.length];
      const distractorZones = allZoneNames.filter(z => z !== item.zoneFr);
      const choices = buildChoices(item.zoneFr, pickRandom(distractorZones, 3));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quel est le point d\'articulation de cette lettre ?',
            display: item.letter,
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });

    } else if (type === 2) {
      // Flashcard: show confusion pair front, hint on back
      const pair = selectedConfusionPairs[confusionIdx++ % selectedConfusionPairs.length];

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderFlashcard(container, {
            prompt: 'Connaissez-vous la difference entre ces deux lettres ?',
            front: { text: `${pair.pair[0]}  /  ${pair.pair[1]}` },
            back: { text: pair.hint }
          }, onAnswer, onNext);
        }
      });

    } else if (type === 3) {
      // Quiz: show letter, "Est-ce une lettre de qalqalah ?" Oui/Non
      const item = selectedQalqalahItems[qalqalahIdx++ % selectedQalqalahItems.length];
      const choices = shuffle([
        { label: 'Oui', correct: item.isQalqalah },
        { label: 'Non', correct: !item.isQalqalah }
      ]);

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Est-ce une lettre de qalqalah ?',
            display: item.letter,
            choices
          }, onAnswer, onNext);
        }
      });

    } else if (type === 4) {
      // Quiz: show Arabic example from MIM_SAKINAH_RULES, pick the rule name
      const rule = selectedMimRules[mimIdx++ % selectedMimRules.length];
      const example = rule.examples[Math.floor(Math.random() * rule.examples.length)];
      const distractorRules = MIM_SAKINAH_RULES.filter(r => r.id !== rule.id);
      const choices = buildChoices(rule.nameFr, pickRandom(distractorRules, Math.min(3, distractorRules.length)).map(r => r.nameFr));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Quelle regle du Mim sakinah s\'applique ici ?',
            display: example.text,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });

    } else {
      // Matching: match NUN_SAKINAH trigger letters to their rule names
      const pairs = NUN_SAKINAH_RULES.map(rule => {
        const triggerSample = rule.triggerLetters[Math.floor(Math.random() * rule.triggerLetters.length)];
        return {
          id: rule.id,
          left: triggerSample,
          right: rule.nameFr
        };
      });

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderMatching(container, {
            prompt: 'Associez chaque lettre a sa regle du Nun sakinah',
            pairs,
            leftIsArabic: true,
            rightIsArabic: false
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}
