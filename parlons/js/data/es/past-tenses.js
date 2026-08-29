/**
 * Spanish level 3 — present, and the two past tenses.
 *
 * A French speaker starts with an enormous advantage here that most courses
 * fail to state plainly: the indefinido/imperfecto split maps almost exactly
 * onto passé composé/imparfait. So the lesson leads with the mapping that
 * works, then spends its effort on the two places where it breaks — Spanish
 * uses the simple past where French would reach for the passé composé, and
 * a handful of verbs change meaning depending on the tense.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'es';

/* ------------------------------------------------------------ conjugation */

const PRONOUNS = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];

/** Regular endings, the three families. */
const REGULAR = {
  presente: {
    ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    ir: ['o', 'es', 'e', 'imos', 'ís', 'en'],
  },
  indefinido: {
    ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
  },
  imperfecto: {
    ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
  },
};

/** [infinitive, french] */
const VERBS = [
  ['hablar', 'parler'],
  ['trabajar', 'travailler'],
  ['comprar', 'acheter'],
  ['comer', 'manger'],
  ['beber', 'boire'],
  ['aprender', 'apprendre'],
  ['vivir', 'vivre'],
  ['escribir', 'écrire'],
  ['abrir', 'ouvrir'],
];

function conjugate(infinitive, tense, person) {
  const family = infinitive.slice(-2);
  return infinitive.slice(0, -2) + REGULAR[tense][family][person];
}

/** The irregulars you cannot avoid in the indefinido. */
const IRREGULAR = [
  ['ser / ir', 'fui', 'être / aller', 'Les deux verbes ont le même passé simple.'],
  ['tener', 'tuve', 'avoir', 'Radical tuv- pour tout le passé simple.'],
  ['estar', 'estuve', 'être (situation)', 'Radical estuv-.'],
  ['hacer', 'hice', 'faire', 'Radical hic- / hiz-.'],
  ['poder', 'pude', 'pouvoir', 'Radical pud-.'],
  ['poner', 'puse', 'mettre', 'Radical pus-.'],
  ['saber', 'supe', 'savoir', 'Radical sup-.'],
  ['querer', 'quise', 'vouloir', 'Radical quis-.'],
  ['venir', 'vine', 'venir', 'Radical vin-.'],
  ['decir', 'dije', 'dire', 'Radical dij-.'],
  ['dar', 'di', 'donner', 'Passé simple très court.'],
  ['ver', 'vi', 'voir', 'Passé simple très court.'],
];

/** Only three verbs are irregular in the imperfecto. All of them. */
const IMPERFECT_IRREGULAR = [
  ['ser', 'era', 'être'],
  ['ir', 'iba', 'aller'],
  ['ver', 'veía', 'voir'],
];

/* -------------------------------------------------------- time expressions */

/** [marker, translation, tense, why] */
const MARKERS = [
  ['ayer', 'hier', 'indefinido', 'Un moment précis, et clos : hier est fini.'],
  ['anoche', 'hier soir', 'indefinido', 'Un moment précis, et clos : la soirée est terminée.'],
  ['el año pasado', 'l’an dernier', 'indefinido', 'La période est close : l’an dernier est fini, on ne peut plus rien y ajouter.'],
  ['la semana pasada', 'la semaine dernière', 'indefinido', 'La période est close : la semaine dernière est terminée.'],
  ['de repente', 'soudain', 'indefinido', 'Une rupture : quelque chose survient et coupe le décor en cours.'],
  ['en 2019', 'en 2019', 'indefinido', 'Une date précise et révolue : rien ne relie 2019 au moment où vous parlez.'],
  ['dos veces', 'deux fois', 'indefinido', 'Un nombre de fois : l’action est comptée, donc finie.'],

  ['todos los días', 'tous les jours', 'imperfecto', 'Une habitude, donc une action répétée sans début ni fin marqués.'],
  ['siempre', 'toujours', 'imperfecto', 'Une habitude : l’action n’a pas de borne, elle décrit un état de choses.'],
  ['a menudo', 'souvent', 'imperfecto', 'Une fréquence, pas un événement daté : c’est le décor, donc l’imperfecto.'],
  ['mientras', 'pendant que', 'imperfecto', 'mientras plante le décor pendant lequel un autre événement survient.'],
  ['antes', 'avant, autrefois', 'imperfecto', 'Un état ancien, sans début ni fin marqués : une description, pas un fait.'],
  ['cuando era niño', 'quand j’étais enfant', 'imperfecto', 'Une période sans bord net : on décrit une époque, on ne date pas un événement.'],
  ['normalmente', 'd’habitude', 'imperfecto', 'Ce qui se passait normalement : une habitude, jamais un fait ponctuel.'],
];

