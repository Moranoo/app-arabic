/**
 * Declarative visuals for exercise items.
 *
 * Data files describe *what* to show, never how: `'🐶'`, `{color:'#2563eb'}`,
 * `{pips: 4}`. That keeps `data/` free of DOM code while letting the engines
 * render a colour as an actual colour and a number as countable dots — which
 * no picture of a colour or a numeral could do as well.
 *
 * Every form is decorative: the word next to it carries the meaning, so the
 * art is hidden from assistive tech rather than described twice.
 */

import { el } from './renderer.js';

/**
 * @param {string|{color?:string, pips?:number, emoji?:string}|null} spec
 * @returns {Node|null}
 */
export function art(spec) {
  if (!spec) return null;

  if (typeof spec === 'string') {
    return el('span.picto__art', { 'aria-hidden': 'true' }, spec);
  }

  if (spec.color) {
    return el('span.swatch', {
      'aria-hidden': 'true',
      style: { '--swatch': spec.color },
    });
  }

  if (spec.pips) {
    return el(
      'span.pips',
      { 'aria-hidden': 'true' },
      Array.from({ length: spec.pips }, () => el('span.pips__dot'))
    );
  }

  if (spec.emoji) {
    return el('span.picto__art', { 'aria-hidden': 'true' }, spec.emoji);
  }

  return null;
}

/** True when the spec would render something. */
export function hasArt(spec) {
  return Boolean(art(spec));
}
