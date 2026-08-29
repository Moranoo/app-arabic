/**
 * English level 4 — conversation in context.
 *
 * Same design as the Spanish level: the questions are built around what the
 * *other* person says, because at this stage the bottleneck is reaction time,
 * not sentence construction. Listening therefore carries most of the weight.
 *
 * The wrong answers are grammatical but socially or practically wrong — the
 * mistake a competent learner actually makes, not a beginner's slip.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

export const SCENES = [
  {
    id: 'introductions',
    title: 'Se présenter',
    emoji: '🤝',
    phrases: [
      ['My name is Ana.', 'Je m’appelle Ana.'],
      ['I am French.', 'Je suis française.'],
      ['Nice to meet you.', 'Enchanté.'],
      ['What do you do?', 'Qu’est-ce que vous faites dans la vie ?'],
      ['I work in an office.', 'Je travaille dans un bureau.'],
      ['I have lived here for three years.', 'J’habite ici depuis trois ans.'],
      ['Where are you from?', 'D’où venez-vous ?'],
      ['I speak a little English.', 'Je parle un peu anglais.'],
    ],
    exchanges: [
      ['What is your name?', 'My name is Ana.', 'I am fine, thank you.',
        'On demande votre nom, pas comment vous allez.'],
      ['Where are you from?', 'I am from France.', 'I am in France.',
        'from indique l’origine ; in indiquerait seulement où vous êtes maintenant.'],
      ['Nice to meet you.', 'Nice to meet you too.', 'You are welcome.',
        '« You are welcome » répond à un merci, pas à une présentation.'],
      ['What do you do?', 'I am a teacher.', 'I am teacher.',
        'Un métier prend un article en anglais : a teacher.'],
      ['How long have you lived here?', 'For three years.', 'Since three years.',
        'since introduit un point de départ, for une durée.'],
    ],
  },
  {
    id: 'ordering',
    title: 'Commander',
    emoji: '🍽️',
    phrases: [
      ['A table for two, please.', 'Une table pour deux, s’il vous plaît.'],
      ['Could I see the menu?', 'Puis-je voir le menu ?'],
      ['I would like a coffee, please.', 'Je voudrais un café, s’il vous plaît.'],
      ['What do you recommend?', 'Que me conseillez-vous ?'],
      ['I will have the fish.', 'Je prendrai le poisson.'],
      ['No salt, please.', 'Sans sel, s’il vous plaît.'],
      ['Could we have the bill, please?', 'L’addition, s’il vous plaît.'],
      ['Can I pay by card?', 'Je peux payer par carte ?'],
      ['It is delicious.', 'C’est délicieux.'],
    ],
    exchanges: [
      ['What would you like?', 'I would like a coffee, please.', 'I want a coffee.',
        'I want sonne brutal au comptoir. I would like est la formule normale.'],
      ['Anything else?', 'No thanks, that is all.', 'Yes, it is very good.',
        'On vous demande si vous voulez autre chose, pas si c’est bon.'],
      ['How is your meal?', 'It is delicious, thank you.', 'It is delicious food shop.',
        'Une réponse simple suffit : It is delicious.'],
      ['Here is your bill.', 'Thank you. Can I pay by card?', 'Thank you. Where is it?',
        'On vous tend l’addition : la question utile est le moyen de paiement.'],
    ],
  },
  {
    id: 'directions',
    title: 'Demander son chemin',
    emoji: '🧭',
    phrases: [
      ['Excuse me, where is the station?', 'Pardon, où est la gare ?'],
      ['Is it far from here?', 'C’est loin d’ici ?'],
      ['Go straight on.', 'Continuez tout droit.'],
      ['Turn right at the lights.', 'Tournez à droite au feu.'],
      ['Turn left after the bank.', 'Tournez à gauche après la banque.'],
      ['It is next to the post office.', 'C’est à côté de la poste.'],
      ['It is a ten minute walk.', 'C’est à dix minutes à pied.'],
      ['Could you repeat that, please?', 'Pourriez-vous répéter, s’il vous plaît ?'],
      ['I am lost.', 'Je suis perdu.'],
    ],
    exchanges: [
      ['Where is the station?', 'It is a ten minute walk.', 'It is ten minutes by foot walking.',
        'a ten minute walk est la formule courante et courte.'],
      ['Go straight on and turn right.', 'Could you repeat that, please?', 'Yes, I am from France.',
        'Quand on n’a pas suivi une indication, on demande de répéter.'],
      ['Is it far?', 'No, it is quite close.', 'No, it is quite near from here.',
        'On dit close to ou near, mais pas « near from ».'],
      ['Do you need help?', 'Yes, I am lost.', 'Yes, I am losing.',
        'lost est un adjectif : I am lost.'],
    ],
  },
  {
    id: 'shopping',
    title: 'Faire des achats',
    emoji: '🛍️',
    phrases: [
      ['How much is it?', 'Combien ça coûte ?'],
      ['That is too expensive.', 'C’est trop cher.'],
      ['Do you have another size?', 'Vous avez une autre taille ?'],
      ['I am just looking, thanks.', 'Je regarde seulement, merci.'],
      ['I will take it.', 'Je le prends.'],
      ['Can I try it on?', 'Je peux l’essayer ?'],
      ['Do you take cards?', 'Vous acceptez la carte ?'],
    ],
    exchanges: [
      ['Can I help you?', 'I am just looking, thanks.', 'Yes, I am fine.',
        'On vous propose de l’aide dans un magasin, on ne demande pas comment vous allez.'],
      ['It is thirty pounds.', 'That is a bit too expensive for me.', 'That is too much expensive.',
        'too expensive, jamais « too much expensive ».'],
      ['What size do you need?', 'Medium, please.', 'Very well, thank you.',
        'On demande une taille : il faut répondre par une taille.'],
    ],
  },
  {
    id: 'phone',
    title: 'Au téléphone',
    emoji: '📞',
    phrases: [
      ['Hello, who is calling?', 'Allô, qui est à l’appareil ?'],
      ['Could I speak to Ana, please?', 'Puis-je parler à Ana ?'],
      ['Hold on a moment, please.', 'Un instant, s’il vous plaît.'],
      ['The line is bad.', 'La ligne est mauvaise.'],
      ['I will call you back later.', 'Je vous rappelle plus tard.'],
      ['You have the wrong number.', 'Vous vous êtes trompé de numéro.'],
      ['Can I leave a message?', 'Puis-je laisser un message ?'],
    ],
    exchanges: [
      ['Hello?', 'Hello, could I speak to Ana?', 'Hello, my name is Ana.',
        'On décroche : on demande la personne, on ne se présente pas comme elle.'],
      ['Who is calling?', 'It is Peter.', 'She is at home.',
        'On demande qui appelle.'],
      ['The line is bad.', 'I will call you back later.', 'It is very far.',
        'Si la ligne est mauvaise, on propose de rappeler.'],
      ['She is not here right now.', 'Can I leave a message?', 'Can I speak to her?',
        'Elle est absente : proposer un message est la suite logique.'],
    ],
  },
  {
    id: 'hotel',
    title: 'À l’hôtel',
    emoji: '🏨',
    phrases: [
      ['I have a booking under Martin.', 'J’ai une réservation au nom de Martin.'],
      ['Do you have a room available?', 'Avez-vous une chambre disponible ?'],
      ['Is breakfast included?', 'Le petit-déjeuner est-il compris ?'],
      ['What time is check-out?', 'À quelle heure faut-il libérer la chambre ?'],
      ['The air conditioning is not working.', 'La climatisation ne marche pas.'],
      ['Is there wifi in the room?', 'Y a-t-il du wifi dans la chambre ?'],
    ],
    exchanges: [
      ['Do you have a booking?', 'Yes, under Martin.', 'Yes, I have a room.',
        'On demande si vous avez réservé : on répond par le nom de la réservation.'],
      ['Is breakfast included?', 'Yes, from seven to ten.', 'Yes, it is delicious.',
        'On demande si c’est compris, pas si c’est bon.'],
      ['Is everything all right with the room?', 'The air conditioning is not working.', 'The room is big.',
        'On vous invite à signaler un problème.'],
    ],
  },
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'À ce stade, ce qui bloque n’est plus la grammaire mais le temps de ' +
    'réaction. Cette leçon rassemble les phrases qui reviennent dans six ' +
    'situations concrètes — et surtout celles qu’on vous adressera.',
  blocks: [
    {
      kind: 'text',
      title: 'Ce qui bloque vraiment',
      body: [
        'On peut connaître les conditionnels et rester muet devant un serveur. ' +
          'La difficulté n’est pas de construire la phrase, c’est de comprendre ' +
          'celle d’en face assez vite pour répondre.',
        'D’où la méthode ici : apprenez d’abord les questions qu’on vous posera. ' +
          'Elles sont peu nombreuses et presque toujours les mêmes.',
      ],
    },
    ...SCENES.map((scene) => ({
      kind: 'examples',
      title: `${scene.emoji} ${scene.title}`,
      items: scene.phrases.map(([en, fr]) => ({ target: en, gloss: fr })),
    })),
    {
      kind: 'rules',
      title: 'Quatre réflexes qui évitent le blocage',
      intro: 'À dire sans hésiter, plutôt que de chercher la phrase parfaite.',
      rows: [
        { when: 'Vous n’avez pas compris', then: 'demandez, ne devinez pas', ex: 'Could you repeat that, please?', gloss: 'Pourriez-vous répéter ?' },
        { when: 'C’est allé trop vite', then: 'demandez à ralentir', ex: 'Could you speak more slowly?', gloss: 'Pourriez-vous parler plus lentement ?' },
        { when: 'Il vous manque un mot', then: 'demandez-le', ex: 'How do you say… in English?', gloss: 'Comment dit-on… en anglais ?' },
        { when: 'Vous voulez gagner du temps', then: 'annoncez-le', ex: 'Just a moment, please.', gloss: 'Un instant, s’il vous plaît.' },
      ],
      note:
        'Sorry, I did not catch that est la formule la plus naturelle pour dire ' +
        '« je n’ai pas saisi ». Elle passe partout et sonne bien mieux qu’un ' +
        'silence gêné.',
    },
    {
      kind: 'note',
      body:
        'Politesse : I would like passe mieux que I want, et Could you mieux que ' +
        'Can you. Les modaux du niveau précédent servent d’abord à ça — et en ' +
        'anglais, on n’est jamais trop poli avec un inconnu.',
    },
  ],
};

/**
 * Version arabe. Comme côté espagnol, les blocs `examples` reprennent SCENES,
 * dont les gloses restent françaises jusqu'à M3c.
 */
