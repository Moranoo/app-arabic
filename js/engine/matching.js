import { el } from '../ui/renderer.js';

/**
 * Render a matching exercise (tap-to-pair)
 *
 * @param {HTMLElement} container
 * @param {Object} config - { prompt, pairs: [{left, right, id}], leftIsArabic, rightIsArabic }
 * @param {Function} onAnswer - Callback with { correct: boolean }
 */
export function renderMatching(container, config, onAnswer) {
  const { prompt, pairs, leftIsArabic = true, rightIsArabic = false } = config;

  let selectedLeft = null;
  let matchedCount = 0;
  let errors = 0;
  const totalPairs = pairs.length;

  // Shuffle both columns independently
  const leftItems = shuffleArray(pairs.map(p => ({ id: p.id, value: p.left })));
  const rightItems = shuffleArray(pairs.map(p => ({ id: p.id, value: p.right })));

  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  const matchingEl = el('div', { className: 'matching' });

  // Left column
  const leftCol = el('div', { className: 'matching__column' });
  leftItems.forEach(item => {
    const content = leftIsArabic
      ? el('span', { className: 'arabic' }, item.value)
      : document.createTextNode(item.value);

    const itemEl = el('button', {
      className: 'matching__item',
      type: 'button',
      dataset: { id: item.id, side: 'left' }
    }, content);

    itemEl.addEventListener('click', () => handleLeftClick(itemEl, item));
    leftCol.appendChild(itemEl);
  });

  // Right column
  const rightCol = el('div', { className: 'matching__column' });
  rightItems.forEach(item => {
    const content = rightIsArabic
      ? el('span', { className: 'arabic' }, item.value)
      : document.createTextNode(item.value);

    const itemEl = el('button', {
      className: 'matching__item',
      type: 'button',
      dataset: { id: item.id, side: 'right' }
    }, content);

    itemEl.addEventListener('click', () => handleRightClick(itemEl, item));
    rightCol.appendChild(itemEl);
  });

  matchingEl.appendChild(leftCol);
  matchingEl.appendChild(rightCol);
  container.appendChild(matchingEl);

  function handleLeftClick(element, item) {
    if (element.classList.contains('matching__item--matched')) return;

    // Deselect previous
    leftCol.querySelectorAll('.matching__item--selected').forEach(el => {
      el.classList.remove('matching__item--selected');
    });

    element.classList.add('matching__item--selected');
    selectedLeft = { element, item };
  }

  function handleRightClick(element, item) {
    if (!selectedLeft) return;
    if (element.classList.contains('matching__item--matched')) return;

    if (selectedLeft.item.id === item.id) {
      // Correct match
      selectedLeft.element.classList.remove('matching__item--selected');
      selectedLeft.element.classList.add('matching__item--matched');
      element.classList.add('matching__item--matched');
      selectedLeft.element.disabled = true;
      element.disabled = true;
      matchedCount++;

      if (navigator.vibrate) navigator.vibrate(10);

      if (matchedCount === totalPairs) {
        // All matched
        setTimeout(() => {
          onAnswer({ correct: errors === 0 });
        }, 500);
      }
    } else {
      // Incorrect match
      errors++;
      element.classList.add('answer-incorrect');
      selectedLeft.element.classList.add('answer-incorrect');

      if (navigator.vibrate) navigator.vibrate([10, 50, 10]);

      setTimeout(() => {
        element.classList.remove('answer-incorrect');
        selectedLeft.element.classList.remove('answer-incorrect');
        selectedLeft.element.classList.remove('matching__item--selected');
        selectedLeft = null;
      }, 500);
      return;
    }

    selectedLeft = null;
  }
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
