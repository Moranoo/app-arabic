/**
 * Spanish level 3 — French/Spanish false friends.
 *
 * These are dangerous precisely because they are easy: the word is recognised,
 * so it is never looked up. Every exercise here therefore puts the French
 * meaning in as the main distractor — the mistake has to be made and named,
 * not avoided by luck.
 *
 * Each entry also carries the Spanish word that *does* mean what the learner
 * thought, because "no, not that" teaches half as much as "no, and here is
 * the word you wanted".
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/**
 * [spanish, realMeaning, looksLike, frenchWordIsActually, example, exampleFr]
 *   looksLike            — the French word it is mistaken for
 *   frenchWordIsActually — how to really say that French word in Spanish
 */
const FRIENDS = [
  ['embarazada', 'enceinte', 'embarrassée', 'avergonzada',
    'Mi hermana está embarazada.', 'Ma sœur est enceinte.'],
  ['salir', 'sortir', 'salir', 'ensuciar',
    'Salgo de casa a las ocho.', 'Je sors de chez moi à huit heures.'],
  ['largo', 'long', 'large', 'ancho',
    'El río es muy largo.', 'Le fleuve est très long.'],
  ['ropa', 'les vêtements', 'corde', 'cuerda',
    'Necesito ropa nueva.', 'J’ai besoin de nouveaux vêtements.'],
  ['constipado', 'enrhumé', 'constipé', 'estreñido',
    'Estoy constipado.', 'Je suis enrhumé.'],
  ['éxito', 'succès', 'sortie', 'salida',
    'La fiesta fue un éxito.', 'La fête a été un succès.'],
  ['quitar', 'enlever, retirer', 'quitter', 'dejar',
    'Quita los platos de la mesa.', 'Enlève les assiettes de la table.'],
  ['subir', 'monter', 'subir', 'sufrir',
    'Vamos a subir al tercer piso.', 'Nous allons monter au troisième étage.'],
  ['contestar', 'répondre', 'contester', 'impugnar',
    'No contestó a mi pregunta.', 'Il n’a pas répondu à ma question.'],
  ['entender', 'comprendre', 'entendre', 'oír',
    'No entiendo nada.', 'Je ne comprends rien.'],
  ['esperar', 'attendre, espérer', 'espérer seulement', 'esperar',
    'Te espero en la estación.', 'Je t’attends à la gare.'],
  ['demandar', 'poursuivre en justice', 'demander', 'pedir',
    'Le demandaron por el accidente.', 'Ils l’ont poursuivi pour l’accident.'],
  ['restar', 'soustraire', 'rester', 'quedarse',
    'Hay que restar diez.', 'Il faut soustraire dix.'],
  ['nombre', 'prénom, nom', 'nombre', 'número',
    'Mi nombre es Ana.', 'Mon prénom est Ana.'],
  ['gato', 'chat', 'gâteau', 'pastel',
    'El gato duerme en la cama.', 'Le chat dort sur le lit.'],
  ['burro', 'âne', 'beurre', 'mantequilla',
    'El burro come hierba.', 'L’âne mange de l’herbe.'],
  ['vaso', 'verre (à boire)', 'vase', 'jarrón',
    'Un vaso de agua, por favor.', 'Un verre d’eau, s’il vous plaît.'],
  ['carta', 'lettre, menu', 'carte routière', 'mapa',
    'Escribí una carta a mi abuela.', 'J’ai écrit une lettre à ma grand-mère.'],
  ['once', 'onze', 'once (unité)', 'onza',
    'Son las once de la noche.', 'Il est onze heures du soir.'],
  ['cara', 'visage', 'chère (coûteuse)', 'cara',
    'Tiene la cara cansada.', 'Il a le visage fatigué.'],
  ['atender', 's’occuper de, servir', 'attendre', 'esperar',
    'La camarera nos atendió muy bien.', 'La serveuse nous a très bien servis.'],
  ['bizarro', 'courageux, vaillant', 'bizarre', 'raro',
    'Fue un gesto bizarro.', 'Ce fut un geste courageux.'],
  ['discutir', 'se disputer, débattre', 'discuter tranquillement', 'charlar',
    'Discutieron toda la noche.', 'Ils se sont disputés toute la nuit.'],
  ['realizar', 'accomplir, effectuer', 'se rendre compte', 'darse cuenta',
    'Realizó un buen trabajo.', 'Il a accompli un bon travail.'],
];