export const lessonAr = {
  intro:
    'في هذه المرحلة لم تعد القواعد هي العائق، بل زمن ردّ الفعل. يجمع هذا ' +
    'الدرس العبارات التي تتكرّر في ستّة مواقف ملموسة — وقبلها العبارات التي ' +
    'ستُوجَّه إليك.',
  blocks: [
    {
      kind: 'text',
      title: 'ما يعيقك فعلاً',
      body: [
        'يمكن أن تعرف الشروط كلّها وتبقى صامتاً أمام نادل. الصعوبة ليست في ' +
          'بناء الجملة، بل في فهم جملة محدّثك بسرعة تكفي للردّ.',
        'ومن هنا المنهج: تعلّم أولاً الأسئلة التي ستُطرح عليك. وهي قليلة، ' +
          'وتكاد تكون هي نفسها دائماً.',
      ],
    },
    ...SCENES.map((scene) => ({
      kind: 'examples',
      title: `${scene.emoji} ${scene.title}`,
      items: scene.phrases.map(([en, fr]) => ({ target: en, gloss: fr })),
    })),
    {
      kind: 'rules',
      title: 'أربعة انعكاسات تتفادى بها الجمود',
      intro: 'قلها دون تردّد، بدل البحث عن الجملة المثالية.',
      rows: [
        { when: 'لم تفهم', then: 'اسأل، ولا تخمّن', ex: 'Could you repeat that, please?', gloss: 'هل يمكنك أن تعيد؟' },
        { when: 'كان الكلام سريعاً', then: 'اطلب التمهّل', ex: 'Could you speak more slowly?', gloss: 'هل يمكنك أن تتكلّم ببطء؟' },
        { when: 'تنقصك كلمة', then: 'اسأل عنها', ex: 'How do you say… in English?', gloss: 'كيف نقول… بالإنجليزية؟' },
        { when: 'تريد وقتاً', then: 'أعلن ذلك', ex: 'Just a moment, please.', gloss: 'لحظة من فضلك.' },
      ],
      note:
        'Sorry, I did not catch that هي أطبع صيغة لقول «لم ألتقط ذلك». تصلح ' +
        'في كل موضع، وتبدو أفضل بكثير من صمت محرِج.',
    },
    {
      kind: 'note',
      body:
        'التأدّب: I would like أوقع من I want، وCould you أوقع من Can you. ' +
        'والأفعال الناقصة التي تعلّمتها في المستوى السابق تخدم هذا أولاً — ' +
        'وفي الإنجليزية لا تكون مفرط التأدّب مع غريب أبداً.',
    },
  ],
};

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...responseQuestions(),
    ...listeningQuestions(),
    ...matchQuestions(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...sceneSorting(),
    ...cardQuestions(),
  ]);
}

