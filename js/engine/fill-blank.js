import { el } from '../ui/renderer.js';

/**
 * Render a fill-in-the-blank exercise
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - {
 *   prompt: string,              // Question text
 *   sentenceWords: string[],     // Array of words in the sentence
 *   blankIndex: number,          // Index of the word to blank out
 *   choices: [{label, correct}], // 4 answer choices
 *   isArabic: boolean            // If true, sentence is RTL Arabic
 * }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderFillBlank(container, config, onAnswer) {
  const { prompt, sentenceWords, blankIndex, choices, isArabic = false } = config;

  let answered = false;

  // 1. Prompt text
  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  // 2. Build the sentence display
  const sentenceStyle = {
    direction: isArabic ? 'rtl' : 'ltr',
    fontFamily: isArabic ? 'var(--font-arabic)' : 'inherit',
    fontSize: isArabic ? 'var(--arabic-exercise-size)' : 'inherit',
    textAlign: 'center',
    lineHeight: '2.5',
    padding: 'var(--space-md)'
  };

  const sentenceEl = el('div', {
    className: 'fill-blank__sentence',
    style: sentenceStyle
  });

  let gapEl = null;

  sentenceWords.forEach((word, index) => {
    if (index === blankIndex) {
      // Create the blank gap
      gapEl = el('span', {
        className: 'fill-blank__gap',
        style: {
          display: 'inline-block',
          minWidth: '60px',
          borderBottom: '3px solid var(--color-primary)',
          margin: '0 4px',
          padding: '0 8px',
          transition: 'background-color 0.3s ease, border-color 0.3s ease'
        }
      }, '\u00A0'); // non-breaking space as placeholder
    } else {
      sentenceEl.appendChild(document.createTextNode(word + ' '));
    }

    if (gapEl && index === blankIndex) {
      sentenceEl.appendChild(gapEl);
      sentenceEl.appendChild(document.createTextNode(' '));
    }
  });

  container.appendChild(sentenceEl);

  // 3. Choice buttons — identical pattern to quiz.js
  const choicesEl = el('div', { className: 'choices' });

  choices.forEach(choice => {
    const label = isArabic
      ? el('span', { className: 'arabic' }, choice.label)
      : document.createTextNode(choice.label);

    const btn = el('button', { className: 'choice-btn' }, label);

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      // Fill the gap with the chosen word
      if (gapEl) {
        gapEl.textContent = choice.label;
        gapEl.classList.add('fill-blank__gap--filled');
      }

      // Disable all buttons
      choicesEl.querySelectorAll('.choice-btn').forEach(b => {
        b.classList.add('choice-btn--disabled');
      });

      if (choice.correct) {
        // Correct answer
        btn.classList.add('choice-btn--correct', 'answer-correct');
        if (gapEl) {
          gapEl.classList.add('fill-blank__gap--correct');
        }
      } else {
        // Incorrect answer
        btn.classList.add('choice-btn--incorrect', 'answer-incorrect');
        if (gapEl) {
          gapEl.classList.add('fill-blank__gap--incorrect');
        }

        // Highlight the correct button
        const correctBtn = [...choicesEl.querySelectorAll('.choice-btn')].find(
          (b, i) => choices[i].correct
        );
        if (correctBtn) {
          correctBtn.classList.add('choice-btn--correct');
        }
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
