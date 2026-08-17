// Test driver injected by the local test server. Never shipped.
// Walks full exercise sessions across every engine and reports what it saw.

// Posés en TOUT PREMIER, avant le moindre await de haut niveau. Placés plus
// bas, ils ne sont pas encore actifs quand un import échoue, et la page reste
// alors muette : ni rapport, ni erreur, juste une exécution qui ne finit pas.
addEventListener('error', (e) => {
  fail(`erreur JS : ${e.message} @ ${e.filename || '?'}:${e.lineno || '?'}`);
});
addEventListener('unhandledrejection', (e) => {
  fail(`promesse rejetée : ${e.reason?.message || e.reason}`);
});

const log = [];
const fails = [];
const seen = new Set();
/**
 * Le rapport est réécrit à CHAQUE ligne, pas seulement à la fin. Si le parcours
 * n'atteint pas son terme — dépassement de délai, boucle bloquée — on voit
 * quand même jusqu'où il est allé. Un rapport absent ne dit rien ; un rapport
 * tronqué désigne le coupable.
 */
const ok = (m) => {
  log.push(`ok   ${m}`);
  report();
};
const note = (m) => {
  log.push(`     ${m}`);
  report();
};
const fail = (m) => {
  fails.push(m);
  log.push(`FAIL ${m}`);
  report();
};
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const txt = (n) => (n?.textContent || '').trim();

// Answer keys, read from the app's own public data exports. Every level is
// loaded up front so one driver can play all of them.
//
// Keys map to a LIST of candidates, never a single value: the same French
// translation legitimately appears in several levels with different answers
// ("Je voudrais un café" is Quiero… in the vocabulary level and Querría… in
// the subjunctive one). A flat map would let the last file loaded silently
// overwrite the others, and the driver would then fail on correct content.
const buildKey = new Map();
const gapKey = new Map();

function addCandidate(map, key, value) {
  if (!map.has(key)) map.set(key, []);
  const list = map.get(key);
  const seen = JSON.stringify(value);
  if (!list.some((entry) => JSON.stringify(entry) === seen)) list.push(value);
}
/** word → [{cat, label}] gathered from every sort question in every level. */
const sortKey = new Map();

for (const file of [
  'es/vocabulary',
  'es/gender',
  'es/ser-estar',
  'es/past-tenses',
  'es/false-friends',
  'es/arabismos',
  'es/subjunctive',
  'es/conversation',
  'en/pronunciation',
  'en/vocabulary',
  'en/articles',
  'en/tenses',
  'en/phrasal',
  'en/false-friends',
  'en/modals',
  'en/conversation',
]) {
  // Chemin RELATIF : l'application est servie sous un préfixe
  // (/app-arabic/parlons/), et un '/js/...' absolu pointerait à la racine du
  // domaine. L'import échouerait alors silencieusement.
  const mod = await import(`./js/data/${file}.js`);
  // Sorting questions sample their items at build time, so a single call sees
  // only a slice of them. Repeat until the union covers the pool.
  for (let draw = 0; draw < 40; draw++) {
    for (const q of mod.buildQuestions()) {
      if (q.type === 'build') addCandidate(buildKey, q.translation, q.answer);
      if (q.type === 'gap') addCandidate(gapKey, q.translation, q.answer);
      if (q.type === 'sort') {
        const labels = new Map(q.categories.map((c) => [c.id, c.label]));
        for (const item of q.items) {
          if (!sortKey.has(item.text)) sortKey.set(item.text, []);
          const known = sortKey.get(item.text);
          if (!known.some((entry) => entry.cat === item.cat)) {
            known.push({ cat: item.cat, label: labels.get(item.cat) });
          }
        }
      }
    }
  }
}

let done = false;

function report() {
  let pre = document.getElementById('test-report');
  if (!pre) {
    pre = document.createElement('pre');
    pre.id = 'test-report';
    document.body.appendChild(pre);
  }
  const verdict = done ? (fails.length ? `${fails.length} ECHEC(S)` : 'TOUT OK') : '… en cours';
  pre.textContent = `${log.join('\n')}\n---\n${verdict}`;
}

function finish() {
  done = true;
  report();
}

