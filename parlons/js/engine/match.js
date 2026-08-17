/**
 * Pair matching: two shuffled columns, tap one on each side.
 *
 * {
 *   type: 'match', id, kicker?,
 *   pairs: [{ a: {text, lang?, art?}, b: {text, lang?, art?}, why? }],
 *   explain
 * }
 *
 * `art` is an optional visual (emoji or a node factory) so the same engine
 * covers word ↔ translation and word ↔ image without knowing which it is.
 */

import { el } from '../ui/renderer.js';
import { art } from '../ui/art.js';
import { shuffle } from './random.js';
import { speak } from '../audio/speech.js';
import { feedbackPanel, continueButton } from './feedback.js';
import { t, tc, gloss } from '../i18n.js';

export const type = 'match';

const layoutCache = new WeakMap();

function layout(question) {
  if (!layoutCache.has(question)) {
    layoutCache.set(question, {
      left: shuffle(question.pairs.map((pair, i) => ({ ...pair.a, index: i }))),
      right: shuffle(question.pairs.map((pair, i) => ({ ...pair.b, index: i }))),
    });
  }
  return layoutCache.get(question);
}

export function render(question, ctx) {
  const { left, right } = layout(question);
  const feedbackSlot = el('div');
  const tiles = { left: [], right: [] };

  let selected = null;
  let matched = 0;
  let flawless = true;

  function tileFor(item, columnName) {
    const button = el(
      'button.match__tile',
      {
        type: 'button',
        'aria-pressed': 'false',
        onclick: () => choose(item, button, columnName),
      },
      art(item.art),
      el('span', { lang: item.lang || undefined }, gloss(item))
    );
    button._item = item;
    tiles[columnName].push(button);
    return button;
  }

  function clearSelection() {
    [...tiles.left, ...tiles.right].forEach((tile) => {
      if (tile.dataset.state !== 'done') {
        tile.setAttribute('aria-pressed', 'false');
        delete tile.dataset.state;
      }
    });
    selected = null;
  }

  function choose(item, button, columnName) {
    if (button.dataset.state === 'done') return;

    // Same column twice: treat it as changing your mind, not as an error.
    if (!selected || selected.columnName === columnName) {
      clearSelection();
      selected = { item, button, columnName };
      button.setAttribute('aria-pressed', 'true');
      if (item.lang) speak(item.text, item.lang);
      return;
    }

    const pair = question.pairs[item.index];
    if (selected.item.index === item.index) {
      [selected.button, button].forEach((tile) => {
        tile.dataset.state = 'done';
        tile.disabled = true;
        tile.setAttribute('aria-pressed', 'false');
      });
      selected = null;
      matched += 1;
      if (matched === question.pairs.length) succeed();
      return;
    }

    flawless = false;
    button.dataset.state = 'miss';
    selected.button.dataset.state = 'miss';
    button.classList.add('anim-shake');
    const missed = selected.button;

    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: false,
        kid: ctx.kid,
        why:
          pair.why ||
          el(
            'span',
            t('match.notTogether'),
            el('strong', { lang: item.lang || undefined }, item.text),
            t('match.translatesOtherwise')
          ),
      })
    );

    setTimeout(() => {
      if (!button.isConnected) return;
      delete button.dataset.state;
      delete missed.dataset.state;
      button.classList.remove('anim-shake');
      clearSelection();
      feedbackSlot.replaceChildren();
    }, 1200);
  }

  function succeed() {
    feedbackSlot.replaceChildren(
      feedbackPanel({
        correct: true,
        kid: ctx.kid,
        why: question.explain,
        actions: [continueButton(() => ctx.resolve(flawless), t('exercise.next'))],
      })
    );
  }

  return el(
    'div.stack',
    el(
      'div.prompt',
      { 'data-autofocus': '' },
      el('p.prompt__kicker', tc(question.kicker) || t('match.pairUp')),
      el('p.prompt__sub', t('match.hint'))
    ),
    el(
      'div.match',
      el(
        'div.match__col',
        { role: 'group', 'aria-label': 'Colonne de gauche' },
        left.map((item) => tileFor(item, 'left'))
      ),
      el(
        'div.match__col',
        { role: 'group', 'aria-label': 'Colonne de droite' },
        right.map((item) => tileFor(item, 'right'))
      )
    ),
    feedbackSlot
  );
}