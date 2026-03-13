import { el } from './renderer.js';

/**
 * Create an expandable explanation card with FR/AR content
 * @param {Object} explanation - Explanation data with whyLearn, tips, context
 * @param {String} [language='fr'] - Default display language ('fr' or 'ar')
 * @returns {HTMLElement} - The explanation card element
 */
export function createExplanationCard(explanation) {
  if (!explanation) return null;

  let isOpen = false;

  const chevron = el('span', { className: 'explanation-card__chevron' }, '›');

  const toggle = el('button', {
    className: 'explanation-card__toggle',
    onClick: (e) => {
      e.preventDefault();
      isOpen = !isOpen;
      content.style.display = isOpen ? 'block' : 'none';
      toggle.setAttribute('aria-expanded', isOpen);
      chevron.style.transform = isOpen ? 'rotate(90deg)' : 'rotate(0deg)';
    }
  },
    el('span', { className: 'explanation-card__icon' }, '💡'),
    el('span', { className: 'explanation-card__title' }, 'En savoir plus'),
    chevron
  );

  const sections = [];

  // Why learn section
  if (explanation.whyLearn) {
    sections.push(
      el('div', { className: 'explanation-section' },
        el('h4', { className: 'explanation-section__title' }, 'Pourquoi apprendre?'),
        el('p', { className: 'explanation-text explanation-text--fr' }, explanation.whyLearn.fr),
        el('p', { className: 'explanation-text explanation-text--ar explanation-text--rtl' }, explanation.whyLearn.ar)
      )
    );
  }

  // Detailed explanation section
  if (explanation.details) {
    sections.push(
      el('div', { className: 'explanation-section' },
        el('h4', { className: 'explanation-section__title' }, 'Comment ça fonctionne'),
        el('p', { className: 'explanation-text explanation-text--fr' }, explanation.details.fr),
        el('p', { className: 'explanation-text explanation-text--ar explanation-text--rtl' }, explanation.details.ar)
      )
    );
  }

  // Historical context section
  if (explanation.context) {
    sections.push(
      el('div', { className: 'explanation-section' },
        el('h4', { className: 'explanation-section__title' }, 'Contexte historique'),
        el('p', { className: 'explanation-text explanation-text--fr' }, explanation.context.fr),
        el('p', { className: 'explanation-text explanation-text--ar explanation-text--rtl' }, explanation.context.ar)
      )
    );
  }

  // Tips section
  if (explanation.tips) {
    sections.push(
      el('div', { className: 'explanation-section' },
        el('h4', { className: 'explanation-section__title' }, 'Astuces'),
        el('p', { className: 'explanation-text explanation-text--fr' }, explanation.tips.fr),
        el('p', { className: 'explanation-text explanation-text--ar explanation-text--rtl' }, explanation.tips.ar)
      )
    );
  }

  const content = el('div', {
    className: 'explanation-card__content',
    style: { display: 'none' }
  }, ...sections);

  const card = el('div', { className: 'explanation-card' },
    toggle,
    content
  );

  return card;
}
