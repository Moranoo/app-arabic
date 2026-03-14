import { el } from '../ui/renderer.js';

/**
 * Render a multiple-choice quiz question with detailed explanations
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - { prompt, display, choices: [{label, correct, feedback}], globalExplanation }
 * @param {Function} onAnswer - Callback with { correct: boolean, waitForNext: true }
 * @param {Function} onNext - Callback to proceed to the next question
 */
export function renderQuizWithExplanation(container, config, onAnswer, onNext) {
  const { prompt, display, choices, globalExplanation } = config;

  let hasSuccessfullyAnswered = false;
  let scoreRecorded = false;

  // Prompt text
  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  // Main display (question text)
  if (display) {
    const displayEl = el('div', {
      className: 'exercise__display',
      style: { fontSize: 'var(--font-size-md)', lineHeight: '1.5', padding: 'var(--space-md)' }
    }, display);
    container.appendChild(displayEl);
  }

  const choicesEl = el('div', { className: 'choices' });
  const explanationContainer = el('div', { className: 'explanation-box', style: { marginTop: 'var(--space-md)', display: 'none' } });

  choices.forEach(choice => {
    const btn = el('button', { className: 'choice-btn', style: { minHeight: 'auto', padding: 'var(--space-sm) var(--space-md)' } }, choice.label);

    btn.addEventListener('click', () => {
      if (hasSuccessfullyAnswered) return;
      if (btn.classList.contains('choice-btn--disabled')) return; // already clicked this wrong one

      if (!scoreRecorded) {
        // Tell engine we answered for scoring, but wait for "Next" manually
        onAnswer({ correct: choice.correct, waitForNext: true });
        scoreRecorded = true;
      }

      // Vibrate if mobile
      if (navigator.vibrate) {
        navigator.vibrate(choice.correct ? 10 : [10, 50, 10]);
      }

      explanationContainer.style.display = 'block';
      let feedbackText = choice.feedback ? choice.feedback : '';

      if (choice.correct) {
        hasSuccessfullyAnswered = true;
        btn.classList.add('choice-btn--correct', 'answer-correct');
        
        // Disable all others
        const allBtns = choicesEl.querySelectorAll('.choice-btn');
        allBtns.forEach(b => {
          if (b !== btn) b.classList.add('choice-btn--disabled');
        });

        // Show Success Box with "Continuer"
        explanationContainer.innerHTML = '';
        explanationContainer.appendChild(
          el('div', {
            className: 'card anim-fade-in',
            style: { padding: 'var(--space-md)', borderTop: `4px solid var(--color-success)`, textAlign: 'left' }
          },
            el('h4', { style: { color: 'var(--color-success)', marginBottom: 'var(--space-xs)' } }, 'Bonne réponse !'),
            feedbackText ? el('p', { style: { marginBottom: 'var(--space-sm)' } }, el('strong', {}, 'Explication : '), feedbackText) : null,
            globalExplanation ? el('p', { style: { fontSize: 'var(--font-size-sm)', lineHeight: '1.5', color: 'var(--color-text)' } }, globalExplanation) : null,
            el('button', {
              className: 'btn btn--primary',
              style: { width: '100%', marginTop: 'var(--space-md)' },
              onClick: () => { if (onNext) onNext(); }
            }, 'Question suivante')
          )
        );

      } else {
        // Wrong answer
        btn.classList.add('choice-btn--incorrect', 'answer-incorrect');
        btn.classList.add('choice-btn--disabled'); // Can't click this exact wrong one again
        
        // Show Error Box with "X" to close, plus "Continuer" if they just want to give up?
        // Let's just give them the feedback and let them try again (or skip).
        explanationContainer.innerHTML = '';
        const errorCard = el('div', {
            className: 'card anim-pulse-bg',
            style: { padding: 'var(--space-md)', borderTop: `4px solid var(--color-error)`, textAlign: 'left', position: 'relative' }
          },
          // The X close button
          el('button', {
            style: {
              position: 'absolute', top: '10px', right: '10px', background: 'transparent',
              border: 'none', fontSize: '1.2rem', color: 'var(--color-text-light)', cursor: 'pointer'
            },
            onClick: () => { explanationContainer.style.display = 'none'; }
          }, '✖'),
          el('h4', { style: { color: 'var(--color-error)', marginBottom: 'var(--space-xs)' } }, 'Oups, ce n\'est pas ça !'),
          feedbackText ? el('p', { style: { marginBottom: 'var(--space-sm)', paddingRight: '20px' } }, el('strong', {}, 'Votre choix : '), feedbackText) : null,
          el('p', { style: { fontSize: 'var(--font-size-sm)', color: 'var(--color-text-light)' } }, 'Fermez ce message (✖) et réessayez, ou passez à la suite.'),
          el('button', {
            className: 'btn',
            style: { width: '100%', marginTop: 'var(--space-md)', border: '1px solid var(--color-border)', background: 'transparent' },
            onClick: () => {
              // Forced proceed: highlight right answer quickly and go
              const allBtns = choicesEl.querySelectorAll('.choice-btn');
              const correctBtn = [...allBtns].find((b, i) => choices[i].correct);
              if (correctBtn) correctBtn.classList.add('choice-btn--correct');
              setTimeout(() => { if (onNext) onNext(); }, 800);
            }
          }, 'Passer à la suite')
        );
        explanationContainer.appendChild(errorCard);
      }
    });

    choicesEl.appendChild(btn);
  });

  container.appendChild(choicesEl);
  container.appendChild(explanationContainer);
}