/** Plays one session to its summary. Returns the summary element. */
async function play(hash, { label, wrongOnce = true }) {
  location.hash = hash;
  await wait(500);
  if (!$('.exercise')) {
    fail(`${label}: exercice non rendu`);
    return null;
  }

  let madeWrong = !wrongOnce;
  let steps = 0;
  /** Categories deja essayees pour un item dont la reponse n'est pas connue. */
  const triedCats = new Map();

  while (steps++ < 600) {
    await wait(35);

    if ($('.summary')) return $('.summary');

    const feedback = $('.feedback');
    if (feedback) {
      const bad = feedback.classList.contains('feedback--bad');
      const why = txt(feedback.querySelector('.feedback__why'));
      if (bad && why.length < 15) fail(`${label}: erreur sans explication utile ("${why}")`);
      if (bad) seen.add('explication-erreur');
      const buttons = [...feedback.querySelectorAll('button')];
      const retry = buttons.find((b) => /réessayer/i.test(b.textContent));
      const next = buttons.find((b) => /suivant|continuer|passer/i.test(b.textContent));
      if (bad && retry) {
        seen.add('reessayer');
        retry.click();
      } else if (next) {
        next.click();
      } else if (bad && !retry && !next) {
        // Pair matching clears its own transient error panel.
        await wait(1300);
      } else {
        fail(`${label}: feedback sans action`);
        return null;
      }
      continue;
    }

    // --- flashcard ---
    if ($('.flashcard')) {
      seen.add('flashcard');
      const flip = $$('button').find((b) => /Retourner/.test(b.textContent));
      if (flip) {
        flip.click();
        await wait(60);
        if ($('.flashcard')?.dataset.flipped !== 'true') fail(`${label}: la carte ne se retourne pas`);
        continue;
      }
      const done = $$('button').find((b) => /Je savais|Suivant/.test(b.textContent));
      if (done) {
        done.click();
        continue;
      }
    }

    // --- pair matching ---
    const tiles = $$('.match__tile:not([disabled])');
    if (tiles.length) {
      seen.add('match');
      const left = tiles.filter((t) => t.closest('.match__col') === $('.match__col'));
      const right = tiles.filter((t) => !left.includes(t));
      if (!left.length || !right.length) {
        fail(`${label}: colonnes d'association vides`);
        return null;
      }
      const a = left[0];
      if (!madeWrong) {
        const wrong = right.find((t) => t._item.index !== a._item.index);
        if (wrong) {
          madeWrong = true;
          a.click();
          await wait(30);
          wrong.click();
          continue;
        }
      }
      const b = right.find((t) => t._item.index === a._item.index);
      a.click();
      await wait(30);
      b.click();
      continue;
    }

    // --- sentence building ---
    const zone = $('.build-zone');
    if (zone) {
      seen.add('build');
      const translation = txt($('.prompt__text'));
      const tokens = $$('.chips .token').map(txt);
      // Disambiguate the candidates against the words actually on screen.
      const answer = (buildKey.get(translation) || []).find(
        (candidate) =>
          candidate.length === tokens.length &&
          [...candidate].sort().join('|') === [...tokens].sort().join('|')
      );
      if (!answer) {
        fail(
          `${label}: phrase inconnue "${translation}" ` +
            `(jetons: ${tokens.join(' ')} ; candidats: ${(buildKey.get(translation) || [])
              .map((c) => c.join(' '))
              .join(' / ') || '—'})`
        );
        return null;
      }
      const pick = madeWrong ? answer : [...answer].reverse();
      madeWrong = true;
      for (const word of pick) {
        const token = $$('.chips .token').find((t) => txt(t) === word && !t.disabled);
        if (token) token.click();
        await wait(15);
      }
      $$('button').find((b) => txt(b) === 'Vérifier')?.click();
      continue;
    }

    // --- gap fill (chips) ---
    const chips = $$('.chip:not([disabled])');
    if (chips.length && $('.gap-sentence')) {
      seen.add('gap');
      const translation = txt($('.prompt__sub'));
      const candidates = gapKey.get(translation) || [];
      // Several levels can share a translation; the visible chips say which
      // question this actually is.
      const right = chips.find((c) => candidates.includes(txt(c)));
      const wrong = chips.find((c) => c !== right);
      if (!right) {
        fail(
          `${label}: bonne réponse absente des jetons ("${translation}") ` +
            `— jetons: ${chips.map(txt).join(' / ')} ; candidats: ${candidates.join(' / ') || '—'}`
        );
        return null;
      }
      if (!madeWrong && wrong) {
        madeWrong = true;
        wrong.click();
      } else {
        right.click();
      }
      continue;
    }

    // --- category sorting ---
    const cats = $$('.sort-cat:not([disabled])');
    if (cats.length) {
      seen.add('sort');
      const word = txt($('.sort-item'));
      const candidates = sortKey.get(word) || [];
      // The same word can belong to different categories in different levels;
      // the labels actually on screen disambiguate.
      let right = cats.find((c) =>
        candidates.some((candidate) => candidate.label && txt(c).startsWith(candidate.label))
      );
      if (!right) {
        // Les questions de tri echantillonnent leurs items : meme sur quarante
        // tirages, un mot rare peut ne jamais sortir, et la cle reste
        // incomplete. Plutot que d'echouer sur du contenu correct, on essaie
        // les categories une par une — le moteur propose de reessayer, donc le
        // parcours aboutit, et le chemin d'erreur est exerce au passage.
        const already = triedCats.get(word) || new Set();
        right = cats.find((c) => !already.has(txt(c)));
        if (!right) {
          fail(`${label}: toutes les catégories essayées pour "${word}"`);
          return null;
        }
        already.add(txt(right));
        triedCats.set(word, already);
        madeWrong = true; // on ne sait pas si c'est juste : pas de faute volontaire en plus
      }
      const wrong = cats.find((c) => c !== right);
      if (!madeWrong && wrong) {
        madeWrong = true;
        wrong.click();
      } else {
        right.click();
      }
      continue;
    }

    // --- typed answer ---
    const field = $('.answer-field');
    if (field && !field.disabled) {
      seen.add('ecrire');
      field.value = madeWrong ? 'está' : 'zzz';
      madeWrong = true;
      field.closest('form')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      continue;
    }

    // --- options (QCM / listening) ---
    const options = $$('.option:not([disabled])');
    if (options.length) {
      // data-engine est posé par session.js. Se fier à l'apparence ne marche
      // pas : sans voix, l'écoute affiche son texte et ressemble à un QCM.
      seen.add($('[data-engine="listen"]') ? 'ecoute' : 'qcm');
      let target;
      if (!madeWrong) {
        target = options.find((b) => !b._option?.correct);
        if (target) madeWrong = true;
      }
      if (!target) target = options.find((b) => b._option?.correct) || options[0];
      target.click();
      continue;
    }

    fail(`${label}: état inconnu (ni feedback, ni exercice)`);
    return null;
  }

  const present = [
    '.feedback',
    '.flashcard',
    '.match__tile',
    '.build-zone',
    '.chip',
    '.gap-sentence',
    '.sort-cat',
    '.answer-field',
    '.option',
  ].filter((sel) => $(sel));
  fail(
    `${label}: boucle non terminée — compteur "${txt($('.exercise__count'))}", ` +
      `présents: [${present.join(' ')}], ` +
      `actifs: [${['.match__tile', '.chip', '.sort-cat', '.option', '.token']
        .map((s) => `${s}=${$$(`${s}:not([disabled])`).length}`)
        .join(' ')}], ` +
      `texte: "${txt($('.exercise .anim-pop, .exercise')).replace(/\s+/g, ' ').slice(0, 220)}"`
  );
  return null;
}

