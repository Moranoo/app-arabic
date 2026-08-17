/**
 * Listening comprehension: hear it, then either choose or type.
 *
 * {
 *   type: 'listen', id, mode: 'choose' | 'write',
 *   audio: {text, lang?}, kicker?, explain?,
 *   options?: [{text, lang?, correct?, why?}],   // mode 'choose'
 *   answer?, alternatives?                       // mode 'write'
 * }
 *
 * The written form grades accents separately: in Spanish `esta` and `está`
 * are different words, so "letters right, accent wrong" deserves its own
 * message rather than a flat rejection.
 */

import { el } from '../ui/renderer.js';
import { art } from '../ui/art.js';
import { speakButton, slowButton } from '../ui/controls.js';
import { speak, hasVoice } from '../audio/speech.js';
import { shuffle } from './random.js';
import { gradeText } from './text.js';
import { feedbackPanel, retryButton, continueButton } from './feedback.js';
import { t, tc, gloss } from '../i18n.js';

export const type = 'listen';

const orderCache = new WeakMap();

export function render(question, ctx) {
  const lang = question.audio?.lang || ctx.lang;
  const text = question.audio?.text || '';
  const feedbackSlot = el('div');

  const player = el(
    'div.prompt',
    { 'data-autofocus': '' },
    el('p.prompt__kicker', tc(question.kicker) || t('listen.kicker')),
    hasVoice(lang)
      ? el(
          'div.row',
          { style: { justifyContent: 'center' } },
          speakButton(text, lang, { label: t('exercise.listen'), hero: true }),
          slowButton(text, lang)
        )
      : // Silent fallback: without a voice the exercise still works, read.
        el('p.prompt__text', { lang }, text)
  );

  // Autoplay is not attempted: browsers block it before any user gesture and
  // a blocked play looks like a broken button.

  if (question.mode === 'write') return writeMode();
  return chooseMode();

  function chooseMode() {
    if (!orderCache.has(question)) orderCache.set(question, shuffle(question.options));
    const options = orderCache.get(question);
    const buttons = [];
    let locked = false;

    function choose(option, button) {
      if (locked) return;
      locked = true;
      const canRetry = ctx.kid || ctx.attempt < 1;
      buttons.forEach((b) => {
        b.disabled = true;
        if (b._option.correct && (option.correct || !canRetry)) {
          b.dataset.state = 'correct';
        } else if (b._option === option && !option.correct) {
          b.dataset.state = 'wrong';
          b.classList.add('anim-shake');
        } else {
          b.dataset.state = 'muted';
        }
      });

      if (option.correct) {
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
      feedbackSlot.replaceChildren(
        feedbackPanel({
          correct: false,
          kid: ctx.kid,
          why: option.why || question.explain,
          actions: canRetry
            ? [
                retryButton(() => {
                  speak(text, lang, { slow: true });
                  ctx.retry();
                }, t('exercise.replayRetry')),
              ]
            : [continueButton(() => ctx.resolve(false), t('exercise.continue'))],
        })
      );
    }

    const list = el(
      'div.options',
      { role: 'group', 'aria-label': t('exercise.answersLabel') },
      options.map((option, i) => {
        const button = el(
          'button.option',
          { type: 'button', onclick: () => choose(option, button) },
          el('span.option__key', { 'aria-hidden': 'true' }, String(i + 1)),
          art(option.art),
          el('span', { lang: option.lang || undefined }, gloss(option))
        );
        button._option = option;
        buttons.push(button);
        return button;
      })
    );

    return el('div.stack', player, list, feedbackSlot);
  }

  function writeMode() {
    const expected = question.answer;
    const input = el('input.answer-field', {
      type: 'text',
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false',
      lang,
      'aria-label': t('listen.writeLabel'),
      placeholder: '…',
    });

    function check() {
      const verdict = gradeText(input.value, expected, question.alternatives || []);
      if (verdict === 'exact' || verdict === 'loose') {
        input.dataset.state = 'correct';
        input.disabled = true;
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

      const canRetry = ctx.kid || ctx.attempt < 1;
      input.dataset.state = 'wrong';
      input.classList.add('anim-shake');
      const why =
        verdict === 'accent'
          ? el(
              'span',
              t('listen.accentOnly'),
              el('strong', { lang }, expected),
              '.'
            )
          : el(
              'span',
              canRetry
                ? t('listen.notHeard')
                : el('span', 'On entend : ', el('strong', { lang }, expected), '.'),
              question.explain ? el('span', ' ', question.explain) : null
            );

      feedbackSlot.replaceChildren(
        feedbackPanel({
          correct: false,
          kid: ctx.kid,
          why,
          actions: canRetry
            ? [
                retryButton(() => {
                  speak(text, lang, { slow: true });
                  ctx.retry();
                }, t('exercise.replayRetry')),
              ]
            : [continueButton(() => ctx.resolve(false), t('exercise.continue'))],
        })
      );
    }

    const form = el(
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
    );

    return el('div.stack', player, form, feedbackSlot);
  }
}