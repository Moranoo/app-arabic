import { el, render, createTopBar } from '../ui/renderer.js';
import { PRAYER_STEPS, COMMON_DUAS, QURAN_VERSES } from '../data/prayer.js';
import { ExerciseEngine, shuffle, pickRandom, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';
import { playArabicSound } from '../engine/audio-player.js';

export function renderPrayerLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    renderExercises(container, level);
  } else {
    renderLesson(container, level);
  }
}

function renderLesson(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  // 1. Prayer Steps
  const prayerCards = PRAYER_STEPS.map(step => {
    return el('div', {
      className: 'card',
      style: {
        marginBottom: 'var(--space-md)',
        padding: 'var(--space-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-xs)'
      }
    },
      el('h3', { style: { margin: '0', color: 'var(--color-primary)' } }, step.title),
      el('div', { style: { fontSize: 'var(--font-size-sm)', fontStyle: 'italic', color: 'var(--color-text-light)' } }, step.subtitle),
      el('div', { 
        className: 'arabic', 
        style: { 
          fontSize: 'var(--arabic-large-size)', 
          textAlign: 'right', 
          margin: 'var(--space-sm) 0',
          lineHeight: '1.8'
        } 
      }, step.arabic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600' } }, step.phonetic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, step.meaning),
      el('p', { style: { fontSize: '0.85rem', marginTop: 'var(--space-sm)', paddingTop: 'var(--space-sm)', borderTop: '1px solid #eee' } }, step.description),
      el('button', {
        className: 'btn btn--outline btn--large',
        style: { marginTop: 'var(--space-sm)' },
        onClick: () => playArabicSound(step.arabic)
      }, '🔊 Écouter')
    );
  });

  // 2. Duas
  const duaCards = COMMON_DUAS.map(dua => {
    return el('div', {
      className: 'card',
      style: {
        marginBottom: 'var(--space-md)',
        padding: 'var(--space-md)',
        borderLeft: '4px solid var(--color-success)'
      }
    },
      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        el('h4', { style: { margin: '0' } }, dua.title),
        el('span', { className: 'badge', style: { background: 'var(--color-success-light)', color: 'var(--color-success)' } }, dua.tag)
      ),
      el('div', { 
        className: 'arabic', 
        style: { 
          fontSize: 'var(--arabic-large-size)', 
          textAlign: 'right', 
          margin: 'var(--space-sm) 0',
          lineHeight: '1.8'
        } 
      }, dua.arabic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600' } }, dua.phonetic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', marginTop: 'var(--space-xs)' } }, dua.meaning),
      el('button', {
        className: 'btn btn--outline btn--large',
        style: { marginTop: 'var(--space-sm)' },
        onClick: () => playArabicSound(dua.arabic)
      }, '🔊 Écouter')
    );
  });

  // 3. Quran Verses
  const quranCards = QURAN_VERSES.map(verse => {
    let audioControls;
    
    // Determine the initial source and if we have multiple files
    const hasMultipleAudios = verse.audioFiles && verse.audioFiles.length > 0;
    const initialAudioSrc = hasMultipleAudios ? verse.audioFiles[0].file : verse.audioFile;
    
    if (initialAudioSrc) {
        const audioEl = el('audio', { 
            src: initialAudioSrc, 
            controls: 'controls', 
            style: { width: '100%', marginTop: 'var(--space-xs)' } 
        });
        
        let reciterSelect = null;
        if (hasMultipleAudios && verse.audioFiles.length > 1) {
            reciterSelect = el('select', {
                className: 'select-input',
                style: { width: '100%', marginBottom: 'var(--space-sm)', padding: '8px', borderRadius: '4px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', fontSize: '0.9rem', cursor: 'pointer' },
                onChange: (e) => { 
                  audioEl.src = e.target.value; 
                  audioEl.play();
                }
            },
                ...verse.audioFiles.map(af => el('option', { value: af.file }, `🎙️ ${af.name}`))
            );
        }
        
        audioControls = el('div', { style: { marginTop: 'var(--space-md)', padding: 'var(--space-sm)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' } },
            el('div', { style: { fontSize: '0.85rem', marginBottom: 'var(--space-sm)', color: 'var(--color-text)', fontWeight: '600' } }, '🎧 Récitation audio'),
            reciterSelect,
            audioEl,
            el('label', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: 'var(--space-sm)', fontSize: '0.9rem', cursor: 'pointer', userSelect: 'none' } },
                el('input', { 
                    type: 'checkbox',
                    style: { width: '18px', height: '18px', cursor: 'pointer' },
                    onChange: (e) => { audioEl.loop = e.target.checked; }
                }),
                '🔁 Jouer en boucle (pour réviser)'
            )
        );
    } else {
        audioControls = el('button', {
            className: 'btn btn--outline btn--large',
            style: { marginTop: 'var(--space-md)' },
            onClick: () => playArabicSound(verse.arabic.replace(/\n/g, ' '))
        }, '🔊 Écouter (Voix synthétique)');
    }

    return el('div', {
      className: 'card',
      style: {
        marginBottom: 'var(--space-md)',
        padding: 'var(--space-md)',
        borderLeft: '4px solid var(--color-warning)'
      }
    },
      el('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xs)' } },
        el('h4', { style: { margin: '0' } }, verse.title),
        el('span', { className: 'badge', style: { background: 'var(--color-warning)', color: '#fff' } }, verse.tag)
      ),
      el('div', { style: { fontSize: 'var(--font-size-sm)', fontStyle: 'italic', color: 'var(--color-text-light)' } }, verse.subtitle),
      el('div', { 
        className: 'arabic', 
        style: { 
          fontSize: 'var(--arabic-large-size)', 
          textAlign: 'right', 
          margin: 'var(--space-md) 0',
          lineHeight: '2',
          whiteSpace: 'pre-line'
        } 
      }, verse.arabic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', fontWeight: '600', whiteSpace: 'pre-line', lineHeight: '1.6' } }, verse.phonetic),
      el('div', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', marginTop: 'var(--space-sm)', whiteSpace: 'pre-line', lineHeight: '1.6' } }, verse.meaning),
      audioControls
    );
  });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-lg)' } },
          "Apprenez les paroles prononcées pendant la prière, des sourates du Coran et des invocations (Du'a) essentielles."
        ),
        el('button', {
          className: 'btn btn--outline btn--large',
          style: { width: '100%' },
          onClick: () => { window.location.hash = '#/prayer-times'; }
        }, '🕌 Voir les horaires de prière')
      ),

      el('h2', { style: { marginBottom: 'var(--space-md)' } }, 'Dans la Prière (Salat)'),
      ...prayerCards,

      el('h2', { style: { margin: 'var(--space-xl) 0 var(--space-md)' } }, 'Coran (Récitation)'),
      ...quranCards,

      el('h2', { style: { margin: 'var(--space-xl) 0 var(--space-md)' } }, 'Invocations (Du\'a)'),
      ...duaCards,

      el('div', { style: { padding: 'var(--space-xl) 0' } },
        el('button', {
          className: 'btn btn--primary btn--large',
          onClick: () => { window.location.hash = `#/level/prayer/exercise`; }
        }, 'Commencer les exercices')
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level) {
  const exercises = generatePrayerExercises(10);

  const engine = new ExerciseEngine(container, exercises, {
    count: 10,
    levelId: 'prayer',
    levelTitle: level.title,
    levelColor: level.color
  });

  engine.start();
}

