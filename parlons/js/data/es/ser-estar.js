/**
 * Spanish level 2 — ser or estar.
 *
 * French has one verb where Spanish has two, so there is no intuition to lean
 * on: every sentence forces a choice French never asks for. The usual
 * "permanent vs temporary" shortcut is wrong often enough to be harmful
 * (`está muerto` is quite permanent), so this level teaches the actual
 * division — identity versus situation — and then spends most of its weight on
 * the adjectives where both verbs are correct and the *meaning* changes.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/* ------------------------------------------------------- the two verb jobs */

/** [phrase, translation, verb, reason] */
const USES = [
  ['Soy marroquí.', 'Je suis marocain.', 'ser', 'Origine, nationalité : ce qu’on est.'],
  ['Soy profesor.', 'Je suis professeur.', 'ser', 'Profession : ce qu’on est.'],
  ['Es mi hermana.', 'C’est ma sœur.', 'ser', 'Identité : qui est cette personne.'],
  ['El libro es de Ana.', 'Le livre est à Ana.', 'ser', 'Possession : à qui c’est.'],
  ['Son las tres.', 'Il est trois heures.', 'ser', 'L’heure et la date se disent avec ser.'],
  ['Hoy es lunes.', 'Aujourd’hui, on est lundi.', 'ser', 'L’heure et la date se disent avec ser.'],
  ['La mesa es de madera.', 'La table est en bois.', 'ser', 'Matière : de quoi c’est fait.'],
  ['El agua es transparente.', 'L’eau est transparente.', 'ser', 'Propriété permanente de la chose.'],
  ['La fiesta es en mi casa.', 'La fête a lieu chez moi.', 'ser', 'Un événement « a lieu » : ser, pas estar.'],
  ['Es importante.', 'C’est important.', 'ser', 'Jugement, définition : ce que la chose est.'],

  ['Estoy en casa.', 'Je suis à la maison.', 'estar', 'Lieu : où on se trouve. Toujours estar.'],
  ['Madrid está en España.', 'Madrid est en Espagne.', 'estar', 'Lieu, même immuable : toujours estar.'],
  ['Estoy cansado.', 'Je suis fatigué.', 'estar', 'État du moment.'],
  ['Estoy enfermo.', 'Je suis malade.', 'estar', 'État du moment.'],
  ['La puerta está abierta.', 'La porte est ouverte.', 'estar', 'Résultat d’une action : estar.'],
  ['El café está frío.', 'Le café est froid.', 'estar', 'État constaté, pas définition.'],
  ['Estamos contentos.', 'Nous sommes contents.', 'estar', 'Humeur : estar.'],
  ['Está lloviendo.', 'Il est en train de pleuvoir.', 'estar', 'Action en cours : estar + gérondif.'],
  ['Mi padre está muerto.', 'Mon père est mort.', 'estar', 'Contre-intuitif : définitif, et pourtant estar.'],
  ['¿Cómo estás?', 'Comment vas-tu ?', 'estar', 'Comment on va : estar.'],
];

/** Adjectives where both verbs work and the meaning flips. [adj, withSer, withEstar] */
export const SHIFTS = [
  ['aburrido', 'ennuyeux (il ennuie les autres)', 'qui s’ennuie (en ce moment)'],
  ['listo', 'malin, intelligent', 'prêt'],
  ['rico', 'riche', 'délicieux'],
  ['bueno', 'bon, de qualité', 'savoureux, en bonne santé'],
  ['malo', 'mauvais, méchant', 'malade'],
  ['verde', 'de couleur verte', 'pas mûr'],
  ['vivo', 'vif, éveillé', 'vivant'],
  ['orgulloso', 'orgueilleux', 'fier (de quelque chose)'],
  ['despierto', 'éveillé, dégourdi', 'réveillé'],
  ['negro', 'de couleur noire', 'furieux'],
];

const CONJUGATION = {
  ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
  estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
};

