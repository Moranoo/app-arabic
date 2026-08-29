/**
 * Spanish level 3 — the Arabic layer of Spanish vocabulary.
 *
 * This level exists because the audience is Moroccan, and it is the biggest
 * head start they have: Arabic is the second source of Spanish vocabulary after
 * Latin. `azúcar` is not a word to memorise — it is السكر with the article
 * welded on.
 *
 * Framing is kept strictly linguistic. The brief rules out historical and
 * cultural-confessional content, so the lesson states the borrowing as a fact
 * about words and moves straight to using them; it does not narrate where the
 * contact came from.
 *
 * The productive part is the rule, not the list: Arabic `al-` fused into the
 * word. It applies to hundreds of words the learner will never meet here.
 *
 * LATIN_TRAPS matters as much as the list itself. Left alone, "starts with al-"
 * hardens into "is Arabic", and the learner starts inventing etymologies.
 *
 * Every etymology below is the one given by the Real Academia Española; the
 * transliterations follow the Andalusi Arabic forms it cites, which are what
 * actually produced the Spanish words.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/** [es, ar, transliteration, fr, field] */
const WORDS = [
  ['aceite', 'الزيت', 'az-zayt', 'huile', 'cuisine'],
  ['aceituna', 'الزيتونة', 'az-zaytūna', 'olive', 'cuisine'],
  ['azúcar', 'السكر', 'as-sukkar', 'sucre', 'cuisine'],
  ['arroz', 'الرز', 'ar-ruzz', 'riz', 'cuisine'],
  ['naranja', 'نارنج', 'nāranj', 'orange', 'cuisine'],
  ['limón', 'ليمون', 'laymūn', 'citron', 'cuisine'],
  ['azafrán', 'الزعفران', 'az-zaʿfarān', 'safran', 'cuisine'],
  ['alcachofa', 'الخرشوفة', 'al-kharšūfa', 'artichaut', 'cuisine'],
  ['taza', 'طاسة', 'ṭāsa', 'tasse', 'cuisine'],
  ['jarra', 'جرة', 'jarra', 'cruche', 'cuisine'],

  ['almohada', 'المخدة', 'al-mukhadda', 'oreiller', 'maison'],
  ['alfombra', 'الحنبل', 'al-ḥanbal', 'tapis', 'maison'],
  ['azotea', 'السطيحة', 'as-suṭayḥa', 'terrasse de toit', 'maison'],
  ['alberca', 'البركة', 'al-birka', 'bassin', 'maison'],
  ['rincón', 'ركن', 'rukn', 'coin', 'maison'],
  ['barrio', 'بري', 'barrī', 'quartier', 'maison'],
  ['alcázar', 'القصر', 'al-qaṣr', 'palais fortifié', 'maison'],
  ['aldea', 'الضيعة', 'aḍ-ḍayʿa', 'village', 'maison'],

  ['almacén', 'المخزن', 'al-makhzan', 'entrepôt', 'travail'],
  ['alquiler', 'الكراء', 'al-kirāʾ', 'loyer', 'travail'],
  ['aduana', 'الديوان', 'ad-dīwān', 'douane', 'travail'],
  ['alcalde', 'القاضي', 'al-qāḍī', 'maire', 'travail'],
  ['albañil', 'البناء', 'al-bannāʾ', 'maçon', 'travail'],
  ['tarea', 'طريحة', 'ṭarīḥa', 'tâche', 'travail'],
  ['arroba', 'الربع', 'ar-rubʿ', 'le signe @', 'travail'],

  ['álgebra', 'الجبر', 'al-jabr', 'algèbre', 'science'],
  ['alcohol', 'الكحل', 'al-kuḥl', 'alcool', 'science'],
  ['cifra', 'صفر', 'ṣifr', 'chiffre', 'science'],
  ['azul', 'لازورد', 'lāzaward', 'bleu', 'science'],
  ['ajedrez', 'الشطرنج', 'aš-šiṭranj', 'échecs', 'science'],
  ['fulano', 'فلان', 'fulān', 'untel', 'science'],
  ['hasta', 'حتى', 'ḥattā', 'jusqu’à', 'science'],
];

export const words = WORDS.map(([es, ar, translit, fr, field]) => ({
  id: `ab-${es}`,
  es,
  ar,
  translit,
  fr,
  field,
}));

const FIELD_LABELS = {
  cuisine: 'Cuisine et nourriture',
  maison: 'Maison et ville',
  travail: 'Travail et administration',
  science: 'Sciences et divers',
};