/** Verbs whose meaning shifts with the tense. [verb, imperfect, preterite] */
export const MEANING_SHIFTS = [
  ['saber', 'savoir (je savais déjà)', 'apprendre (j’ai su, découvert)'],
  ['conocer', 'connaître (je connaissais)', 'rencontrer pour la première fois'],
  ['querer', 'vouloir (j’en avais envie)', 'essayer (et parfois refuser : no quise = j’ai refusé)'],
  ['poder', 'pouvoir (j’en étais capable)', 'réussir à (j’ai pu, j’y suis arrivé)'],
  ['tener', 'avoir (je possédais)', 'recevoir, obtenir'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Bonne nouvelle d’emblée : le partage entre les deux passés espagnols ' +
    'recouvre presque exactement celui du français entre passé composé et ' +
    'imparfait. Là où un anglophone souffre, vous avez déjà l’intuition.',
  blocks: [
    {
      kind: 'text',
      title: 'La correspondance qui marche',
      body: [
        'L’indefinido correspond au passé composé français : une action ' +
          'précise, arrivée à un moment donné, et finie. Ayer comí paella = ' +
          '« hier, j’ai mangé une paella ».',
        'L’imperfecto correspond à l’imparfait : le décor, l’habitude, la ' +
          'description, ce qui était en train de se passer. Cuando era niño, ' +
          'comía paella todos los domingos.',
        'Gardez ce réflexe : traduisez mentalement en français, et prenez le ' +
          'temps correspondant. Vous serez juste dans la grande majorité des cas.',
      ],
    },
    {
      kind: 'rules',
      title: 'Les mots qui décident à votre place',
      intro:
        'Certains compléments de temps imposent le temps du verbe. Les repérer ' +
        'suffit souvent à trancher sans réfléchir.',
      rows: [
        { when: 'ayer, anoche, el año pasado', then: 'indefinido', ex: 'Ayer comí paella.', gloss: 'Hier j’ai mangé une paella.' },
        { when: 'de repente', then: 'indefinido : une rupture', ex: 'De repente, sonó el teléfono.', gloss: 'Soudain, le téléphone a sonné.' },
        { when: 'dos veces, tres veces', then: 'indefinido : c’est compté, donc fini', ex: 'Fui dos veces.', gloss: 'J’y suis allé deux fois.' },
        { when: 'todos los días, siempre', then: 'imperfecto : une habitude', ex: 'Siempre comía allí.', gloss: 'Je mangeais toujours là-bas.' },
        { when: 'mientras', then: 'imperfecto : le décor', ex: 'Mientras comía, llegó Ana.', gloss: 'Pendant que je mangeais, Ana est arrivée.' },
        { when: 'cuando era niño', then: 'imperfecto : période sans bord', ex: 'Cuando era niño, vivía en Lyon.', gloss: 'Enfant, j’habitais à Lyon.' },
      ],
      note:
        'La phrase type mélange les deux : mientras comía (le décor, imperfecto), ' +
        'llegó Ana (l’événement, indefinido). C’est exactement la mécanique du ' +
        'français « pendant que je mangeais, Ana est arrivée ».',
    },
    {
      kind: 'table',
      title: 'Les terminaisons régulières',
      intro: 'Trois familles, et les verbes en -er et -ir se conjuguent pareil aux deux passés.',
      head: ['', '-ar (hablar)', '-er (comer)', '-ir (vivir)'],
      rows: [
        ['Présent, yo', 'hablo', 'como', 'vivo'],
        ['Présent, nosotros', 'hablamos', 'comemos', 'vivimos'],
        ['Indefinido, yo', 'hablé', 'comí', 'viví'],
        ['Indefinido, él', 'habló', 'comió', 'vivió'],
        ['Indefinido, ellos', 'hablaron', 'comieron', 'vivieron'],
        ['Imperfecto, yo', 'hablaba', 'comía', 'vivía'],
        ['Imperfecto, nosotros', 'hablábamos', 'comíamos', 'vivíamos'],
      ],
    },
    {
      kind: 'note',
      body:
        'Un piège d’accent : hablo (je parle) et habló (il a parlé) ne diffèrent ' +
        'que par l’accent écrit. Comme au niveau 1 : l’accent n’est pas décoratif, ' +
        'il change la personne et le temps.',
    },
    {
      kind: 'examples',
      title: 'L’imparfait n’a que trois irréguliers',
      intro: 'Trois. C’est tout, dans toute la langue.',
      items: [
        { target: 'era', gloss: 'j’étais (ser)' },
        { target: 'iba', gloss: 'j’allais (ir)' },
        { target: 'veía', gloss: 'je voyais (ver)' },
      ],
    },
    {
      kind: 'table',
      title: 'Le passé simple, lui, est irrégulier — et incontournable',
      intro: 'Ces douze-là sont les plus fréquents de la langue. Ils s’apprennent par cœur.',
      head: ['Verbe', '1ʳᵉ personne', 'Sens'],
      rows: IRREGULAR.map(([infinitive, form, french]) => [infinitive, form, french]),
    },
    {
      kind: 'text',
      title: 'Là où la correspondance avec le français casse',
      body: [
        'Premier décalage : en Espagne comme en Amérique, l’indefinido s’emploie ' +
          'plus largement que le passé simple français, qui a quasiment disparu à ' +
          'l’oral. Là où vous diriez « j’ai vu ce film l’an dernier », l’espagnol ' +
          'dit vi esa película el año pasado.',
        'Deuxième décalage, plus subtil : quelques verbes changent de sens selon ' +
          'le temps. Sabía veut dire « je savais » ; supe veut dire « j’ai appris ». ' +
          'Conocía, « je connaissais » ; conocí, « j’ai rencontré ».',
      ],
    },
    {
      kind: 'table',
      title: 'Les verbes qui changent de sens',
      head: ['Verbe', 'à l’imperfecto', 'à l’indefinido'],
      rows: MEANING_SHIFTS.map(([verb, imperfect, preterite]) => [verb, imperfect, preterite]),
    },
  ],
};

/**
 * Version arabe. La version française s'appuie sur une correspondance directe
 * (passé composé / imparfait) que l'arabe n'offre pas. Elle est remplacée ici
 * par le couple كان يفعل / فعل, qui rend le même service : l'arabe distingue
 * bien l'action ponctuelle du cadre, simplement par un autre moyen.
 */
export const lessonAr = {
  intro:
    'الإسبانية تملك ماضيين، والعربية تملك الوسيلة نفسها بشكل آخر: «فعل» ' +
    'مقابل «كان يفعل». فالتمييز مألوف لديك؛ يبقى أن تتعلّم كيف تعبّر عنه ' +
    'بالإسبانية.',
  blocks: [
    {
      kind: 'text',
      title: 'التقابل الذي يعمل',
      body: [
        'الـ indefinido يقابل «فعل»: حدث محدّد، وقع في لحظة معيّنة، وانتهى. ' +
          'Ayer comí paella = «أمس أكلت بايّيا».',
        'والـ imperfecto يقابل «كان يفعل»: الإطار، والعادة، والوصف، وما كان ' +
          'جارياً. Cuando era niño, comía paella todos los domingos = «حين كنت ' +
          'طفلاً، كنت آكل البايّيا كل أحد».',
        'احتفظ بهذا الانعكاس: ترجم الجملة ذهنياً إلى العربية، وانظر أتقول ' +
          '«فعل» أم «كان يفعل». ستصيب في الغالبية العظمى من الحالات.',
      ],
    },
    {
      kind: 'rules',
      title: 'الكلمات التي تقرّر عنك',
      intro:
        'بعض ظروف الزمن تفرض زمن الفعل. ورصدها يكفي غالباً للحسم دون تفكير.',
      rows: [
        { when: 'ayer, anoche, el año pasado', then: 'indefinido', ex: 'Ayer comí paella.', gloss: 'أمس أكلت بايّيا.' },
        { when: 'de repente', then: 'indefinido: انقطاع', ex: 'De repente, sonó el teléfono.', gloss: 'فجأة رنّ الهاتف.' },
        { when: 'dos veces, tres veces', then: 'indefinido: معدود، إذن منتهٍ', ex: 'Fui dos veces.', gloss: 'ذهبت مرّتين.' },
        { when: 'todos los días, siempre', then: 'imperfecto: عادة', ex: 'Siempre comía allí.', gloss: 'كنت آكل هناك دائماً.' },
        { when: 'mientras', then: 'imperfecto: الإطار', ex: 'Mientras comía, llegó Ana.', gloss: 'بينما كنت آكل، وصلت آنا.' },
        { when: 'cuando era niño', then: 'imperfecto: مدّة بلا حدّ', ex: 'Cuando era niño, vivía en Tánger.', gloss: 'حين كنت طفلاً، كنت أسكن طنجة.' },
      ],
      note:
        'الجملة النموذجية تجمع الاثنين: mientras comía (الإطار، imperfecto)، ' +
        'llegó Ana (الحدث، indefinido). وهي بالضبط آلية «بينما كنت آكل، وصلت آنا».',
    },
    {
      kind: 'table',
      title: 'النهايات المنتظمة',
      intro: 'ثلاث عائلات، والأفعال في er- وir- تُصرَّف بالطريقة نفسها في الماضيين.',
      head: ['', '‏ar- (hablar)', '‏er- (comer)', '‏ir- (vivir)'],
      rows: [
        ['حاضر، yo', 'hablo', 'como', 'vivo'],
        ['حاضر، nosotros', 'hablamos', 'comemos', 'vivimos'],
        ['Indefinido، yo', 'hablé', 'comí', 'viví'],
        ['Indefinido، él', 'habló', 'comió', 'vivió'],
        ['Indefinido، ellos', 'hablaron', 'comieron', 'vivieron'],
        ['Imperfecto، yo', 'hablaba', 'comía', 'vivía'],
        ['Imperfecto، nosotros', 'hablábamos', 'comíamos', 'vivíamos'],
      ],
    },
    {
      kind: 'note',
      body:
        'فخّ في علامة النبر: hablo (أتكلّم) وhabló (تكلّم) لا يفترقان إلا بها. ' +
        'كما في المستوى الأول: العلامة ليست زينة، بل تغيّر الشخص والزمن.',
    },
    {
      kind: 'examples',
      title: 'للـ imperfecto ثلاثة شواذّ فقط',
      intro: 'ثلاثة. هذا كل شيء، في اللغة كلّها.',
      items: [
        { target: 'era', gloss: 'كنت (ser)' },
        { target: 'iba', gloss: 'كنت أذهب (ir)' },
        { target: 'veía', gloss: 'كنت أرى (ver)' },
      ],
    },
    {
      kind: 'table',
      title: 'أما الـ indefinido فشاذّ، ولا مفرّ منه',
      intro: 'هذه الاثنا عشر هي الأكثر تواتراً في اللغة. تُحفظ عن ظهر قلب.',
      head: ['الفعل', 'المتكلّم المفرد'],
      rows: IRREGULAR.map(([infinitive, form]) => [infinitive, form]),
    },
    {
      kind: 'text',
      title: 'أين ينكسر التقابل',
      body: [
        'فرق أول: الـ indefinido يُستعمل بسخاء في إسبانيا وأمريكا معاً. حيث ' +
          'تقول «شاهدت هذا الفيلم العام الماضي»، تقول الإسبانية vi esa película ' +
          'el año pasado.',
        'وفرق ثانٍ، أدقّ: بعض الأفعال تغيّر معناها حسب الزمن. sabía تعني «كنت ' +
          'أعرف»؛ وsupe تعني «عرفت، اكتشفت». conocía «كنت أعرفه»؛ وconocí ' +
          '«تعرّفت عليه».',
      ],
    },
    {
      kind: 'table',
      title: 'الأفعال التي تغيّر معناها',
      head: ['الفعل', 'في الـ imperfecto', 'في الـ indefinido'],
      rows: MEANING_SHIFTS.map(([verb, imperfect, preterite]) => [verb, imperfect, preterite]),
    },
  ],
};

/* -------------------------------------------------------------- sentences */

/** [before, after, answer, translation, why, distractor] */
const GAPS = [
  ['Ayer ', ' paella en un restaurante.', 'comí', 'Hier j’ai mangé une paella au restaurant.', 'ayer : moment précis et fini → indefinido.', 'comía'],
  ['Cuando era niño, ', ' en Lyon.', 'vivía', 'Quand j’étais enfant, j’habitais à Lyon.', 'Une période sans bord net → imperfecto.', 'viví'],
  ['Mientras ', ', llegó Ana.', 'comía', 'Pendant que je mangeais, Ana est arrivée.', 'mientras plante le décor → imperfecto.', 'comí'],
  ['De repente, ', ' el teléfono.', 'sonó', 'Soudain, le téléphone a sonné.', 'de repente marque une rupture → indefinido.', 'sonaba'],
  ['Todos los días ', ' a las siete.', 'trabajaba', 'Tous les jours je travaillais à sept heures.', 'todos los días : habitude → imperfecto.', 'trabajé'],
  ['El año pasado ', ' a España.', 'fui', 'L’an dernier je suis allé en Espagne.', 'el año pasado : période fermée → indefinido.', 'iba'],
  ['Antes ', ' mucho café.', 'bebía', 'Avant je buvais beaucoup de café.', 'antes : état ancien → imperfecto.', 'bebí'],
  ['Anoche ', ' una carta.', 'escribí', 'Hier soir j’ai écrit une lettre.', 'anoche : moment fini → indefinido.', 'escribía'],
  ['Siempre ', ' en esa tienda.', 'compraba', 'J’achetais toujours dans ce magasin.', 'siempre : habitude → imperfecto.', 'compré'],
  ['La semana pasada ', ' a mi hermana.', 'vi', 'La semaine dernière j’ai vu ma sœur.', 'la semana pasada : fermé → indefinido.', 'veía'],
  ['Ayer ', ' a Ana en el parque.', 'conocí', 'Hier j’ai rencontré Ana au parc.', 'conocer à l’indefinido = faire connaissance.', 'conocía'],
  ['Yo no ', ' que estabas aquí.', 'sabía', 'Je ne savais pas que tu étais là.', 'saber à l’imperfecto = savoir déjà.', 'supe'],
];

const SENTENCES = [
  [['Ayer', 'comí', 'paella'], 'Hier, j’ai mangé une paella.', 'ayer impose l’indefinido.'],
  [['Cuando', 'era', 'niño', 'vivía', 'en', 'Lyon'], 'Quand j’étais enfant, j’habitais à Lyon.', 'Les deux verbes décrivent : imperfecto.'],
  [['Mientras', 'comía', 'llegó', 'Ana'], 'Pendant que je mangeais, Ana est arrivée.', 'Le décor à l’imperfecto, l’événement à l’indefinido.'],
  [['El', 'año', 'pasado', 'fui', 'a', 'España'], 'L’an dernier, je suis allé en Espagne.', 'Période fermée : indefinido.'],
  [['Siempre', 'trabajaba', 'los', 'lunes'], 'Je travaillais toujours le lundi.', 'siempre : habitude, donc imperfecto.'],
  [['De', 'repente', 'sonó', 'el', 'teléfono'], 'Soudain, le téléphone a sonné.', 'Une rupture : indefinido.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...markerSorting(),
    ...gapQuestions(),
    ...conjugationQuestions(),
    ...irregularQuestions(),
    ...shiftQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

/** Which tense does this time expression call for? */
function markerSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `past-sort-${round}`,
    kicker: 'Ce complément de temps appelle quel passé ?',
    categories: [
      { id: 'indefinido', label: 'Indefinido', hint: 'fini, daté — « j’ai fait »' },
      { id: 'imperfecto', label: 'Imperfecto', hint: 'décor, habitude — « je faisais »' },
    ],
    items: sampleBalanced(MARKERS, 8, ([, , tense]) => tense).map(
      ([marker, translation, tense, why]) => ({
        id: `marker-${marker}`,
        text: marker,
        lang: LANG,
        gloss: translation,
        cat: tense,
        why,
      })
    ),
    explain:
      'Repérer le complément de temps suffit à trancher dans la plupart des phrases.',
    reviewLabel: 'indefinido ou imperfecto',
  }));
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, translation, why, distractor], index) => ({
    type: 'gap',
    id: `past-gap-${index}`,
    kicker: 'Quel temps ?',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: [{ text: answer }, { text: distractor, why }],
    hint: why,
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why }),
    reviewLabel: `${before}${answer}${after}`,
    reviewLang: LANG,
  }));
}

