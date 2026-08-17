/**
 * Fill in the blank.
 *
 * {
 *   type: 'gap', id, kicker?,
 *   before, after,            // the sentence, split around the hole
 *   answer, alternatives?,    // accepted strings
 *   lang?, hint?, translation?, explain,
 *   options?: [{text, why?}]  // present → tap to choose; absent → type it
 * }
 *
 * Typed answers are graded through `gradeText`, which separates "wrong word"
 * from "right word, wrong written accent" — in Spanish those are two very
 * different mistakes and deserve two different messages.
 */

import { el } from '../ui/renderer.js';
import { speakButton } from '../ui/controls.js';
import { shuffle } from './random.js';
import { gradeText } from './text.js';
import { feedbackPanel, retryButton, continueButton } from './feedback.js';
import { t, tc } from '../i18n.js';

export const type = 'gap';

const orderCache = new WeakMap();

export function render(question, ctx) {
  const lang = question.lang || ctx.lang;
  const feedbackSlot = el('div');
  // role=img + aria-label so the hole is announced as "mot manquant" rather
  // than as a literal question mark in the middle of the sentence.
  const slot = el('span.gap-slot', { role: 'img', 'aria-label': 'mot manquant' }, '?');

  const sentence = el(
    'p.gap-sentence',
    { lang },
    question.before,
    slot,
    question.after
  );

  const head = el(
    'div.prompt',
    { 'data-autofocus': '' },
    el('p.prompt__kicker', tc(question.kicker) || t('gap.kicker')),
    sentence,
    question.translation && el('p.prompt__sub', question.translation)
  );

  function succeed(fill) {
    slot.dataset.filled = 'true';
    slot.textContent = fill;
    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: true,
        kid: ctx.kid,
        why: el(
          'span',
          question.explain || '',
          ' ',
          speakButton(`${question.before}${fill}${question.after}`, lang, {
            label: t('exercise.listenSentence'),
          })
        ),
        actions: [continueButton(() => ctx.resolve(ctx.attempt === 0), t('exercise.next'))],
      })
    );
  }

  function miss(why, canRetry) {
    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: false,
        kid: ctx.kid,
        why,
        actions: canRetry
          ? [retryButton(() => ctx.retry())]
          : [continueButton(() => ctx.resolve(false), t('exercise.continue'))],
      })
    );
  }

  /* ---------------------------------------------------------- choose mode */
  if (question.options?.length) {
    if (!orderCache.has(question)) orderCache.set(question, shuffle(question.options));
    const options = orderCache.get(question);
    const buttons = [];
    let locked = false;

    const isRight = (option) =>
      gradeText(option.text, question.answer, question.alternatives || []) === 'exact';

    function choose(option, button) {
      if (locked) return;
      locked = true;
      const canRetry = ctx.kid || ctx.attempt < 1;
      buttons.forEach((b) => {
        b.disabled = true;
      });

      if (isRight(option)) {
        button.dataset.state = 'correct';
        succeed(option.text);
        return;
      }

      button.dataset.state = 'wrong';
      button.classList.add('anim-shake');
      if (!canRetry) {
        buttons.find((b) => isRight(b._option))?.setAttribute('data-state', 'correct');
        slot.dataset.filled = 'true';
        slot.textContent = question.answer;
      }
      miss(
        option.why ||
          el(
            'span',
            el('strong', { lang }, option.text),
            ' ne va pas ici. ',
            canRetry ? t('gap.rereadRetry') : question.explain || ''
          ),
        canRetry
      );
    }

    return el(
      'div.stack',
      head,
      el(
        'div.chips',
        { role: 'group', 'aria-label': t('exercise.optionsLabel') },
        options.map((option) => {
          const button = el(
            'button.chip',
            { type: 'button', lang, onclick: () => choose(option, button) },
            option.text
          );
          button._option = option;
          buttons.push(button);
          return button;
        })
      ),
      question.hint && el('p.note', question.hint),
      feedbackSlot
    );
  }

  /* ------------------------------------------------------------ type mode */
  const input = el('input.answer-field', {
    type: 'text',
    autocomplete: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    lang,
    'aria-label': 'Mot manquant',
    placeholder: '…',
    oninput: () => {
      slot.dataset.filled = input.value ? 'true' : 'false';
      slot.textContent = input.value || '?';
    },
  });

  function check() {
    const verdict = gradeText(input.value, question.answer, question.alternatives || []);
    const canRetry = ctx.kid || ctx.attempt < 1;

    if (verdict === 'exact' || verdict === 'loose') {
      input.disabled = true;
      input.dataset.state = 'correct';
      succeed(question.answer);
      return;
    }

    input.dataset.state = 'wrong';
    input.classList.add('anim-shake');
    if (!canRetry) {
      slot.dataset.filled = 'true';
      slot.textContent = question.answer;
    }

    miss(
      verdict === 'accent'
        ? el(
            'span',
            t('gap.accentOnly'),
            el('strong', { lang }, question.answer),
            '.'
          )
        : el(
            'span',
            canRetry
              ? question.hint || t('gap.notExpected')
              : el('span', t('exercise.answerIs'), el('strong', { lang }, question.answer), '. '),
            canRetry ? '' : question.explain || ''
          ),
      canRetry
    );
  }

  return el(
    'div.stack',
    head,
    el(
      'form.stack',
      {
        onsubmit: (event) => {
          event.preventDefault();
          if (input.disabled || !input.value.trim()) return;
          check();
        },
      },
      input,
      el(
        'div.row',
        { style: { justifyContent: 'center' } },
        el('button.btn.btn--primary', { type: 'submit' }, t('exercise.check'))
      )
    ),
    feedbackSlot
  );
}