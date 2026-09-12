import { el, render, createTopBar } from '../ui/renderer.js';
import { PARTICLES, PRONOUNS, QURANIC_WORDS, ROOT_FAMILIES } from '../data/vocabulary.js';
import { playArabicSound } from '../engine/audio-player.js';

export function renderDictionaryPage(container, router) {
  const topBar = createTopBar('Dictionnaire', () => { window.location.hash = '#/'; });

  // Collect all distinct words across every vocabulary source
  const dictWordsMap = new Map();
  const addWord = (w, cat) => {
    if (!dictWordsMap.has(w.arabic)) {
      dictWordsMap.set(w.arabic, { ...w, category: cat });
    }
  };
  PARTICLES.forEach(w => addWord(w, 'Mots-outils'));
  PRONOUNS.forEach(w => addWord(w, 'Pronoms'));
  QURANIC_WORDS.forEach(w => addWord(w, 'Coran'));
  ROOT_FAMILIES.forEach(f => {
    f.words.forEach(w => addWord(w, 'Racines'));
  });

  const allWords = Array.from(dictWordsMap.values()).sort((a, b) => a.arabic.localeCompare(b.arabic, 'ar'));

  const resultsContainer = el('div', {
    style: {
      display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)',
      justifyContent: 'center'
    }
  });

  const countLabel = el('p', {
    style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' }
  });

  const renderDict = (filterStr = '') => {
    resultsContainer.innerHTML = '';
    const filtered = allWords.filter(w =>
      w.arabic.toLowerCase().includes(filterStr) ||
      w.meaning.toLowerCase().includes(filterStr) ||
      (w.phonetic && w.phonetic.toLowerCase().includes(filterStr))
    );

    countLabel.textContent = `${filtered.length} mot${filtered.length > 1 ? 's' : ''}`;

    filtered.forEach(w => {
      const card = el('button', {
        className: 'card',
        type: 'button',
        'aria-label': `Écouter "${w.arabic}"`,
        style: {
          padding: 'var(--space-sm)',
          textAlign: 'center',
          cursor: 'pointer',
          minWidth: '80px',
          border: '1px solid var(--color-border)'
        },
        onClick: () => playArabicSound(w.arabic)
      },
        el('div', { className: 'arabic', style: { fontSize: 'var(--font-size-lg)', lineHeight: '1.8' } }, w.arabic),
        el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-text-light)' } }, w.meaning),
        el('div', { style: { fontSize: 'var(--font-size-xs)', color: 'var(--color-primary)', marginTop: '2px' } }, w.category)
      );
      resultsContainer.appendChild(card);
    });
  };

  renderDict('');

  const searchInput = el('input', {
    type: 'text',
    placeholder: 'Rechercher un mot (arabe, phonétique ou français)...',
    style: {
      width: '100%',
      padding: 'var(--space-sm)',
      marginBottom: 'var(--space-sm)',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--color-border)',
      fontSize: 'var(--font-size-md)'
    },
    onInput: (e) => renderDict(e.target.value.toLowerCase())
  });

  const view = el('div', {},
    topBar,
    el('div', { className: 'content' },
      el('div', { className: 'section' },
        el('p', { style: { color: 'var(--color-text-light)', textAlign: 'center', marginBottom: 'var(--space-md)' } },
          `Tous les mots enseignés dans l'app (${allWords.length} au total), réunis et cherchables.`
        ),
        searchInput,
        countLabel,
        resultsContainer
      )
    )
  );

  render(container, view);
}