const PRONOUNS = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'L’arabe se passe de verbe au présent : أنا مغربي. L’espagnol en exige un — ' +
    'et vous demande en plus lequel des deux. Deux marches d’un coup, et la ' +
    'première est celle qu’on oublie.',
  blocks: [
    {
      kind: 'text',
      title: 'D’abord : le verbe ne se supprime pas',
      body: [
        'En arabe, la phrase nominale n’a pas de copule au présent : أنا مغربي, ' +
          'mot à mot « moi marocain ». C’est parfaitement correct en arabe, et ' +
          'c’est exactement ce qui produit l’erreur la plus fréquente d’un ' +
          'arabophone en espagnol.',
        'On dit Soy marroquí, jamais « Yo marroquí ». Et attention à un piège ' +
          'plus discret : « La casa grande » n’est pas une phrase fausse, c’est ' +
          'un groupe de mots qui veut dire « la grande maison ». Pour dire « la ' +
          'maison est grande », il faut La casa es grande.',
        'Avant même de choisir entre ser et estar, prenez le réflexe d’en mettre ' +
          'un. C’est la moitié du travail.',
      ],
    },
    {
      kind: 'rules',
      title: 'Là où l’arabe ne met rien, l’espagnol met un verbe',
      rows: [
        { when: 'أنا مغربي', then: 'Soy marroquí', ex: 'Soy marroquí.', gloss: 'Je suis marocain.' },
        { when: 'البيت كبير', then: 'La casa es grande', ex: 'La casa es grande.', gloss: 'La maison est grande.' },
        { when: 'أنا في البيت', then: 'Estoy en casa', ex: 'Estoy en casa.', gloss: 'Je suis à la maison.' },
        { when: 'هو تعبان', then: 'Está cansado', ex: 'Está cansado.', gloss: 'Il est fatigué.' },
      ],
      note:
        'Les deux dernières lignes prennent estar, les deux premières ser. C’est ' +
        'le second choix, celui de la suite de la leçon.',
    },
    {
      kind: 'text',
      title: 'Oubliez « permanent contre temporaire »',
      body: [
        'C’est la règle qu’on enseigne partout, et elle vous trahira. On dit ' +
          'está muerto pour « il est mort », ce qui est définitif ; et on dit ' +
          'es joven pour « il est jeune », ce qui ne l’est pas.',
        'La vraie ligne de partage est ailleurs : ser dit ce qu’une chose EST, ' +
          'estar dit comment ou où elle SE TROUVE. Identité d’un côté, situation ' +
          'de l’autre.',
      ],
    },
    {
      kind: 'rules',
      title: 'SER — l’identité',
      intro: 'Ce qui définit : si vous répondez « c’est quoi ? » ou « c’est qui ? », c’est ser.',
      rows: [
        { when: 'Nationalité, origine', then: 'ce qu’on est', ex: 'Soy marroquí.', gloss: 'Je suis marocain.' },
        { when: 'Profession', then: 'ce qu’on est', ex: 'Es médica.', gloss: 'Elle est médecin.' },
        { when: 'Identité', then: 'qui c’est', ex: 'Es mi hermano.', gloss: 'C’est mon frère.' },
        { when: 'Possession', then: 'à qui c’est', ex: 'Es de Ana.', gloss: 'C’est à Ana.' },
        { when: 'Matière', then: 'de quoi c’est fait', ex: 'Es de madera.', gloss: 'C’est en bois.' },
        { when: 'Heure et date', then: 'toujours ser', ex: 'Son las dos.', gloss: 'Il est deux heures.' },
        { when: 'Où un événement a lieu', then: 'ser, pas estar', ex: 'La fiesta es aquí.', gloss: 'La fête a lieu ici.' },
      ],
    },
    {
      kind: 'rules',
      title: 'ESTAR — la situation',
      intro: 'Ce qui se constate : si vous répondez « où ? » ou « comment ça va ? », c’est estar.',
      rows: [
        { when: 'Lieu, position', then: 'toujours estar', ex: 'Estoy en casa.', gloss: 'Je suis à la maison.' },
        { when: 'Lieu même immuable', then: 'toujours estar', ex: 'Madrid está en España.', gloss: 'Madrid est en Espagne.' },
        { when: 'État physique ou moral', then: 'comment on va', ex: 'Estoy cansado.', gloss: 'Je suis fatigué.' },
        { when: 'Résultat d’une action', then: 'estar', ex: 'Está abierto.', gloss: 'C’est ouvert.' },
        { when: 'Action en cours', then: 'estar + gérondif', ex: 'Está comiendo.', gloss: 'Il est en train de manger.' },
        { when: 'Mort ou vivant', then: 'estar, malgré la logique', ex: 'Está vivo.', gloss: 'Il est vivant.' },
      ],
      note:
        'Le test qui marche presque toujours : « la fête est chez moi » (elle a lieu) ' +
        'prend ser ; « la table est chez moi » (elle s’y trouve) prend estar.',
    },
    {
      kind: 'table',
      title: 'Les deux conjugaisons au présent',
      intro: 'Toutes deux irrégulières. Il n’y a pas de raccourci, il faut les savoir.',
      head: ['', 'ser', 'estar'],
      rows: PRONOUNS.map((pronoun, i) => [pronoun, CONJUGATION.ser[i], CONJUGATION.estar[i]]),
    },
    {
      kind: 'text',
      title: 'Quand les deux marchent, le sens change',
      body: [
        'Avec certains adjectifs, le choix du verbe n’est pas une question de ' +
          'correction : les deux phrases sont justes et veulent dire autre chose.',
        'Es aburrido veut dire « il est ennuyeux » — c’est lui, le problème. ' +
          'Está aburrido veut dire « il s’ennuie ». Se tromper, ici, ce n’est ' +
          'pas faire une faute de grammaire : c’est dire autre chose que ce ' +
          'qu’on pense.',
      ],
    },
    {
      kind: 'table',
      title: 'Les adjectifs à double sens',
      intro: 'À connaître : ils reviennent constamment dans la conversation.',
      head: ['Adjectif', 'avec SER', 'avec ESTAR'],
      rows: SHIFTS.map(([adj, withSer, withEstar]) => [adj, withSer, withEstar]),
    },
    {
      kind: 'note',
      body:
        'Un moyen de contrôle rapide : remplacez mentalement « être » par ' +
        '« se trouver » ou « aller ». Si la phrase tient encore, c’est estar.',
    },
  ],
};