function responseQuestions() {
  return SCENES.flatMap((scene) =>
    scene.exchanges.map(([heard, right, wrong, why], index) => ({
      type: 'qcm',
      id: `en-conv-resp-${scene.id}-${index}`,
      kicker: `${scene.emoji} ${scene.title} — on vous dit :`,
      prompt: { text: heard, lang: LANG },
      audio: { text: heard, lang: LANG },
      options: shuffle([
        { text: right, lang: LANG, correct: true },
        { text: wrong, lang: LANG, why },
      ]),
      explain: t('explain.reply', { a: heard, b: right }),
      reviewLabel: heard,
      reviewLang: LANG,
    }))
  );
}

function listeningQuestions() {
  const all = SCENES.flatMap((scene) => scene.phrases.map(([en, fr]) => ({ en, fr })));
  return all.map((entry) => ({
    type: 'listen',
    id: `en-conv-hear-${entry.en}`,
    mode: 'choose',
    kicker: 'Qu’est-ce qui vient d’être dit ?',
    audio: { text: entry.en, lang: LANG },
    options: shuffle([
      { text: entry.fr, correct: true },
      ...sample(
        all.filter((other) => other.fr !== entry.fr),
        3
      ).map((other) => ({
        text: other.fr,
        why: t('explain.isSaid', { a: tc(other.fr), b: other.en }),
      })),
    ]),
    explain: t('explain.dash', { a: entry.en, b: tc(entry.fr) }),
    reviewLabel: entry.en,
    reviewLang: LANG,
  }));
}

