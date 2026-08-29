/**
 * English level 3 — phrasal verbs, grouped by base verb.
 *
 * They are the reason an intermediate learner still misses half of an ordinary
 * conversation: every word is known, and the meaning is still opaque, because
 * "give up" has nothing to do with giving. Grouping by base verb is what makes
 * them learnable — the particle carries a direction that repeats (up = to the
 * end, out = outwards or to exhaustion, on = continuing).
 *
 * Only one meaning per entry is kept. A phrasal verb with three senses would
 * make matching undecidable, and an exercise you cannot answer teaches nothing.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

/** [phrasal, meaning, base, example, exampleFr] */
const PHRASALS = [
  // get
  ['get up', 'se lever', 'get', 'I get up at seven every day.', 'Je me lève à sept heures tous les jours.'],
  ['get on with', 'bien s’entendre avec', 'get', 'I get on with my neighbours.', 'Je m’entends bien avec mes voisins.'],
  ['get over', 'se remettre de', 'get', 'She got over the flu quickly.', 'Elle s’est vite remise de la grippe.'],
  ['get rid of', 'se débarrasser de', 'get', 'We got rid of the old sofa.', 'Nous nous sommes débarrassés du vieux canapé.'],

  // take
  ['take off', 'décoller', 'take', 'The plane takes off at noon.', 'L’avion décolle à midi.'],
  ['take care of', 's’occuper de', 'take', 'He takes care of the children.', 'Il s’occupe des enfants.'],
  ['take back', 'reprendre, rendre', 'take', 'I took the shirt back to the shop.', 'J’ai rapporté la chemise au magasin.'],
  ['take part in', 'participer à', 'take', 'She took part in the meeting.', 'Elle a participé à la réunion.'],

  // put
  ['put on', 'enfiler, mettre (un vêtement)', 'put', 'Put on your coat, it is cold.', 'Mets ton manteau, il fait froid.'],
  ['put off', 'reporter', 'put', 'They put off the meeting until Friday.', 'Ils ont reporté la réunion à vendredi.'],
  ['put up with', 'supporter', 'put', 'I cannot put up with this noise.', 'Je ne supporte pas ce bruit.'],
  ['put away', 'ranger', 'put', 'Please put away your books.', 'Range tes livres, s’il te plaît.'],

  // go
  ['go on', 'continuer', 'go', 'Go on, I am listening.', 'Continue, je t’écoute.'],
  ['go out', 'sortir (le soir)', 'go', 'We go out every Friday.', 'Nous sortons tous les vendredis.'],
  ['go back', 'retourner', 'go', 'I want to go back to Spain.', 'Je veux retourner en Espagne.'],
  ['go through', 'traverser une épreuve', 'go', 'She went through a hard year.', 'Elle a traversé une année difficile.'],

  // look
  ['look for', 'chercher', 'look', 'I am looking for my keys.', 'Je cherche mes clés.'],
  ['look after', 's’occuper de, garder', 'look', 'Can you look after the dog?', 'Peux-tu garder le chien ?'],
  ['look forward to', 'attendre avec impatience', 'look', 'I look forward to your answer.', 'J’attends votre réponse avec impatience.'],
  ['look up', 'chercher dans un dictionnaire', 'look', 'Look up the word in the dictionary.', 'Cherche le mot dans le dictionnaire.'],

  // give / turn
  ['give up', 'abandonner, renoncer', 'give', 'Do not give up now.', 'N’abandonne pas maintenant.'],
  ['give back', 'rendre', 'give', 'Give me back my pen.', 'Rends-moi mon stylo.'],
  ['turn on', 'allumer', 'turn', 'Turn on the light, please.', 'Allume la lumière, s’il te plaît.'],
  ['turn off', 'éteindre', 'turn', 'Turn off the TV before you leave.', 'Éteins la télé avant de partir.'],
  ['turn down', 'refuser, baisser le son', 'turn', 'She turned down the offer.', 'Elle a refusé l’offre.'],
  ['turn up', 'arriver, se pointer', 'turn', 'He turned up an hour late.', 'Il est arrivé avec une heure de retard.'],

  // come / run
  ['come back', 'revenir', 'come', 'Come back soon!', 'Reviens vite !'],
  ['come across', 'tomber sur (par hasard)', 'come', 'I came across an old photo.', 'Je suis tombé sur une vieille photo.'],
  ['run out of', 'être à court de', 'run', 'We have run out of milk.', 'Nous n’avons plus de lait.'],
  ['run into', 'croiser par hasard', 'run', 'I ran into Ana at the station.', 'J’ai croisé Ana à la gare.'],
];

