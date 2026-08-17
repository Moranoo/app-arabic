/**
 * Flashcards, self-assessed.
 *
 * {
 *   type: 'flashcard', id,
 *   front: {text, lang?}, back: {text, lang?},
 *   hint?, note?, audio?: {text, lang}
 * }
 *
 * There is no wrong answer to trap here: the learner declares whether they
 * knew it. The declaration still feeds the score, because self-assessment is
 * the whole point of the format.
 */

import { el } from '../ui/renderer.js';
import { speakButton, slowButton } from '../ui/controls.js';
import { art } from '../ui/art.js';
import { speak } from '../audio/speech.js';
import { t, tc, gloss } from '../i18n.js';

export const type = 'flashcard';

export function render(question, ctx) {
  const audio = question.audio || (question.back?.lang ? question.back : null);
  const actions = el('div.row', { style: { justifyContent: 'center' } });

  const card = el(
    'div.flashcard',
    { dataset: { flipped: 'false' } },
    el(
      'div.flashcard__inner',
      el(
        'div.flashcard__face',
        art(question.front.art),
        el('p.flashcard__word', { lang: question.front.lang || undefined }, gloss(question.front)),
        tc(question.hint) && el('p.flashcard__hint', tc(question.hint))
      ),
      el(
        'div.flashcard__face.flashcard__face--back',
        { 'aria-hidden': 'true' },
        art(question.back.art),
        el('p.flashcard__word', { lang: question.back.lang || undefined }, gloss(question.back)),
        question.note && el('p.flashcard__hint', tc(question.note))
      )
    )
  );

  function flip() {
    card.dataset.flipped = 'true';
    // The hidden face becomes the visible one; keep the a11y tree honest.
    card.querySelector('.flashcard__face').setAttribute('aria-hidden', 'true');
    card.querySelector('.flashcard__face--back').removeAttribute('aria-hidden');
    // Flipping is a deliberate user gesture, so autoplay policies allow this
    // and hearing the word at the moment it is revealed is the point.
    if (audio) speak(audio.text, audio.lang || ctx.lang);
    actions.replaceChildren(...answerButtons());
    actions.firstChild?.focus?.();
  }

  function answerButtons() {
    if (ctx.kid) {
      return [
        el(
          'button.btn.btn--primary.btn--lg',
          { type: 'button', onclick: () => ctx.resolve(true) },
          `${t('exercise.next')} →`
        ),
      ];
    }
    return [
      el(
        'button.btn.btn--ghost',
        { type: 'button', onclick: () => ctx.resolve(false) },
        t('exercise.review')
      ),
      el(
        'button.btn.btn--primary',
        { type: 'button', onclick: () => ctx.resolve(true) },
        t('exercise.knew')
      ),
    ];
  }

  actions.replaceChildren(
    el(
      'button.btn.btn--primary.btn--lg',
      { type: 'button', onclick: flip },
      t('exercise.flip')
    )
  );

  return el(
    'div.stack',
    { 'data-autofocus': '' },
    el(
      'p.prompt__kicker',
      { style: { textAlign: 'center' } },
      ctx.kid ? t('exercise.kidFlipHint') : t('exercise.flipHint')
    ),
    card,
    audio &&
      el(
        'div.row',
        { style: { justifyContent: 'center' } },
        speakButton(audio.text, audio.lang || ctx.lang),
        slowButton(audio.text, audio.lang || ctx.lang)
      ),
    actions
  );
}