/** Regular endings, drilled across the three tenses. */
function conjugationQuestions() {
  const tenses = [
    ['presente', 'au présent'],
    ['indefinido', 'à l’indefinido'],
    ['imperfecto', 'à l’imperfecto'],
  ];
  return VERBS.flatMap((entry) =>
    tenses.flatMap(([tense, label]) =>
      [0, 2, 5].map((person) => {
        const right = conjugate(entry[0], tense, person);
        const others = tenses
          .filter(([other]) => other !== tense)
          .map(([other]) => conjugate(entry[0], other, person));
        return {
          type: 'qcm',
          id: `past-conj-${entry[0]}-${tense}-${person}`,
          kicker: `${entry[0]} (${entry[1]}) — ${PRONOUNS[person]}, ${label}`,
          prompt: { text: `${PRONOUNS[person]} …`, lang: LANG },
          options: shuffle(
            [
              { text: right, lang: LANG, correct: true },
              ...others.map((form) => ({
                text: form,
                lang: LANG,
                why: t('explain.existsButNot', { form, label }),
              })),
            ].filter((o, i, all) => all.findIndex((x) => x.text === o.text) === i)
          ),
          explain: t('explain.conjugated', { pronoun: PRONOUNS[person], form: right }),
          reviewLabel: right,
          reviewLang: LANG,
        };
      })
    )
  );
}