export const friends = FRIENDS.map(
  ([es, meaning, looksLike, actually, example, exampleFr]) => ({
    id: `ff-${es}`,
    es,
    meaning,
    looksLike,
    actually,
    example,
    exampleFr,
  })
);

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'La proximité du français est un avantage énorme… sauf sur une poignée de ' +
    'mots où elle se retourne contre vous. Le mot est reconnu, donc jamais ' +
    'vérifié : c’est exactement pour ça qu’il passe.',
  blocks: [
    {
      kind: 'text',
      title: 'Pourquoi ces mots-là font mal',
      body: [
        'Un mot inconnu, on le demande. Un mot qui ressemble au français, on ' +
          'l’emploie avec assurance — et on dit autre chose que ce qu’on pense, ' +
          'sans jamais s’en apercevoir.',
        'Il n’y en a pas des centaines. Une trentaine de mots concentrent ' +
          'l’essentiel des malentendus. Les connaître, c’est éliminer la quasi-' +
          'totalité du risque.',
      ],
    },
    {
      kind: 'table',
      title: 'Les faux-amis à connaître',
      intro:
        'Troisième colonne : le mot qu’il faut employer pour dire ce que le ' +
        'français vous a fait croire.',
      head: ['Mot espagnol', 'Veut dire', 'Pour le sens français, dites'],
      rows: FRIENDS.map(([es, meaning, looksLike, actually]) => [
        es,
        meaning,
        `${looksLike} → ${actually}`,
      ]),
    },
    {
      kind: 'examples',
      title: 'Les cinq qui coûtent le plus cher',
      intro: 'Ceux-là créent de vrais malentendus, pas seulement des maladresses.',
      items: [
        { target: 'embarazada', gloss: 'enceinte — et non « embarrassée »', note: 'avergonzada' },
        { target: 'constipado', gloss: 'enrhumé — et non « constipé »', note: 'estreñido' },
        { target: 'entender', gloss: 'comprendre — et non « entendre »', note: 'oír' },
        { target: 'quitar', gloss: 'enlever — et non « quitter »', note: 'dejar' },
        { target: 'largo', gloss: 'long — et non « large »', note: 'ancho' },
      ],
    },
    {
      kind: 'rules',
      title: 'Trois pièges de verbes, très fréquents',
      intro: 'Ceux-ci sont dangereux parce qu’ils apparaissent dans des phrases banales.',
      rows: [
        { when: 'entender', then: 'comprendre — pour « entendre », dites oír', ex: 'No te oigo.', gloss: 'Je ne t’entends pas.' },
        { when: 'esperar', then: 'attendre ET espérer — le contexte tranche', ex: 'Espero el tren.', gloss: 'J’attends le train.' },
        { when: 'atender', then: 's’occuper de — ce n’est pas « attendre »', ex: 'Atiende a los clientes.', gloss: 'Il s’occupe des clients.' },
      ],
      note:
        'esperar et atender sont le piège croisé le plus fréquent : le mot qui ' +
        'ressemble à « attendre » ne veut pas dire attendre, et celui qui veut ' +
        'dire attendre ressemble à « espérer ».',
    },
    {
      kind: 'note',
      body:
        'Le réflexe à prendre : quand un mot espagnol vous paraît évident, ' +
        'c’est précisément le moment de vérifier. La facilité est le signal.',
    },
  ],
};

/**
 * Version arabe. Le niveau reste un niveau de faux-amis francais-espagnol —
 * c'est ce qui a été décidé, et c'est utile à un Marocain scolarisé en
 * français. La version arabe explique donc en arabe un piège qui vient du
 * français, ce qui demande de dire d'où vient le piège au lieu de le supposer.
 */