export const phrasals = PHRASALS.map(([phrasal, meaning, base, example, exampleFr]) => ({
  id: `pv-${phrasal.replace(/\s/g, '-')}`,
  phrasal,
  meaning,
  base,
  example,
  exampleFr,
}));

const BASE_LABELS = {
  get: 'get',
  take: 'take',
  put: 'put',
  go: 'go',
  look: 'look',
  give: 'give',
  turn: 'turn',
  come: 'come',
  run: 'run',
};

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Vous connaissez get. Vous connaissez up. Et get up ne veut dire ni l’un ' +
    'ni l’autre. C’est exactement pour cette raison qu’un francophone qui lit ' +
    'l’anglais sans peine peut perdre le fil d’une conversation ordinaire.',
  blocks: [
    {
      kind: 'text',
      title: 'Pourquoi ils font décrocher',
      body: [
        'Un phrasal verb est un verbe court suivi d’une particule, et l’ensemble ' +
          'a un sens qui ne se déduit pas des morceaux. Le français emploierait ' +
          'un verbe unique, souvent d’origine latine : give up = renoncer, ' +
          'put off = reporter, look for = chercher.',
        'Le problème n’est pas de les comprendre une fois expliqués, c’est qu’ils ' +
          'sont partout à l’oral. L’anglais parlé les préfère systématiquement à ' +
          'leur équivalent savant.',
      ],
    },
    {
      kind: 'table',
      title: 'Le mot qu’on comprend, celui qu’on entend',
      head: ['Registre soutenu', 'Ce qu’on dit vraiment', 'Sens'],
      rows: [
        ['abandon', 'give up', 'abandonner'],
        ['postpone', 'put off', 'reporter'],
        ['search for', 'look for', 'chercher'],
        ['tolerate', 'put up with', 'supporter'],
        ['encounter', 'come across', 'tomber sur'],
        ['continue', 'go on', 'continuer'],
        ['extinguish', 'turn off', 'éteindre'],
        ['recover from', 'get over', 'se remettre de'],
      ],
    },
    {
      kind: 'rules',
      title: 'Les particules ont une logique',
      intro:
        'Elle n’explique pas tout, mais elle aide à deviner, et surtout à retenir.',
      rows: [
        { when: 'up', then: 'vers le haut, ou jusqu’au bout', ex: 'give up', gloss: 'abandonner' },
        { when: 'off', then: 'séparation, arrêt, départ', ex: 'turn off', gloss: 'éteindre' },
        { when: 'on', then: 'continuité, mise en marche', ex: 'go on', gloss: 'continuer' },
        { when: 'out', then: 'vers l’extérieur, ou épuisement', ex: 'run out of', gloss: 'être à court de' },
        { when: 'back', then: 'retour en arrière', ex: 'give back', gloss: 'rendre' },
        { when: 'over', then: 'par-dessus, dépassement', ex: 'get over', gloss: 'se remettre de' },
      ],
      note:
        'turn on / turn off pour un appareil, put on / take off pour un vêtement : ' +
        'les couples s’apprennent ensemble, c’est deux fois moins d’effort.',
    },
    ...['get', 'take', 'put', 'go', 'look', 'turn'].map((base) => ({
      kind: 'examples',
      title: `Les phrasal verbs en « ${base} »`,
      items: phrasals
        .filter((entry) => entry.base === base)
        .map((entry) => ({ target: entry.phrasal, gloss: entry.meaning })),
    })),
    {
      kind: 'text',
      title: 'Où se place le complément',
      body: [
        'Certains phrasal verbs se séparent : on peut dire turn the light on ' +
          'aussi bien que turn on the light. Mais si le complément est un pronom, ' +
          'il se met obligatoirement au milieu : turn it on, jamais turn on it.',
        'D’autres ne se séparent jamais, en particulier ceux à deux particules : ' +
          'look after the dog, put up with the noise. Là, le complément suit ' +
          'toujours le bloc entier.',
      ],
    },
    {
      kind: 'note',
      body:
        'Comment les apprendre : jamais en liste, toujours dans une phrase courte ' +
        'que vous pourriez dire. « Turn off the TV » se retient ; « turn off = ' +
        'éteindre » s’oublie en deux jours.',
    },
  ],
};

