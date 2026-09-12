import { el, render, createTopBar } from '../ui/renderer.js';
import { LETTERS } from '../data/alphabet.js';
import { KIDS_LETTER_ASSOCIATIONS } from '../data/kids-alphabet.js';
import { renderTracingCanvas } from '../engine/tracing-canvas.js';
import { playArabicSound } from '../engine/audio-player.js';
import { renderProfileSwitchButton } from './kids-shared.js';

function findAssociation(letterId) {
  return KIDS_LETTER_ASSOCIATIONS.find(a => a.letterId === letterId) || {};
}

const LETTER_FORM_TABS = [
  { key: 'isolated', label: 'Seule' },
  { key: 'initial', label: 'Début' },
  { key: 'medial', label: 'Milieu' },
  { key: 'final', label: 'Fin' }
];

/**
 * "Letter garden": all 28 letters as big cards, no order, no scoring —
 * the child picks freely.
 */
export function renderKidsGarden(container, router) {
  const topBar = createTopBar('🌱 Jardin des lettres', () => router.navigate('/kids'));
  topBar.appendChild(renderProfileSwitchButton());

  const cards = LETTERS.map(letter => {
    const assoc = findAssociation(letter.id);
    return el('button', {
      className: `kid-letter-card ${assoc.isMadd ? 'kid-letter-card--madd' : ''}`,
      type: 'button',
      onClick: () => router.navigate(`/kids/letter/${letter.id}`)
    },
      el('div', { className: 'kid-letter-card__letter arabic' }, letter.letter),
      el('div', { className: 'kid-letter-card__emoji' }, assoc.emoji || '')
    );
  });

  const playBtn = el('button', {
    className: 'kid-play-cta',
    type: 'button',
    onClick: () => router.navigate('/kids/letters/game')
  },
    el('span', { className: 'kid-play-cta__emoji' }, '🎮'),
    el('span', {}, 'Jouer : Début ou Fin ?')
  );

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'content' }, playBtn),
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
    router.navigate('/kids/letters');
    return;
  }
  const assoc = findAssociation(letter.id);
  let currentFormKey = 'isolated';

  const topBar = createTopBar(letter.name, () => router.navigate('/kids/letters'));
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
  let disposeTrace = null;

  function redrawTrace() {
    if (disposeTrace) disposeTrace();
    traceSection.innerHTML = '';
    disposeTrace = renderTracingCanvas(traceSection, {
      letterForm: letter.forms[currentFormKey],
      // Canvas 2D can't resolve CSS custom properties (var(...)) as strokeStyle,
      // so these mirror --color-kid-madd/--color-kid-consonant from variables.css.
      color: assoc.isMadd ? '#42A5F5' : '#EC407A'
    });
  }

  const formTabs = LETTER_FORM_TABS.map(form => {
    const btn = el('button', {
      className: `kid-form-btn ${form.key === currentFormKey ? 'kid-form-btn--active' : ''}`,
      type: 'button',
      onClick: () => {
        currentFormKey = form.key;
        formRow.querySelectorAll('.kid-form-btn').forEach(b => b.classList.remove('kid-form-btn--active'));
        btn.classList.add('kid-form-btn--active');
        redrawTrace();
      }
    },
      el('div', { className: 'kid-form-btn__letter arabic' }, letter.forms[form.key]),
      el('div', { className: 'kid-form-btn__label' }, form.label)
    );
    return btn;
  });
  const formRow = el('div', { className: 'kid-form-row' }, ...formTabs);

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
      formRow,
      traceSection,
      nav
    )
  );

  render(container, view);
  redrawTrace();

  playArabicSound(assoc.word || letter.letter);

  return () => { if (disposeTrace) disposeTrace(); };
}