/** The twelve indefinido irregulars, plus the three imperfecto ones. */
function irregularQuestions() {
  const preterite = IRREGULAR.map(([infinitive, form, french, note]) => ({
    type: 'qcm',
    id: `past-irr-${infinitive}`,
    kicker: `${infinitive} (${french}) — « yo », à l’indefinido`,
    prompt: { text: infinitive, lang: LANG },
    options: shuffle([
      { text: form, lang: LANG, correct: true },
      ...sample(
        IRREGULAR.filter(([other]) => other !== infinitive),
        2
      ).map(([otherInf, otherForm, otherFr]) => ({
        text: otherForm,
        lang: LANG,
        why: t('explain.preteriteOf', { form: otherForm, verb: otherInf, meaning: otherFr }),
      })),
    ]),
    explain: t('explain.withNote', { a: infinitive, b: `← ${form}`, note }),
    reviewLabel: `${infinitive} → ${form}`,
    reviewLang: LANG,
  }));

  const imperfect = IMPERFECT_IRREGULAR.map(([infinitive, form, french]) => ({
    type: 'qcm',
    id: `past-imp-irr-${infinitive}`,
    kicker: `${infinitive} (${french}) — « yo », à l’imperfecto`,
    prompt: { text: infinitive, lang: LANG },
    options: shuffle([
      { text: form, lang: LANG, correct: true },
      ...IMPERFECT_IRREGULAR.filter(([other]) => other !== infinitive).map(
        ([otherInf, otherForm]) => ({
          text: otherForm,
          lang: LANG,
          why: t('explain.imperfectOf', { form: otherForm, verb: otherInf }),
        })
      ),
    ]),
    explain: t('explain.onlyThree', { verb: infinitive, form }),
    reviewLabel: `${infinitive} → ${form}`,
    reviewLang: LANG,
  }));

  return [...preterite, ...imperfect];
}

