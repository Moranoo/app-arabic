/**
 * Engine registry. Data files reference engines by the `type` string only,
 * which is what keeps `data/` free to add a language without ever touching
 * `engine/`.
 */

import * as qcm from './qcm.js';
import * as flashcards from './flashcards.js';
import * as listening from './listening.js';
import * as match from './match.js';
import * as gap from './gap.js';
import * as sort from './sort.js';
import * as build from './build.js';

export const ENGINES = Object.fromEntries(
  [qcm, flashcards, listening, match, gap, sort, build].map((engine) => [engine.type, engine])
);