/**
 * Version arabe. Le rapprochement le plus utile ici n'est pas avec le
 * français mais avec l'arabe lui-même : le verbe + préposition qui change le
 * sens (رغب في / رغب عن) est un mécanisme familier. Le dire enlève au sujet
 * son caractère d'exception incompréhensible.
 */
export const lessonAr = {
  intro:
    'أنت تعرف get، وتعرف up. وget up لا تعني هذا ولا ذاك. لهذا السبب بالضبط ' +
    'قد يقرأ المرء الإنجليزية بلا عناء ثم يفقد خيط محادثة عادية.',
  blocks: [
    {
      kind: 'text',
      title: 'الآلية مألوفة لديك',
      body: [
        'الفعل المركّب فعل قصير يتبعه حرف، والمجموع له معنى لا يُستنتج من ' +
          'أجزائه. وهذا ليس غريباً عن العربية: «رغب في» و«رغب عن» فعل واحد ' +
          'وحرفان، ومعنيان متضادّان. الآلية نفسها.',
        'الفرق أن الإنجليزية تبني عليها معجمها اليومي كلّه. المشكلة ليست في ' +
          'فهمها بعد الشرح، بل في أنها في كل مكان في الكلام.',
      ],
    },
    {
      kind: 'table',
      title: 'ما تفهمه، وما تسمعه',
      head: ['السجلّ الرصين', 'ما يُقال فعلاً', 'المعنى'],
      rows: [
        ['abandon', 'give up', 'يتخلّى'],
        ['postpone', 'put off', 'يؤجّل'],
        ['search for', 'look for', 'يبحث عن'],
        ['tolerate', 'put up with', 'يحتمل'],
        ['encounter', 'come across', 'يصادف'],
        ['continue', 'go on', 'يواصل'],
        ['extinguish', 'turn off', 'يطفئ'],
        ['recover from', 'get over', 'يتعافى من'],
      ],
    },
    {
      kind: 'rules',
      title: 'للحروف منطق',
      intro: 'لا يفسّر كل شيء، لكنه يساعد على التخمين، وعلى الحفظ خصوصاً.',
      rows: [
        { when: 'up', then: 'إلى أعلى، أو حتى النهاية', ex: 'give up', gloss: 'يتخلّى' },
        { when: 'off', then: 'انفصال، توقّف، مغادرة', ex: 'turn off', gloss: 'يطفئ' },
        { when: 'on', then: 'استمرار، تشغيل', ex: 'go on', gloss: 'يواصل' },
        { when: 'out', then: 'إلى الخارج، أو نفاد', ex: 'run out of', gloss: 'ينفد منه' },
        { when: 'back', then: 'رجوع', ex: 'give back', gloss: 'يُرجع' },
        { when: 'over', then: 'فوق، أو تجاوز', ex: 'get over', gloss: 'يتعافى من' },
      ],
      note:
        'turn on / turn off للأجهزة، وput on / take off للملابس: تُحفظ الأزواج ' +
        'معاً، فالجهد نصفه.',
    },
    ...['get', 'take', 'put', 'go', 'look', 'turn'].map((base) => ({
      kind: 'examples',
      title: `الأفعال المركّبة بـ «${base}»`,
      items: phrasals
        .filter((entry) => entry.base === base)
        .map((entry) => ({ target: entry.phrasal, gloss: entry.meaning })),
    })),
    {
      kind: 'text',
      title: 'أين يوضع المفعول',
      body: [
        'بعض الأفعال المركّبة تنفصل: يصحّ turn the light on كما يصحّ turn on ' +
          'the light. لكن إن كان المفعول ضميراً وجب وضعه في الوسط: turn it on، ' +
          'ولا يصحّ turn on it أبداً.',
        'وبعضها لا ينفصل، خصوصاً ما كان بحرفين: look after the dog، put up ' +
          'with the noise. هنا يتبع المفعول الكتلة كاملة دائماً.',
      ],
    },
    {
      kind: 'note',
      body:
        'كيف تتعلّمها: لا في قائمة أبداً، بل دائماً داخل جملة قصيرة يمكن أن ' +
        'تقولها. «Turn off the TV» تُحفظ؛ أما «turn off = يطفئ» فتُنسى في يومين.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['I am ', ' my keys.', 'looking for', 'looking after', 'Je cherche mes clés.',
    'look for = chercher ; look after = s’occuper de.'],
  ['Please ', ' the light, it is dark.', 'turn on', 'turn off', 'Allume la lumière, il fait sombre.',
    'turn on = allumer ; turn off = éteindre.'],
  ['Do not ', ' now, you are almost there.', 'give up', 'give back', 'N’abandonne pas, tu y es presque.',
    'give up = renoncer ; give back = rendre.'],
  ['We have ', ' milk.', 'run out of', 'run into', 'Nous n’avons plus de lait.',
    'run out of = être à court de ; run into = croiser par hasard.'],
  ['They ', ' the meeting until Friday.', 'put off', 'put on', 'Ils ont reporté la réunion à vendredi.',
    'put off = reporter ; put on = enfiler.'],
  ['I cannot ', ' this noise.', 'put up with', 'put away', 'Je ne supporte pas ce bruit.',
    'put up with = supporter ; put away = ranger.'],
  ['The plane ', ' at noon.', 'takes off', 'takes back', 'L’avion décolle à midi.',
    'take off = décoller ; take back = rapporter.'],
  ['Can you ', ' the dog this weekend?', 'look after', 'look up', 'Peux-tu garder le chien ce week-end ?',
    'look after = garder, s’occuper de ; look up = chercher dans un dictionnaire.'],
  ['I ', ' Ana at the station.', 'ran into', 'ran out of', 'J’ai croisé Ana à la gare.',
    'run into = croiser ; run out of = être à court de.'],
  ['She ', ' the offer.', 'turned down', 'turned up', 'Elle a refusé l’offre.',
    'turn down = refuser ; turn up = arriver, se pointer.'],
];

const SENTENCES = [
  [['I', 'am', 'looking', 'for', 'my', 'keys'], 'Je cherche mes clés.',
    'look for est inséparable : le complément suit le bloc.'],
  [['Turn', 'off', 'the', 'TV'], 'Éteins la télé.',
    'Avec un nom, on peut aussi dire « turn the TV off ».'],
  [['Do', 'not', 'give', 'up'], 'N’abandonne pas.', 'give up sans complément.'],
  [['I', 'get', 'up', 'at', 'seven'], 'Je me lève à sept heures.', 'get up = se lever.'],
  [['She', 'takes', 'care', 'of', 'the', 'children'], 'Elle s’occupe des enfants.',
    'take care of ne se sépare jamais.'],
  [['We', 'have', 'run', 'out', 'of', 'coffee'], 'Nous n’avons plus de café.',
    'run out of + le produit épuisé.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...meaningQuestions(),
    ...reverseQuestions(),
    ...matchQuestions(),
    ...baseSorting(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

/** What does it mean? Distractors come from the same base verb, on purpose. */
function meaningQuestions() {
  return phrasals.map((entry) => {
    const siblings = phrasals.filter(
      (other) => other.base === entry.base && other.id !== entry.id
    );
    const pool = siblings.length >= 2 ? siblings : phrasals.filter((o) => o.id !== entry.id);
    return {
      type: 'qcm',
      id: `pv-mean-${entry.id}`,
      kicker: 'Que veut dire ce phrasal verb ?',
      prompt: { text: entry.phrasal, lang: LANG },
      audio: { text: entry.example, lang: LANG },
      options: shuffle([
        { text: entry.meaning, correct: true },
        ...sample(pool, 3).map((other) => ({
          text: other.meaning,
          why: t('explain.particleChanges', { meaning: tc(other.meaning), phrasal: other.phrasal }),
        })),
      ]),
      explain: t('explain.phrasalIs', {
      phrasal: entry.phrasal,
      meaning: tc(entry.meaning),
      example: entry.example,
    }),
      reviewLabel: entry.phrasal,
      reviewLang: LANG,
    };
  });
}

/** And the other way round, which is much harder. */
function reverseQuestions() {
  return phrasals.map((entry) => {
    const siblings = phrasals.filter(
      (other) => other.base === entry.base && other.id !== entry.id
    );
    const pool = siblings.length >= 2 ? siblings : phrasals.filter((o) => o.id !== entry.id);
    return {
      type: 'qcm',
      id: `pv-rev-${entry.id}`,
      kicker: `Comment dit-on « ${entry.meaning} » ?`,
      prompt: { text: entry.meaning },
      options: shuffle([
        { text: entry.phrasal, lang: LANG, correct: true },
        ...sample(pool, 3).map((other) => ({
          text: other.phrasal,
          lang: LANG,
          why: t('explain.thatIs', { a: other.phrasal, b: other.meaning }),
        })),
      ]),
      explain: t('explain.equals', { a: tc(entry.meaning), b: entry.phrasal }),
      reviewLabel: entry.phrasal,
      reviewLang: LANG,
    };
  });
}

function matchQuestions() {
  return Object.keys(BASE_LABELS)
    .map((base) => {
      const list = phrasals.filter((entry) => entry.base === base);
      if (list.length < 4) return null;
      return {
        type: 'match',
        id: `pv-match-${base}`,
        kicker: `Les phrasal verbs en « ${base} »`,
        pairs: list.map((entry) => ({
          a: { text: entry.meaning },
          b: { text: entry.phrasal, lang: LANG },
        })),
        explain: 'Même verbe de base, quatre sens différents selon la particule.',
        reviewLabel: `${base} …`,
      };
    })
    .filter(Boolean);
}

/** Which base verb does this meaning belong to? Retrieval, in reverse. */
function baseSorting() {
  return [0, 1, 2].map((round) => {
    const bases = sample(
      [...new Set(phrasals.map((entry) => entry.base))].filter(
        (base) => phrasals.filter((entry) => entry.base === base).length >= 3
      ),
      3
    );
    return {
      type: 'sort',
      id: `pv-sort-${round}`,
      kicker: 'Quel verbe de base ?',
      categories: bases.map((base) => ({ id: base, label: base })),
      items: bases.flatMap((base) =>
        sample(
          phrasals.filter((entry) => entry.base === base),
          3
        ).map((entry) => ({
          id: entry.id,
          text: entry.meaning,
          cat: base,
          why: t('explain.isSaid', { a: entry.meaning, b: entry.phrasal }),
        }))
      ),
      explain: 'Regrouper par verbe de base est ce qui les rend mémorisables.',
      reviewLabel: bases.join(', '),
    };
  });
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `pv-gap-${index}`,
    kicker: 'Quel phrasal verb ?',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: shuffle([{ text: answer }, { text: wrong, why }]),
    hint: 'La particule change tout.',
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why: tc(why) }),
    reviewLabel: answer,
    reviewLang: LANG,
  }));
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `pv-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return phrasals.map((entry) => ({
    type: 'flashcard',
    id: `pv-card-${entry.id}`,
    front: { text: entry.phrasal, lang: LANG },
    hint: 'Que veut-il dire ?',
    back: { text: entry.meaning },
    note: entry.example,
    audio: { text: entry.example, lang: LANG },
    reviewLabel: entry.phrasal,
    reviewLang: LANG,
  }));
}
