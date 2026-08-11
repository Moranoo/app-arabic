/**
 * Renders a lesson from data. Blocks are declarative so a data file can lay
 * out a lesson without importing anything from `ui/`, and so every lesson in
 * both languages reads the same way.
 *
 * Block kinds: text | rules | examples | table | note
 */

import { el } from './renderer.js';
import { inline, plain } from './inline.js';
import { speakButton } from './controls.js';

export function lessonView(lesson, { lang }) {
  return el(
    'article.lesson',
    lesson.intro && el('p.page-lede', lesson.intro),
    lesson.blocks.map((block) => renderBlock(block, lang))
  );
}

function renderBlock(block, lang) {
  switch (block.kind) {
    case 'text':
      return el(
        'section.lesson__block',
        block.title && el('h3', block.title),
        block.body.map((paragraph) => el('p', paragraph))
      );

    case 'rules':
      return el(
        'section.lesson__block',
        block.title && el('h3', block.title),
        block.intro && el('p', block.intro),
        el(
          'div.lesson__list',
          block.rows.map((row) => ruleRow(row, lang))
        ),
        block.note && el('p.note', block.note)
      );

    case 'examples':
      return el(
        'section.lesson__block',
        block.title && el('h3', block.title),
        block.intro && el('p', block.intro),
        el(
          'div.lesson__list',
          block.items.map((item) =>
            el(
              'div.example',
              el('span.example__target', { lang }, inline(item.target)),
              item.gloss && el('span.example__gloss', item.gloss),
              item.note && el('span.badge', item.note),
              el(
                'span.example__audio',
                speakButton(plain(item.target), lang, { label: '' })
              )
            )
          )
        )
      );

    case 'table':
      return el(
        'section.lesson__block',
        block.title && el('h3', block.title),
        block.intro && el('p', block.intro),
        el(
          'div.table-scroll',
          el(
            'table.rule-table',
            el('thead', el('tr', block.head.map((head) => el('th', { scope: 'col' }, head)))),
            el(
              'tbody',
              block.rows.map((row) => el('tr', row.map((cell) => el('td', cell))))
            )
          )
        )
      );

    case 'note':
      return el('section.lesson__block', el('p.note', block.body));

    default:
      return null;
  }
}

/** "when → then", plus an example the learner can actually hear. */
function ruleRow(row, lang) {
  const word = row.ex ? plain(row.ex) : null;
  return el(
    'div.example',
    el(
      'span',
      { style: { display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' } },
      el('strong', row.when),
      el('span.example__gloss', row.then)
    ),
    row.ex &&
      el(
        'span',
        { style: { marginInlineStart: 'auto', textAlign: 'end' } },
        el('span.example__target', { lang }, inline(row.ex)),
        row.gloss && el('span.example__gloss', { style: { display: 'block' } }, row.gloss)
      ),
    word && speakButton(word, lang, { label: '' })
  );
}
