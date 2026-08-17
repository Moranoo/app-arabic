/**
 * Category sorting — ser/estar, regular/irregular, masculine/feminine…
 *
 * {
 *   type: 'sort', id, kicker?,
 *   categories: [{ id, label, hint? }],
 *   items: [{ id, text, lang?, cat, why?, gloss? }],
 *   explain
 * }
 *
 * One item at a time rather than a drag-and-drop board: the decision is the
 * exercise, and presenting a single item is what makes a wrong drop
 * explainable on the spot instead of at the end.
 */

import { el } from '../ui/renderer.js';
import { speakButton } from '../ui/controls.js';
import { shuffle } from './random.js';
import { feedbackPanel, retryButton, continueButton } from './feedback.js';
import { t, tc } from '../i18n.js';

export const type = 'sort';

const orderCache = new WeakMap();

export function render(question, ctx) {
  const lang = question.lang || ctx.lang;
  if (!orderCache.has(question)) orderCache.set(question, shuffle(question.items));
  const items = orderCache.get(question);

  const feedbackSlot = el('div');
  const itemSlot = el('div.prompt', { 'data-autofocus': '' });
  const catsSlot = el('div.sort-cats', { role: 'group', 'aria-label': t('exercise.categoriesLabel') });
  const tally = el('div.sort-tally', { 'aria-hidden': 'true' });

  let index = 0;
  let flawless = true;
  // Per-item retry: the engine-level `attempt` counts the whole question, but
  // the learner deserves a second go at each individual item.
  let itemAttempt = 0;

  function drawTally() {
    tally.replaceChildren(
      ...items.map((_, i) =>
        el('span.sort-tally__dot', { dataset: { done: String(i < index) } })
      )
    );
  }

  function draw() {
    const item = items[index];
    drawTally();
    feedbackSlot.replaceChildren();

    itemSlot.replaceChildren(
      el('p.prompt__kicker', tc(question.kicker) || t('sort.kicker')),
      el('p.sort-item', { lang: item.lang || lang }, item.text),
      item.gloss && el('p.prompt__sub', tc(item.gloss)),
      speakButton(item.text, item.lang || lang, { label: t('exercise.listen') })
    );

    catsSlot.replaceChildren(
      ...question.categories.map((category) =>
        el(
          'button.sort-cat',
          { type: 'button', onclick: () => choose(category) },
          el('span', tc(category.label)),
          category.hint && el('span.sort-cat__hint', tc(category.hint))
        )
      )
    );
  }

  function choose(category) {
    const item = items[index];
    catsSlot.querySelectorAll('button').forEach((b) => {
      b.disabled = true;
    });

    if (category.id === item.cat) {
      index += 1;
      itemAttempt = 0;
      drawTally();
      if (index >= items.length) {
        finish();
        return;
      }
      // No celebration panel per item: the flow is the reward, and stopping
      // after each of eight items would make the exercise crawl.
      draw();
      return;
    }

    flawless = false;
    const canRetry = ctx.kid || itemAttempt < 1;
    itemAttempt += 1;

    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: false,
        kid: ctx.kid,
        why:
          item.why ||
          el(
            'span',
            el('strong', { lang: item.lang || lang }, item.text),
            t('sort.notIn', { category: category.label })
          ),
        actions: [
          canRetry
            ? retryButton(() => draw())
            : continueButton(() => {
                index += 1;
                itemAttempt = 0;
                if (index >= items.length) finish();
                else draw();
              }, t('exercise.next')),
        ],
      })
    );
  }

  function finish() {
    itemSlot.replaceChildren();
    catsSlot.replaceChildren();
    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: true,
        kid: ctx.kid,
        why: question.explain,
        actions: [continueButton(() => ctx.resolve(flawless), t('exercise.next'))],
      })
    );
  }

  draw();
  return el('div.stack', itemSlot, tally, catsSlot, feedbackSlot);
}