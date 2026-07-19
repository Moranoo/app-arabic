import { el, render, createTopBar } from '../ui/renderer.js';
import { LETTERS } from '../data/alphabet.js';
import { KIDS_LETTER_ASSOCIATIONS } from '../data/kids-alphabet.js';
import { renderTracingCanvas } from '../engine/tracing-canvas.js';
import { playArabicSound } from '../engine/audio-player.js';
import { clearProfile } from '../profile.js';

function findAssociation(letterId) {
  return KIDS_LETTER_ASSOCIATIONS.find(a => a.letterId === letterId) || {};
}

function renderProfileSwitchButton() {
  return el('button', {
    className: 'top-bar__action',
    'aria-label': 'Changer de profil',
    onClick: () => {
      clearProfile();
      window.location.reload();
    }
  }, '👋');
}

/**
 * "Letter garden": all 28 letters as big cards, no order, no scoring —
 * the child picks freely.
 */
export function renderKidsGarden(container, router) {
  const topBar = el('div', { className: 'top-bar' },
    el('span', { className: 'top-bar__title' }, '🌱 Jardin des lettres'),
    renderProfileSwitchButton()
  );

  const cards = LETTERS.map(letter => {
    const assoc = findAssociation(letter.id);
    return el('div', {
      className: `kid-letter-card ${assoc.isMadd ? 'kid-letter-card--madd' : ''}`,
      onClick: () => router.navigate(`/kids/letter/${letter.id}`)
    },
      el('div', { className: 'kid-letter-card__letter arabic' }, letter.letter),
      el('div', { className: 'kid-letter-card__emoji' }, assoc.emoji || '')
    );
  });

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kids-garden stagger-children' }, ...cards)
  );

  render(container, view);
}

/**
 * Single-letter view: tracing canvas + picture/word association + sound.
 * No validation, no score — the child compares their own trace to the
 * faint model letter and decides for themselves.
 */
export function renderKidsLetterView(container, letterId, router) {
  const letter = LETTERS.find(l => l.id === Number(letterId));
  if (!letter) {
    router.navigate('/kids');
    return;
  }
  const assoc = findAssociation(letter.id);

  const topBar = createTopBar(letter.name, () => router.navigate('/kids'));
  topBar.appendChild(renderProfileSwitchButton());

  const soundBtn = el('button', {
    className: 'kid-sound-btn',
    type: 'button',
    'aria-label': 'Écouter',
    onClick: () => playArabicSound(assoc.word || letter.letter)
  }, '🔊');

  const wordCard = el('div', { className: 'kid-word-card' },
    el('div', { className: 'kid-word-card__emoji' }, assoc.emoji || ''),
    el('div', { className: 'kid-word-card__word arabic' }, assoc.word || letter.letter),
    el('div', { className: 'kid-word-card__meaning' }, assoc.meaningFr || '')
  );

  const traceSection = el('div', { className: 'kid-trace-section' });

  const ids = LETTERS.map(l => l.id);
  const idx = ids.indexOf(letter.id);
  const prevId = idx > 0 ? ids[idx - 1] : null;
  const nextId = idx < ids.length - 1 ? ids[idx + 1] : null;

  const nav = el('div', { className: 'kid-letter-nav' },
    el('button', {
      className: 'btn btn--outline',
      type: 'button',
      style: prevId === null ? { visibility: 'hidden' } : {},
      onClick: () => { if (prevId !== null) router.navigate(`/kids/letter/${prevId}`); }
    }, '◀ Précédent'),
    el('button', {
      className: 'btn btn--outline',
      type: 'button',
      style: nextId === null ? { visibility: 'hidden' } : {},
      onClick: () => { if (nextId !== null) router.navigate(`/kids/letter/${nextId}`); }
    }, 'Suivant ▶')
  );

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kids-letter-view' },
      soundBtn,
      wordCard,
      traceSection,
      nav
    )
  );

  render(container, view);

  // Canvas 2D can't resolve CSS custom properties (var(...)) as strokeStyle,
  // so these mirror --color-kid-madd/--color-kid-consonant from variables.css.
  renderTracingCanvas(traceSection, {
    letterForm: letter.letter,
    color: assoc.isMadd ? '#42A5F5' : '#EC407A'
  });

  playArabicSound(assoc.word || letter.letter);
}