export const lessonAr = {
  intro:
    'إن كنت متمدرساً بالفرنسية، فقرب الفرنسية من الإسبانية ميزة هائلة… إلا في ' +
    'حفنة من الكلمات ينقلب فيها القرب عليك. الكلمة معروفة، فلا يُتحقّق منها ' +
    'أبداً: ولهذا بالضبط تمرّ.',
  blocks: [
    {
      kind: 'text',
      title: 'لماذا تؤذي هذه الكلمات تحديداً',
      body: [
        'الكلمة المجهولة تُسأل عنها. أما الكلمة التي تشبه الفرنسية فتُستعمل ' +
          'بثقة — فتقول غير ما تقصد، دون أن تنتبه أبداً.',
        'وهي ليست بالمئات. نحو ثلاثين كلمة تجمع معظم سوء الفهم. ومعرفتها تلغي ' +
          'الخطر كلّه تقريباً.',
        'ملاحظة مفيدة: إن لم تكن تعرف الفرنسية، فمعظم هذه الفخاخ لا تعنيك — ' +
          'يكفيك أن تحفظ العمود الثاني، أي المعنى الحقيقي.',
      ],
    },
    {
      kind: 'table',
      title: 'الأصدقاء الكاذبون',
      intro:
        'العمود الثالث: الكلمة التي يجب استعمالها للمعنى الذي أوهمتك به ' +
        'الفرنسية.',
      head: ['الكلمة الإسبانية', 'تعني', 'وللمعنى الفرنسي، قل'],
      rows: FRIENDS.map(([es, meaning, looksLike, actually]) => [
        es,
        meaning,
        `${looksLike} ← ${actually}`,
      ]),
    },
    {
      kind: 'examples',
      title: 'الخمسة الأغلى ثمناً',
      intro: 'هذه تُحدث سوء فهم حقيقياً، لا مجرّد ركاكة.',
      items: [
        { target: 'embarazada', gloss: 'حامل — لا «محرَجة»', note: 'avergonzada' },
        { target: 'constipado', gloss: 'مزكوم — لا «ممسك»', note: 'estreñido' },
        { target: 'entender', gloss: 'يفهم — لا «يسمع»', note: 'oír' },
        { target: 'quitar', gloss: 'ينزع — لا «يغادر»', note: 'dejar' },
        { target: 'largo', gloss: 'طويل — لا «عريض»', note: 'ancho' },
      ],
    },
    {
      kind: 'rules',
      title: 'ثلاثة فخاخ في الأفعال، شائعة جداً',
      intro: 'خطورتها أنها تظهر في جمل عادية تماماً.',
      rows: [
        { when: 'entender', then: 'يفهم — وللسماع قل oír', ex: 'No te oigo.', gloss: 'لا أسمعك.' },
        { when: 'esperar', then: 'ينتظر ويأمل معاً — السياق يحسم', ex: 'Espero el tren.', gloss: 'أنتظر القطار.' },
        { when: 'atender', then: 'يعتني بـ — وليس «ينتظر»', ex: 'Atiende a los clientes.', gloss: 'يعتني بالزبائن.' },
      ],
      note:
        'esperar وatender أشيع فخّ متقاطع: الكلمة التي تشبه «attendre» لا تعني ' +
        'الانتظار، والتي تعني الانتظار تشبه «espérer».',
    },
    {
      kind: 'note',
      body:
        'العادة التي يجب اكتسابها: حين تبدو لك كلمة إسبانية بديهية، فتلك هي ' +
        'اللحظة المناسبة للتحقّق. السهولة هي الإشارة.',
    },
  ],
};

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...meaningQuestions(),
    ...reverseQuestions(),
    ...trapSorting(),
    ...matchQuestions(),
    ...gapQuestions(),
    ...cardQuestions(),
  ]);
}

