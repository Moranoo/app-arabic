/**
 * The one place answer feedback is built.
 *
 * Two rules are enforced here rather than left to each engine:
 *  - a wrong answer always offers "Réessayer" first, because being pushed to
 *    the next question is how a learner stops noticing their own mistake;
 *  - a wrong answer always carries a *reason*. Engines must pass `why`; the
 *    data files are what supply it.
 */

import { el } from '../ui/renderer.js';
import { t } from '../i18n.js';

/** Read from the string table each time: the locale can change at runtime. */
const praiseList = (kid) => t(kid ? 'exercise.kidPraise' : 'exercise.praise').split('|');

export function praise(kid = false) {
  const list = praiseList(kid);
  return list[Math.floor(Math.random() * list.length)];
}

/**
 * @param {object} opts
 * @param {boolean} opts.correct
 * @param {string} [opts.title]
 * @param {Node|string} [opts.why]  Why this answer is right or wrong.
 * @param {Node[]} [opts.actions]
 * @param {boolean} [opts.kid]
 */
export function feedbackPanel({ correct, title, why, actions = [], kid = false }) {
  return el(
    'div.feedback',
    {
      class: correct ? 'feedback--ok' : 'feedback--bad',
      // assertive: the learner has just acted and is waiting for this verdict.
      role: 'alert',
      'aria-live': 'assertive',
    },
    el(
      'p.feedback__title',
      el('span', { 'aria-hidden': 'true' }, correct ? '✓' : '✕'),
      el(
        'span',
        title ||
          (correct ? praise(kid) : kid ? t('exercise.kidTryAgain') : t('exercise.wrong')))
    ),
    why && el('div.feedback__why', why),
    actions.length && el('div.feedback__actions', actions)
  );
}

export function retryButton(onClick, label = t('exercise.retry')) {
  return el(
    'button.btn.btn--primary',
    { type: 'button', onclick: onClick },
    el('span', { 'aria-hidden': 'true' }, '↺'),
    el('span', label)
  );
}

export function continueButton(onClick, label = t('exercise.continue')) {
  return el(
    'button.btn.btn--ghost',
    { type: 'button', onclick: onClick },
    el('span', label),
    el('span', { 'aria-hidden': 'true' }, '→')
  );
}

export function revealButton(onClick, label = t('exercise.reveal')) {
  return el('button.btn.btn--quiet', { type: 'button', onclick: onClick }, label);
}
