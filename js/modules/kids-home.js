import { el, render } from '../ui/renderer.js';
import { renderProfileSwitchButton } from './kids-shared.js';

/** Kids landing screen: two big sections, nothing else — simple on purpose. */
export function renderKidsHome(container, router) {
  const topBar = el('div', { className: 'top-bar' },
    el('span', { className: 'top-bar__title' }, "Coin des enfants"),
    renderProfileSwitchButton()
  );

  const sections = el('div', { className: 'kid-section-grid' },
    el('div', {
      className: 'kid-section-card',
      onClick: () => router.navigate('/kids/letters')
    },
      el('div', { className: 'kid-section-card__emoji' }, '🌱'),
      el('div', { className: 'kid-section-card__title' }, 'Les lettres'),
      el('div', { className: 'kid-section-card__subtitle' }, 'Trace-les du doigt !')
    ),
    el('div', {
      className: 'kid-section-card',
      onClick: () => router.navigate('/kids/vocab')
    },
      el('div', { className: 'kid-section-card__emoji' }, '🎨'),
      el('div', { className: 'kid-section-card__title' }, 'Le vocabulaire'),
      el('div', { className: 'kid-section-card__subtitle' }, 'Couleurs, chiffres, famille...')
    )
  );

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'content' }, sections)
  );

  render(container, view);
}
