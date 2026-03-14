import { el, render, icons } from '../ui/renderer.js';
import { CURRICULUM } from '../data/curriculum.js';

export function renderLevelSelect(container, levels, router) {
  // Group levels by stage
  const stages = CURRICULUM.stages || [];
  
  const contentChildren = [];
  
  stages.forEach(stage => {
    const stageLevels = levels.filter(l => l.stage === stage.id);
    
    if (stageLevels.length > 0) {
      // Add stage header
      contentChildren.push(
        el('div', { className: 'stage-header' },
          el('h2', { className: 'stage-header__title' }, stage.name),
          el('p', { className: 'stage-header__description' }, stage.description)
        )
      );
      
      // Add level cards for this stage
      const levelCards = stageLevels.map((level) => {
        return el('div', {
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
      });
      
      contentChildren.push(el('div', { className: 'level-list stagger-children' }, ...levelCards));
    }
  });

  const view = el('div', { className: 'home' },
    el('div', { className: 'hero' },
      el('div', { className: 'hero__arabic' }, '\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064E\u0647\u0650'),
      el('h1', { className: 'hero__title' }, "Apprenons l'Arabe Coranique"),
      el('p', { className: 'hero__subtitle' }, "Apprenez à lire et comprendre pas à pas")
    ),
    el('div', { className: 'content' }, ...contentChildren)
  );

  render(container, view);
}