async function run() {
  localStorage.setItem('parlons.lang', 'es');
  localStorage.setItem('parlons.profile', 'adult');

  // --- adult: pronunciation ---
  let summary = await play('#/level/es-1-pron/exercise', { label: 'pron' });
  if (summary) {
    const score = txt(summary.querySelector('.summary__score'));
    if (/^\d+ \/ 10$/.test(score)) ok(`prononciation : bilan ${score}`);
    else fail(`prononciation : score inattendu "${score}"`);
  }

  // --- adult: vocabulary, several runs to reach every engine ---
  let played = 0;
  for (let i = 0; i < 5; i++) {
    summary = await play('#/level/es-1-vocab/exercise', { label: `vocab#${i}` });
    if (!summary) break;
    played++;
    const score = txt(summary.querySelector('.summary__score'));
    if (!/^\d+ \/ 10$/.test(score)) fail(`vocab#${i} : score inattendu "${score}"`);
    // Force a fresh session rather than reusing the finished one.
    location.hash = '#/';
    await wait(120);
  }
  if (played === 5) ok('vocabulaire : 5 sessions jouées jusqu’au bilan');
  else fail(`vocabulaire : seulement ${played}/5 sessions terminées`);

  // --- every other adult level, one session each ---
  for (const id of [
    'es-2-genre',
    'es-2-serestar',
    'es-3-pasados',
    'es-3-fauxamis',
    'es-3-arabismos',
    'es-4-subjonctif',
    'es-4-conversation',
    'en-1-pron',
    'en-1-vocab',
    'en-2-articles',
    'en-2-temps',
    'en-3-phrasal',
    'en-3-fauxamis',
    'en-4-modaux',
    'en-4-conversation',
  ]) {
    const done = await play(`#/level/${id}/exercise`, { label: id });
    if (done) {
      const score = txt(done.querySelector('.summary__score'));
      if (/^\d+ \/ 10$/.test(score)) ok(`${id} : bilan ${score}`);
      else fail(`${id} : score inattendu "${score}"`);
    }
    location.hash = '#/';
    await wait(120);

    // The lesson has to render too — it is half of every level.
    location.hash = `#/level/${id}/lesson`;
    await wait(300);
    if ($('.lesson') && $$('.lesson__block').length >= 3) ok(`${id} : leçon rendue`);
    else fail(`${id} : leçon vide ou trop courte`);
  }

  for (const engine of ['qcm', 'ecoute', 'flashcard', 'match', 'gap', 'sort', 'build']) {
    if (seen.has(engine)) ok(`moteur "${engine}" exercé`);
    else fail(`moteur "${engine}" jamais rencontré`);
  }
  if (seen.has('reessayer')) ok('« Réessayer » proposé après une erreur');
  else fail('« Réessayer » jamais proposé');
  if (seen.has('explication-erreur')) ok('explication fournie sur erreur');
  else fail('aucune explication sur erreur');

  // --- kid profile ---
  localStorage.setItem('parlons.profile', 'kid');
  document.documentElement.dataset.profile = 'kid';

  // Navigate away first: assigning the hash it already has fires no
  // hashchange, so the previous screen would still be on display.
  location.hash = '#/reglages';
  await wait(150);
  location.hash = '#/';
  await wait(250);
  const tiles = $$('.pick').length;
  if (tiles >= 6) ok(`accueil enfant : ${tiles} activités`);
  else fail(`accueil enfant : ${tiles} activités`);
  if ($('.bar')) fail('accueil enfant : une barre de progression est affichée');
  else ok('accueil enfant : aucune barre de progression');

  location.hash = '#/level/es-kid-colores/lesson';
  await wait(300);
  const swatches = $$('.picto .swatch').length;
  if (swatches >= 8) ok(`découverte couleurs : ${swatches} pastilles de couleur`);
  else fail(`découverte couleurs : ${swatches} pastilles`);

  location.hash = '#/level/es-kid-numeros/lesson';
  await wait(300);
  const pipRows = $$('.picto .pips');
  const pipCounts = pipRows.map((p) => p.children.length);
  if (String(pipCounts) === String([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])) {
    ok('découverte chiffres : points comptables 1 à 10');
  } else {
    fail(`découverte chiffres : ${pipCounts}`);
  }

  for (const id of ['es-kid-animales', 'en-kid-animals']) {
    const kidSummary = await play(`#/level/${id}/exercise`, { label: id, wrongOnce: true });
    if (!kidSummary) continue;
    const text = txt(kidSummary);
    if (/\d+\s*\/\s*\d+/.test(text)) fail(`${id} : un score est affiché ("${text}")`);
    else ok(`${id} : aucun score, aucune pénalité`);
    if (/Bravo/i.test(text)) ok(`${id} : renforcement positif`);
    else fail(`${id} : pas de message positif`);
    location.hash = '#/';
    await wait(120);
  }

  // The English kid track must be reachable after switching language.
  localStorage.setItem('parlons.lang', 'en');
  location.hash = '#/reglages';
  await wait(150);
  location.hash = '#/';
  await wait(250);
  const enTiles = $$('.pick').length;
  if (enTiles >= 6) ok(`accueil enfant anglais : ${enTiles} activités`);
  else fail(`accueil enfant anglais : ${enTiles} activités`);
  localStorage.setItem('parlons.lang', 'es');

  // --- other screens ---
  localStorage.setItem('parlons.profile', 'adult');
  document.documentElement.dataset.profile = 'adult';
  for (const [hash, selector, label] of [
    ['#/', '.grid-cards', 'accueil'],
    ['#/reglages', '.segmented', 'réglages'],
    ['#/nouveautes', '.card', 'nouveautés'],
    ['#/level/es-1-vocab/lesson', '.rule-table', 'leçon vocabulaire'],
    ['#/nawak', '.center-screen', '404'],
  ]) {
    location.hash = hash;
    await wait(280);
    if ($(selector)) ok(`écran ${label} rendu`);
    else fail(`écran ${label} vide`);
  }

  note(`moteurs vus : ${[...seen].sort().join(', ')}`);
  finish();
}


// Sans ce catch, une exception dans run() laisse la page SANS rapport du tout,
// et l'exécution ressemble à un simple dépassement de délai. Le diagnostic
// coûte alors dix fois plus cher que le bug.
run().catch((error) => {
  fail(`run() a leve : ${error?.message || error}\n${(error?.stack || '').split('\n').slice(0, 4).join('\n')}`);
  finish();
});
