import { el, render } from '../ui/renderer.js';
import { renderProfileSwitchButton } from './kids-shared.js';

/** Kids landing screen: a handful of big sections, nothing else — simple on purpose. */
export function renderKidsHome(container, router) {
  const topBar = el('div', { className: 'top-bar' },
    el('span', { className: 'top-bar__title' }, "Coin des enfants"),
    renderProfileSwitchButton()
  );

  const sections = el('div', { className: 'kid-section-grid' },
    el('button', {
      className: 'kid-section-card',
      type: 'button',
      onClick: () => router.navigate('/kids/letters')
    },
      el('div', { className: 'kid-section-card__emoji' }, '🌱'),
      el('div', { className: 'kid-section-card__title' }, 'Les lettres'),
      el('div', { className: 'kid-section-card__subtitle' }, 'Trace-les du doigt !')
    ),
    el('button', {
      className: 'kid-section-card',
      type: 'button',
      onClick: () => router.navigate('/kids/vocab')
    },
      el('div', { className: 'kid-section-card__emoji' }, '🎨'),
      el('div', { className: 'kid-section-card__title' }, 'Le vocabulaire'),
      el('div', { className: 'kid-section-card__subtitle' }, 'Couleurs, chiffres, famille...')
    ),
    el('button', {
      className: 'kid-section-card',
      type: 'button',
      onClick: () => router.navigate('/kids/letters/game')
    },
      el('div', { className: 'kid-section-card__emoji' }, '🎮'),
      el('div', { className: 'kid-section-card__title' }, 'Début ou fin ?'),
      el('div', { className: 'kid-section-card__subtitle' }, 'Devine la bonne lettre')
    ),
    el('button', {
      className: 'kid-section-card',
      type: 'button',
      onClick: () => router.navigate('/kids/name')
    },
      el('div', { className: 'kid-section-card__emoji' }, '📝'),
      el('div', { className: 'kid-section-card__title' }, 'Mon prénom'),
      el('div', { className: 'kid-section-card__subtitle' }, 'En écriture arabe !')
    )
  );

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'content' }, sections)
  );

  render(container, view);
}
