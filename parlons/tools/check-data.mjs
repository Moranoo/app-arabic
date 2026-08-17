// Validates every generated question pool. Pure data modules, no DOM needed.
import { pathToFileURL } from 'node:url';
import { readdirSync, statSync, readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.argv[2];
const SHADOW = process.argv[3];

// The project ships plain .js ES modules with no package.json (zero build, by
// design). Node 18 only treats .mjs as ESM, so mirror the tree first.
rmSync(SHADOW, { recursive: true, force: true });
(function mirror(from, to) {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    if (statSync(src).isDirectory()) mirror(src, join(to, name));
    else if (name.endsWith('.js')) {
      const code = readFileSync(src, 'utf8')
        .replace(/(['"])(\.[^'"]+)\.js\1/g, '$1$2.mjs$1')
        // Imports construits par gabarit : import(`./locales/${id}.js`). La
        // regex ci-dessus ne voit que les chaines litterales, et un import
        // dynamique manque ne se voit qu'a l'execution.
        .replace(/(`\.[^`]*\$\{[^}]*\}[^`]*)\.js`/g, '$1.mjs`');
      writeFileSync(join(to, name.replace(/\.js$/, '.mjs')), code);
    }
  }
})(join(ROOT, 'js'), join(SHADOW, 'js'));

const load = (p) => import(pathToFileURL(join(SHADOW, p)));

/**
 * Les explications sont assemblées par `t()` depuis les fichiers de données.
 * Sans table chargée, `t()` renvoie la clé brute — et toutes les vérifications
 * « explication manquante » passeraient sur des `explain.equals` au lieu de
 * texte. On charge donc le français avant de valider quoi que ce soit.
 */
const i18n = await load('js/i18n.mjs');
await i18n.loadLocale('fr');

let bad = 0;
const fail = (msg) => {
  bad++;
  console.log(`FAIL ${msg}`);
};

/**
 * Question pools are generated with randomness, so a single run proves very
 * little: duplicate options and empty sort categories only show up in some
 * draws. Every pool is therefore validated REPEATS times.
 */
const REPEATS = Number(process.argv[4] || 20);
let firstPass = true;

function validatePool(label, qs) {
  const byType = {};
  const ids = new Set();

  for (const q of qs) {
    byType[q.type] = (byType[q.type] || 0) + 1;
    if (!q.id) fail(`${label}: question sans id (${q.type})`);
    if (ids.has(q.id)) fail(`${label}: id dupliqué ${q.id}`);
    ids.add(q.id);

    const choiceLike =
      q.type === 'qcm' || (q.type === 'listen' && q.mode === 'choose') || q.type === 'gap';

    if (choiceLike && q.options) {
      const correct = q.options.filter((o) => o.correct);
      if (q.type !== 'gap' && correct.length !== 1) {
        fail(`${label}/${q.id}: ${correct.length} bonne(s) réponse(s)`);
      }
      if (q.options.length < 2) fail(`${label}/${q.id}: moins de 2 options`);
      for (const o of q.options) {
        if (!o.text) fail(`${label}/${q.id}: option vide`);
        if (!o.correct && !o.why && !q.explain) fail(`${label}/${q.id}: distracteur sans explication`);
      }
      const texts = new Set(q.options.map((o) => o.text));
      if (texts.size !== q.options.length) fail(`${label}/${q.id}: options en double`);
      // Emoji distractors must be distinct too, or the picture is undecidable.
      const arts = q.options.map((o) => o.art).filter((a) => typeof a === 'string');
      if (new Set(arts).size !== arts.length) fail(`${label}/${q.id}: images en double`);
    }

    if (q.type === 'gap') {
      if (!q.answer) fail(`${label}/${q.id}: pas de réponse`);
      if (q.options && !q.options.some((o) => o.text === q.answer)) {
        fail(`${label}/${q.id}: la bonne réponse "${q.answer}" n'est pas dans les options`);
      }
      if (!q.translation) fail(`${label}/${q.id}: phrase non traduite`);
    }

    if (q.type === 'listen' && q.mode === 'write' && !q.answer) fail(`${label}/${q.id}: pas de réponse`);

    if (q.type === 'flashcard') {
      if (!q.front?.text || !q.back?.text) fail(`${label}/${q.id}: carte incomplète`);
    }

    if (q.type === 'match') {
      if (!q.pairs || q.pairs.length < 3) fail(`${label}/${q.id}: moins de 3 paires`);
      const a = q.pairs.map((p) => p.a.text);
      const b = q.pairs.map((p) => p.b.text);
      if (new Set(a).size !== a.length) fail(`${label}/${q.id}: doublon colonne A`);
      if (new Set(b).size !== b.length) fail(`${label}/${q.id}: doublon colonne B`);
      const arts = q.pairs.map((p) => p.a.art).filter((x) => typeof x === 'string');
      if (new Set(arts).size !== arts.length) fail(`${label}/${q.id}: images en double dans les paires`);
    }

    if (q.type === 'sort') {
      const cats = new Set(q.categories.map((c) => c.id));
      if (cats.size < 2) fail(`${label}/${q.id}: moins de 2 catégories`);
      for (const item of q.items) {
        if (!cats.has(item.cat)) fail(`${label}/${q.id}: item "${item.text}" hors catégories`);
        if (!item.why && !q.explain) fail(`${label}/${q.id}: item sans explication`);
      }
      for (const cat of cats) {
        if (!q.items.some((i) => i.cat === cat)) fail(`${label}/${q.id}: catégorie "${cat}" vide`);
      }
    }

    if (q.type === 'build') {
      if (!q.answer?.length) fail(`${label}/${q.id}: phrase vide`);
      if (!q.translation) fail(`${label}/${q.id}: phrase non traduite`);
    }

    if (!q.explain && q.type !== 'flashcard') fail(`${label}/${q.id}: pas d'explication`);
    // Une explication qui ressemble a une cle brute signale une table non
    // chargee. Sans ce garde, tout ce fichier validerait des 'explain.equals'
    // en croyant valider du texte.
    if (typeof q.explain === 'string' && /^[a-z]+\.[a-zA-Z]+$/.test(q.explain)) {
      fail(`${label}/${q.id}: explication non résolue « ${q.explain} »`);
    }
  }
  if (firstPass) console.log(`${label}: ${qs.length} questions`, byType);
}

/** Runs a pool builder REPEATS times so random draws get real coverage. */
function validateRepeatedly(label, build) {
  for (let run = 0; run < REPEATS; run++) {
    validatePool(label, build());
    firstPass = false;
  }
  firstPass = true;
}

/* ------------------------------------------------------- prononciation ES */
const pron = await load('js/data/es/pronunciation.mjs');
validateRepeatedly('es/pron', () => pron.buildQuestions());

// Spanish-only: these checks encode the Spanish stress rules. English has no
// regular stress rule, so its pronunciation level exposes different data.
for (const [word, gloss, syl, tonic, rule] of pron.stressWords) {
  if (syl.join('') !== word) fail(`syllabation : ${word} != ${syl.join('-')}`);
  if (tonic < 0 || tonic >= syl.length) fail(`accent hors bornes : ${word}`);
  if (!gloss) fail(`pas de traduction : ${word}`);
  const written = /[áéíóú]/.test(word);
  if (written !== (rule === 'written')) fail(`${word} : accent écrit et règle incohérents`);
  if (written && !/[áéíóú]/.test(syl[tonic])) fail(`${word} : accent écrit hors syllabe tonique`);
  if (!written) {
    const vowelRule = /[aeiouns]/.test(word.slice(-1));
    if (vowelRule && rule !== 'vowel') fail(`${word} : règle attendue "vowel"`);
    if (!vowelRule && rule !== 'consonant') fail(`${word} : règle attendue "consonant"`);
    if (rule === 'vowel' && tonic !== syl.length - 2) fail(`${word} : pas sur l'avant-dernière`);
    if (rule === 'consonant' && tonic !== syl.length - 1) fail(`${word} : pas sur la dernière`);
  }
}

/* ---------------------------------------------------------- vocabulaire ES */
const vocab = await load('js/data/es/vocabulary.mjs');
validateRepeatedly('es/vocab', () => vocab.buildQuestions());
validateRepeatedly('es/vocab-kid', () => vocab.buildKidQuestions());

checkWordList('es', vocab, 'es');

/**
 * Shared word-list checks: no duplicate headword, no unlabelled group, and —
 * the one that matters most — no two words of the same theme sharing an emoji,
 * which would make picture-to-word matching undecidable.
 */
function checkWordList(label, mod, key) {
  const seen = new Set();
  for (const w of mod.words) {
    if (!w[key] || !w.fr || !w.group) fail(`${label}: entrée incomplète ${JSON.stringify(w)}`);
    if (seen.has(w[key])) fail(`${label}: doublon ${w[key]}`);
    seen.add(w[key]);
    if (!mod.GROUP_LABELS[w.group]) fail(`${label}: groupe sans libellé ${w.group}`);
  }

  const byGroup = {};
  for (const w of mod.words) {
    if (!w.art) continue;
    (byGroup[w.group] ||= []).push(w);
  }
  for (const [group, list] of Object.entries(byGroup)) {
    const arts = list.map((w) => w.art);
    if (new Set(arts).size !== arts.length) {
      const dup = arts.filter((a, i) => arts.indexOf(a) !== i);
      fail(`${label}: emoji en double dans "${group}" — ${[...new Set(dup)].join(' ')}`);
    }
  }
}

/* ----------------------------------------------------- niveaux 2 à 4 espagnol */
for (const file of [
  'gender',
  'ser-estar',
  'past-tenses',
  'false-friends',
  'subjunctive',
  'conversation',
  'arabismos',
]) {
  const mod = await load(`js/data/es/${file}.mjs`);
  validateRepeatedly(`es/${file}`, () => mod.buildQuestions());
}

/* ------------------------------------------------------------ niveaux EN */
for (const file of [
  'pronunciation',
  'vocabulary',
  'articles',
  'tenses',
  'phrasal',
  'false-friends',
  'modals',
  'conversation',
]) {
  const mod = await load(`js/data/en/${file}.mjs`);
  validateRepeatedly(`en/${file}`, () => mod.buildQuestions());
}

const envocab = await load('js/data/en/vocabulary.mjs');
validateRepeatedly('en/vocab-kid', () => envocab.buildKidQuestions());
checkWordList('en', envocab, 'en');

/* ------------------------------------------------------------- enfants */
for (const [lang, file] of [
  ['es', 'js/data/es/kids.mjs'],
  ['en', 'js/data/en/kids.mjs'],
]) {
  const kids = await load(file);
  for (const theme of kids.themes) {
    validateRepeatedly(`${lang}/kid-${theme.id}`, () => kids.buildKidQuestions(theme.id));
    if (theme.words.length < 4) fail(`${lang} thème ${theme.id} : moins de 4 mots`);
    const arts = theme.words.map((w) => JSON.stringify(w.art));
    if (new Set(arts).size !== arts.length) fail(`${lang} thème ${theme.id} : visuels en double`);
    const terms = theme.words.map((w) => w[lang]);
    if (new Set(terms).size !== terms.length) fail(`${lang} thème ${theme.id} : mots en double`);
    for (const w of theme.words) {
      if (!w.art) fail(`${lang} thème ${theme.id} : ${w[lang]} sans visuel`);
      if (!w[lang]) fail(`${lang} thème ${theme.id} : entrée sans mot`);
      if (!w.fr) fail(`${lang} thème ${theme.id} : ${w[lang]} sans traduction`);
    }
  }
}

/* ------------------------------------------- curriculum <-> modules cohérents */
const curriculum = await load('js/data/curriculum.mjs');
const app = readFileSync(join(ROOT, 'js/app.js'), 'utf8');
// Matches both inline loaders (`'id': () => import(...)`) and shared ones
// (`'id': ES_KIDS`). Keep it loose: a renamed constant must not silently make
// every kid activity look unmapped.
const mapped = new Set(
  [...app.matchAll(/'([a-z0-9-]+)':\s*(?:\(\)|[A-Z][A-Z0-9_]*\b)/g)].map((m) => m[1])
);
for (const lang of ['es', 'en']) {
  for (const level of [...curriculum.levelsFor(lang), ...curriculum.kidsFor(lang)]) {
    if (level.ready && !mapped.has(level.id)) fail(`niveau prêt sans vue : ${level.id}`);
    if (!level.ready && mapped.has(level.id)) fail(`vue pour un niveau non prêt : ${level.id}`);
  }
}
for (const id of mapped) {
  if (!curriculum.findLevel(id)) fail(`vue sans entrée de curriculum : ${id}`);
}

console.log(bad ? `\n${bad} problème(s)` : '\nOK — contenu cohérent');
process.exit(bad ? 1 : 0);
