/**
 * Spanish level 2 — gender, articles and agreement.
 *
 * The hard part for a French speaker is not the rule (-o masculine, -a
 * feminine, far more regular than French) but the words whose gender does not
 * match the French one. "Une voiture" is `el coche`; "le lait" is `la leche`.
 * The exercises therefore spend their weight on mismatches and on the small
 * set of real exceptions, not on drilling `la casa`.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'es';

/* ------------------------------------------------------------------ words */

/** [es, fr, gender, note?] — `note` explains why it is worth knowing. */
const NOUNS = [
  // réguliers, pour asseoir la règle
  ['libro', 'livre', 'm'],
  ['mesa', 'table', 'f'],
  ['perro', 'chien', 'm'],
  ['ventana', 'fenêtre', 'f'],
  ['queso', 'fromage', 'm'],
  ['puerta', 'porte', 'f'],
  ['vaso', 'verre', 'm'],
  ['silla', 'chaise', 'f'],

  // genre inverse du français : le vrai piège
  ['coche', 'voiture', 'm', 'Féminin en français, masculin en espagnol.'],
  ['leche', 'lait', 'f', 'Masculin en français, féminin en espagnol.'],
  ['mar', 'mer', 'm', 'Féminin en français, masculin en espagnol.'],
  ['sangre', 'sang', 'f', 'Masculin en français, féminin en espagnol.'],
  ['árbol', 'arbre', 'm', 'Masculin dans les deux, mais la finale trompe.'],
  ['flor', 'fleur', 'f'],
  ['nariz', 'nez', 'f', 'Masculin en français, féminin en espagnol.'],
  ['diente', 'dent', 'm', 'Féminin en français, masculin en espagnol.'],
  ['viaje', 'voyage', 'm'],
  ['sal', 'sel', 'f', 'Masculin en français, féminin en espagnol.'],
  ['miel', 'miel', 'f', 'Masculin en français, féminin en espagnol.'],
  ['puente', 'pont', 'm'],
  ['calor', 'chaleur', 'm', 'Féminin en français, masculin en espagnol.'],
  ['color', 'couleur', 'm', 'Féminin en français, masculin en espagnol.'],
  ['dolor', 'douleur', 'm', 'Féminin en français, masculin en espagnol.'],
  ['nube', 'nuage', 'f', 'Masculin en français, féminin en espagnol.'],
  ['sonrisa', 'sourire', 'f', 'Masculin en français, féminin en espagnol.'],
  ['minuto', 'minute', 'm', 'Féminin en français, masculin en espagnol.'],
  ['coste', 'coût', 'm'],

  // -a masculins (mots d'origine grecque en -ma)
  ['problema', 'problème', 'm', 'En -ma : masculin malgré le a final.'],
  ['sistema', 'système', 'm', 'En -ma : masculin malgré le a final.'],
  ['tema', 'thème, sujet', 'm', 'En -ma : masculin malgré le a final.'],
  ['programa', 'programme', 'm', 'En -ma : masculin malgré le a final.'],
  ['idioma', 'langue', 'm', 'En -ma : masculin malgré le a final.'],
  ['clima', 'climat', 'm', 'En -ma : masculin malgré le a final.'],
  ['mapa', 'carte', 'm', 'Masculin, malgré le a final.'],
  ['día', 'jour', 'm', 'Masculin, malgré le a final.'],
  ['sofá', 'canapé', 'm', 'Masculin, malgré le a final.'],

  // -o féminins
  ['mano', 'main', 'f', 'Féminin, malgré le o final.'],
  ['foto', 'photo', 'f', 'Abrégé de fotografía : féminin.'],
  ['moto', 'moto', 'f', 'Abrégé de motocicleta : féminin.'],

  // féminins qui prennent "el" au singulier
  ['agua', 'eau', 'f', 'Féminin, mais on dit el agua : le a tonique appelle el.'],
  ['águila', 'aigle', 'f', 'Féminin, mais on dit el águila.'],
  ['aula', 'salle de classe', 'f', 'Féminin, mais on dit el aula.'],
  ['hambre', 'faim', 'f', 'Féminin, mais on dit el hambre.'],
];

