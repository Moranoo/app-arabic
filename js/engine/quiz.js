import { el, createAudioButton } from '../ui/renderer.js';
import { playArabicSound } from './audio-player.js';

/**
 * Render a multiple-choice quiz question.
 *
 * Single canonical interaction for every quiz in the app: a wrong pick
 * turns red and locks (the other choices stay clickable — retry until
 * correct), a right pick turns green and locks every choice. If the config
 * supplies per-choice `feedback` and/or a `globalExplanation`, it's shown
 * in an explanation box with a "Continuer" button; otherwise the engine
 * just auto-advances shortly after a correct answer.
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - {
 *   prompt, display, displayClass, audioText, isArabicChoice,
 *   choices: [{label, correct, feedback?}], globalExplanation?
 * }
 * @param {Function} onAnswer - Callback with { correct, waitForNext: true }
 * @param {Function} [onNext] - Callback to advance to the next question
 */
export function renderQuiz(container, config, onAnswer, onNext) {
  const {
    prompt, display, displayClass = '', choices,
    isArabicChoice = false, audioText = null, globalExplanation = null
  } = config;

  let succeeded = false;
  let scoreRecorded = false;
  const advance = () => { if (onNext) onNext(); };

  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  if (display) {
    container.appendChild(el('div', { className: `exercise__display ${displayClass}` }, display));
  }

  if (audioText) {
    container.appendChild(createAudioButton(() => playArabicSound(audioText)));
  }

  const choicesEl = el('div', { className: 'choices' });
  const explanationContainer = el('div', { className: 'explanation-box', style: { marginTop: 'var(--space-md)', display: 'none' } });

  choices.forEach(choice => {
    const label = isArabicChoice
      ? el('span', { className: 'arabic' }, choice.label)
      : document.createTextNode(choice.label);

    const btn = el('button', { className: 'choice-btn' }, label);

    btn.addEventListener('click', () => {
      if (succeeded) return;
      if (btn.classList.contains('choice-btn--disabled')) return;

      if (!scoreRecorded) {
        onAnswer({ correct: choice.correct, waitForNext: true });
        scoreRecorded = true;
      }

      if (navigator.vibrate) {
        navigator.vibrate(choice.correct ? 10 : [10, 50, 10]);
      }

      if (choice.correct) {
        succeeded = true;
        btn.classList.add('choice-btn--correct', 'answer-correct');
        choicesEl.querySelectorAll('.choice-btn').forEach(b => {
          if (b !== btn) b.classList.add('choice-btn--disabled');
        });

        if (choice.feedback || globalExplanation) {
          showExplanation(explanationContainer, {
            success: true,
            feedback: choice.feedback,
            globalExplanation,
            onContinue: advance
          });
        } else {
          setTimeout(advance, 1000);
        }
      } else {
        btn.classList.add('choice-btn--incorrect', 'answer-incorrect', 'choice-btn--disabled');

        if (choice.feedback) {
          showExplanation(explanationContainer, { success: false, feedback: choice.feedback });
        }
      }
    });

    choicesEl.appendChild(btn);
  });

  container.appendChild(choicesEl);
  container.appendChild(explanationContainer);
}

function showExplanation(explanationContainer, { success, feedback, globalExplanation, onContinue }) {
  explanationContainer.style.display = 'block';
  explanationContainer.innerHTML = '';

  if (success) {
    explanationContainer.appendChild(
      el('div', {
        className: 'card anim-fade-in',
        style: { padding: 'var(--space-md)', borderTop: '4px solid var(--color-success)', textAlign: 'left' }
      },
        el('h4', { style: { color: 'var(--color-success)', marginBottom: 'var(--space-xs)' } }, 'Bonne réponse !'),
        feedback ? el('p', { style: { marginBottom: 'var(--space-sm)' } }, el('strong', {}, 'Explication : '), feedback) : null,
        globalExplanation ? el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.5', color: 'var(--color-text)' } }, globalExplanation) : null,
        el('button', {
          className: 'btn btn--primary',
          style: { width: '100%', marginTop: 'var(--space-md)' },
          onClick: onContinue
        }, 'Continuer')
      )
    );
  } else {
    explanationContainer.appendChild(
      el('div', {
        className: 'card anim-pulse-bg',
        style: { padding: 'var(--space-md)', borderTop: '4px solid var(--color-error)', textAlign: 'left' }
      },
        el('h4', { style: { color: 'var(--color-error)', marginBottom: 'var(--space-xs)' } }, "Oups, ce n'est pas ça !"),
        el('p', { style: { marginBottom: 0 } }, el('strong', {}, 'Votre choix : '), feedback),
        el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)', marginTop: 'var(--space-sm)' } }, 'Essayez une autre réponse.')
      )
    );
  }
}