/** Spanish words that look Arabic and are not. */
const LATIN_TRAPS = [
  ['alto', 'haut', 'du latin altus'],
  ['algo', 'quelque chose', 'du latin aliquod'],
  ['alma', 'âme', 'du latin anima'],
  ['ala', 'aile', 'du latin ala'],
  ['alegre', 'joyeux', 'du latin alacer'],
  ['almendra', 'amande', 'du grec, via le latin'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Vous connaissez déjà des milliers de mots espagnols sans les avoir appris : ' +
    'l’arabe est la deuxième source du vocabulaire espagnol après le latin. ' +
    'C’est l’avantage le plus rentable de tout ce parcours, et un francophone ' +
    'ne l’a pas.',
  blocks: [
    {
      kind: 'text',
      title: 'La règle du al-',
      body: [
        'L’espagnol n’a pas emprunté سكر mais السكر : l’article arabe est resté ' +
          'collé au mot. C’est pourquoi tant de mots espagnols commencent par ' +
          'al-, et c’est une règle productive, pas une liste à apprendre.',
        'Devant un mot espagnol en al-, retirez l’article et cherchez la racine : ' +
          'almohada → مخدة, almacén → مخزن, alquiler → كراء. Neuf fois sur dix, ' +
          'vous connaissez déjà le mot.',
      ],
    },
    {
      kind: 'rules',
      title: 'L’article soudé, et son assimilation',
      intro:
        'Devant s, z, d, r, t, l’article arabe se prononce comme la consonne ' +
        'suivante. L’espagnol a gardé cette prononciation — d’où des mots qui ne ' +
        'commencent pas par al-.',
      rows: [
        { when: 'السكر', then: 'as-sukkar', ex: 'azúcar', gloss: 'sucre' },
        { when: 'الزيت', then: 'az-zayt', ex: 'aceite', gloss: 'huile' },
        { when: 'الرز', then: 'ar-ruzz', ex: 'arroz', gloss: 'riz' },
        { when: 'المخدة', then: 'al-mukhadda', ex: 'almohada', gloss: 'oreiller' },
        { when: 'المخزن', then: 'al-makhzan', ex: 'almacén', gloss: 'entrepôt' },
        { when: 'القصر', then: 'al-qaṣr', ex: 'alcázar', gloss: 'palais' },
      ],
      note:
        'azúcar et aceite ne commencent pas par al- justement à cause de cette ' +
        'assimilation : l’article s’est fondu dans le s et le z.',
    },
    {
      kind: 'text',
      title: 'Des mots qui vous parleront plus qu’à d’autres',
      body: [
        'Certains viennent du quotidien marocain plus que de l’arabe classique. ' +
          'almacén vient de المخزن, le mot que le Maroc emploie encore. alquiler ' +
          'vient de الكراء, exactement le mot de la darija. Et fulano, « untel », ' +
          'est simplement فلان.',
        'Autre surprise : hasta, l’un des mots-outils les plus courants de la ' +
          'langue, vient de حتى. Vous l’employez déjà tous les jours.',
      ],
    },
    {
      kind: 'examples',
      title: 'Les dix à reconnaître immédiatement',
      items: [
        { target: 'azúcar', gloss: 'sucre', note: 'السكر' },
        { target: 'aceite', gloss: 'huile', note: 'الزيت' },
        { target: 'arroz', gloss: 'riz', note: 'الرز' },
        { target: 'almohada', gloss: 'oreiller', note: 'المخدة' },
        { target: 'alquiler', gloss: 'loyer', note: 'الكراء' },
        { target: 'almacén', gloss: 'entrepôt', note: 'المخزن' },
        { target: 'aduana', gloss: 'douane', note: 'الديوان' },
        { target: 'limón', gloss: 'citron', note: 'ليمون' },
        { target: 'naranja', gloss: 'orange', note: 'نارنج' },
        { target: 'hasta', gloss: 'jusqu’à', note: 'حتى' },
      ],
    },
    {
      kind: 'table',
      title: 'Où ces mots se concentrent',
      intro:
        'Ils ne sont pas répartis au hasard : ils se groupent autour de la ' +
        'cuisine, de la maison, du travail et des chiffres. Autant de champs ' +
        'où vous partirez avec une longueur d’avance.',
      head: ['Domaine', 'Exemples'],
      rows: [
        ['Cuisine, agriculture', 'aceite, azúcar, arroz, naranja, azafrán'],
        ['Maison, ville', 'almohada, alfombra, azotea, alberca, barrio'],
        ['Travail, administration', 'almacén, alquiler, aduana, alcalde, tarea'],
        ['Sciences, chiffres', 'álgebra, cifra, alcohol, ajedrez'],
      ],
    },
    {
      kind: 'note',
      body:
        'Un garde-fou : tous les mots en al- ne viennent pas de l’arabe. alto ' +
        'vient du latin altus, algo de aliquod, alma de anima. La règle est un ' +
        'excellent réflexe, pas une preuve.',
    },
  ],
};

/**
 * Version arabe de la leçon. Même structure de blocs, pas une traduction mot à
 * mot : la version française explique l'arabe à qui ne le parle pas, celle-ci
 * s'adresse à quelqu'un qui le parle. Les exemples partent donc du mot arabe
 * connu, pas du mot espagnol.
 */
export const lessonAr = {
  intro:
    'أنت تعرف سلفاً آلاف الكلمات الإسبانية دون أن تتعلّمها: العربية هي المصدر ' +
    'الثاني لمفردات الإسبانية بعد اللاتينية. هذه أنفع ميزة في هذا المسار كلّه، ' +
    'ولا يملكها من يتعلّم انطلاقاً من الفرنسية.',
  blocks: [
    {
      kind: 'text',
      title: 'قاعدة الـ al-',
      body: [
        'الإسبانية لم تستعر «سكر» بل «السكر»: أداة التعريف العربية بقيت ملتصقة ' +
          'بالكلمة. لهذا تبدأ كلمات إسبانية كثيرة بـ al-، وهذه قاعدة منتجة لا ' +
          'قائمة تُحفظ.',
        'أمام كلمة إسبانية تبدأ بـ al-، انزع الأداة وابحث عن الجذر: ' +
          'almohada ← مخدة، almacén ← مخزن، alquiler ← كراء. في تسع حالات من ' +
          'عشر تكون الكلمة معروفة لديك أصلاً.',
      ],
    },
    {
      kind: 'rules',
      title: 'الأداة الملتصقة، وإدغامها',
      intro:
        'أمام س، ز، د، ر، ت تُنطق أداة التعريف مثل الحرف الذي يليها. وقد حافظت ' +
        'الإسبانية على هذا النطق — ومن هنا كلمات لا تبدأ بـ al-.',
      rows: [
        { when: 'السكر', then: 'as-sukkar', ex: 'azúcar', gloss: 'سكر' },
        { when: 'الزيت', then: 'az-zayt', ex: 'aceite', gloss: 'زيت' },
        { when: 'الرز', then: 'ar-ruzz', ex: 'arroz', gloss: 'أرز' },
        { when: 'المخدة', then: 'al-mukhadda', ex: 'almohada', gloss: 'مخدّة' },
        { when: 'المخزن', then: 'al-makhzan', ex: 'almacén', gloss: 'مخزن' },
        { when: 'القصر', then: 'al-qaṣr', ex: 'alcázar', gloss: 'قصر محصّن' },
      ],
      note:
        'azúcar وaceite لا تبدآن بـ al- بسبب هذا الإدغام تحديداً: ذابت الأداة ' +
        'في السين والزاي.',
    },
    {
      kind: 'text',
      title: 'كلمات ستخاطبك أكثر من غيرك',
      body: [
        'بعضها من اليومي المغربي أكثر منه من العربية الفصحى. almacén من ' +
          '«المخزن»، وهي الكلمة التي ما زال المغرب يستعملها. وalquiler من ' +
          '«الكراء»، وهي كلمة الدارجة بعينها. أما fulano فهي ببساطة «فلان».',
        'ومفاجأة أخرى: hasta، أحد أكثر أدوات الربط تداولاً في الإسبانية، من ' +
          '«حتى». أنت تستعملها كل يوم.',
      ],
    },
    {
      kind: 'examples',
      title: 'عشر كلمات تتعرّف عليها فوراً',
      items: [
        { target: 'azúcar', gloss: 'سكر', note: 'السكر' },
        { target: 'aceite', gloss: 'زيت', note: 'الزيت' },
        { target: 'arroz', gloss: 'أرز', note: 'الرز' },
        { target: 'almohada', gloss: 'مخدّة', note: 'المخدة' },
        { target: 'alquiler', gloss: 'كراء', note: 'الكراء' },
        { target: 'almacén', gloss: 'مخزن', note: 'المخزن' },
        { target: 'aduana', gloss: 'جمرك', note: 'الديوان' },
        { target: 'limón', gloss: 'ليمون', note: 'ليمون' },
        { target: 'naranja', gloss: 'برتقال', note: 'نارنج' },
        { target: 'hasta', gloss: 'حتى', note: 'حتى' },
      ],
    },
    {
      kind: 'table',
      title: 'أين تتجمّع هذه الكلمات',
      intro:
        'ليست موزّعة اعتباطاً: تتجمّع حول المطبخ والبيت والعمل والأرقام. وهي ' +
        'مجالات ستنطلق فيها بخطوة سابقة.',
      head: ['المجال', 'أمثلة'],
      rows: [
        ['المطبخ والزراعة', 'aceite, azúcar, arroz, naranja, azafrán'],
        ['البيت والمدينة', 'almohada, alfombra, azotea, alberca, barrio'],
        ['العمل والإدارة', 'almacén, alquiler, aduana, alcalde, tarea'],
        ['العلوم والأرقام', 'álgebra, cifra, alcohol, ajedrez'],
      ],
    },
    {
      kind: 'note',
      body:
        'تحذير ضروري: ليست كل كلمة تبدأ بـ al- من أصل عربي. alto من اللاتينية ' +
        'altus، وalgo من aliquod، وalma من anima. القاعدة حدس ممتاز، لا دليل ' +
        'قاطع.',
    },
  ],
};

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...originQuestions(),
    ...meaningQuestions(),
    ...matchQuestions(),
    ...originSorting(),
    ...fieldSorting(),
    ...gapQuestions(),
    ...cardQuestions(),
  ]);
}