export const nouns = NOUNS.map(([es, fr, gender, note]) => ({
  id: `n-${es}`,
  es,
  fr,
  gender,
  note,
}));

/** Nouns that take `el` in the singular despite being feminine. */
const EL_FEMININE = new Set(['agua', 'águila', 'aula', 'hambre']);

function article(noun, { definite = true, plural = false } = {}) {
  if (!plural && noun.gender === 'f' && EL_FEMININE.has(noun.es)) {
    return definite ? 'el' : 'un';
  }
  if (definite) {
    if (plural) return noun.gender === 'm' ? 'los' : 'las';
    return noun.gender === 'm' ? 'el' : 'la';
  }
  if (plural) return noun.gender === 'm' ? 'unos' : 'unas';
  return noun.gender === 'm' ? 'un' : 'una';
}

function pluralOf(word) {
  if (/[aeiouáéíóú]$/.test(word)) return `${word}s`;
  if (word.endsWith('z')) return `${word.slice(0, -1)}ces`;
  // Adding a syllable moves the stress rule, so the written accent goes away.
  if (/ción$/.test(word)) return `${word.slice(0, -4)}ciones`;
  return `${word}es`;
}

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Le genre espagnol est bien plus régulier que le français : la terminaison ' +
    'le donne presque toujours. La difficulté est ailleurs — dans les mots dont ' +
    'le genre n’est pas celui du français, et dans une poignée d’exceptions qui ' +
    'reviennent tout le temps.',
  blocks: [
    {
      kind: 'rules',
      title: 'La règle, et elle marche',
      intro: 'Dans l’immense majorité des cas, la dernière lettre suffit à décider.',
      rows: [
        { when: 'Finale en -o', then: 'masculin', ex: 'el libro', gloss: 'le livre' },
        { when: 'Finale en -a', then: 'féminin', ex: 'la mesa', gloss: 'la table' },
        { when: 'Finale en -ción, -sión', then: 'féminin, toujours', ex: 'la estación', gloss: 'la gare' },
        { when: 'Finale en -dad, -tad', then: 'féminin, toujours', ex: 'la ciudad', gloss: 'la ville' },
        { when: 'Finale en -or', then: 'masculin', ex: 'el color', gloss: 'la couleur' },
        { when: 'Finale en -ista', then: 'des deux, selon la personne', ex: 'el / la artista', gloss: 'l’artiste' },
      ],
      note:
        'Contrairement au français, il n’y a quasiment pas de mots dont il faut ' +
        'retenir le genre au cas par cas. Concentrez-vous sur les exceptions ci-dessous.',
    },
    {
      kind: 'table',
      title: 'Les quatre articles, et leurs pluriels',
      intro: 'Deux séries seulement, l’une définie, l’autre indéfinie.',
      head: ['', 'Masculin', 'Féminin'],
      rows: [
        ['Singulier défini', 'el libro', 'la mesa'],
        ['Pluriel défini', 'los libros', 'las mesas'],
        ['Singulier indéfini', 'un libro', 'una mesa'],
        ['Pluriel indéfini', 'unos libros', 'unas mesas'],
      ],
    },
    {
      kind: 'text',
      title: 'Le piège principal : le genre n’est pas celui du français',
      body: [
        'C’est là que se concentrent les erreurs, parce qu’on ne se méfie pas : ' +
          'on transporte le genre français sans y penser.',
        'Une voiture devient el coche. Le lait devient la leche. La mer devient ' +
          'el mar, le sang la sangre, la couleur el color, le nez la nariz. ' +
          'Aucun de ces mots n’est difficile — c’est justement pour ça qu’on se trompe.',
      ],
    },
    {
      kind: 'examples',
      title: 'À retenir en priorité',
      intro: 'Les dix décalages les plus fréquents.',
      items: [
        { target: 'el coche', gloss: 'la voiture', note: 'fém. → masc.' },
        { target: 'la leche', gloss: 'le lait', note: 'masc. → fém.' },
        { target: 'el mar', gloss: 'la mer', note: 'fém. → masc.' },
        { target: 'la sangre', gloss: 'le sang', note: 'masc. → fém.' },
        { target: 'el color', gloss: 'la couleur', note: 'fém. → masc.' },
        { target: 'el calor', gloss: 'la chaleur', note: 'fém. → masc.' },
        { target: 'el dolor', gloss: 'la douleur', note: 'fém. → masc.' },
        { target: 'la nariz', gloss: 'le nez', note: 'masc. → fém.' },
        { target: 'el diente', gloss: 'la dent', note: 'fém. → masc.' },
        { target: 'la sal', gloss: 'le sel', note: 'masc. → fém.' },
      ],
    },
    {
      kind: 'rules',
      title: 'Les exceptions qui comptent vraiment',
      intro: 'Elles sont peu nombreuses, mais ces mots-là sont partout.',
      rows: [
        {
          when: 'Les mots en -ma',
          then: 'masculins, malgré le a',
          ex: 'el problema',
          gloss: 'le problème',
        },
        { when: 'el día, el mapa, el sofá', then: 'masculins, malgré le a', ex: 'el día', gloss: 'le jour' },
        { when: 'la mano, la foto, la moto', then: 'féminins, malgré le o', ex: 'la mano', gloss: 'la main' },
        {
          when: 'Mots féminins commençant par a- tonique',
          then: 'article el au singulier, mais l’accord reste féminin',
          ex: 'el agua fría',
          gloss: 'l’eau froide',
        },
      ],
      note:
        'el agua n’est pas masculin : on dit el agua fría, et au pluriel las aguas. ' +
        'Le el sert seulement à éviter la rencontre de deux a.',
    },
    {
      kind: 'text',
      title: 'L’accord, comme en français',
      body: [
        'L’adjectif s’accorde en genre et en nombre, et se place normalement ' +
          'après le nom : una casa blanca, unos coches rojos.',
        'Les adjectifs en -e ou en consonne ne changent pas au féminin : ' +
          'un coche grande, una casa grande. Seul le pluriel bouge.',
      ],
    },
    {
      kind: 'note',
      body:
        'Un réflexe qui fait gagner des années : n’apprenez jamais un nom seul. ' +
        'Apprenez « la leche », pas « leche ». L’article fait partie du mot.',
    },
  ],
};

