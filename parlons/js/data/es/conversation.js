/**
 * Spanish level 4 — conversation in context.
 *
 * The measure of this level is not grammar but survival: can you order, ask
 * the way, check in, or take a phone call without freezing. So the questions
 * are built around what the *other* person says — the sentence you have to
 * recognise at speed and answer — rather than around sentences you compose at
 * leisure. Listening carries most of the weight for exactly that reason.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/**
 * Scenarios. Each `exchange` is what you hear, what you answer, and why that
 * answer fits — plus a plausible wrong answer that is grammatical but socially
 * or practically wrong, which is the mistake people actually make.
 */
export const SCENES = [
  {
    id: 'presentarse',
    title: 'Se présenter',
    emoji: '🤝',
    phrases: [
      ['Me llamo Ana.', 'Je m’appelle Ana.'],
      ['Soy francés.', 'Je suis français.'],
      ['Encantado de conocerte.', 'Enchanté de te rencontrer.'],
      ['¿A qué te dedicas?', 'Qu’est-ce que tu fais dans la vie ?'],
      ['Trabajo en una oficina.', 'Je travaille dans un bureau.'],
      ['Vivo en Lyon desde hace tres años.', 'J’habite à Lyon depuis trois ans.'],
      ['¿De dónde eres?', 'Tu viens d’où ?'],
      ['Hablo un poco de español.', 'Je parle un peu espagnol.'],
    ],
    exchanges: [
      ['¿Cómo te llamas?', 'Me llamo Ana.', 'Bien vivo, gracias.',
        'On demande votre nom, pas comment vous allez. ¿Cómo te llamas? ≠ ¿Cómo estás?'],
      ['¿De dónde eres?', 'Soy de Francia.', 'Estoy en Francia.',
        'L’origine se dit avec ser. estar dirait seulement où vous vous trouvez maintenant.'],
      ['Mucho gusto.', 'Encantado.', 'De nada.',
        '« De nada » répond à un merci, pas à une présentation.'],
      ['¿A qué te dedicas?', 'Soy profesor.', 'Estoy profesor.',
        'Une profession se dit avec ser, jamais estar.'],
    ],
  },
  {
    id: 'restaurante',
    title: 'Commander',
    emoji: '🍽️',
    phrases: [
      ['Una mesa para dos, por favor.', 'Une table pour deux, s’il vous plaît.'],
      ['¿Me trae la carta?', 'Vous m’apportez le menu ?'],
      ['Querría un café con leche.', 'Je voudrais un café au lait.'],
      ['¿Qué me recomienda?', 'Que me conseillez-vous ?'],
      ['Para mí, el pescado.', 'Pour moi, le poisson.'],
      ['Sin sal, por favor.', 'Sans sel, s’il vous plaît.'],
      ['La cuenta, por favor.', 'L’addition, s’il vous plaît.'],
      ['¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?'],
      ['Está muy rico.', 'C’est très bon.'],
    ],
    exchanges: [
      ['¿Qué va a tomar?', 'Querría un café, por favor.', 'Tengo un café.',
        '« Tengo » veut dire « j’ai ». Pour commander, on emploie querría ou quiero.'],
      ['¿Algo más?', 'No, gracias, eso es todo.', 'Sí, está rico.',
        'On vous demande si vous voulez autre chose, pas si c’est bon.'],
      ['¿Cómo está la comida?', 'Está muy rica, gracias.', 'Es muy rica, gracias.',
        'Un plat qu’on goûte : estar rico (savoureux). ser rico voudrait dire « riche ».'],
      ['Aquí tiene la cuenta.', 'Gracias. ¿Puedo pagar con tarjeta?', 'Gracias. ¿Dónde está?',
        'On vous tend l’addition : la question utile est le moyen de paiement.'],
    ],
  },
  {
    id: 'camino',
    title: 'Demander son chemin',
    emoji: '🧭',
    phrases: [
      ['Perdone, ¿dónde está la estación?', 'Pardon, où est la gare ?'],
      ['¿Está lejos de aquí?', 'C’est loin d’ici ?'],
      ['Siga todo recto.', 'Continuez tout droit.'],
      ['Gire a la derecha.', 'Tournez à droite.'],
      ['Gire a la izquierda.', 'Tournez à gauche.'],
      ['Está al lado del banco.', 'C’est à côté de la banque.'],
      ['Está a diez minutos andando.', 'C’est à dix minutes à pied.'],
      ['¿Puede repetir, por favor?', 'Pouvez-vous répéter, s’il vous plaît ?'],
      ['Me he perdido.', 'Je me suis perdu.'],
    ],
    exchanges: [
      ['¿Dónde está la estación?', 'Está a diez minutos andando.', 'Es a diez minutos.',
        'Un lieu et une distance : estar, jamais ser.'],
      ['Siga todo recto y gire a la derecha.', '¿Puede repetir, por favor?', 'Sí, soy de Francia.',
        'Quand on n’a pas suivi une indication, on demande de répéter.'],
      ['¿Está lejos?', 'No, está bastante cerca.', 'No, es bastante cerca.',
        'La distance se dit avec estar.'],
      ['¿Necesita ayuda?', 'Sí, me he perdido.', 'Sí, estoy perdido de aquí.',
        '« Me he perdido » ou « estoy perdido » — mais pas « perdido de aquí ».'],
    ],
  },
  {
    id: 'compras',
    title: 'Faire des achats',
    emoji: '🛍️',
    phrases: [
      ['¿Cuánto cuesta?', 'Combien ça coûte ?'],
      ['Es demasiado caro.', 'C’est trop cher.'],
      ['¿Tiene otra talla?', 'Vous avez une autre taille ?'],
      ['Solo estoy mirando, gracias.', 'Je regarde seulement, merci.'],
      ['Me lo llevo.', 'Je le prends.'],
      ['¿Puedo probármelo?', 'Je peux l’essayer ?'],
      ['¿Aceptan tarjeta?', 'Vous acceptez la carte ?'],
    ],
    exchanges: [
      ['¿Le puedo ayudar?', 'Solo estoy mirando, gracias.', 'Sí, estoy bien.',
        'On vous propose de l’aide dans un magasin, on ne demande pas comment vous allez.'],
      ['Cuesta treinta euros.', 'Es demasiado caro para mí.', 'Está demasiado caro para mí.',
        'Un prix élevé en soi : ser caro. estar caro dirait « cher en ce moment ».'],
      ['¿Qué talla necesita?', 'La mediana, por favor.', 'Muy bien, gracias.',
        'On demande une taille : il faut répondre par une taille.'],
    ],
  },
  {
    id: 'telefono',
    title: 'Au téléphone',
    emoji: '📞',
    phrases: [
      ['¿Dígame?', 'Allô ?'],
      ['¿Puedo hablar con Ana?', 'Je peux parler à Ana ?'],
      ['¿De parte de quién?', 'C’est de la part de qui ?'],
      ['Un momento, por favor.', 'Un instant, s’il vous plaît.'],
      ['No se oye bien.', 'On entend mal.'],
      ['Le llamo más tarde.', 'Je vous rappelle plus tard.'],
      ['Se ha equivocado de número.', 'Vous vous êtes trompé de numéro.'],
    ],
    exchanges: [
      ['¿Dígame?', 'Hola, ¿puedo hablar con Ana?', 'Hola, me llamo Ana.',
        'On décroche : on demande la personne, on ne se présente pas comme elle.'],
      ['¿De parte de quién?', 'De parte de Pedro.', 'Está en casa.',
        'On demande qui appelle.'],
      ['No se oye bien.', 'Le llamo más tarde.', 'Está muy lejos.',
        'Si la ligne est mauvaise, on propose de rappeler.'],
    ],
  },
  {
    id: 'hotel',
    title: 'À l’hôtel',
    emoji: '🏨',
    phrases: [
      ['Tengo una reserva a nombre de Martín.', 'J’ai une réservation au nom de Martín.'],
      ['¿Tiene una habitación libre?', 'Vous avez une chambre libre ?'],
      ['¿Está incluido el desayuno?', 'Le petit-déjeuner est compris ?'],
      ['¿A qué hora hay que dejar la habitación?', 'À quelle heure faut-il libérer la chambre ?'],
      ['El aire acondicionado no funciona.', 'La climatisation ne marche pas.'],
      ['¿Hay wifi en la habitación?', 'Il y a du wifi dans la chambre ?'],
    ],
    exchanges: [
      ['¿Tiene reserva?', 'Sí, a nombre de Martín.', 'Sí, tengo una habitación.',
        'On demande si vous avez réservé : on répond par le nom de la réservation.'],
      ['¿Está incluido el desayuno?', 'Sí, de siete a diez.', 'Sí, está muy rico.',
        'On demande si c’est compris, pas si c’est bon.'],
      ['¿Algún problema con la habitación?', 'El aire acondicionado no funciona.', 'La habitación es grande.',
        'On vous invite à signaler un problème.'],
    ],
  },
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'À ce stade, ce qui bloque n’est plus la grammaire : c’est le temps de ' +
    'réaction. Cette leçon rassemble les phrases qui reviennent dans six ' +
    'situations concrètes, et surtout celles que l’on vous adressera.',
  blocks: [
    {
      kind: 'text',
      title: 'Ce qui bloque vraiment',
      body: [
        'On peut connaître le subjonctif et rester muet devant un serveur. La ' +
          'difficulté n’est pas de construire la phrase, c’est de comprendre ' +
          'celle d’en face assez vite pour répondre.',
        'D’où la méthode ici : apprenez d’abord les questions qu’on vous posera. ' +
          'Elles sont peu nombreuses et presque toujours les mêmes.',
      ],
    },
    ...SCENES.map((scene) => ({
      kind: 'examples',
      title: `${scene.emoji} ${scene.title}`,
      items: scene.phrases.map(([es, fr]) => ({ target: es, gloss: fr })),
    })),
    {
      kind: 'rules',
      title: 'Quatre réflexes qui évitent le blocage',
      intro: 'À dire sans hésiter, plutôt que de chercher la phrase parfaite.',
      rows: [
        { when: 'Vous n’avez pas compris', then: 'demandez, ne devinez pas', ex: '¿Puede repetir, por favor?', gloss: 'Pouvez-vous répéter ?' },
        { when: 'C’est allé trop vite', then: 'demandez à ralentir', ex: '¿Puede hablar más despacio?', gloss: 'Pouvez-vous parler plus lentement ?' },
        { when: 'Il vous manque un mot', then: 'demandez-le', ex: '¿Cómo se dice… en español?', gloss: 'Comment dit-on… en espagnol ?' },
        { when: 'Vous voulez gagner du temps', then: 'annoncez-le', ex: 'Un momento, por favor.', gloss: 'Un instant, s’il vous plaît.' },
      ],
      note:
        'Dire « je n’ai pas compris » en espagnol vous fait progresser ; passer à ' +
        'l’anglais met fin à la conversation.',
    },
    {
      kind: 'note',
      body:
        'Politesse : querría un café passe mieux que quiero un café, exactement ' +
        'comme « je voudrais » plutôt que « je veux » en français. Le ' +
        'conditionnel du niveau précédent sert d’abord à ça.',
    },
  ],
};

