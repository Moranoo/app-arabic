import { el, render, createTopBar } from '../ui/renderer.js';
import { HISTORY_THEMES } from '../data/history-quiz.js';
import { ExerciseEngine, shuffle, buildChoices } from '../engine/exercise-engine.js';
import { renderQuizWithExplanation } from '../engine/quiz-explanation.js';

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
      themeId = sessionStorage.getItem('historyQuizTheme');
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

function renderLesson(container, level, themeId) {
  const theme = HISTORY_THEMES.find(t => t.id === themeId);
  if (!theme || !theme.lesson) {
    // Falback to exercise if no lesson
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
        ...theme.lesson.map(paragraph => 
          el('p', { style: { marginBottom: 'var(--space-sm)' } }, paragraph)
        )
      ),
      el('button', {
        className: 'btn btn--primary btn--large',
        style: { width: '100%', maxWidth: '300px', margin: '0 auto', display: 'block' },
        onClick: () => {
          sessionStorage.setItem('historyQuizTheme', theme.id);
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
          el('div', {
            className: 'card',
            style: { padding: 'var(--space-lg)', cursor: 'pointer', borderLeft: '4px solid var(--color-primary)' },
            onClick: () => {
              sessionStorage.setItem('historyQuizTheme', theme.id);
              window.location.hash = `#/level/history-quiz/exercise?theme=${theme.id}&lesson=true`;
            }
          },
            el('h3', { style: { marginBottom: 'var(--space-xs)', color: 'var(--color-text)' } }, theme.title),
            el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, theme.description)
          )
        ),
        // Optional "All themes" mixed
        el('div', {
          className: 'card',
          style: { padding: 'var(--space-lg)', cursor: 'pointer', borderLeft: '4px solid var(--color-secondary)' },
          onClick: () => {
            sessionStorage.removeItem('historyQuizTheme');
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

  // Shuffle and limit to max 10 questions per run
  questionsPool = shuffle(questionsPool).slice(0, 10);

  const exercises = questionsPool.map(q => {
    // Shuffle choices using buildChoices but preserving full choice object (feedback, etc)
    const shuffledChoices = shuffle(q.choices);

    return {
      render: (exContainer, onAnswer, onNext) => {
        renderQuizWithExplanation(exContainer, {
          prompt: 'Trouve la bonne réponse :',
          display: q.question,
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
    levelColor: level.color || 'var(--color-secondary)'
  });

  engine.start();
}