/**
 * Version arabe. L'arabe a un genre, donc le concept est acquis — ce que la
 * version française tient aussi pour acquis. La différence est que les mots
 * dont il faut se méfier ne sont pas les mêmes : le lecteur arabophone
 * transportera le genre arabe, pas le genre français.
 */
export const lessonAr = {
  intro:
    'ميزة أولى: العربية تعرف المذكّر والمؤنّث، فالمفهوم مكتسب لديك. وميزة ' +
    'ثانية: الجنس في الإسبانية أكثر انتظاماً من الفرنسية — النهاية تدلّ عليه ' +
    'دائماً تقريباً. تبقى الكلمات التي يخالف جنسها ما تتوقّعه.',
  blocks: [
    {
      kind: 'rules',
      title: 'القاعدة، وهي تعمل',
      intro: 'في الغالبية العظمى من الحالات، الحرف الأخير يكفي للحسم.',
      rows: [
        { when: 'تنتهي بـ o-', then: 'مذكّر', ex: 'el libro', gloss: 'الكتاب' },
        { when: 'تنتهي بـ a-', then: 'مؤنّث', ex: 'la mesa', gloss: 'الطاولة' },
        { when: 'تنتهي بـ ción-، sión-', then: 'مؤنّث دائماً', ex: 'la estación', gloss: 'المحطة' },
        { when: 'تنتهي بـ dad-، tad-', then: 'مؤنّث دائماً', ex: 'la ciudad', gloss: 'المدينة' },
        { when: 'تنتهي بـ or-', then: 'مذكّر', ex: 'el color', gloss: 'اللون' },
        { when: 'تنتهي بـ ista-', then: 'حسب الشخص', ex: 'el / la artista', gloss: 'الفنّان(ة)' },
      ],
      note:
        'خلافاً للفرنسية، تكاد لا توجد كلمات يلزم حفظ جنسها فرادى. ركّز على ' +
        'الاستثناءات أدناه.',
    },
    {
      kind: 'table',
      title: 'أدوات التعريف الأربع، وجموعها',
      intro: 'سلسلتان فقط: واحدة للمعرفة، وأخرى للنكرة — وهذه الأخيرة لا مقابل لها بالعربية.',
      head: ['', 'مذكّر', 'مؤنّث'],
      rows: [
        ['مفرد معرفة', 'el libro', 'la mesa'],
        ['جمع معرفة', 'los libros', 'las mesas'],
        ['مفرد نكرة', 'un libro', 'una mesa'],
        ['جمع نكرة', 'unos libros', 'unas mesas'],
      ],
    },
    {
      kind: 'text',
      title: 'الفخّ: جنس الكلمة ليس جنسها في لغتك',
      body: [
        'هنا تتركّز الأخطاء، لأن المرء لا يحترس: ينقل جنس كلمته دون تفكير. ' +
          'وإن كنت متمدرساً بالفرنسية فأنت معرّض للتأثيرين معاً.',
        'الشمس مؤنّثة بالعربية، وel sol مذكّر بالإسبانية. القمر مذكّر عندنا، ' +
          'وla luna مؤنّثة عندهم. والماء مذكّر عندنا، وagua مؤنّثة. لا تقاس ' +
          'الأجناس على العربية.',
      ],
    },
    {
      kind: 'examples',
      title: 'ما يجب حفظه أولاً',
      intro: 'كلمات شائعة يخالف جنسها ما يتوقّعه ناطق بالعربية أو بالفرنسية.',
      items: [
        { target: 'el sol', gloss: 'الشمس', note: 'مؤنّثة بالعربية' },
        { target: 'la luna', gloss: 'القمر', note: 'مذكّر بالعربية' },
        { target: 'el agua', gloss: 'الماء', note: 'مؤنّثة، رغم el' },
        { target: 'la leche', gloss: 'الحليب', note: 'مؤنّثة' },
        { target: 'el coche', gloss: 'السيارة', note: 'مذكّر' },
        { target: 'la sangre', gloss: 'الدم', note: 'مؤنّثة' },
        { target: 'el color', gloss: 'اللون', note: 'مذكّر' },
        { target: 'la nariz', gloss: 'الأنف', note: 'مؤنّثة' },
        { target: 'el diente', gloss: 'السنّ', note: 'مذكّر' },
        { target: 'la sal', gloss: 'الملح', note: 'مؤنّثة' },
      ],
    },
    {
      kind: 'rules',
      title: 'الاستثناءات التي تهمّ فعلاً',
      intro: 'قليلة العدد، لكن هذه الكلمات في كل مكان.',
      rows: [
        { when: 'الكلمات المنتهية بـ ma-', then: 'مذكّرة، رغم الـ a', ex: 'el problema', gloss: 'المشكلة' },
        { when: 'el día، el mapa، el sofá', then: 'مذكّرة، رغم الـ a', ex: 'el día', gloss: 'اليوم' },
        { when: 'la mano، la foto، la moto', then: 'مؤنّثة، رغم الـ o', ex: 'la mano', gloss: 'اليد' },
        {
          when: 'مؤنّث يبدأ بـ a مشدّدة',
          then: 'أداة el في المفرد، والمطابقة تبقى مؤنّثة',
          ex: 'el agua fría',
          gloss: 'الماء البارد',
        },
      ],
      note:
        'el agua ليست مذكّرة: نقول el agua fría، وفي الجمع las aguas. الـ el ' +
        'هنا لتفادي التقاء ألفين لا أكثر.',
    },
    {
      kind: 'text',
      title: 'المطابقة، كما في العربية',
      body: [
        'الصفة تطابق في الجنس والعدد، وتأتي بعد الاسم — تماماً كما في العربية: ' +
          'una casa blanca، unos coches rojos. ترتيب مألوف لديك، بخلاف ' +
          'الإنجليزية التي تقدّم الصفة.',
        'الصفات المنتهية بـ e- أو بساكن لا تتغيّر في المؤنّث: un coche grande، ' +
          'una casa grande. الجمع وحده يتحرّك.',
      ],
    },
    {
      kind: 'note',
      body:
        'عادة توفّر سنوات: لا تحفظ اسماً وحده أبداً. احفظ «la leche» لا ' +
        '«leche». الأداة جزء من الكلمة.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['Quiero ', ' leche, por favor.', 'la', 'Je voudrais le lait, s’il vous plaît.', ['la', 'el', 'los']],
  ['', ' coche es nuevo.', 'El', 'La voiture est neuve.', ['El', 'La', 'Los']],
  ['Tengo ', ' problema.', 'un', 'J’ai un problème.', ['un', 'una', 'unos']],
  ['', ' agua está fría.', 'El', 'L’eau est froide.', ['El', 'La', 'Los']],
  ['Me duele ', ' mano.', 'la', 'J’ai mal à la main.', ['la', 'el', 'lo']],
  ['', ' mapa está en la mesa.', 'El', 'La carte est sur la table.', ['El', 'La', 'Los']],
  ['Hoy hace mucho ', '.', 'calor', 'Aujourd’hui il fait très chaud.', ['calor', 'calora', 'calores']],
  ['Las casas son ', '.', 'blancas', 'Les maisons sont blanches.', ['blancas', 'blancos', 'blanca']],
  ['Los coches son ', '.', 'rojos', 'Les voitures sont rouges.', ['rojos', 'rojas', 'rojo']],
  ['Tengo ', ' fotos nuevas.', 'unas', 'J’ai de nouvelles photos.', ['unas', 'unos', 'una']],
  ['', ' flor es muy bonita.', 'La', 'La fleur est très jolie.', ['La', 'El', 'Las']],
  ['No entiendo ', ' idioma.', 'el', 'Je ne comprends pas la langue.', ['el', 'la', 'lo']],
];

const SENTENCES = [
  [['El', 'coche', 'rojo', 'es', 'nuevo'], 'La voiture rouge est neuve.', 'coche est masculin : el coche rojo.'],
  [['La', 'leche', 'está', 'fría'], 'Le lait est froid.', 'leche est féminin : fría, pas frío.'],
  [['Tengo', 'un', 'problema', 'grande'], 'J’ai un gros problème.', 'problema est masculin malgré le a.'],
  [['Las', 'manos', 'están', 'limpias'], 'Les mains sont propres.', 'mano est féminin malgré le o.'],
  [['El', 'agua', 'fría', 'es', 'buena'], 'L’eau froide est bonne.', 'el agua, mais l’accord reste au féminin.'],
  [['Unas', 'flores', 'blancas'], 'Des fleurs blanches.', 'flor est féminin : unas flores blancas.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...genderSorting(),
    ...articleQuestions(),
    ...mismatchQuestions(),
    ...pluralQuestions(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

/** Masculine or feminine — the core decision, one word at a time. */
function genderSorting() {
  return [0, 1, 2].map((round) => {
    const chosen = sampleBalanced(nouns, 8, (noun) => noun.gender);
    return {
      type: 'sort',
      id: `gender-sort-${round}`,
      kicker: 'Masculin ou féminin ?',
      categories: [
        { id: 'm', label: 'Masculin', hint: 'el / un' },
        { id: 'f', label: 'Féminin', hint: 'la / una' },
      ],
      items: chosen.map((noun) => ({
        id: noun.id,
        text: noun.es,
        lang: LANG,
        gloss: noun.fr,
        cat: noun.gender,
        why:
          noun.note ||
          `« ${noun.es} » est ${noun.gender === 'm' ? 'masculin' : 'féminin'} : on dit ` +
            `${article(noun)} ${noun.es}.`,
      })),
      explain: 'La terminaison décide presque toujours. Les exceptions, elles, s’apprennent par cœur.',
      reviewLabel: 'genre des noms',
    };
  });
}

/** Pick the right definite article. */
function articleQuestions() {
  return nouns.map((noun) => {
    const right = article(noun);
    const wrong = right === 'el' ? 'la' : 'el';
    return {
      type: 'qcm',
      id: `art-${noun.id}`,
      kicker: 'Quel article ?',
      prompt: { text: `___ ${noun.es}`, lang: LANG },
      audio: { text: `${right} ${noun.es}`, lang: LANG },
      options: shuffle([
        { text: `${right} ${noun.es}`, lang: LANG, correct: true },
        {
          text: `${wrong} ${noun.es}`,
          lang: LANG,
          why:
            noun.note ||
            `« ${noun.es} » (${noun.fr}) est ${noun.gender === 'm' ? 'masculin' : 'féminin'}.`,
        },
        {
          text: `${article(noun, { plural: true })} ${pluralOf(noun.es)}`,
          lang: LANG,
          why: 'Celle-ci est au pluriel ; la question porte sur le singulier.',
        },
      ]),
      explain: t('explain.genderIs', { article: right, word: noun.es, meaning: noun.fr }),
      reviewLabel: `${right} ${noun.es}`,
      reviewLang: LANG,
    };
  });
}

/** Words whose gender does not match French — where the errors actually are. */
function mismatchQuestions() {
  return nouns
    .filter((noun) => noun.note?.includes('français'))
    .map((noun) => ({
      type: 'qcm',
      id: `mismatch-${noun.id}`,
      kicker: `« ${noun.fr} » en espagnol, c’est…`,
      prompt: { text: noun.fr },
      options: shuffle([
        { text: `${article(noun)} ${noun.es}`, lang: LANG, correct: true },
        {
          text: `${article(noun) === 'el' ? 'la' : 'el'} ${noun.es}`,
          lang: LANG,
          why: t('explain.frenchGender', { note: noun.note }),
        },
      ]),
      explain: t('explain.withNote', { a: article(noun), b: noun.es, note: noun.note }),
      reviewLabel: `${article(noun)} ${noun.es}`,
      reviewLang: LANG,
    }));
}

/** Singular → plural, article included. */
function pluralQuestions() {
  return sample(nouns, 16).map((noun) => {
    const singular = `${article(noun)} ${noun.es}`;
    const plural = `${article(noun, { plural: true })} ${pluralOf(noun.es)}`;
    return {
      type: 'qcm',
      id: `plural-${noun.id}`,
      kicker: 'Au pluriel, cela donne…',
      prompt: { text: singular, lang: LANG },
      // Deduplicate before shuffling, and with the correct option first: for a
      // noun like "agua" the naive distractor "las aguas" *is* the answer, and
      // dropping the wrong copy of it must never drop the right one.
      options: shuffle(
        [
          { text: plural, lang: LANG, correct: true },
          {
            text: `${article(noun, { plural: true })} ${noun.es}s`,
            lang: LANG,
            why: t('explain.pluralInEs', { plural: pluralOf(noun.es) }),
          },
          {
            text: `${noun.gender === 'm' ? 'las' : 'los'} ${pluralOf(noun.es)}`,
            lang: LANG,
            why: t('explain.articleStays', { gender: t(noun.gender === 'm' ? 'explain.masc' : 'explain.fem') }),
          },
        ].filter((option, index, all) => all.findIndex((o) => o.text === option.text) === index)
      ),
      explain: t('explain.becomes', { a: singular, b: plural }),
      reviewLabel: plural,
      reviewLang: LANG,
    };
  });
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, translation, options], index) => ({
    type: 'gap',
    id: `gender-gap-${index}`,
    kicker: 'Complétez',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: options.map((text) => ({ text })),
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why: translation }),
    reviewLabel: answer,
    reviewLang: LANG,
  }));
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `gender-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return sample(
    nouns.filter((noun) => noun.note),
    14
  ).map((noun) => ({
    type: 'flashcard',
    id: `gender-card-${noun.id}`,
    front: { text: noun.fr },
    hint: 'Avec son article',
    back: { text: `${article(noun)} ${noun.es}`, lang: LANG },
    note: noun.note,
    audio: { text: `${article(noun)} ${noun.es}`, lang: LANG },
    reviewLabel: `${article(noun)} ${noun.es}`,
    reviewLang: LANG,
  }));
}
