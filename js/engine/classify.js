import { el } from '../ui/renderer.js';

/**
 * Render a "classify" exercise: N big buttons, pick the one matching the
 * correct value. Shared by every classification-style exercise (Nom/Verbe/
 * Particule, Solaire/Lunaire, etc.) so they all share one interaction.
 *
 * @param {HTMLElement} container
 * @param {Object} config - {
 *   prompt, display, subtitle,
 *   options: [{ label, labelAr?, icon?, value, color?, variantClass? }],
 *   correctValue
 * }
 * @param {Function} onAnswer - Callback with { correct }
 */
export function renderClassify(container, config, onAnswer) {
  const { prompt, display, subtitle, options, correctValue } = config;
  let answered = false;

  if (prompt) {
    container.appendChild(el('div', { className: 'exercise__prompt' }, prompt));
  }

  if (display) {
    container.appendChild(el('div', { className: 'exercise__display' }, display));
  }

  if (subtitle) {
    container.appendChild(el('div', {
      style: { fontSize: 'var(--font-size-md)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' }
    }, subtitle));
  }

  const btnsContainer = el('div', {
    className: `classify-btns ${options.length === 3 ? 'classify-btns--triple' : ''}`
  });

  const buttons = options.map(opt => {
    const className = `classify-btn ${opt.variantClass || ''}`;
    const style = opt.color
      ? { background: `${opt.color}18`, border: `2px solid ${opt.color}`, color: opt.color, fontWeight: '600' }
      : {};

    const btn = el('button', { className, style },
      opt.icon ? el('span', { className: 'classify-btn__icon' }, opt.icon) : null,
      opt.label,
      opt.labelAr ? ' ' : null,
      opt.labelAr ? el('span', { className: 'arabic' }, opt.labelAr) : null
    );

    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const correct = opt.value === correctValue;
      buttons.forEach(b => { b.el.style.opacity = '0.4'; });
      btn.style.opacity = '1';

      if (correct) {
        btn.classList.add('answer-correct');
      } else {
        btn.classList.add('answer-incorrect');
        const correctBtn = buttons.find(b => b.value === correctValue);
        if (correctBtn) {
          correctBtn.el.style.opacity = '1';
          correctBtn.el.classList.add('answer-correct');
        }
      }

      if (navigator.vibrate) navigator.vibrate(correct ? 10 : [10, 50, 10]);
      onAnswer({ correct });
    });

    return { el: btn, value: opt.value };
  });

  buttons.forEach(b => btnsContainer.appendChild(b.el));
  container.appendChild(btnsContainer);
}
