/**
 * Multiple choice.
 *
 * Question shape (produced by data files, never by this module):
 * {
 *   type: 'qcm', id, kicker?, prompt: {text, lang?}, sub?, audio?: {text, lang},
 *   options: [{ text, lang?, correct?, why? }],
 *   explain: 'why the right answer is right',
 * }
 * `why` on a wrong option is what turns a correction into a lesson, so the
 * engine surfaces it in preference to the generic explanation.
 */

import { el } from '../ui/renderer.js';
import { art } from '../ui/art.js';
import { speakButton } from '../ui/controls.js';
import { shuffle } from './random.js';
import { feedbackPanel, retryButton, continueButton } from './feedback.js';
import { t, tc, gloss } from '../i18n.js';

const orderCache = new WeakMap();

/** Options keep their position across retries: moving them punishes rereading. */
function orderedOptions(question) {
  if (!orderCache.has(question)) orderCache.set(question, shuffle(question.options));
  return orderCache.get(question);
}

export const type = 'qcm';

export function render(question, ctx) {
  const options = orderedOptions(question);
  const buttons = [];
  const feedbackSlot = el('div');
  let locked = false;

  /**
   * @param {object} chosen
   * @param {boolean} reveal  Whether to unveil the right answer. Kept false
   *   while a retry is still on offer — otherwise "réessayer" is pointless.
   */
  function lock(chosen, reveal) {
    locked = true;
    buttons.forEach((button) => {
      button.disabled = true;
      const option = button._option;
      if (option.correct && reveal) {
        button.dataset.state = 'correct';
        button.querySelector('.option__mark').textContent = '✓';
      } else if (option === chosen) {
        button.dataset.state = 'wrong';
        button.querySelector('.option__mark').textContent = '✕';
        button.classList.add('anim-shake');
      } else {
        button.dataset.state = 'muted';
      }
    });
  }

  function choose(option, button) {
    if (locked) return;
    if (option.correct) {
      lock(option, true);
      button.classList.add('anim-ok');
      feedbackSlot.replaceChildren(
        feedbackPanel({
          correct: true,
          kid: ctx.kid,
          why: question.explain,
          actions: [continueButton(() => ctx.resolve(ctx.attempt === 0), t('exercise.next'))],
        })
      );
      return;
    }

    // Wrong. Retry is offered first; the answer is only revealed on the
    // second miss, or never in kid mode where nothing is scored.
    const canRetry = ctx.kid || ctx.attempt < 1;
    lock(option, !canRetry);
    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: false,
        kid: ctx.kid,
        why: option.why || question.explain,
        actions: canRetry
          ? [retryButton(() => ctx.retry())]
          : [continueButton(() => ctx.resolve(false), t('exercise.continue'))],
      })
    );
  }

  const list = el(
    'div.options',
    {
      class: options.length <= 4 && options.every((o) => o.text.length < 18) ? 'options--two' : '',
      role: 'group',
      'aria-label': tc(question.kicker) || t('exercise.chooseLabel'),
    },
    options.map((option, i) => {
      const button = el(
        'button.option',
        {
          type: 'button',
          onclick: () => choose(option, button),
        },
        el('span.option__key', { 'aria-hidden': 'true' }, String(i + 1)),
        art(option.art),
        el('span', { lang: option.lang || undefined }, gloss(option)),
        el('span.option__mark', { 'aria-hidden': 'true' })
      );
      button._option = option;
      buttons.push(button);
      return button;
    })
  );

  // Number keys as a shortcut; the buttons remain the accessible primitive.
  const root = el(
    'div.stack',
    {
      onkeydown: (event) => {
        const index = Number(event.key) - 1;
        if (!Number.isInteger(index) || index < 0 || index >= buttons.length) return;
        if (buttons[index].disabled) return;
        event.preventDefault();
        buttons[index].click();
      },
    },
    el(
      'div.prompt',
      { 'data-autofocus': '' },
      question.kicker && el('p.prompt__kicker', tc(question.kicker)),
      question.audio &&
        speakButton(question.audio.text, question.audio.lang || ctx.lang, {
          label: t('exercise.listen'),
          hero: true,
        }),
      question.prompt &&
        el(
          'p.prompt__text',
          { lang: question.prompt.lang || undefined },
          question.prompt.text
        ),
      question.sub && el('p.prompt__sub', question.sub)
    ),
    list,
    feedbackSlot
  );

  return root;
}