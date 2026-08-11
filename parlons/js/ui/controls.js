/** Shared controls used by both lessons and exercise engines. */

import { el } from './renderer.js';
import { speak, hasVoice } from '../audio/speech.js';
import { t } from '../i18n.js';

/**
 * "Écouter" button. Renders nothing at all when no voice is installed for the
 * language: a dead control is worse than an absent one, and the fallback is
 * silent by design.
 *
 * @param {string} text  What to pronounce, in the target language.
 * @param {string} langId  'es' | 'en'
 */
export function speakButton(text, langId, { label = null, hero = false, slow = false } = {}) {
  // Resolved here rather than in the parameter default so a locale switch is
  // picked up: default expressions evaluate at call time, but callers that
  // pass an explicit '' (icon-only buttons) must still get no label.
  if (label === null) label = t('exercise.listen');
  if (!hasVoice(langId)) return null;

  const icon = el('span.speak-btn__icon', { 'aria-hidden': 'true' }, '🔊');
  const button = el(
    'button.speak-btn',
    {
      type: 'button',
      class: hero ? 'speak-btn--hero' : '',
      'aria-label': `${label} : ${text}`,
      onclick: () => {
        button.dataset.speaking = 'true';
        speak(text, langId, { slow, onEnd: () => delete button.dataset.speaking });
      },
    },
    icon,
    label && el('span', label)
  );
  return button;
}

/** Small "ralenti" companion to the main listen button. */
export function slowButton(text, langId) {
  if (!hasVoice(langId)) return null;
  return el(
    'button.icon-btn',
    {
      type: 'button',
      'aria-label': `${t('exercise.listenSlow')} : ${text}`,
      title: t('exercise.listenSlow'),
      onclick: () => speak(text, langId, { slow: true }),
    },
    el('span', { 'aria-hidden': 'true' }, '🐢')
  );
}

/** Word in the target language, its French gloss, and an audio control. */
export function exampleRow(target, gloss, langId, { note } = {}) {
  return el(
    'div.example',
    el('span.example__target', { lang: langId }, target),
    gloss && el('span.example__gloss', gloss),
    note && el('span.badge', note),
    el('span.example__audio', speakButton(target, langId, { label: '' }))
  );
}

export function pageHeading(title, { kicker, lede } = {}) {
  return el(
    'div.stack',
    { style: { '--flow': 'var(--space-2)' } },
    kicker && el('p.badge.badge--level', kicker),
    el('h1.page-title', title),
    lede && el('p.page-lede', lede)
  );
}

export function progressBar(ratio, { label, ok = false } = {}) {
  return el(
    'div.bar',
    {
      class: ok ? 'bar--ok' : '',
      role: 'progressbar',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': String(Math.round(ratio * 100)),
      'aria-label': label || t('home.progress'),
    },
    el('div.bar__fill', { style: { width: `${Math.round(ratio * 100)}%` } })
  );
}

export function backLink(href, label = null) {
  if (label === null) label = t('nav.back');
  return el(
    'a.btn.btn--quiet',
    { href: `#${href}` },
    // .back-arrow est retournée en RTL : « retour » pointe alors vers la droite.
    el('span.back-arrow', { 'aria-hidden': 'true' }, '←'),
    el('span', label)
  );
}
