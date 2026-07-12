import { el, render, icons, createTopBar } from '../ui/renderer.js?v=3';
import { saveLevelProgress } from '../progress.js';

/**
 * Fisher-Yates shuffle
 */
export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Pick n random items from array
 */
export function pickRandom(array, count) {
  return shuffle(array).slice(0, Math.min(count, array.length));
}

/**
 * Pick exactly `count` items from a pool, cycling through fresh reshuffled
 * "laps" once the pool is exhausted instead of wrapping with a fixed modulo.
 * Guarantees no item repeats until every other item has appeared at least
 * once, and never places the same item twice in a row across a lap boundary.
 * Use this (instead of `pickRandom` + `array[i % array.length]`) whenever an
 * exercise generator needs more items than the underlying data pool has.
 */
export function pickWithoutImmediateRepeat(pool, count) {
  if (pool.length === 0) return [];
  const result = [];
  let lap = [];
  let lastItem = null;

  while (result.length < count) {
    if (lap.length === 0) {
      lap = shuffle(pool);
      if (lap.length > 1 && lap[0] === lastItem) {
        [lap[0], lap[1]] = [lap[1], lap[0]];
      }
    }
    const item = lap.shift();
    result.push(item);
    lastItem = item;
  }

  return result;
}

/**
 * Generate distractor choices from a pool
 */
export function generateDistractors(correctItem, pool, count = 3, key = 'id') {
  const filtered = pool.filter(item => {
    if (key && typeof correctItem === 'object') {
      return item[key] !== correctItem[key];
    }
    return item !== correctItem;
  });
  return pickRandom(filtered, count);
}

/**
 * Build shuffled choices array with one correct answer
 */
export function buildChoices(correctValue, distractorValues) {
  const choices = [
    { value: correctValue, correct: true },
    ...distractorValues.map(v => ({ value: v, correct: false }))
  ];
  return shuffle(choices);
}

/**
 * Main Exercise Engine - orchestrates a sequence of exercises
 */
export class ExerciseEngine {
  constructor(container, exercises, options = {}) {
    this.container = container;
    this.exercises = shuffle([...exercises]);
    this.current = 0;
    this.score = 0;
    this.results = [];
    this.totalQuestions = Math.min(options.count || exercises.length, exercises.length);
    this.exercises = this.exercises.slice(0, this.totalQuestions);
    this.levelId = options.levelId || '';
    this.levelTitle = options.levelTitle || '';
    this.levelColor = options.levelColor || 'var(--color-primary)';
    this.onComplete = options.onComplete || null;
  }

  start() {
    this.renderExercise(0);
  }

  renderExercise(index) {
    const ex = this.exercises[index];
    const topBar = createTopBar(this.levelTitle, () => {
      window.location.hash = `#/level/${this.levelId}`;
    });

    const progressInfo = el('div', { className: 'progress-info' },
      el('span', {}, `Question ${index + 1} / ${this.totalQuestions}`),
      el('span', {}, `${this.score} correct${this.score > 1 ? 's' : ''}`)
    );

    const progressBar = el('div', { className: 'progress-bar' },
      el('div', {
        className: 'progress-bar__fill',
        style: { width: `${((index) / this.totalQuestions) * 100}%`, background: this.levelColor }
      })
    );

    const exerciseContent = el('div', { className: 'exercise__question anim-fade-in' });

    // Render the specific exercise type
    if (ex.render) {
      ex.render(
        exerciseContent,
        (result) => this.onAnswer(result),
        () => this.next()
      );
    }

    const view = el('div', { className: 'exercise-view' },
      topBar,
      el('div', { className: 'exercise' },
        el('div', { className: 'exercise__progress' }, progressInfo, progressBar),
        exerciseContent
      )
    );

    render(this.container, view);
  }

  onAnswer(result) {
    this.results.push(result);
    if (result.correct) this.score++;

    if (result.waitForNext) {
      // Specific exercise component handles the "Next" click
      return;
    }

    // Short delay before next question
    setTimeout(() => {
      this.next();
    }, 1000);
  }

  next() {
    this.current++;
    if (this.current < this.totalQuestions) {
      this.renderExercise(this.current);
    } else {
      this.showSummary();
    }
  }

  showSummary() {
    const percentage = Math.round((this.score / this.totalQuestions) * 100);
    let starCount = 1;
    if (percentage >= 80) starCount = 3;
    else if (percentage >= 50) starCount = 2;

    // Sauvegarder la progression
    if (this.levelId) {
      saveLevelProgress(this.levelId, this.score, this.totalQuestions);
    }

    const starsEl = el('div', { className: 'stars' },
      ...[1, 2, 3].map(i => {
        const filled = i <= starCount;
        return el('div', {
          className: `star star-anim ${filled ? 'star--filled' : ''}`,
          html: filled ? icons.star : icons.starEmpty
        });
      })
    );

    let message = 'Continuez vos efforts !';
    if (starCount === 3) message = 'Excellent travail !';
    else if (starCount === 2) message = 'Bien joue !';

    const view = el('div', { className: 'summary-view' },
      createTopBar(this.levelTitle, () => {
        window.location.hash = `#/level/${this.levelId}`;
      }),
      el('div', { className: 'summary' },
        starsEl,
        el('div', { className: 'summary__score' }, `${this.score} / ${this.totalQuestions}`),
        el('div', { className: 'summary__detail' }, `${percentage}% - ${message}`),
        el('div', { className: 'summary__actions' },
          el('button', {
            className: 'btn btn--primary btn--large',
            onClick: () => {
              window.location.hash = `#/level/${this.levelId}/exercise`;
              // Force re-render since hash might be the same
              window.dispatchEvent(new HashChangeEvent('hashchange'));
            }
          }, icons.refresh ? el('span', { html: icons.refresh, style: { width: '20px', height: '20px', display: 'inline-flex' } }) : null, ' Recommencer'),
          el('button', {
            className: 'btn btn--outline btn--large',
            onClick: () => { window.location.hash = '#/'; }
          }, 'Retour aux niveaux')
        )
      )
    );

    render(this.container, view);
  }
}