/**
 * Version arabe. Le point de départ n'est pas le même : un francophone a un
 * verbe et doit en choisir deux ; un arabophone n'en a aucun au présent et doit
 * d'abord apprendre à en mettre un. La leçon ouvre donc sur l'omission.
 */
export const lessonAr = {
  intro:
    'العربية تستغني عن الفعل في الحاضر: «أنا مغربي». والإسبانية تفرض فعلاً — ' +
    'ثم تسألك أيّ الفعلين. درجتان دفعة واحدة، والأولى هي التي تُنسى.',
  blocks: [
    {
      kind: 'text',
      title: 'أولاً: الفعل لا يُحذف',
      body: [
        'في العربية، الجملة الاسمية لا رابطة فيها في الحاضر: «أنا مغربي». هذا ' +
          'صحيح تماماً بالعربية، وهو بالضبط ما يُنتج الخطأ الأكثر شيوعاً لدى ' +
          'العربي في الإسبانية.',
        'نقول Soy marroquí، ولا نقول أبداً «Yo marroquí». وانتبه إلى فخّ أخفى: ' +
          '«La casa grande» ليست جملة خاطئة، بل تركيب يعني «البيت الكبير». ' +
          'ولقول «البيت كبير» يلزم La casa es grande.',
        'قبل الاختيار بين ser وestar، خذ عادة وضع أحدهما. هذا نصف العمل.',
      ],
    },
    {
      kind: 'rules',
      title: 'حيث لا تضع العربية شيئاً، تضع الإسبانية فعلاً',
      rows: [
        { when: 'أنا مغربي', then: 'Soy marroquí', ex: 'Soy marroquí.', gloss: 'أنا مغربي.' },
        { when: 'البيت كبير', then: 'La casa es grande', ex: 'La casa es grande.', gloss: 'البيت كبير.' },
        { when: 'أنا في البيت', then: 'Estoy en casa', ex: 'Estoy en casa.', gloss: 'أنا في البيت.' },
        { when: 'هو تعبان', then: 'Está cansado', ex: 'Está cansado.', gloss: 'هو متعب.' },
      ],
      note:
        'السطران الأخيران يأخذان estar، والأولان ser. وهذا هو الاختيار الثاني، ' +
        'موضوع بقيّة الدرس.',
    },
    {
      kind: 'text',
      title: 'انسَ قاعدة «دائم مقابل مؤقّت»',
      body: [
        'هي القاعدة التي تُدرَّس في كل مكان، وهي ستخذلك. نقول está muerto ' +
          'لـ«هو ميت»، وهذا نهائي؛ ونقول es joven لـ«هو شابّ»، وهذا ليس نهائياً.',
        'خطّ الفصل الحقيقي في مكان آخر: ser يقول ما الشيء، وestar يقول كيف هو ' +
          'أو أين هو. الهويّة من جهة، والحال من جهة أخرى.',
      ],
    },
    {
      kind: 'rules',
      title: 'SER — الهويّة',
      intro: 'ما يعرّف: إن كنت تجيب عن «ما هذا؟» أو «من هذا؟» فهو ser.',
      rows: [
        { when: 'الجنسية والأصل', then: 'ما تكونه', ex: 'Soy marroquí.', gloss: 'أنا مغربي.' },
        { when: 'المهنة', then: 'ما تكونه', ex: 'Es médica.', gloss: 'هي طبيبة.' },
        { when: 'الهويّة', then: 'من يكون', ex: 'Es mi hermano.', gloss: 'هو أخي.' },
        { when: 'الملكية', then: 'لمن هو', ex: 'Es de Ana.', gloss: 'هو لآنا.' },
        { when: 'المادّة', then: 'ممّ صُنع', ex: 'Es de madera.', gloss: 'هو من خشب.' },
        { when: 'الساعة والتاريخ', then: 'دائماً ser', ex: 'Son las dos.', gloss: 'الساعة الثانية.' },
        { when: 'مكان انعقاد حدث', then: 'ser لا estar', ex: 'La fiesta es aquí.', gloss: 'الحفل هنا.' },
      ],
    },
    {
      kind: 'rules',
      title: 'ESTAR — الحال',
      intro: 'ما يُعايَن: إن كنت تجيب عن «أين؟» أو «كيف الحال؟» فهو estar.',
      rows: [
        { when: 'المكان والموضع', then: 'دائماً estar', ex: 'Estoy en casa.', gloss: 'أنا في البيت.' },
        { when: 'مكان ثابت لا يتغيّر', then: 'دائماً estar', ex: 'Madrid está en España.', gloss: 'مدريد في إسبانيا.' },
        { when: 'حال جسدية أو نفسية', then: 'كيف حالك', ex: 'Estoy cansado.', gloss: 'أنا متعب.' },
        { when: 'نتيجة فعل', then: 'estar', ex: 'Está abierto.', gloss: 'إنه مفتوح.' },
        { when: 'فعل جارٍ', then: 'estar + اسم الفاعل', ex: 'Está comiendo.', gloss: 'هو يأكل الآن.' },
        { when: 'حيّ أو ميت', then: 'estar، خلافاً للمنطق', ex: 'Está vivo.', gloss: 'هو حيّ.' },
      ],
      note:
        'اختبار ينجح دائماً تقريباً: «الحفل في بيتي» (ينعقد) يأخذ ser؛ ' +
        '«الطاولة في بيتي» (توجد) تأخذ estar.',
    },
    {
      kind: 'table',
      title: 'تصريف الفعلين في الحاضر',
      intro: 'كلاهما شاذّ. لا اختصار هنا، لا بدّ من حفظهما.',
      head: ['', 'ser', 'estar'],
      rows: PRONOUNS.map((pronoun, i) => [pronoun, CONJUGATION.ser[i], CONJUGATION.estar[i]]),
    },
    {
      kind: 'text',
      title: 'حين يصحّ الفعلان، يتغيّر المعنى',
      body: [
        'مع بعض الصفات، اختيار الفعل ليس مسألة صواب وخطأ: الجملتان صحيحتان ' +
          'وتعنيان شيئين مختلفين.',
        'Es aburrido تعني «هو مملّ» — المشكلة فيه هو. وEstá aburrido تعني «هو ' +
          'يشعر بالملل». الخطأ هنا ليس خطأً نحوياً: إنه قول شيء غير الذي تقصده.',
      ],
    },
    {
      kind: 'table',
      title: 'الصفات ذات المعنيين',
      intro: 'اعرفها: تعود باستمرار في المحادثة.',
      head: ['الصفة', 'مع SER', 'مع ESTAR'],
      rows: SHIFTS.map(([adj, withSer, withEstar]) => [adj, withSer, withEstar]),
    },
    {
      kind: 'note',
      body:
        'وسيلة تحقّق سريعة: استبدل «كان» ذهنياً بـ«يوجد» أو «حاله». إن استقامت ' +
        'الجملة فهو estar.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

/** [before, after, answer, translation, why] — the blank is the verb. */
const GAPS = [
  ['Yo ', ' de Tánger.', 'soy', 'Je suis de Tanger.', 'L’origine se dit avec ser.'],
  ['Ana ', ' en la cocina.', 'está', 'Ana est dans la cuisine.', 'Un lieu : toujours estar.'],
  ['Nosotros ', ' profesores.', 'somos', 'Nous sommes professeurs.', 'Une profession : ser.'],
  ['El café ', ' muy caliente.', 'está', 'Le café est très chaud.', 'Un état constaté : estar.'],
  ['Hoy ', ' martes.', 'es', 'Aujourd’hui on est mardi.', 'La date : toujours ser.'],
  ['¿Dónde ', ' el baño?', 'está', 'Où sont les toilettes ?', 'Un lieu : toujours estar.'],
  ['Mis padres ', ' cansados.', 'están', 'Mes parents sont fatigués.', 'Un état du moment : estar.'],
  ['La mesa ', ' de madera.', 'es', 'La table est en bois.', 'La matière : ser.'],
  ['La fiesta ', ' en mi casa.', 'es', 'La fête a lieu chez moi.', 'Un événement a lieu : ser.'],
  ['La silla ', ' en mi casa.', 'está', 'La chaise est chez moi.', 'Un objet se trouve quelque part : estar.'],
  ['Tú ', ' muy simpático.', 'eres', 'Tu es très sympathique.', 'Un trait de caractère : ser.'],
  ['El niño ', ' durmiendo.', 'está', 'L’enfant est en train de dormir.', 'Action en cours : estar + gérondif.'],
  ['Las tiendas ', ' abiertas.', 'están', 'Les magasins sont ouverts.', 'Résultat d’une action : estar.'],
  ['', ' las nueve de la mañana.', 'Son', 'Il est neuf heures du matin.', 'L’heure : toujours ser.'],
];

const SENTENCES = [
  [['Yo', 'soy', 'marroquí'], 'Je suis marocain.',
    'La nationalité appelle ser — et le verbe ne se supprime pas, contrairement à l’arabe.'],
  [['La', 'casa', 'es', 'grande'], 'La maison est grande.',
    'Sans « es », « la casa grande » voudrait dire « la grande maison » : un groupe de mots, pas une phrase.'],
  [['Ana', 'está', 'en', 'casa'], 'Ana est à la maison.', 'Un lieu appelle estar.'],
  [['El', 'café', 'está', 'frío'], 'Le café est froid.', 'Un état constaté appelle estar.'],
  [['La', 'mesa', 'es', 'de', 'madera'], 'La table est en bois.', 'La matière appelle ser.'],
  [['Hoy', 'es', 'lunes'], 'Aujourd’hui on est lundi.', 'La date appelle ser.'],
  [['Estamos', 'muy', 'contentos'], 'Nous sommes très contents.', 'L’humeur appelle estar.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...sortingQuestions(),
    ...useQuestions(),
    ...shiftQuestions(),
    ...conjugationQuestions(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

/** The central drill: which verb does this sentence need? */
function sortingQuestions() {
  return [0, 1, 2].map((round) => {
    const chosen = sampleBalanced(USES, 8, ([, , verb]) => verb);
    return {
      type: 'sort',
      id: `se-sort-${round}`,
      kicker: 'Ser ou estar ?',
      categories: [
        { id: 'ser', label: 'SER', hint: 'ce que la chose est' },
        { id: 'estar', label: 'ESTAR', hint: 'où elle est, comment elle va' },
      ],
      items: chosen.map(([phrase, translation, verb, reason]) => ({
        id: `use-${phrase}`,
        text: phrase.replace(/\b(soy|eres|es|somos|sois|son|estoy|estás|está|estamos|estáis|están)\b/i, '…'),
        lang: LANG,
        gloss: translation,
        cat: verb,
        why: t('explain.reasonSay', { reason, phrase }),
      })),
      explain: 'Identité d’un côté, situation de l’autre. Le reste en découle.',
      reviewLabel: 'ser ou estar',
    };
  });
}

/** Same sentence, two verbs, pick the right one. */
function useQuestions() {
  return USES.map(([phrase, translation, verb, reason]) => {
    const conjugated = phrase.match(
      /\b(soy|eres|es|somos|sois|son|estoy|estás|está|estamos|estáis|están)\b/i
    );
    if (!conjugated) return null;
    const found = conjugated[0];
    const index = CONJUGATION[verb].indexOf(found.toLowerCase());
    const other = verb === 'ser' ? 'estar' : 'ser';
    const swapped = CONJUGATION[other][index === -1 ? 2 : index];

    return {
      type: 'qcm',
      id: `se-use-${phrase}`,
      kicker: translation,
      prompt: { text: phrase.replace(found, '___'), lang: LANG },
      audio: { text: phrase, lang: LANG },
      options: shuffle([
        { text: found, lang: LANG, correct: true },
        {
          text: capitalizeLike(found, swapped),
          lang: LANG,
          why: t('explain.hereItIs', { verb, reason }),
        },
      ]),
      explain: t('explain.dash', { a: phrase, b: reason }),
      reviewLabel: phrase,
      reviewLang: LANG,
    };
  }).filter(Boolean);
}

function capitalizeLike(model, word) {
  return /^[A-ZÁÉÍÓÚ]/.test(model) ? word[0].toUpperCase() + word.slice(1) : word;
}

/** The meaning-shifting adjectives, both directions. */
function shiftQuestions() {
  return SHIFTS.flatMap(([adj, withSer, withEstar]) => [
    {
      type: 'qcm',
      id: `shift-ser-${adj}`,
      kicker: `Pour dire « ${withSer} », on emploie…`,
      prompt: { text: adj, lang: LANG },
      options: shuffle([
        { text: `ser ${adj}`, lang: LANG, correct: true },
        {
          text: `estar ${adj}`,
          lang: LANG,
          why: t('explain.notSameThing', { a: 'estar', adj, meaning: withEstar }),
        },
      ]),
      explain: t('explain.serEstar', { adj, ser: tc(withSer), estar: tc(withEstar) }),
      reviewLabel: `ser ${adj}`,
      reviewLang: LANG,
    },
    {
      type: 'qcm',
      id: `shift-estar-${adj}`,
      kicker: `Pour dire « ${withEstar} », on emploie…`,
      prompt: { text: adj, lang: LANG },
      options: shuffle([
        { text: `estar ${adj}`, lang: LANG, correct: true },
        {
          text: `ser ${adj}`,
          lang: LANG,
          why: t('explain.notSameThing', { a: 'ser', adj, meaning: withSer }),
        },
      ]),
      explain: t('explain.serEstar', { adj, ser: tc(withSer), estar: tc(withEstar) }),
      reviewLabel: `estar ${adj}`,
      reviewLang: LANG,
    },
  ]);
}

/** Both verbs are irregular; the forms have to be known cold. */
function conjugationQuestions() {
  return ['ser', 'estar'].flatMap((verb) =>
    PRONOUNS.map((pronoun, i) => ({
      type: 'qcm',
      id: `conj-${verb}-${i}`,
      kicker: `${verb} — à la forme « ${pronoun} »`,
      prompt: { text: `${pronoun} …`, lang: LANG },
      options: shuffle([
        { text: CONJUGATION[verb][i], lang: LANG, correct: true },
        ...sample(
          CONJUGATION[verb].filter((form) => form !== CONJUGATION[verb][i]),
          2
        ).map((form) => ({
          text: form,
          lang: LANG,
          why: t('explain.formOf', { a: form, b: PRONOUNS[CONJUGATION[verb].indexOf(form)] }),
        })),
      ]),
      explain: t('explain.conjugated', { pronoun, form: CONJUGATION[verb][i] }),
      reviewLabel: `${pronoun} ${CONJUGATION[verb][i]}`,
      reviewLang: LANG,
    }))
  );
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, translation, why], index) => {
    const isSer = CONJUGATION.ser.includes(answer.toLowerCase());
    const person = CONJUGATION[isSer ? 'ser' : 'estar'].indexOf(answer.toLowerCase());
    const swapped = capitalizeLike(answer, CONJUGATION[isSer ? 'estar' : 'ser'][person]);
    return {
      type: 'gap',
      id: `se-gap-${index}`,
      kicker: 'Ser ou estar ?',
      before,
      after,
      answer,
      lang: LANG,
      translation,
      options: [
        { text: answer },
        { text: swapped, why },
      ],
      hint: why,
      explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why }),
      reviewLabel: `${before}${answer}${after}`,
      reviewLang: LANG,
    };
  });
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `se-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return SHIFTS.map(([adj, withSer, withEstar]) => ({
    type: 'flashcard',
    id: `se-card-${adj}`,
    front: { text: adj, lang: LANG },
    hint: 'Les deux sens',
    // Kept on one line: a \n collapses to a space in HTML anyway.
    back: { text: `ser → ${withSer} · estar → ${withEstar}` },
    note: 'Les deux phrases sont correctes.',
    audio: { text: `ser ${adj}, estar ${adj}`, lang: LANG },
    reviewLabel: adj,
    reviewLang: LANG,
  }));
}
