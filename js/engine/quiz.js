import { el } from '../ui/renderer.js';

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
    const audioBtn = el('button', {
      className: 'exercise__audio-btn',
      html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
      onClick: () => playArabicTTS(audioText)
    });
    container.appendChild(audioBtn);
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

/**
 * Play Arabic text using Web Speech API
 */
function playArabicTTS(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }
}