/** Which Arabic word is this? The heart of the level. */
function originQuestions() {
  return words.map((word) => ({
    type: 'qcm',
    id: `ab-origin-${word.id}`,
    kicker: `« ${word.es} » (${word.fr}) vient de quel mot arabe ?`,
    prompt: { text: word.es, lang: LANG },
    audio: { text: word.es, lang: LANG },
    options: shuffle([
      { text: `${word.ar} — ${word.translit}`, correct: true },
      ...sample(
        words.filter((other) => other.id !== word.id),
        2
      ).map((other) => ({
        text: `${other.ar} — ${other.translit}`,
        why: t('explain.isSaid', { a: other.fr, b: other.es }),
      })),
    ]),
    explain: t('explain.fromArabic', {
      word: word.es,
      arabic: word.ar,
      translit: word.translit,
      meaning: tc(word.fr),
    }),
    reviewLabel: word.es,
    reviewLang: LANG,
  }));
}

/** The plain meaning, so the level still teaches vocabulary. */
function meaningQuestions() {
  return words.map((word) => ({
    type: 'qcm',
    id: `ab-mean-${word.id}`,
    kicker: 'Que veut dire ce mot ?',
    prompt: { text: word.es, lang: LANG },
    audio: { text: word.es, lang: LANG },
    options: shuffle([
      { text: word.fr, correct: true },
      ...sample(
        words.filter((other) => other.id !== word.id && other.fr !== word.fr),
        2
      ).map((other) => ({
        text: other.fr,
        why: t('explain.isSaid', { a: other.fr, b: other.es }),
      })),
    ]),
    explain: t('explain.equalsFrom', {
      word: word.es,
      meaning: tc(word.fr),
      arabic: word.ar,
      translit: word.translit,
    }),
    reviewLabel: word.es,
    reviewLang: LANG,
  }));
}

