import { el, createAudioButton } from '../ui/renderer.js';
import { playArabicSound } from './audio-player.js';

/**
 * Render a flashcard exercise with 3D flip
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - {
 *   prompt: string,              // Question text
 *   front: { text: string, className?: string },  // Front side (usually Arabic)
 *   back: { text: string, className?: string },    // Back side (translation/answer)
 *   audioText?: string           // Optional Arabic text for TTS
 * }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderFlashcard(container, config, onAnswer) {
  const { prompt, front, back, audioText = null } = config;

  let flipped = false;
  let answered = false;

  // Prompt text
  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  // Audio button (optional)
  if (audioText) {
    container.appendChild(createAudioButton(() => playArabicSound(audioText)));
  }

  // Buttons container (hidden until card is flipped)
  const buttonsContainer = el('div', {
    style: {
      display: 'flex',
      gap: 'var(--space-md)',
      justifyContent: 'center',
      marginTop: 'var(--space-lg)',
      opacity: '0',
      transform: 'translateY(10px)',
      transition: 'opacity 0.3s ease, transform 0.3s ease',
      pointerEvents: 'none'
    }
  });

  // "Je savais" button (green)
  const knewBtn = el('button', {
    className: 'btn',
    style: {
      background: 'var(--color-success, #4CAF50)',
      color: '#fff',
      border: 'none',
      borderRadius: 'var(--radius-md, 8px)',
      padding: 'var(--space-sm, 8px) var(--space-lg, 24px)',
      fontSize: 'var(--font-size-md, 1rem)',
      fontWeight: '600',
      cursor: 'pointer',
      minWidth: '140px',
      minHeight: '48px',
      transition: 'transform var(--transition-fast, 0.15s), box-shadow var(--transition-fast, 0.15s)',
      boxShadow: '0 2px 8px rgba(76,175,80,0.3)'
    },
    onClick: () => {
      if (answered) return;
      answered = true;
      knewBtn.style.opacity = '0.7';
      knewBtn.style.pointerEvents = 'none';
      didntKnowBtn.style.opacity = '0.4';
      didntKnowBtn.style.pointerEvents = 'none';

      // Haptic feedback on mobile
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }

      onAnswer({ correct: true });
    }
  }, 'Je savais');

  // "Je ne savais pas" button (red outline)
  const didntKnowBtn = el('button', {
    className: 'btn',
    style: {
      background: 'transparent',
      color: 'var(--color-error, #F44336)',
      border: '2px solid var(--color-error, #F44336)',
      borderRadius: 'var(--radius-md, 8px)',
      padding: 'var(--space-sm, 8px) var(--space-lg, 24px)',
      fontSize: 'var(--font-size-md, 1rem)',
      fontWeight: '600',
      cursor: 'pointer',
      minWidth: '140px',
      minHeight: '48px',
      transition: 'transform var(--transition-fast, 0.15s), background var(--transition-fast, 0.15s)'
    },
    onClick: () => {
      if (answered) return;
      answered = true;
      didntKnowBtn.style.background = 'var(--color-error-light, #FFEBEE)';
      didntKnowBtn.style.opacity = '0.7';
      didntKnowBtn.style.pointerEvents = 'none';
      knewBtn.style.opacity = '0.4';
      knewBtn.style.pointerEvents = 'none';

      // Haptic feedback on mobile
      if (navigator.vibrate) {
        navigator.vibrate([10, 50, 10]);
      }

      onAnswer({ correct: false });
    }
  }, 'Je ne savais pas');

  buttonsContainer.appendChild(knewBtn);
  buttonsContainer.appendChild(didntKnowBtn);

  // Front side content
  const frontContent = el('div', { className: 'flashcard__front' },
    el('div', {
      className: front.className || '',
      style: {
        fontFamily: 'var(--font-arabic)',
        fontSize: 'var(--arabic-display-size)',
        direction: 'rtl',
        textAlign: 'center',
        lineHeight: '2'
      }
    }, front.text),
    el('div', { className: 'flashcard__hint' }, 'Appuyez pour retourner')
  );

  // Back side content
  const backContent = el('div', { className: 'flashcard__back' },
    el('div', {
      className: back.className || '',
      style: {
        fontSize: 'var(--font-size-xl, 1.5rem)',
        textAlign: 'center',
        fontWeight: '600'
      }
    }, back.text)
  );

  // Flashcard inner
  const inner = el('div', { className: 'flashcard__inner' },
    frontContent,
    backContent
  );

  // Flashcard container
  const flashcard = el('button', {
    className: 'flashcard',
    type: 'button',
    'aria-label': 'Retourner la carte'
  },
    inner
  );

  // Click to flip
  flashcard.addEventListener('click', () => {
    if (flipped) return;
    flipped = true;
    flashcard.classList.add('flashcard--flipped');

    // Show buttons after flip animation completes
    setTimeout(() => {
      buttonsContainer.style.opacity = '1';
      buttonsContainer.style.transform = 'translateY(0)';
      buttonsContainer.style.pointerEvents = 'auto';
    }, 350);
  });

  container.appendChild(flashcard);
  container.appendChild(buttonsContainer);
}
