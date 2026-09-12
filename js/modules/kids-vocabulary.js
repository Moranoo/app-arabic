import { el, render, createTopBar } from '../ui/renderer.js';
import { KIDS_VOCAB_THEMES } from '../data/kids-vocabulary.js';
import { playArabicSound } from '../engine/audio-player.js';
import { renderProfileSwitchButton } from './kids-shared.js';

/** Theme picker: colors, numbers, family, body — pick freely, no order. */
export function renderKidsVocabThemes(container, router) {
  const topBar = createTopBar('🎨 Vocabulaire', () => router.navigate('/kids'));
  topBar.appendChild(renderProfileSwitchButton());

  const cards = KIDS_VOCAB_THEMES.map(theme =>
    el('button', {
      className: 'kid-theme-card',
      type: 'button',
      onClick: () => router.navigate(`/kids/vocab/${theme.id}`)
    },
      el('div', { className: 'kid-theme-card__emoji' }, theme.emoji),
      el('div', { className: 'kid-theme-card__title' }, theme.title)
    )
  );

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kid-theme-grid stagger-children' }, ...cards)
  );

  render(container, view);
}

/**
 * Word grid for one theme: tap a card to hear the word and see a little
 * pop animation — no score, no navigation depth, just free exploration.
 */
export function renderKidsVocabTheme(container, themeId, router) {
  const theme = KIDS_VOCAB_THEMES.find(t => t.id === themeId);
  if (!theme) {
    router.navigate('/kids/vocab');
    return;
  }

  const topBar = createTopBar(`${theme.emoji} ${theme.title}`, () => router.navigate('/kids/vocab'));
  topBar.appendChild(renderProfileSwitchButton());

  const cards = theme.words.map(word => {
    const card = el('button', { className: 'kid-vocab-card', type: 'button' },
      el('div', { className: 'kid-vocab-card__emoji' }, word.emoji),
      el('div', { className: 'kid-vocab-card__word arabic' }, word.arabic),
      el('div', { className: 'kid-vocab-card__meaning' }, word.meaningFr)
    );
    card.addEventListener('click', () => {
      playArabicSound(word.arabic);
      card.classList.add('kid-vocab-card--pop');
      setTimeout(() => card.classList.remove('kid-vocab-card--pop'), 400);
    });
    return card;
  });

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kid-vocab-grid stagger-children' }, ...cards)
  );

  render(container, view);
}