/**
 * Version arabe. Les blocs `examples` sont générés depuis SCENES, dont les
 * gloses sont françaises : ils sont donc reconstruits ici avec des titres
 * arabes, et les gloses suivront quand M3c traduira SCENES lui-même.
 */
export const lessonAr = {
  intro:
    'في هذه المرحلة لم تعد القواعد هي العائق، بل زمن ردّ الفعل. يجمع هذا ' +
    'الدرس العبارات التي تتكرّر في ستّة مواقف ملموسة، وقبلها العبارات التي ' +
    'سيوجّهها إليك غيرك.',
  blocks: [
    {
      kind: 'text',
      title: 'ما يعيقك فعلاً',
      body: [
        'يمكن أن تعرف السوبخونتيفو وتبقى صامتاً أمام نادل. الصعوبة ليست في ' +
          'بناء الجملة، بل في فهم جملة محدّثك بسرعة تكفي للردّ.',
        'ومن هنا المنهج: تعلّم أولاً الأسئلة التي ستُطرح عليك. وهي قليلة، ' +
          'وتكاد تكون هي نفسها دائماً.',
      ],
    },
    ...SCENES.map((scene) => ({
      kind: 'examples',
      title: `${scene.emoji} ${scene.title}`,
      items: scene.phrases.map(([es, fr]) => ({ target: es, gloss: fr })),
    })),
    {
      kind: 'rules',
      title: 'أربعة انعكاسات تتفادى بها الجمود',
      intro: 'قلها دون تردّد، بدل البحث عن الجملة المثالية.',
      rows: [
        { when: 'لم تفهم', then: 'اسأل، ولا تخمّن', ex: '¿Puede repetir, por favor?', gloss: 'هل يمكنك أن تعيد؟' },
        { when: 'كان الكلام سريعاً', then: 'اطلب التمهّل', ex: '¿Puede hablar más despacio?', gloss: 'هل يمكنك أن تتكلّم ببطء؟' },
        { when: 'تنقصك كلمة', then: 'اسأل عنها', ex: '¿Cómo se dice… en español?', gloss: 'كيف نقول… بالإسبانية؟' },
        { when: 'تريد وقتاً', then: 'أعلن ذلك', ex: 'Un momento, por favor.', gloss: 'لحظة من فضلك.' },
      ],
      note:
        'قول «لم أفهم» بالإسبانية يجعلك تتقدّم؛ أما الانتقال إلى لغة أخرى ' +
        'فينهي المحادثة.',
    },
    {
      kind: 'note',
      body:
        'التأدّب: querría un café أوقع من quiero un café، تماماً كالفرق بين ' +
        '«أريد» و«أودّ». والشرط الذي تعلّمته في المستوى السابق يخدم هذا أولاً.',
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

/** You hear a line. What do you say back? */
function responseQuestions() {
  return SCENES.flatMap((scene) =>
    scene.exchanges.map(([heard, right, wrong, why], index) => ({
      type: 'qcm',
      id: `conv-resp-${scene.id}-${index}`,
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

/** The same lines, heard rather than read — where the real difficulty is. */
function listeningQuestions() {
  const all = SCENES.flatMap((scene) =>
    scene.phrases.map(([es, fr]) => ({ es, fr, scene }))
  );
  return all.map((entry) => ({
    type: 'listen',
    id: `conv-hear-${entry.es}`,
    mode: 'choose',
    kicker: 'Qu’est-ce qui vient d’être dit ?',
    audio: { text: entry.es, lang: LANG },
    options: shuffle([
      { text: entry.fr, correct: true },
      ...sample(
        all.filter((other) => other.fr !== entry.fr),
        3
      ).map((other) => ({
        text: other.fr,
        why: t('explain.isSaid', { a: tc(other.fr), b: other.es }),
      })),
    ]),
    explain: t('explain.dash', { a: entry.es, b: tc(entry.fr) }),
    reviewLabel: entry.es,
    reviewLang: LANG,
  }));
}

function matchQuestions() {
  return SCENES.map((scene) => ({
    type: 'match',
    id: `conv-match-${scene.id}`,
    kicker: `${scene.emoji} ${scene.title} — reliez`,
    pairs: sample(scene.phrases, Math.min(5, scene.phrases.length)).map(([es, fr]) => ({
      a: { text: fr },
      b: { text: es, lang: LANG },
    })),
    explain: t('explain.keyPhrases', { a: tc(scene.title).toLowerCase() }),
    reviewLabel: scene.title,
  }));
}

/** [scene, before, after, answer, wrong, translation, why] */
const GAPS = [
  ['restaurante', 'La ', ', por favor.', 'cuenta', 'carta', 'L’addition, s’il vous plaît.',
    'la carta est le menu ; l’addition, c’est la cuenta.'],
  ['restaurante', '¿Puedo pagar con ', '?', 'tarjeta', 'carta', 'Je peux payer par carte ?',
    'La carte bancaire est une tarjeta.'],
  ['camino', 'Siga todo ', '.', 'recto', 'derecho', 'Continuez tout droit.',
    'todo recto est la formule figée pour « tout droit ».'],
  ['camino', 'Gire a la ', '.', 'izquierda', 'derecha', 'Tournez à gauche.',
    'izquierda = gauche, derecha = droite.'],
  ['compras', '¿Cuánto ', ' esto?', 'cuesta', 'costa', 'Combien coûte ceci ?',
    'Le verbe est costar : cuesta au présent.'],
  ['telefono', '¿De ', ' de quién?', 'parte', 'parde', 'C’est de la part de qui ?',
    'de parte de quién est la formule figée au téléphone.'],
  ['hotel', 'Tengo una ', ' a nombre de Martín.', 'reserva', 'reservación',
    'J’ai une réservation au nom de Martín.',
    'En Espagne on dit reserva ; reservación est américain.'],
  ['presentarse', 'Encantado de ', '.', 'conocerte', 'saberte', 'Enchanté de te rencontrer.',
    'conocer = faire connaissance. saber, c’est savoir quelque chose.'],
  ['restaurante', 'Una mesa ', ' dos, por favor.', 'para', 'por', 'Une table pour deux.',
    'para exprime la destination ; por exprimerait la cause.'],
  ['camino', '¿Puede ', ' más despacio?', 'hablar', 'decir', 'Pouvez-vous parler plus lentement ?',
    'hablar = parler ; decir demande un complément (dire quoi).'],
];

function gapQuestions() {
  return GAPS.map(([sceneId, before, after, answer, wrong, translation, why], index) => {
    const scene = SCENES.find((s) => s.id === sceneId);
    return {
      type: 'gap',
      id: `conv-gap-${index}`,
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
  [['Una', 'mesa', 'para', 'dos', 'por', 'favor'], 'Une table pour deux, s’il vous plaît.',
    'La formule d’entrée au restaurant.'],
  [['¿Cuánto', 'cuesta', 'esto?'], 'Combien coûte ceci ?', 'La question la plus utile en magasin.'],
  [['¿Dónde', 'está', 'la', 'estación?'], 'Où est la gare ?', 'Un lieu : estar.'],
  [['¿Puede', 'repetir', 'por', 'favor?'], 'Pouvez-vous répéter, s’il vous plaît ?',
    'À dire sans hésiter dès qu’on n’a pas compris.'],
  [['Querría', 'un', 'café', 'con', 'leche'], 'Je voudrais un café au lait.',
    'Le conditionnel de politesse pour commander.'],
  [['¿Puedo', 'hablar', 'con', 'Ana?'], 'Je peux parler à Ana ?', 'La formule au téléphone.'],
];

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `conv-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

/** In which situation would you hear this? Retrieval under context. */
function sceneSorting() {
  return [0, 1, 2].map((round) => {
    const chosen = sample(SCENES, 3);
    return {
      type: 'sort',
      id: `conv-sort-${round}-${chosen.map((s) => s.id).join('-')}`,
      kicker: 'Dans quelle situation entend-on cette phrase ?',
      categories: chosen.map((scene) => ({ id: scene.id, label: `${scene.emoji} ${scene.title}` })),
      items: chosen.flatMap((scene) =>
        sample(scene.phrases, 3).map(([es, fr]) => ({
          id: `sc-${es}`,
          text: es,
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
    scene.phrases.map(([es, fr]) => ({
      type: 'flashcard',
      id: `conv-card-${es}`,
      front: { text: fr },
      hint: 'Comment le dit-on ?',
      back: { text: es, lang: LANG },
      note: `${scene.emoji} ${scene.title}`,
      audio: { text: es, lang: LANG },
      reviewLabel: es,
      reviewLang: LANG,
    }))
  );
}
