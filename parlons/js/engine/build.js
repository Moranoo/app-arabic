/**
 * Sentence building by dragging words.
 *
 * {
 *   type: 'build', id, kicker?,
 *   answer: ['Yo', 'soy', 'francés'],   // the target order
 *   extras?: ['está'],                  // optional decoy words
 *   lang?, translation, explain, hint?
 * }
 *
 * Drag-and-drop is the requested interaction, but it is an *enhancement*:
 * every token is a real button, so tapping moves it and the whole exercise is
 * completable with the keyboard alone. A drop target that only responds to a
 * mouse would lock out phone and keyboard users entirely.
 */

import { el } from '../ui/renderer.js';
import { speakButton } from '../ui/controls.js';
import { shuffle } from './random.js';
import { normalize } from './text.js';
import { feedbackPanel, retryButton, continueButton } from './feedback.js';
import { t, tc } from '../i18n.js';

export const type = 'build';

const orderCache = new WeakMap();

export function render(question, ctx) {
  const lang = question.lang || ctx.lang;
  const target = question.answer;

  if (!orderCache.has(question)) {
    orderCache.set(
      question,
      shuffle([...target, ...(question.extras || [])]).map((word, i) => ({
        id: `${i}-${word}`,
        word,
      }))
    );
  }
  const bankOrder = orderCache.get(question);

  let placed = [];
  let bank = [...bankOrder];
  let dragged = null;

  const feedbackSlot = el('div');
  const zone = el('div.build-zone', {
    // group, not list: a role=listitem on a <button> would strip its button
    // semantics and stop assistive tech announcing it as activatable.
    role: 'group',
    'aria-label': t('build.yourSentence'),
    ondragover: (event) => {
      if (!dragged) return;
      event.preventDefault();
      zone.dataset.over = 'true';
    },
    ondragleave: () => delete zone.dataset.over,
    ondrop: (event) => {
      event.preventDefault();
      delete zone.dataset.over;
      if (!dragged) return;
      moveToSentence(dragged, insertionIndex(event.clientX, event.clientY));
      dragged = null;
    },
  });
  const bankZone = el('div.chips', { role: 'group', 'aria-label': t('build.wordBank') });
  const checkButton = el(
    'button.btn.btn--primary',
    { type: 'button', disabled: true, onclick: check },
    t('exercise.check')
  );

  /** Where a drop lands, based on the midpoint of each already-placed token. */
  function insertionIndex(x, y) {
    const nodes = [...zone.querySelectorAll('.token')];
    for (let i = 0; i < nodes.length; i++) {
      const box = nodes[i].getBoundingClientRect();
      if (y < box.bottom && x < box.left + box.width / 2) return i;
    }
    return nodes.length;
  }

  function moveToSentence(token, at = placed.length) {
    if (placed.includes(token)) {
      placed = placed.filter((t) => t !== token);
    } else {
      bank = bank.filter((t) => t !== token);
    }
    placed.splice(Math.min(at, placed.length), 0, token);
    draw();
  }

  function moveToBank(token) {
    placed = placed.filter((t) => t !== token);
    // Reinsert at its original shuffled position, so a word put back does not
    // land at the end and make the bank reshuffle itself under the learner.
    const returning = new Set([...bank, token]);
    bank = bankOrder.filter((t) => returning.has(t));
    draw();
  }

  function tokenNode(token, inSentence) {
    return el(
      'button.token',
      {
        type: 'button',
        draggable: 'true',
        lang,
        'aria-label': inSentence
          ? t('build.removeWord', { word: token.word })
          : t('build.addWord', { word: token.word }),
        ondragstart: (event) => {
          dragged = token;
          event.currentTarget.dataset.dragging = 'true';
          event.dataTransfer.effectAllowed = 'move';
          // Firefox refuses to start a drag without payload.
          event.dataTransfer.setData('text/plain', token.word);
        },
        ondragend: (event) => {
          dragged = null;
          delete event.currentTarget.dataset.dragging;
          delete zone.dataset.over;
        },
        onclick: () => (inSentence ? moveToBank(token) : moveToSentence(token)),
      },
      token.word
    );
  }

  function draw() {
    zone.replaceChildren(
      ...(placed.length
        ? placed.map((token) => tokenNode(token, true))
        : [el('span.build-zone__hint', t('build.hint'))])
    );
    bankZone.replaceChildren(...bank.map((token) => tokenNode(token, false)));
    checkButton.disabled = placed.length === 0;
  }

  function check() {
    const given = placed.map((t) => t.word);
    const right =
      given.length === target.length &&
      normalize(given.join(' ')) === normalize(target.join(' '));
    const canRetry = ctx.kid || ctx.attempt < 1;

    if (right) {
      zone.dataset.state = 'correct';
      checkButton.disabled = true;
      zone.querySelectorAll('button').forEach((b) => {
        b.disabled = true;
      });
      feedbackSlot.replaceChildren(
        feedbackPanel({
          correct: true,
          kid: ctx.kid,
          why: el(
            'span',
            question.explain || '',
            ' ',
            speakButton(target.join(' '), lang, { label: t('exercise.listenSentence') })
          ),
          actions: [continueButton(() => ctx.resolve(ctx.attempt === 0), t('exercise.next'))],
        })
      );
      return;
    }

    zone.dataset.state = 'wrong';
    zone.classList.add('anim-shake');
    setTimeout(() => zone.classList.remove('anim-shake'), 400);

    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: false,
        kid: ctx.kid,
        why: canRetry ? diagnose(given, target, question) : reveal(target, lang, question),
        actions: canRetry
          ? [retryButton(() => ctx.retry())]
          : [continueButton(() => ctx.resolve(false), t('exercise.continue'))],
      })
    );
  }

  // Fills the word bank and the empty-state hint before the first paint.
  draw();

  return el(
    'div.stack',
    el(
      'div.prompt',
      { 'data-autofocus': '' },
      el('p.prompt__kicker', tc(question.kicker) || t('build.kicker')),
      el('p.prompt__text', question.translation),
      question.hint && el('p.prompt__sub', question.hint)
    ),
    zone,
    bankZone,
    el('div.row', { style: { justifyContent: 'center' } }, checkButton),
    feedbackSlot
  );
}

/** Says what is wrong without giving the sentence away. */
function diagnose(given, target, question) {
  if (given.length < target.length) {
    return t('build.missingWords', { n: target.length - given.length });
  }
  if (given.length > target.length) {
    return t('build.tooMany');
  }
  const firstWrong = given.findIndex((word, i) => normalize(word) !== normalize(target[i]));
  if (firstWrong === 0) return t('build.firstWord');
  return t('build.orderChanges', { n: firstWrong });
}

function reveal(target, lang, question) {
  return el(
    'span',
    t('build.sentenceIs'),
    el('strong', { lang }, target.join(' ')),
    '. ',
    question.explain || ''
  );
}