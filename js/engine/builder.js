import { el } from '../ui/renderer.js';
import { shuffle } from './exercise-engine.js?v=2';

/**
 * Render a builder exercise (tap words/letters in the correct order)
 *
 * @param {HTMLElement} container
 * @param {Object} config - { prompt, parts: ['بِ', 'سْ', 'مِ'], correctOrder: ['بِ', 'سْ', 'مِ'], audioText }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderBuilder(container, config, onAnswer) {
  const { prompt, parts, correctOrder, audioText = null } = config;

  let answered = false;
  let currentSelection = [];
  const totalSlots = correctOrder.length;

  // Shuffle options, but ensure it's not accidentally the correct order
  let options = shuffle([...parts].map((text, i) => ({ id: i, text })));
  
  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  // Audio button (optional)
  if (audioText) {
    const audioBtn = el('button', {
      className: 'exercise__audio-btn',
      html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`,
      onClick: () => playArabicTTS(audioText)
    });
    
    const audioContainer = el('div', { style: { display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-md)' } }, audioBtn);
    container.appendChild(audioContainer);
  }

  const builderEl = el('div', { className: 'builder' });
  const slotsEl = el('div', { className: 'builder__slots' });
  const optionsEl = el('div', { className: 'builder__options' });
  
  builderEl.appendChild(slotsEl);
  builderEl.appendChild(optionsEl);

  const checkBtn = el('button', {
    className: 'btn btn--primary btn--large',
    style: { display: 'none', width: '100%' },
    onClick: handleCheck
  }, 'Valider');
  
  const actionsEl = el('div', { className: 'builder__actions' }, checkBtn);
  builderEl.appendChild(actionsEl);
  
  container.appendChild(builderEl);

  // Initial render
  updateView();

  function handleOptionClick(opt) {
    if (answered) return;
    currentSelection.push(opt);
    updateView();
  }

  function handleSlotClick(index) {
    if (answered) return;
    if (index >= currentSelection.length) return;
    
    // Remove the selected item and put it back
    currentSelection.splice(index, 1);
    updateView();
  }

  function updateView() {
    // Render slots
    slotsEl.innerHTML = '';
    for (let i = 0; i < totalSlots; i++) {
       const slotItem = currentSelection[i];
       if (slotItem) {
          const slot = el('div', {
            className: 'builder__slot builder__slot--filled',
            onClick: () => handleSlotClick(i)
          }, slotItem.text);
          slotsEl.appendChild(slot);
       } else {
          const slot = el('div', { className: 'builder__slot' });
          slotsEl.appendChild(slot);
       }
    }
    
    // Render options
    optionsEl.innerHTML = '';
    options.forEach(opt => {
      const isUsed = currentSelection.some(s => s.id === opt.id);
      const optEl = el('div', {
        className: `builder__option ${isUsed ? 'builder__option--used' : ''}`,
        onClick: () => {
          if (!isUsed) handleOptionClick(opt);
        }
      }, opt.text);
      optionsEl.appendChild(optEl);
    });

    // Check Button visibility
    if (currentSelection.length === totalSlots && !answered) {
      checkBtn.style.display = 'flex';
    } else {
      checkBtn.style.display = 'none';
    }
  }

  function handleCheck() {
    answered = true;
    checkBtn.style.display = 'none';

    // Verify
    const userString = currentSelection.map(s => s.text).join('');
    const perfectString = correctOrder.join('');
    
    const isCorrect = userString === perfectString;

    // Highlight slots based on correct/incorrect
    const allSlots = slotsEl.querySelectorAll('.builder__slot');
    if (isCorrect) {
      allSlots.forEach(s => {
        s.style.backgroundColor = 'var(--color-success-light)';
        s.style.borderColor = 'var(--color-success)';
        s.style.color = '#1B5E20';
      });
      if (navigator.vibrate) navigator.vibrate(10);
    } else {
      allSlots.forEach(s => {
        s.style.backgroundColor = 'var(--color-error-light)';
        s.style.borderColor = 'var(--color-error)';
        s.style.color = '#B71C1C';
      });
      if (navigator.vibrate) navigator.vibrate([10, 50, 10]);
    }

    onAnswer({ correct: isCorrect });
  }
}

function playArabicTTS(text) {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar';
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
  }
}