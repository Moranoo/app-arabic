import { el, render, createTopBar } from '../ui/renderer.js';
import { transliterate } from '../data/transliteration.js';
import { NAME_DICTIONARY, normalizeNameKey } from '../data/kids-name-dictionary.js';
import { playArabicSound } from '../engine/audio-player.js';
import { renderProfileSwitchButton } from './kids-shared.js';

// Real names (many drawn from the 99 Names of Allah — Hakim, Karim, Aziz...)
// get their real, correctly-vocalized spelling from the dictionary instead
// of the generic phonetic engine's best guess, which has no notion of
// short vs. long vowels and can badly mispronounce them.
function wordToArabic(word) {
  return NAME_DICTIONARY[normalizeNameKey(word)] || transliterate(word);
}

/**
 * Type a French name/word, see (and hear) an approximate Arabic spelling.
 * Rule-based phonetic transliteration (js/data/transliteration.js) — a fun
 * approximation, not a certified transliteration standard.
 */
export function renderKidsNameGame(container, router) {
  const topBar = createTopBar('📝 Mon prénom en arabe', () => router.navigate('/kids'));
  topBar.appendChild(renderProfileSwitchButton());

  const resultWord = el('div', { className: 'kid-name-result__word arabic' }, '');
  const soundBtn = el('button', {
    className: 'kid-sound-btn',
    type: 'button',
    'aria-label': 'Écouter',
    style: { display: 'none' },
    onClick: () => playArabicSound(resultWord.textContent)
  }, '🔊');

  const resultCard = el('div', { className: 'kid-name-result' }, resultWord, soundBtn);

  function update(value) {
    const words = value.trim().split(/\s+/).filter(Boolean);
    const arabic = words.map(wordToArabic).join(' ');
    resultWord.textContent = arabic;
    soundBtn.style.display = arabic ? 'flex' : 'none';
  }

  const input = el('input', {
    type: 'text',
    className: 'kid-name-input',
    placeholder: 'Écris ton prénom...',
    maxLength: 30,
    onInput: (e) => update(e.target.value)
  });

  const view = el('div', { className: 'kids-home' },
    topBar,
    el('div', { className: 'kids-letter-view' },
      el('p', { style: { color: 'var(--color-text-light)', textAlign: 'center' } },
        'Écris un prénom ou un mot en français, il s\'écrit tout seul en arabe !'
      ),
      input,
      resultCard,
      el('p', { className: 'kid-name-disclaimer' },
        '(Une écriture approximative, pour s\'amuser — pas toujours parfaite !)'
      )
    )
  );

  render(container, view);
  input.focus();
}
