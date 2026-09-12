import { el } from '../ui/renderer.js';

/**
 * Render a sentence reading exercise with word-by-word breakdown
 *
 * @param {HTMLElement} container - Container to render into
 * @param {Object} config - {
 *   prompt: string,                                    // e.g. "Decouvrez ce verset mot par mot"
 *   words: [{ arabic, phonetic, meaning, role? }],     // Array of word objects
 *   fullMeaning: string                                // Full sentence translation
 * }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderSentenceReader(container, config, onAnswer) {
  const { prompt, words, fullMeaning } = config;

  let revealedCount = 0;
  const totalWords = words.length;

  // --- 1. Prompt ---
  if (prompt) {
    container.appendChild(
      el('div', { className: 'exercise__prompt' }, prompt)
    );
  }

  // --- 2. Full sentence display (all Arabic words joined) ---
  const fullSentence = words.map(w => w.arabic).join(' ');
  container.appendChild(
    el('div', {
      style: {
        direction: 'rtl',
        fontFamily: 'var(--font-arabic)',
        fontSize: 'var(--arabic-display-size)',
        textAlign: 'center',
        lineHeight: '2',
        padding: 'var(--space-md)'
      }
    }, fullSentence)
  );

  // --- 3. Instruction text ---
  container.appendChild(
    el('div', {
      style: {
        fontSize: 'var(--font-size-sm)',
        color: 'var(--color-text-light)',
        textAlign: 'center',
        marginBottom: 'var(--space-md)'
      }
    }, 'Appuyez sur chaque mot pour d\u00e9couvrir son sens')
  );

  // --- 4. Word grid ---
  const wordGrid = el('div', {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--space-sm)',
      justifyContent: 'center',
      direction: 'rtl',
      padding: 'var(--space-sm) 0'
    }
  });

  // Area below the grid for full meaning + next button (hidden initially)
  const bottomArea = el('div', {
    style: { display: 'none' }
  });

  words.forEach((word, index) => {
    // Hidden info area (phonetic + meaning + optional role)
    const infoArea = el('div', {
      style: {
        display: 'none',
        marginTop: 'var(--space-xs, 4px)',
        paddingTop: 'var(--space-xs, 4px)',
        borderTop: '1px solid #E0E0E0'
      }
    },
      // Phonetic
      el('div', {
        style: {
          fontSize: 'var(--font-size-sm, 0.85rem)',
          color: 'var(--color-text-light, #666)',
          marginBottom: '2px'
        }
      }, word.phonetic),
      // Meaning
      el('div', {
        style: {
          fontSize: 'var(--font-size-sm, 0.85rem)',
          fontWeight: '600',
          color: 'var(--color-primary, #2563eb)'
        }
      }, word.meaning),
      // Optional grammatical role
      word.role
        ? el('div', {
            style: {
              fontSize: '0.75rem',
              fontStyle: 'italic',
              color: 'var(--color-text-light, #999)',
              marginTop: '2px'
            }
          }, word.role)
        : null
    );

    // Word card
    const card = el('button', {
      type: 'button',
      'aria-label': 'Afficher le sens de ce mot',
      style: {
        background: 'var(--color-surface, #fff)',
        border: '2px solid #E0E0E0',
        borderRadius: 'var(--radius-md, 8px)',
        padding: 'var(--space-sm, 8px) var(--space-md, 16px)',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'border-color 0.25s ease, background-color 0.25s ease, transform 0.15s ease',
        minWidth: '70px',
        userSelect: 'none'
      },
      dataset: { index: String(index) },
      onClick: () => {
        // Ignore if already revealed
        if (card.dataset.revealed === 'true') return;

        // Mark as revealed
        card.dataset.revealed = 'true';

        // Visual reveal: blue border + light blue background
        card.style.borderColor = 'var(--color-primary, #2563eb)';
        card.style.backgroundColor = '#EBF4FF';

        // Satisfying tap animation
        card.style.transform = 'scale(1.05)';
        setTimeout(() => {
          card.style.transform = 'scale(1)';
        }, 150);

        // Show the info area
        infoArea.style.display = 'block';

        // Haptic feedback on mobile
        if (navigator.vibrate) {
          navigator.vibrate(10);
        }

        // Track revealed count
        revealedCount++;

        // --- 5. Check if all words revealed ---
        if (revealedCount === totalWords) {
          showCompletion();
        }
      }
    },
      // Arabic text on top
      el('div', {
        style: {
          fontFamily: 'var(--font-arabic)',
          fontSize: '1.4rem',
          lineHeight: '1.6',
          marginBottom: '2px'
        }
      }, word.arabic),
      // Info area (hidden until tapped)
      infoArea
    );

    wordGrid.appendChild(card);
  });

  container.appendChild(wordGrid);
  container.appendChild(bottomArea);

  // --- 5. Show completion: full meaning box + Suivant button ---
  function showCompletion() {
    // Full meaning box
    const meaningBox = el('div', {
      style: {
        textAlign: 'center',
        padding: 'var(--space-md, 16px)',
        background: 'var(--color-surface, #fff)',
        borderRadius: 'var(--radius-md, 8px)',
        marginTop: 'var(--space-md, 16px)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid #E0E0E0'
      }
    },
      el('div', {
        style: {
          fontSize: 'var(--font-size-sm, 0.85rem)',
          color: 'var(--color-text-light, #999)',
          marginBottom: 'var(--space-xs, 4px)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }
      }, 'Traduction compl\u00e8te'),
      el('div', {
        style: {
          fontSize: '1.1rem',
          fontWeight: '600',
          color: 'var(--color-text, #333)',
          lineHeight: '1.5'
        }
      }, fullMeaning)
    );

    // Next button
    const nextBtn = el('button', {
      className: 'btn btn--primary btn--large',
      style: {
        display: 'block',
        width: '100%',
        marginTop: 'var(--space-md, 16px)'
      },
      onClick: () => {
        onAnswer({ correct: true });
      }
    }, 'Suivant');

    bottomArea.appendChild(meaningBox);
    bottomArea.appendChild(nextBtn);
    bottomArea.style.display = 'block';

    // Smooth scroll so the user sees the full meaning and button
    bottomArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