function matchQuestions() {
  return Object.keys(FIELD_LABELS)
    .map((field) => {
      const list = words.filter((word) => word.field === field);
      if (list.length < 4) return null;
      return {
        type: 'match',
        id: `ab-match-${field}`,
        kicker: 'Reliez chaque mot espagnol à son origine arabe',
        pairs: sample(list, Math.min(5, list.length)).map((word) => ({
          a: { text: word.ar },
          b: { text: word.es, lang: LANG },
          why: t('explain.gaveWord', { arabic: word.ar, word: word.es, meaning: tc(word.fr) }),
        })),
        explain: t('explain.fieldConcentration', { field: tc(FIELD_LABELS[field]) }),
        reviewLabel: FIELD_LABELS[field],
      };
    })
    .filter(Boolean);
}

/** Arabic or Latin? Stops the al- rule from becoming a superstition. */
function originSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `ab-sort-origin-${round}`,
    kicker: 'Ce mot vient-il de l’arabe ?',
    categories: [
      { id: 'ar', label: 'De l’arabe', hint: 'l’article al- est resté collé' },
      { id: 'la', label: 'Du latin', hint: 'la ressemblance est trompeuse' },
    ],
    items: shuffle([
      ...sample(words, 5).map((word) => ({
        id: word.id,
        text: word.es,
        lang: LANG,
        gloss: word.fr,
        cat: 'ar',
        why: t('explain.comesFrom', { word: word.es, arabic: word.ar, translit: word.translit }),
      })),
      ...sample(LATIN_TRAPS, 4).map(([es, fr, origin]) => ({
        id: `lt-${es}`,
        text: es,
        lang: LANG,
        gloss: fr,
        cat: 'la',
        why: t('explain.alTrap', { word: es, origin: tc(origin) }),
      })),
    ]),
    explain:
      'Le al- est un excellent réflexe, pas une preuve : quelques mots latins ' +
      'très courants commencent par al- sans rien devoir à l’arabe.',
    reviewLabel: 'origine des mots en al-',
  }));
}

