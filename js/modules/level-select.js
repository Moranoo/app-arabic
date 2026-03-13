import { el, render, icons } from '../ui/renderer.js';

export function renderLevelSelect(container, levels, router) {
  const levelCards = levels.map((level, i) => {
    const card = el('div', {
      className: 'card card--interactive level-card',
      style: { '--level-color': level.color, '--level-color-light': level.color + '18' },
      onClick: () => router.navigate(`/level/${level.id}`)
    },
      el('div', { className: 'level-card__icon' }, level.emoji),
      el('div', { className: 'level-card__body' },
        el('div', { className: 'level-card__title' }, level.title),
        el('div', { className: 'level-card__subtitle' }, level.subtitle)
      ),
      el('div', { className: 'level-card__arrow', html: icons.arrow })
    );
    return card;
  });

  const view = el('div', { className: 'home' },
    el('div', { className: 'hero' },
      el('div', { className: 'hero__arabic' }, '\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064E\u0647\u0650'),
      el('h1', { className: 'hero__title' }, "Apprenons l'Arabe"),
      el('p', { className: 'hero__subtitle' }, "Apprenez a lire l'arabe pas a pas")
    ),
    el('div', { className: 'content' },
      el('div', { className: 'level-list stagger-children' }, ...levelCards)
    )
  );

  render(container, view);
}
