/**
 * Every level view is the same two screens over different data: a lesson to
 * read and a session to play. This factory holds that shape once, so a new
 * level is a data file plus a three-line module — and so a change to the
 * lesson footer or the exercise entry point lands in all sixteen at once.
 */

import { el, render } from '../ui/renderer.js';
import { lessonView } from '../ui/lesson-view.js';
import { pageHeading, backLink } from '../ui/controls.js';
import { startSession } from '../engine/session.js';
import { levelTitle } from '../data/curriculum.js';
import { markLessonDone } from '../progress.js';
import { isKid } from '../profile.js';
import { t, getLocale } from '../i18n.js';

/** Lesson ↔ exercise toggle, present on both screens so switching is one tap. */
function modeSwitch(level, active) {
  const item = (mode, label) =>
    el(
      'a.segmented__item',
      {
        href: `#/level/${level.id}/${mode}`,
        // aria-current is the right primitive for a link; aria-selected would
        // require a tab/listbox role this markup does not have.
        'aria-current': mode === active ? 'page' : null,
      },
      label
    );
  return el(
    'nav.segmented',
    { 'aria-label': t('level.mode') },
    item('lesson', t('level.lesson')),
    item('exercise', t('level.exercise'))
  );
}

/**
 * Picks the lesson written in the reader's language.
 *
 * A data file may export `lessonAr` beside `lesson`; when it does not, the
 * French lesson is shown. That fallback is what makes the translation
 * shippable one level at a time instead of all seventeen at once — a level
 * without an Arabic lesson stays perfectly usable.
 *
 * The Arabic version lives in the same data file rather than in a separate
 * one: everything is precached anyway, so splitting would buy no download and
 * would cost a second file to keep in sync with every content change.
 */
function lessonFor(data) {
  return (getLocale() === 'ar' && data.lessonAr) || data.lesson;
}

/**
 * @param {'es'|'en'} lang
 * @param {object} data  Module exporting `lesson`, `buildQuestions`,
 *   optionally `lessonAr` and `buildKidQuestions`.
 */
export function defineLevel(lang, data) {
  return {
    lang,

    lesson(container, { level }) {
      const questionCount = 10;
      render(
        container,
        el(
          'div.stack-lg.anim-screen',
          backLink('/', t('nav.allLevels')),
          pageHeading(levelTitle(level), { kicker: t('home.level', { n: level.level }) }),
          modeSwitch(level, 'lesson'),
          lessonView(lessonFor(data), { lang }),
          el('hr.divider'),
          el(
            'div.card.stack',
            { style: { '--flow': 'var(--space-3)' } },
            el('h2.section-title', t('level.yourTurn')),
            el('p', t('level.seriesIntro', { n: questionCount })),

            el(
              'a.btn.btn--primary.btn--lg',
              {
                href: `#/level/${level.id}/exercise`,
                // Reaching this button means the lesson was scrolled through;
                // it is the most honest "read" signal available without
                // watching the viewport.
                onclick: () => markLessonDone(lang, level.id),
              },
              t('level.startExercise')
            )
          )
        )
      );
    },

    exercise(container, { level }) {
      const kid = isKid();
      const questions =
        kid && data.buildKidQuestions ? data.buildKidQuestions() : data.buildQuestions();

      const board = el('div');
      render(
        container,
        el(
          'div.stack-lg.anim-screen',
          el(
            'div.row.row--between',
            pageHeading(levelTitle(level), { kicker: t('home.level', { n: level.level }) }),
            modeSwitch(level, 'exercise')
          ),
          board
        )
      );

      startSession(board, {
        lang,
        levelId: level.id,
        questions,
        count: kid ? 8 : 10,
        kid,
        backHref: `/level/${level.id}/lesson`,
      });
    },
  };
}