function fieldSorting() {
  return [0, 1].map((round) => {
    const chosen = sample(Object.keys(FIELD_LABELS), 3);
    return {
      type: 'sort',
      id: `ab-sort-field-${round}`,
      kicker: 'À quel domaine appartient ce mot ?',
      categories: chosen.map((field) => ({ id: field, label: FIELD_LABELS[field] })),
      items: chosen.flatMap((field) =>
        sample(
          words.filter((word) => word.field === field),
          3
        ).map((word) => ({
          id: word.id,
          text: word.es,
          lang: LANG,
          gloss: word.fr,
          cat: field,
          why: t('explain.belongsTo', {
            word: word.es,
            meaning: tc(word.fr),
            field: tc(FIELD_LABELS[field]).toLowerCase(),
          }),
        }))
      ),
      explain:
        'Ces mots se groupent par domaine — cuisine, maison, travail, chiffres — ' +
        'ce qui les rend plus faciles à retrouver au moment utile.',
      reviewLabel: chosen.map((f) => FIELD_LABELS[f]).join(', '),
    };
  });
}

/** [before, after, answer, wrong, translation, why] */
const GAPS = [
  ['Un café con ', ', por favor.', 'azúcar', 'aceite', 'Un café avec du sucre, s’il vous plaît.',
    'azúcar vient de السكر ; aceite, c’est l’huile (الزيت).'],
  ['El ', ' del piso es muy caro.', 'alquiler', 'almacén', 'Le loyer de l’appartement est très cher.',
    'alquiler vient de الكراء, exactement le mot de la darija.'],
  ['Necesito una ', ' nueva.', 'almohada', 'alfombra', 'J’ai besoin d’un nouvel oreiller.',
    'almohada vient de المخدة ; alfombra, c’est le tapis.'],
  ['Tenemos que pasar por la ', '.', 'aduana', 'azotea', 'Nous devons passer par la douane.',
    'aduana vient de الديوان.'],
  ['Voy a comprar ', ' y pollo.', 'arroz', 'arroba', 'Je vais acheter du riz et du poulet.',
    'arroz vient de الرز.'],
  ['Me gusta el zumo de ', '.', 'naranja', 'limón', 'J’aime le jus d’orange.',
    'naranja vient de نارنج, limón de ليمون.'],
  ['Trabaja en un ', ' de muebles.', 'almacén', 'alcázar', 'Il travaille dans un entrepôt de meubles.',
    'almacén vient de المخزن.'],
  ['Te espero ', ' las ocho.', 'hasta', 'desde', 'Je t’attends jusqu’à huit heures.',
    'hasta vient de حتى — un des mots les plus courants de l’espagnol.'],
  ['El cielo está muy ', ' hoy.', 'azul', 'alto', 'Le ciel est très bleu aujourd’hui.',
    'azul vient de لازورد ; alto, lui, vient du latin altus.'],
  ['Esta ', ' es difícil de terminar.', 'tarea', 'taza', 'Cette tâche est difficile à terminer.',
    'tarea vient de طريحة, taza de طاسة.'],
];

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `ab-gap-${index}`,
    kicker: 'Complétez la phrase',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: shuffle([{ text: answer }, { text: wrong, why }]),
    hint: why,
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why: tc(why) }),
    reviewLabel: answer,
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return words.map((word) => ({
    type: 'flashcard',
    id: `ab-card-${word.id}`,
    front: { text: word.ar },
    hint: 'Quel mot espagnol en vient ?',
    back: { text: word.es, lang: LANG },
    note: `${word.translit} — ${word.fr}`,
    audio: { text: word.es, lang: LANG },
    reviewLabel: word.es,
    reviewLang: LANG,
  }));
}
