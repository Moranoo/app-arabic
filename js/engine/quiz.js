import { el } from '../ui/renderer.js';

/**
 * Render a multiple-choice quiz question
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - { prompt, display, displayClass, choices: [{value, label, correct}], isArabicChoice }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderQuiz(container, config, onAnswer) {
  const { prompt, display, displayClass = '', choices, isArabicChoice = false, audioText = null } = config;

  let answered = false;

  // Prompt text
  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  // Main display (large Arabic letter/word)
  if (display) {
    const displayEl = el('div', {
      className: `exercise__display ${displayClass}`
    }, display);
    container.appendChild(displayEl);
  }

  // Audio button (optional)
  if (audioText) {
    const audioBtn = el('button', {
      className: 'exercise__audio-btn',
      html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
      onClick: () => playArabicTTS(audioText)
    });
    container.appendChild(audioBtn);
  }

  // Choices
  const choicesEl = el('div', { className: 'choices' });

  choices.forEach(choice => {
    const label = isArabicChoice
      ? el('span', { className: 'arabic' }, choice.label)
      : document.createTextNode(choice.label);

    const btn = el('button', { className: 'choice-btn' }, label);

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      // Disable all buttons
      choicesEl.querySelectorAll('.choice-btn').forEach(b => {
        b.classList.add('choice-btn--disabled');
      });

      if (choice.correct) {
        btn.classList.add('choice-btn--correct', 'answer-correct');
      } else {
        btn.classList.add('choice-btn--incorrect', 'answer-incorrect');
        // Highlight the correct answer
        const correctBtn = [...choicesEl.querySelectorAll('.choice-btn')].find((b, i) => choices[i].correct);
        if (correctBtn) correctBtn.classList.add('choice-btn--correct');
      }

      // Haptic feedback on mobile
      if (navigator.vibrate) {
        navigator.vibrate(choice.correct ? 10 : [10, 50, 10]);
      }

      onAnswer({ correct: choice.correct });
    });

    choicesEl.appendChild(btn);
  });

  container.appendChild(choicesEl);
}

/**
 * Play Arabic text using Web Speech API
 */
function playArabicTTS(text) {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }
}