function matchQuestions() {
  return SCENES.map((scene) => ({
    type: 'match',
    id: `en-conv-match-${scene.id}`,
    kicker: `${scene.emoji} ${scene.title} — reliez`,
    pairs: sample(scene.phrases, Math.min(5, scene.phrases.length)).map(([en, fr]) => ({
      a: { text: fr },
      b: { text: en, lang: LANG },
    })),
    explain: t('explain.keyPhrases', { a: tc(scene.title).toLowerCase() }),
    reviewLabel: scene.title,
  }));
}

/** [scene, before, after, answer, wrong, translation, why] */
const GAPS = [
  ['ordering', 'Could we have the ', ', please?', 'bill', 'menu', 'L’addition, s’il vous plaît.',
    'the menu est la carte ; l’addition, c’est the bill.'],
  ['ordering', 'I ', ' like a coffee, please.', 'would', 'want', 'Je voudrais un café.',
    'would like est la formule polie ; want sonne brutal.'],
  ['directions', 'Go ', ' on for two hundred metres.', 'straight', 'right', 'Continuez tout droit sur deux cents mètres.',
    'go straight on est la formule figée pour « tout droit ».'],
  ['directions', 'Turn ', ' at the lights.', 'left', 'right', 'Tournez à gauche au feu.',
    'left = gauche, right = droite.'],
  ['shopping', 'How ', ' is this jacket?', 'much', 'many', 'Combien coûte cette veste ?',
    'much pour un prix (indénombrable) ; many pour des objets comptables.'],
  ['phone', 'Could I ', ' to Ana, please?', 'speak', 'talk', 'Puis-je parler à Ana ?',
    'speak to est la formule au téléphone ; talk to est plus familier.'],
  ['hotel', 'I have a ', ' under Martin.', 'booking', 'reservation room',
    'J’ai une réservation au nom de Martin.',
    'booking est le mot courant en anglais britannique.'],
  ['introductions', 'I have lived here ', ' three years.', 'for', 'since',
    'J’habite ici depuis trois ans.',
    'for introduit une durée, since un point de départ.'],
  ['ordering', 'Can I pay ', ' card?', 'by', 'with', 'Je peux payer par carte ?',
    'pay by card est la formule figée.'],
  ['directions', 'It is ', ' to the post office.', 'next', 'near from',
    'C’est à côté de la poste.',
    'next to = à côté de. « near from » n’existe pas.'],
];