/** What does the Spanish word actually mean? The French meaning is the trap. */
function meaningQuestions() {
  return friends.map((friend) => ({
    type: 'qcm',
    id: `ff-mean-${friend.id}`,
    kicker: 'Que veut dire ce mot en espagnol ?',
    prompt: { text: friend.es, lang: LANG },
    audio: { text: friend.es, lang: LANG },
    options: shuffle([
      { text: friend.meaning, correct: true },
      {
        text: friend.looksLike,
        why:
          `C’est le piège : « ${friend.es} » ressemble à « ${friend.looksLike} » ` +
          `mais veut dire « ${friend.meaning} ». Pour « ${friend.looksLike} », ` +
          `on dit « ${friend.actually} ».`,
      },
      ...sample(
        friends.filter((other) => other.id !== friend.id),
        1
      ).map((other) => ({
        text: other.meaning,
        why: t('explain.isSaid', { a: other.meaning, b: other.es }),
      })),
    ]),
    explain: t('explain.falseFriend', {
      word: friend.es,
      meaning: tc(friend.meaning),
      looksLike: friend.looksLike,
      actually: friend.actually,
    }),
    reviewLabel: friend.es,
    reviewLang: LANG,
  }));
}

/** And the other way: how do you actually say the French word? */
function reverseQuestions() {
  return friends
    .filter((friend) => friend.actually !== friend.es)
    .map((friend) => ({
      type: 'qcm',
      id: `ff-rev-${friend.id}`,
      kicker: `Comment dit-on « ${friend.looksLike} » en espagnol ?`,
      prompt: { text: friend.looksLike },
      options: shuffle([
        { text: friend.actually, lang: LANG, correct: true },
        {
          text: friend.es,
          lang: LANG,
          why: t('explain.meansNot', { a: friend.es, b: friend.meaning, c: friend.looksLike }),
        },
      ]),
      explain: t('explain.falseFriendBack', {
      looksLike: friend.looksLike,
      actually: friend.actually,
      word: friend.es,
      meaning: tc(friend.meaning),
    }),
      reviewLabel: friend.actually,
      reviewLang: LANG,
    }));
}

/**
 * Sort by what the word really means. Two categories built from the entries
 * themselves so the learner has to read the word, not pattern-match the layout.
 */
/** Genuinely transparent words: without them the sorting has only one side. */
const TRUE_FRIENDS = [
  ['restaurante', 'restaurant'],
  ['hospital', 'hôpital'],
  ['posible', 'possible'],
  ['música', 'musique'],
  ['importante', 'important'],
  ['problema', 'problème'],
  ['teléfono', 'téléphone'],
  ['diferente', 'différent'],
];

/**
 * Trap or not? Half the items are transparent on purpose — an exercise where
 * every answer is "it's a trap" teaches nothing but the shape of the exercise.
 */
function trapSorting() {
  const traps = friends.filter((friend) => friend.actually !== friend.es);
  return [0, 1].map((round) => ({
    type: 'sort',
    id: `ff-sort-${round}`,
    kicker: 'Ce mot veut-il dire ce qu’il semble dire ?',
    categories: [
      { id: 'faux', label: 'C’est un piège', hint: 'le sens n’est pas celui du français' },
      { id: 'vrai', label: 'Sens identique', hint: 'le français fonctionne' },
    ],
    items: shuffle([
      ...sample(traps, 4).map((friend) => ({
        id: friend.id,
        text: friend.es,
        lang: LANG,
        cat: 'faux',
        why: t('explain.meansNot', { a: friend.es, b: friend.meaning, c: friend.looksLike }),
      })),
      ...sample(TRUE_FRIENDS, 4).map(([es, meaning]) => ({
        id: `tf-${es}`,
        text: es,
        lang: LANG,
        cat: 'vrai',
        why: t('explain.trueFriend', { a: es, b: tc(meaning) }),
      })),
    ]),
    explain:
      'Tous les mots transparents ne sont pas des pièges — c’est justement ce ' +
      'qui rend les pièges difficiles à repérer.',
    reviewLabel: 'faux-amis',
  }));
}

function matchQuestions() {
  const chunks = [];
  const list = friends.filter((friend) => friend.actually !== friend.es);
  for (let i = 0; i + 4 <= list.length; i += 5) {
    const slice = list.slice(i, i + 5);
    if (slice.length < 4) break;
    chunks.push({
      type: 'match',
      id: `ff-match-${i}`,
      kicker: 'Reliez chaque mot à son vrai sens',
      pairs: slice.map((friend) => ({
        a: { text: friend.meaning },
        b: { text: friend.es, lang: LANG },
        why: t('explain.lookAlike', { a: friend.looksLike }),
      })),
      explain: 'Le sens réel, pas celui que le français suggère.',
      reviewLabel: 'faux-amis',
    });
  }
  return chunks;
}