/**
 * Pick distractors preferring the same category (step/dua/verse) as the
 * correct item, so options stay topically close; falls back to the wider
 * pool only if the category alone doesn't have enough items.
 */
function pickCategoryAwareDistractors(item, pool, count = 3) {
  const sameCategory = pool.filter(x => x.id !== item.id && x.category === item.category);
  const distractors = pickRandom(sameCategory, count);
  if (distractors.length < count) {
    const usedIds = new Set(distractors.map(d => d.id));
    const rest = pool.filter(x => x.id !== item.id && !usedIds.has(x.id));
    distractors.push(...pickRandom(rest, count - distractors.length));
  }
  return distractors;
}

function generatePrayerExercises(count) {
  const exercises = [];
  const allItems = [
    ...PRAYER_STEPS.map(x => ({ ...x, category: 'step' })),
    ...COMMON_DUAS.map(x => ({ ...x, category: 'dua' })),
    ...QURAN_VERSES.map(x => ({ ...x, category: 'verse' }))
  ];
  const numTypes = 3;
  const neededPerType = Math.ceil(count / numTypes);

  // Pre-select items per type so nothing repeats until the whole pool has been seen once
  const selectedForTitle = pickWithoutImmediateRepeat(allItems, neededPerType);
  const selectedForAudio = pickWithoutImmediateRepeat(allItems, neededPerType);
  const selectedForPhonetic = pickWithoutImmediateRepeat(allItems, neededPerType);

  let titleIdx = 0, audioIdx = 0, phoneticIdx = 0;

  for (let i = 0; i < count; i++) {
    const type = i % numTypes;

    if (type === 0) {
      // Quiz: Show Title/Description -> Pick the right Arabic phrase
      const item = selectedForTitle[titleIdx++ % selectedForTitle.length];
      const distractors = pickCategoryAwareDistractors(item, allItems, 3);
      const choices = buildChoices(item.arabic, distractors.map(d => d.arabic));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Que dit-on : ${item.title} ?`,
            display: '🔊',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            isArabicChoice: true,
            audioText: item.arabic
          }, onAnswer, onNext);
        }
      });

    } else if (type === 1) {
      // Quiz: Show Arabic (Audio) -> Pick meaning
      const item = selectedForAudio[audioIdx++ % selectedForAudio.length];
      const distractors = pickCategoryAwareDistractors(item, allItems, 3);
      const choices = buildChoices(item.meaning, distractors.map(d => d.meaning));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: 'Que signifie cette invocation ?',
            display: item.arabic,
            displayClass: 'exercise__display--with-tashkeel',
            choices: choices.map(c => ({ label: c.value, correct: c.correct })),
            audioText: item.arabic
          }, onAnswer, onNext);
        }
      });

    } else {
      // Quiz: Show phonetic -> Pick meaning
      const item = selectedForPhonetic[phoneticIdx++ % selectedForPhonetic.length];
      const distractors = pickCategoryAwareDistractors(item, allItems, 3);
      const choices = buildChoices(item.meaning, distractors.map(d => d.meaning));

      exercises.push({
        render: (container, onAnswer, onNext) => {
          renderQuiz(container, {
            prompt: `Que signifie : "${item.phonetic}" ?`,
            display: null,
            choices: choices.map(c => ({ label: c.value, correct: c.correct }))
          }, onAnswer, onNext);
        }
      });
    }
  }

  return exercises;
}