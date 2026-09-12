import { el, render, createTopBar } from '../ui/renderer.js';
import { HISTORY_THEMES } from '../data/history-quiz.js';
import { ExerciseEngine, shuffle, pickWithoutImmediateRepeat, buildChoices } from '../engine/exercise-engine.js';
import { renderQuiz } from '../engine/quiz.js';

export function renderHistoryQuizLevel(container, level, mode, router) {
  if (mode === 'exercise') {
    // Determine the theme we're testing.
    // Use URLSearchParams first, fallback to sessionStorage if router stripped/ignored it
    let themeId = null;
    if (window.location.hash.includes('?')) {
      const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
      themeId = urlParams.get('theme');
    }
    if (!themeId) {
      try { themeId = sessionStorage.getItem('historyQuizTheme'); } catch (e) {}
    }
    
    // Check if we want the lesson view first instead of direct exercise
    if (window.location.hash.includes('lesson=true')) {
      renderLesson(container, level, themeId);
    } else {
      renderExercises(container, level, themeId);
    }
  } else {
    renderThemesSelector(container, level);
  }
}

function renderLessonItem(item) {
  if (typeof item === 'string') {
    return el('p', { style: { marginBottom: 'var(--space-sm)', lineHeight: '1.7' } }, item);
  }
  if (item.section) {
    return el('h3', { style: { marginTop: 'var(--space-lg)', marginBottom: 'var(--space-sm)', color: 'var(--color-primary)', fontSize: 'var(--font-size-lg)' } }, item.section);
  }
  if (item.subtitle) {
    return el('h4', { style: { marginTop: 'var(--space-md)', marginBottom: 'var(--space-xs)', color: 'var(--color-text)', fontSize: 'var(--font-size-md)', fontWeight: '600' } }, item.subtitle);
  }
  if (item.list) {
    return el('ul', { style: { marginBottom: 'var(--space-sm)', paddingInlineStart: '1.5em', lineHeight: '1.7' } },
      ...item.list.map(li => el('li', { style: { marginBottom: '4px' } }, li))
    );
  }
  if (item.highlight) {
    return el('div', { style: { background: 'var(--color-surface)', border: '1px solid var(--color-primary-light)', borderRadius: '8px', padding: 'var(--space-md)', marginBottom: 'var(--space-md)', fontStyle: 'italic', lineHeight: '1.7' } }, item.highlight);
  }
  if (item.quote) {
    return el('blockquote', { style: { borderInlineStart: '4px solid var(--color-primary)', paddingInlineStart: 'var(--space-md)', margin: 'var(--space-sm) 0 var(--space-md)', fontStyle: 'italic', color: 'var(--color-text-light)', lineHeight: '1.7' } }, item.quote);
  }
  return el('p', {}, '');
}

function renderLesson(container, level, themeId) {
  const theme = HISTORY_THEMES.find(t => t.id === themeId);
  if (!theme || !theme.lesson) {
    window.location.hash = `#/level/history-quiz/exercise?theme=${themeId}`;
    return;
  }

  const topBar = createTopBar(theme.title, () => { window.location.hash = '#/level/history-quiz'; });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('h2', { className: 'section__title', style: { textAlign: 'center', marginBottom: 'var(--space-md)' } }, 'Leçon : ' + theme.title),
      el('div', {
        className: 'card',
        style: { padding: 'var(--space-lg)', marginBottom: 'var(--space-xl)', lineHeight: '1.6', fontSize: 'var(--font-size-md)' }
      },
        ...theme.lesson.map(renderLessonItem)
      ),
      el('button', {
        className: 'btn btn--primary btn--large',
        style: { width: '100%', maxWidth: '300px', margin: '0 auto', display: 'block' },
        onClick: () => {
          try { sessionStorage.setItem('historyQuizTheme', theme.id); } catch (e) {}
          window.location.hash = `#/level/history-quiz/exercise`;
        }
      }, 'Passer au Quiz !')
    )
  );

  render(container, view);
}

function renderThemesSelector(container, level) {
  const topBar = createTopBar(level.title, () => { window.location.hash = '#/'; });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('h2', { className: 'section__title', style: { textAlign: 'center' } }, 'Choisis un thème'),
      el('p', { style: { color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-xl)' } }, 
        'Teste tes connaissances sur l\'Histoire et les valeurs de l\'Islam tout en apprenant à corriger les confusions courantes.'
      ),
      el('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' } },
        ...HISTORY_THEMES.map(theme =>
          el('button', {
            className: 'card',
            type: 'button',
            style: { padding: 'var(--space-lg)', textAlign: 'left', cursor: 'pointer', borderLeft: '4px solid var(--color-primary)' },
            onClick: () => {
              try { sessionStorage.setItem('historyQuizTheme', theme.id); } catch (e) {}
              window.location.hash = `#/level/history-quiz/exercise?theme=${theme.id}&lesson=true`;
            }
          },
            el('h3', { style: { marginBottom: 'var(--space-xs)', color: 'var(--color-text)' } }, theme.title),
            el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, theme.description)
          )
        ),
        // Optional "All themes" mixed
        el('button', {
          className: 'card',
          type: 'button',
          style: { padding: 'var(--space-lg)', textAlign: 'left', cursor: 'pointer', borderLeft: '4px solid var(--color-warning)' },
          onClick: () => {
            try { sessionStorage.removeItem('historyQuizTheme'); } catch (e) {}
            window.location.hash = `#/level/history-quiz/exercise`;
          }
        },
          el('h3', { style: { marginBottom: 'var(--space-xs)', color: 'var(--color-text)' } }, 'Mélange / Test Global'),
          el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, 'Série de questions aléatoires sur tous les sujets.')
        )
      )
    )
  );

  render(container, view);
}

function renderExercises(container, level, themeId) {
  let questionsPool = [];
  
  if (themeId) {
    const theme = HISTORY_THEMES.find(t => t.id === themeId);
    if (theme) questionsPool = [...theme.questions];
  } else {
    // Mix all
    HISTORY_THEMES.forEach(t => {
      questionsPool = questionsPool.concat(t.questions);
    });
  }

  // Pick 10 questions, avoiding repeats until the whole theme pool has been seen once
  questionsPool = pickWithoutImmediateRepeat(questionsPool, 10);

  const exercises = questionsPool.map(q => {
    // Shuffle choices using buildChoices but preserving full choice object (feedback, etc)
    const shuffledChoices = shuffle(q.choices);

    return {
      render: (exContainer, onAnswer, onNext) => {
        renderQuiz(exContainer, {
          prompt: 'Trouve la bonne réponse :',
          display: q.question,
          displayClass: 'exercise__display--text',
          choices: shuffledChoices,
          globalExplanation: q.explanation
        }, onAnswer, onNext);
      }
    };
  });

  const engine = new ExerciseEngine(container, exercises, {
    count: exercises.length,
    levelId: 'history-quiz',
    levelTitle: level.title,
    levelColor: level.color || 'var(--color-warning)'
  });

  engine.start();
}