/**
 * Written by hand rather than sliced out of the example sentences: the words
 * are inflected there, and a string-matching heuristic that is right 90 % of
 * the time would silently ship ten broken questions.
 *
 * [before, after, answer, wrongChoice, translation, why]
 */
const GAPS = [
  ['No ', ' nada de lo que dices.', 'entiendo', 'oigo',
    'Je ne comprends rien à ce que tu dis.',
    'entender = comprendre. Pour « entendre », c’est oír.'],
  ['Te ', ' en la estación a las ocho.', 'espero', 'atiendo',
    'Je t’attends à la gare à huit heures.',
    'esperar = attendre. atender veut dire « s’occuper de ».'],
  ['Mi hermana está ', ' de cinco meses.', 'embarazada', 'avergonzada',
    'Ma sœur est enceinte de cinq mois.',
    'embarazada = enceinte. « Embarrassée » se dit avergonzada.'],
  ['Estoy ', ', me duele la garganta.', 'constipado', 'estreñido',
    'Je suis enrhumé, j’ai mal à la gorge.',
    'constipado = enrhumé. « Constipé » se dit estreñido.'],
  ['Este río es muy ', '.', 'largo', 'ancho',
    'Ce fleuve est très long.',
    'largo = long. « Large » se dit ancho.'],
  ['Necesito comprar ', ' nueva.', 'ropa', 'cuerda',
    'J’ai besoin d’acheter de nouveaux vêtements.',
    'ropa = les vêtements. « Corde » se dit cuerda.'],
  ['¿Puedes ', ' los platos de la mesa?', 'quitar', 'dejar',
    'Peux-tu enlever les assiettes de la table ?',
    'quitar = enlever. « Quitter » se dit dejar.'],
  ['Vamos a ', ' al tercer piso.', 'subir', 'sufrir',
    'Nous allons monter au troisième étage.',
    'subir = monter. « Subir » se dit sufrir.'],
  ['Mi ', ' es Ana, encantada.', 'nombre', 'número',
    'Mon prénom est Ana, enchantée.',
    'nombre = prénom. « Nombre » se dit número.'],
  ['Un ', ' de agua, por favor.', 'vaso', 'jarrón',
    'Un verre d’eau, s’il vous plaît.',
    'vaso = verre à boire. « Vase » se dit jarrón.'],
  ['Escribí una ', ' a mi abuela.', 'carta', 'mapa',
    'J’ai écrit une lettre à ma grand-mère.',
    'carta = lettre. La carte routière, c’est un mapa.'],
  ['La fiesta fue un gran ', '.', 'éxito', 'salida',
    'La fête a été un grand succès.',
    'éxito = succès. « Sortie » se dit salida.'],
  ['No me ', ' cuando le hablo.', 'contesta', 'impugna',
    'Il ne me répond pas quand je lui parle.',
    'contestar = répondre. « Contester » se dit impugnar.'],
  ['La camarera nos ', ' muy bien.', 'atendió', 'esperó',
    'La serveuse nous a très bien servis.',
    'atender = s’occuper de, servir. « Attendre », c’est esperar.'],
];

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `ff-gap-${index}`,
    kicker: 'Quel mot va dans cette phrase ?',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: shuffle([{ text: answer }, { text: wrong, why }]),
    hint: 'Méfiez-vous du mot qui ressemble au français.',
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why: tc(why) }),
    reviewLabel: answer,
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return friends.map((friend) => ({
    type: 'flashcard',
    id: `ff-card-${friend.id}`,
    front: { text: friend.es, lang: LANG },
    hint: 'Piège : quel est le vrai sens ?',
    back: { text: friend.meaning },
    note: `« ${friend.looksLike} » se dit « ${friend.actually} »`,
    audio: { text: friend.example, lang: LANG },
    reviewLabel: friend.es,
    reviewLang: LANG,
  }));
}