/** Verbs whose meaning depends on the tense. */
function shiftQuestions() {
  return MEANING_SHIFTS.flatMap(([verb, imperfect, preterite]) => [
    {
      type: 'qcm',
      id: `past-shift-imp-${verb}`,
      kicker: `« ${imperfect} » — quel temps de ${verb} ?`,
      prompt: { text: verb, lang: LANG },
      options: shuffle([
        { text: 'imperfecto', correct: true },
        { text: 'indefinido', why: t('explain.atIndefinido', { verb, meaning: preterite }) },
      ]),
      explain: t('explain.tenseShift', { verb, imp: imperfect, ind: preterite }),
      reviewLabel: verb,
      reviewLang: LANG,
    },
    {
      type: 'qcm',
      id: `past-shift-ind-${verb}`,
      kicker: `« ${preterite} » — quel temps de ${verb} ?`,
      prompt: { text: verb, lang: LANG },
      options: shuffle([
        { text: 'indefinido', correct: true },
        { text: 'imperfecto', why: t('explain.atImperfecto', { verb, meaning: imperfect }) },
      ]),
      explain: t('explain.tenseShift', { verb, imp: imperfect, ind: preterite }),
      reviewLabel: verb,
      reviewLang: LANG,
    },
  ]);
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `past-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return [
    ...IRREGULAR.map(([infinitive, form, french, note]) => ({
      type: 'flashcard',
      id: `past-card-${infinitive}`,
      front: { text: `${infinitive} — ${french}`, lang: LANG },
      hint: 'Passé simple, 1ʳᵉ personne',
      back: { text: form, lang: LANG },
      note,
      audio: { text: form, lang: LANG },
      reviewLabel: `${infinitive} → ${form}`,
      reviewLang: LANG,
    })),
    ...MEANING_SHIFTS.map(([verb, imperfect, preterite]) => ({
      type: 'flashcard',
      id: `past-card-shift-${verb}`,
      front: { text: verb, lang: LANG },
      hint: 'Le sens change avec le temps',
      back: { text: `imperfecto → ${imperfect} · indefinido → ${preterite}` },
      audio: { text: verb, lang: LANG },
      reviewLabel: verb,
      reviewLang: LANG,
    })),
  ];
}
