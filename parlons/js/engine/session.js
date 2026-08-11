/**
 * Session orchestrator: picks the questions, walks through them, keeps score,
 * and shows the summary. It delegates *how* a question looks to the engine
 * registered for its `type`.
 *
 * It knows nothing about English or Spanish — it receives ready-made question
 * objects and a language id used only for `lang=` attributes and speech.
 */

import { el, render } from '../ui/renderer.js';
import { progressBar } from '../ui/controls.js';
import { drawMixed, shuffle } from './random.js';
import { readJson, writeJson } from '../storage.js';
import { recordRun, markPlayed } from '../progress.js';
import { stopSpeaking } from '../audio/speech.js';
import { ENGINES } from './index.js';
import { t } from '../i18n.js';

const MAX_REVISIONS = 3;

/**
 * @param {HTMLElement} container
 * @param {object} opts
 * @param {'es'|'en'} opts.lang
 * @param {string} opts.levelId
 * @param {object[]} opts.questions  Full pool; a subset is drawn per run.
 * @param {number} [opts.count]
 * @param {boolean} [opts.kid]  No score, no penalty, retry until success.
 * @param {string} [opts.backHref]
 */
export function startSession(container, opts) {
  const { lang, levelId, questions, count = 10, kid = false, backHref = '/' } = opts;

  const seenKey = `seen.${lang}.${levelId}`;
  const seen = new Set(readJson(seenKey, []));

  // Drawing across runs instead of reshuffling the whole pool is what keeps a
  // learner from meeting the same eight items every single time; mixing types
  // is what keeps a run from being ten multiple-choice questions in a row.
  let queue = drawMixed(questions, Math.min(count, questions.length), seen);
  queue.forEach((q) => seen.add(q.id));
  writeJson(seenKey, [...seen]);

  const state = {
    index: 0,
    attempt: 0,
    results: [],
    revisions: 0,
  };

  const head = el('div.exercise__head');
  const body = el('div.anim-pop');
  const wrapper = el('section.exercise', { 'aria-label': t('exercise.label') }, head, body);
  render(container, wrapper);

  function total() {
    return queue.length;
  }

  function drawHead() {
    const done = state.index;
    const ratio = total() ? done / total() : 0;
    render(
      head,
      el(
        'a.icon-btn.icon-btn--plain',
        { href: `#${backHref}`, 'aria-label': t('exercise.quit') },
        el('span', { 'aria-hidden': 'true' }, '✕')
      ),
      el('div.exercise__progress', progressBar(ratio, { label: t('exercise.progress') })),
      kid
        ? el('span.exercise__count', { 'aria-hidden': 'true' }, '⭐'.repeat(Math.min(done, 5)))
        : el('span.exercise__count', `${Math.min(done + 1, total())} / ${total()}`)
    );
  }

  function drawQuestion() {
    stopSpeaking();
    drawHead();

    const question = queue[state.index];
    const engine = ENGINES[question.type];
    if (!engine) {
      // A data file asked for an engine that does not exist: skip rather than
      // strand the learner on a blank screen.
      console.warn(`Moteur inconnu : ${question.type}`);
      resolve(true);
      return;
    }

    const ctx = {
      lang,
      kid,
      attempt: state.attempt,
      retry: () => {
        state.attempt += 1;
        drawQuestion();
      },
      resolve,
    };

    const node = engine.render(question, ctx);
    render(body, node);
    // Quel moteur est à l'écran, exposé dans le DOM. Le type n'est pas toujours
    // devinable au rendu : sans voix installée, un exercice d'écoute affiche son
    // texte en repli silencieux et ressemble alors à un QCM.
    body.dataset.engine = question.type;
    body.classList.remove('anim-pop');
    // Force a reflow so the animation restarts on every question.
    void body.offsetWidth;
    body.classList.add('anim-pop');

    // Move focus to the question so keyboard and screen-reader users land on
    // the new content instead of staying on the button they just pressed.
    const focusTarget = node.querySelector('[data-autofocus]') || node;
    focusTarget.setAttribute('tabindex', focusTarget.tabIndex >= 0 ? focusTarget.tabIndex : -1);
    focusTarget.focus({ preventScroll: true });
  }

  /** Called by the engine when the learner is done with the current question. */
  function resolve(firstTry) {
    const question = queue[state.index];
    state.results.push({
      id: question.id,
      question,
      correct: Boolean(firstTry),
      attempts: state.attempt + 1,
    });
    state.attempt = 0;
    state.index += 1;

    if (state.index >= queue.length) {
      if (maybeRevise()) drawQuestion();
      else finish();
      return;
    }
    drawQuestion();
  }

  /**
   * Missed questions come back once at the end of the run. Appending them
   * (rather than repeating on the spot) satisfies the "never the same question
   * twice in a row" rule while still closing the loop on the mistake.
   */
  function maybeRevise() {
    if (kid || state.revisions >= 1) return false;
    const missed = state.results
      .filter((r) => !r.correct)
      .map((r) => r.question)
      .slice(0, MAX_REVISIONS);
    if (!missed.length) return false;

    const ordered = shuffle(missed);
    if (ordered.length > 1 && ordered[0].id === queue[queue.length - 1].id) {
      ordered.push(ordered.shift());
    }
    state.revisions += 1;
    queue = [...queue, ...ordered];
    return true;
  }

  /**
   * One outcome per distinct question. A revision supersedes the original
   * attempt, so getting it right the second time removes it from "à revoir"
   * and does not inflate the denominator with the same question twice.
   */
  function outcomes() {
    const byId = new Map();
    for (const result of state.results) byId.set(result.id, result);
    return [...byId.values()];
  }

  function finish() {
    stopSpeaking();
    const final = outcomes();
    const asked = final.length;
    const correct = final.filter((r) => r.correct).length;
    const ratio = asked ? correct / asked : 0;

    if (kid) markPlayed(lang, levelId);
    else recordRun(lang, levelId, ratio);

    render(head);
    render(body, kid ? kidSummary() : adultSummary(correct, asked, ratio));
    // The exercise chrome is gone; move focus onto the summary so it is read
    // out and so the keyboard does not land back at the top of the document.
    body.setAttribute('tabindex', '-1');
    body.focus({ preventScroll: true });
    opts.onDone?.({ correct, asked, ratio });
  }

  function adultSummary(correct, asked, ratio) {
    const percent = Math.round(ratio * 100);
    const verdict =
      percent >= 90
        ? t('exercise.excellent')
        : percent >= 60
          ? t('exercise.goodBase')
          : t('exercise.comingAlong');

    const uniqueMissed = outcomes().filter((r) => !r.correct);

    return el(
      'div.stack',
      el(
        'div.summary',
        el('p.summary__score', `${correct} / ${asked}`),
        progressBar(ratio, { label: t('exercise.score'), ok: percent >= 60 }),
        el('p.page-lede', verdict)
      ),
      uniqueMissed.length &&
        el(
          'div.card.stack',
          { style: { '--flow': 'var(--space-3)' } },
          el('h2.section-title', t('exercise.summaryReview')),
          el(
            'ul.lesson__list',
            uniqueMissed.map((r) =>
              el(
                'li',
                el('strong', { lang: r.question.reviewLang || lang }, r.question.reviewLabel || ''),
                r.question.reviewLabel ? ' — ' : '',
                r.question.explain || t('exercise.reviewFallback')
              )
            )
          )
        ),
      el(
        'div.row',
        el(
          'button.btn.btn--primary',
          { type: 'button', onclick: () => startSession(container, opts) },
          'Refaire un tour'
        ),
        el('a.btn.btn--ghost', { href: `#${backHref}` }, t('nav.back'))
      )
    );
  }

  function kidSummary() {
    return el(
      'div.summary',
      el('p', { style: { fontSize: '4rem' }, 'aria-hidden': 'true' }, '🎉'),
      el('p.summary__score', t('exercise.kidBravo')),
      el('p.page-lede', t('exercise.kidDone')),
      el(
        'div.row',
        el(
          'button.btn.btn--primary.btn--lg',
          { type: 'button', onclick: () => startSession(container, opts) },
          'Encore !'
        ),
        el('a.btn.btn--ghost.btn--lg', { href: `#${backHref}` }, t('nav.back'))
      )
    );
  }

  if (!queue.length) {
    render(body, el('p.empty', t('level.missing')));
    return;
  }
  drawQuestion();
}