function gapQuestions() {
  return GAPS.map(([sceneId, before, after, answer, wrong, translation, why], index) => {
    const scene = SCENES.find((s) => s.id === sceneId);
    return {
      type: 'gap',
      id: `en-conv-gap-${index}`,
      kicker: `${scene.emoji} ${scene.title}`,
      before,
      after,
      answer,
      lang: LANG,
      translation,
      options: shuffle([{ text: answer }, { text: wrong, why }]),
      explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why: tc(why) }),
      reviewLabel: `${before}${answer}${after}`,
      reviewLang: LANG,
    };
  });
}

const SENTENCES = [
  [['A', 'table', 'for', 'two', 'please'], 'Une table pour deux, s’il vous plaît.',
    'La formule d’entrée au restaurant.'],
  [['How', 'much', 'is', 'this?'], 'Combien coûte ceci ?', 'La question la plus utile en magasin.'],
  [['Where', 'is', 'the', 'station?'], 'Où est la gare ?', 'Question en Where + be + sujet.'],
  [['Could', 'you', 'repeat', 'that', 'please?'], 'Pourriez-vous répéter, s’il vous plaît ?',
    'À dire sans hésiter dès qu’on n’a pas compris.'],
  [['I', 'would', 'like', 'a', 'coffee'], 'Je voudrais un café.', 'La formule polie pour commander.'],
  [['Could', 'I', 'speak', 'to', 'Ana?'], 'Puis-je parler à Ana ?', 'La formule au téléphone.'],
];

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `en-conv-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function sceneSorting() {
  return [0, 1, 2].map((round) => {
    const chosen = sample(SCENES, 3);
    return {
      type: 'sort',
      id: `en-conv-sort-${round}`,
      kicker: 'Dans quelle situation entend-on cette phrase ?',
      categories: chosen.map((scene) => ({ id: scene.id, label: `${scene.emoji} ${scene.title}` })),
      items: chosen.flatMap((scene) =>
        sample(scene.phrases, 3).map(([en, fr]) => ({
          id: `sc-${en}`,
          text: en,
          lang: LANG,
          gloss: fr,
          cat: scene.id,
          why: t('explain.situation', { a: tc(fr), b: tc(scene.title).toLowerCase() }),
        }))
      ),
      explain: 'Ranger une phrase par situation, c’est ce qui permet de la retrouver à temps.',
      reviewLabel: chosen.map((s) => s.title).join(', '),
    };
  });
}

function cardQuestions() {
  return SCENES.flatMap((scene) =>
    scene.phrases.map(([en, fr]) => ({
      type: 'flashcard',
      id: `en-conv-card-${en}`,
      front: { text: fr },
      hint: 'Comment le dit-on ?',
      back: { text: en, lang: LANG },
      note: `${scene.emoji} ${scene.title}`,
      audio: { text: en, lang: LANG },
      reviewLabel: en,
      reviewLang: LANG,
    }))
  );
}
