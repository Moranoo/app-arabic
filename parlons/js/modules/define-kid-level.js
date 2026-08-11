/**
 * Kid activities, for any language.
 *
 * "Lesson" here is a discovery screen — big pictures you can tap to hear —
 * and "exercise" is a game. Neither ever shows a score. The theme id travels
 * on the curriculum entry, so all six activities of a language share this one
 * view and only their word list differs.
 */

import { el, render } from '../ui/renderer.js';
import { art } from '../ui/art.js';
import { backLink } from '../ui/controls.js';
import { startSession } from '../engine/session.js';
import { speak } from '../audio/speech.js';
import { t } from '../i18n.js';

/**
 * @param {'es'|'en'} lang
 * @param {object} data  Module exporting `findTheme` and `buildKidQuestions`.
 */
export function defineKidLevel(lang, data) {
  /** The word itself is the label; `word[lang]` holds it. */
  const wordOf = (entry) => entry[lang];

  function missing(container) {
    render(container, el('p.empty', t('level.missing')));
  }

  function title(theme) {
    return el(
      'h1.page-title',
      el('span', { 'aria-hidden': 'true' }, `${theme.emoji} `),
      theme.title
    );
  }

  return {
    lang,

    lesson(container, { level }) {
      const theme = data.findTheme(level.theme);
      if (!theme) return missing(container);

      render(
        container,
        el(
          'div.stack-lg.anim-screen',
          backLink('/'),
          el(
            'div.stack',
            { style: { '--flow': 'var(--space-2)' } },
            title(theme),
            el('p.page-lede', level.desc)
          ),
          el(
            'div.picto-grid',
            theme.words.map((entry) =>
              el(
                'button.picto',
                {
                  type: 'button',
                  'aria-label': `${wordOf(entry)}, ${entry.fr}. Écouter.`,
                  onclick: () => speak(wordOf(entry), lang),
                },
                art(entry.art),
                el('span.picto__word', { lang }, wordOf(entry)),
                el('span.picto__gloss', { lang: 'fr' }, entry.fr)
              )
            )
          ),
          el(
            'div.row',
            { style: { justifyContent: 'center' } },
            el(
              'a.btn.btn--primary.btn--lg',
              { href: `#/level/${level.id}/exercise` },
              'On joue ! 🎈'
            )
          )
        )
      );
    },

    exercise(container, { level }) {
      const theme = data.findTheme(level.theme);
      if (!theme) return missing(container);

      const board = el('div');
      render(container, el('div.stack-lg.anim-screen', title(theme), board));

      startSession(board, {
        lang,
        levelId: level.id,
        questions: data.buildKidQuestions(theme.id),
        count: 8,
        kid: true,
        backHref: `/level/${level.id}/lesson`,
      });
    },
  };
}