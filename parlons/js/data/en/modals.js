/**
 * English level 4 — modals and conditionals.
 *
 * Modals are where politeness lives in English. A French speaker who says
 * "I want a coffee" and "You must sign here" is grammatically correct and
 * socially abrupt, because French carries that nuance in the verb ending and
 * English carries it in the modal. So this level treats register as content,
 * not as decoration.
 *
 * Conditionals are the other half: French and English line up almost exactly,
 * which is worth saying, and then the two real traps are the absence of a
 * future after "if" and the "would have" of the third conditional.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'en';

/** [modal, use, translation, example, exampleFr] */
const MODALS = [
  ['can', 'capacite', 'pouvoir, savoir faire', 'I can swim.', 'Je sais nager.'],
  ['could', 'capacite', 'pouvait, savait faire', 'She could read at four.', 'Elle savait lire à quatre ans.'],
  ['be able to', 'capacite', 'être capable de', 'I was able to finish.', 'J’ai réussi à finir.'],

  ['must', 'obligation', 'devoir (obligation forte)', 'You must wear a helmet.', 'Vous devez porter un casque.'],
  ['have to', 'obligation', 'devoir (contrainte extérieure)', 'I have to work tomorrow.', 'Je dois travailler demain.'],
  ['mustn’t', 'obligation', 'interdiction', 'You mustn’t smoke here.', 'Il est interdit de fumer ici.'],
  ['don’t have to', 'obligation', 'ce n’est pas nécessaire', 'You don’t have to come.', 'Tu n’es pas obligé de venir.'],

  ['should', 'conseil', 'devrait', 'You should rest.', 'Tu devrais te reposer.'],
  ['ought to', 'conseil', 'devrait', 'We ought to leave now.', 'Nous devrions partir maintenant.'],
  ['had better', 'conseil', 'ferait mieux de', 'You had better hurry.', 'Tu ferais mieux de te dépêcher.'],

  ['may', 'possibilite', 'il se peut que', 'It may rain later.', 'Il se peut qu’il pleuve.'],
  ['might', 'possibilite', 'il se pourrait que', 'She might be late.', 'Elle sera peut-être en retard.'],
  ['could (hypothèse)', 'possibilite', 'pourrait', 'That could be true.', 'Cela pourrait être vrai.'],

  ['would you', 'politesse', 'formule polie', 'Would you help me?', 'Pourriez-vous m’aider ?'],
  ['could you', 'politesse', 'formule polie', 'Could you repeat that?', 'Pourriez-vous répéter ?'],
  ['I would like', 'politesse', 'je voudrais', 'I would like a coffee.', 'Je voudrais un café.'],
  ['may I', 'politesse', 'puis-je', 'May I come in?', 'Puis-je entrer ?'],
];

const USE_LABELS = {
  capacite: 'Capacité',
  obligation: 'Obligation',
  conseil: 'Conseil',
  possibilite: 'Possibilité',
  politesse: 'Politesse',
};

/** The politeness ladder — same request, four registers. */
const POLITENESS = [
  ['Give me a coffee.', 'Donne-moi un café.', 1, 'Un ordre. À éviter avec un inconnu.'],
  ['I want a coffee.', 'Je veux un café.', 1, 'Correct mais brutal — c’est l’erreur française classique.'],
  ['Can I have a coffee?', 'Je peux avoir un café ?', 2, 'Normal et courant.'],
  ['Could I have a coffee, please?', 'Pourrais-je avoir un café ?', 3, 'Poli, tout terrain.'],
  ['I would like a coffee, please.', 'Je voudrais un café.', 3, 'Poli, la formule standard au comptoir.'],
  ['Would you mind bringing me a coffee?', 'Cela vous ennuierait-il de m’apporter un café ?', 4, 'Très poli, presque cérémonieux.'],
];

/** [type, form, when, example, exampleFr] */
const CONDITIONALS = [
  ['zero', 'if + présent, présent', 'une vérité générale',
    'If you heat water, it boils.', 'Si on chauffe l’eau, elle bout.'],
  ['premier', 'if + présent, will + base', 'une possibilité réelle à venir',
    'If it rains, I will stay home.', 'S’il pleut, je resterai à la maison.'],
  ['deuxième', 'if + prétérit, would + base', 'une hypothèse irréelle au présent',
    'If I had money, I would travel.', 'Si j’avais de l’argent, je voyagerais.'],
  ['troisième', 'if + past perfect, would have + participe', 'un regret sur le passé',
    'If I had known, I would have come.', 'Si j’avais su, je serais venu.'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Les modaux sont de petits mots qui changent tout : ils disent si une chose ' +
    'est possible, obligatoire, conseillée — et surtout à quel point vous êtes ' +
    'poli. C’est le point où un francophone correct peut passer pour sec sans ' +
    's’en rendre compte.',
  blocks: [
    {
      kind: 'text',
      title: 'Ce qu’il faut savoir d’emblée',
      body: [
        'Les modaux ne se conjuguent pas : pas de -s à la troisième personne, ' +
          'pas de to derrière. On dit she can swim, jamais she cans ni she can ' +
          'to swim.',
        'Et ils n’ont pas de futur ni d’infinitif propre : pour ces formes, on ' +
          'passe par un équivalent — will be able to, had to, will have to.',
      ],
    },
    {
      kind: 'rules',
      title: 'Obligation : must ou have to ?',
      intro:
        'Les deux traduisent « devoir », mais l’origine de la contrainte diffère.',
      rows: [
        { when: 'must', then: 'l’obligation vient de vous', ex: 'I must stop smoking.', gloss: 'Je dois arrêter de fumer.' },
        { when: 'have to', then: 'l’obligation vient de l’extérieur', ex: 'I have to work on Saturday.', gloss: 'Je dois travailler samedi.' },
        { when: 'mustn’t', then: 'c’est interdit', ex: 'You mustn’t park here.', gloss: 'Interdit de se garer ici.' },
        { when: 'don’t have to', then: 'ce n’est pas nécessaire', ex: 'You don’t have to pay.', gloss: 'Vous n’êtes pas obligé de payer.' },
      ],
      note:
        'mustn’t et don’t have to sont des contraires, pas des synonymes. ' +
        '« You mustn’t come » veut dire « ne viens surtout pas » ; « you don’t ' +
        'have to come » veut dire « viens si tu veux ». Les confondre change ' +
        'complètement le message.',
    },
    {
      kind: 'text',
      title: 'La politesse passe par le modal',
      body: [
        'En français, « je veux un café » et « je voudrais un café » se ' +
          'distinguent par la terminaison du verbe. En anglais, c’est le modal ' +
          'qui fait tout le travail : I want / can I have / could I have / ' +
          'I would like.',
        'I want a coffee n’est pas incorrect, mais sonne comme un enfant qui ' +
          'réclame. Au comptoir, la formule normale est I would like ou can I have.',
      ],
    },
    {
      kind: 'table',
      title: 'La même demande, du plus sec au plus poli',
      head: ['Formule', 'Registre'],
      rows: POLITENESS.map(([phrase, , level]) => [
        phrase,
        '●'.repeat(level) + '○'.repeat(4 - level),
      ]),
    },
    {
      kind: 'rules',
      title: 'Possibilité et conseil',
      intro: 'Trois nuances que le français rend par « peut-être » et « devrait ».',
      rows: [
        { when: 'may', then: 'possible, assez probable', ex: 'It may rain.', gloss: 'Il se peut qu’il pleuve.' },
        { when: 'might', then: 'possible, plus incertain', ex: 'She might come.', gloss: 'Elle viendra peut-être.' },
        { when: 'should', then: 'conseil', ex: 'You should sleep.', gloss: 'Tu devrais dormir.' },
        { when: 'had better', then: 'conseil pressant, presque un avertissement', ex: 'You had better leave.', gloss: 'Tu ferais mieux de partir.' },
      ],
    },
    {
      kind: 'table',
      title: 'Les quatre conditionnels',
      intro:
        'Ils correspondent presque exactement au français : si vous savez le ' +
        'faire en français, vous savez déjà quand l’employer.',
      head: ['Type', 'Construction', 'Quand', 'Exemple'],
      rows: CONDITIONALS.map(([type, form, when, example]) => [type, form, when, example]),
    },
    {
      kind: 'text',
      title: 'Les deux pièges des conditionnels',
      body: [
        'Premier piège : jamais de will après if. On dit If it rains, I will ' +
          'stay — et non If it will rain. Le français fait la même chose avec ' +
          '« si » (on ne dit pas « s’il pleuvra »), donc l’intuition est bonne : ' +
          'il suffit de ne pas l’oublier.',
        'Second piège : le troisième conditionnel demande would have + participe ' +
          'passé, et jamais would of — une faute qu’on voit même chez des ' +
          'anglophones, parce que would have se prononce « would’ve ».',
      ],
    },
    {
      kind: 'note',
      body:
        'Un réflexe qui suffit dans 90 % des cas : dans un magasin, un train, ' +
        'un bureau, commencez par Could you ou I would like. Vous ne serez ' +
        'jamais trop poli en anglais.',
    },
  ],
};

/**
 * Version arabe. Le registre est ici le vrai contenu, et le point d'appui
 * change : le français marque la politesse par la terminaison du verbe, l'arabe
 * par des formules (لو سمحت, من فضلك) posées à côté de la phrase. L'anglais la
 * met dans le modal lui-même — un endroit qu'aucune des deux langues n'utilise.
 */
export const lessonAr = {
  intro:
    'الأفعال الناقصة كلمات صغيرة تغيّر كل شيء: تقول إن كان الأمر ممكناً أو ' +
    'واجباً أو مستحسناً — وقبل ذلك، إلى أي حدّ أنت مهذّب. وهنا يمكن لعربيّ ' +
    'سليم الإنجليزية أن يبدو جافّاً دون أن يدري.',
  blocks: [
    {
      kind: 'text',
      title: 'ما يجب معرفته فوراً',
      body: [
        'الأفعال الناقصة لا تُصرَّف: لا s في الغائب المفرد، ولا to بعدها. نقول ' +
          'she can swim، ولا نقول أبداً she cans ولا she can to swim.',
        'وليس لها مستقبل ولا مصدر خاصّ: لهذه الصيغ نمرّ بمقابل — will be able ' +
          'to، had to، will have to.',
      ],
    },
    {
      kind: 'rules',
      title: 'الإلزام: must أم have to؟',
      intro: 'كلاهما يترجم «يجب»، لكن مصدر الإلزام مختلف.',
      rows: [
        { when: 'must', then: 'الإلزام يأتي منك', ex: 'I must stop smoking.', gloss: 'يجب أن أُقلع عن التدخين.' },
        { when: 'have to', then: 'الإلزام يأتي من الخارج', ex: 'I have to work on Saturday.', gloss: 'عليّ أن أعمل السبت.' },
        { when: 'mustn’t', then: 'ممنوع', ex: 'You mustn’t park here.', gloss: 'ممنوع الوقوف هنا.' },
        { when: 'don’t have to', then: 'غير ضروري', ex: 'You don’t have to pay.', gloss: 'لست مضطراً للدفع.' },
      ],
      note:
        'mustn’t وdon’t have to متضادّان، لا مترادفان. «You mustn’t come» تعني ' +
        '«لا تأتِ أبداً»؛ و«you don’t have to come» تعني «تعال إن شئت». الخلط ' +
        'بينهما يقلب الرسالة رأساً على عقب.',
    },
    {
      kind: 'text',
      title: 'التأدّب يمرّ عبر الفعل الناقص',
      body: [
        'بالعربية نضيف صيغة إلى جانب الجملة: «من فضلك»، «لو سمحت». وبالإنجليزية ' +
          'يقوم الفعل الناقص بالعمل كلّه: I want / can I have / could I have / ' +
          'I would like.',
        'I want a coffee ليست خاطئة، لكنها تبدو كطفل يطلب. وعلى الطاولة، ' +
          'الصيغة المعتادة هي I would like أو can I have.',
      ],
    },
    {
      kind: 'table',
      title: 'الطلب نفسه، من الأجفّ إلى الألطف',
      head: ['الصيغة', 'المستوى'],
      rows: POLITENESS.map(([phrase, , level]) => [
        phrase,
        '●'.repeat(level) + '○'.repeat(4 - level),
      ]),
    },
    {
      kind: 'rules',
      title: 'الإمكان والنصح',
      intro: 'ثلاثة فروق تؤدّيها العربية بـ«ربّما» و«ينبغي».',
      rows: [
        { when: 'may', then: 'ممكن، وأرجح', ex: 'It may rain.', gloss: 'قد تمطر.' },
        { when: 'might', then: 'ممكن، وأقلّ يقيناً', ex: 'She might come.', gloss: 'ربّما تأتي.' },
        { when: 'should', then: 'نصح', ex: 'You should sleep.', gloss: 'ينبغي أن تنام.' },
        { when: 'had better', then: 'نصح ملحّ، أقرب إلى التحذير', ex: 'You had better leave.', gloss: 'الأفضل أن تغادر.' },
      ],
    },
    {
      kind: 'table',
      title: 'الشروط الأربعة',
      intro: 'العربية تبني الشرط بـ«إنْ» و«لو»، والتقسيم قريب: الممكن مقابل المستحيل.',
      head: ['النوع', 'البناء', 'متى', 'مثال'],
      rows: CONDITIONALS.map(([type, form, when, example]) => [type, form, when, example]),
    },
    {
      kind: 'text',
      title: 'فخّان في الشروط',
      body: [
        'الأول: لا will بعد if أبداً. نقول If it rains, I will stay — ولا نقول ' +
          'If it will rain. والعربية تفعل الشيء نفسه: نقول «إنْ أمطرت» لا ' +
          '«إنْ ستمطر». فالحدس سليم؛ يكفي ألّا تنساه.',
        'الثاني: الشرط الثالث يتطلّب would have + اسم المفعول، ولا يصحّ أبداً ' +
          'would of — وهو خطأ يقع فيه حتى الناطقون بالإنجليزية، لأن would have ' +
          'تُنطق «would’ve».',
      ],
    },
    {
      kind: 'note',
      body:
        'انعكاس يكفي في تسعين بالمئة من الحالات: في متجر أو قطار أو مكتب، ابدأ ' +
        'بـ Could you أو I would like. لن تكون مفرط التأدّب في الإنجليزية أبداً.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['You ', ' smoke here, it is forbidden.', 'mustn’t', 'don’t have to',
    'Il est interdit de fumer ici.',
    'mustn’t = interdiction. don’t have to voudrait dire « ce n’est pas obligatoire ».'],
  ['You ', ' come if you are busy.', 'don’t have to', 'mustn’t',
    'Tu n’es pas obligé de venir si tu es occupé.',
    'don’t have to = ce n’est pas nécessaire. mustn’t voudrait dire « ne viens surtout pas ».'],
  ['I ', ' have a coffee, please.', 'would like', 'want',
    'Je voudrais un café, s’il vous plaît.',
    'would like est la formule polie ; want sonne brutal au comptoir.'],
  ['', ' you repeat that, please?', 'Could', 'Do',
    'Pourriez-vous répéter, s’il vous plaît ?',
    'could you est la demande polie standard.'],
  ['She ', ' swim when she was four.', 'could', 'can',
    'Elle savait nager à quatre ans.',
    'Au passé, can devient could.'],
  ['You look tired, you ', ' rest.', 'should', 'must',
    'Tu as l’air fatigué, tu devrais te reposer.',
    'should donne un conseil ; must imposerait une obligation.'],
  ['It ', ' rain later, take an umbrella.', 'might', 'must',
    'Il pourrait pleuvoir plus tard, prends un parapluie.',
    'might exprime une possibilité incertaine.'],
  ['If it ', ', I will stay home.', 'rains', 'will rain',
    'S’il pleut, je resterai à la maison.',
    'Jamais de will après if : le présent suffit.'],
  ['If I had money, I ', ' travel.', 'would', 'will',
    'Si j’avais de l’argent, je voyagerais.',
    'Deuxième conditionnel : if + prétérit, would + base.'],
  ['If I had known, I ', ' come.', 'would have', 'would',
    'Si j’avais su, je serais venu.',
    'Troisième conditionnel : would have + participe passé.'],
  ['He ', ' work tomorrow, his boss asked him.', 'has to', 'must',
    'Il doit travailler demain, son patron le lui a demandé.',
    'La contrainte vient de l’extérieur : have to.'],
  ['You ', ' hurry, the train leaves in five minutes.', 'had better', 'may',
    'Tu ferais mieux de te dépêcher, le train part dans cinq minutes.',
    'had better = conseil pressant.'],
];

const SENTENCES = [
  [['I', 'would', 'like', 'a', 'coffee', 'please'], 'Je voudrais un café, s’il vous plaît.',
    'La formule polie standard.'],
  [['Could', 'you', 'help', 'me?'], 'Pourriez-vous m’aider ?', 'could you : demande polie.'],
  [['You', 'should', 'see', 'a', 'doctor'], 'Tu devrais voir un médecin.', 'should = conseil.'],
  [['If', 'it', 'rains', 'I', 'will', 'stay', 'home'], 'S’il pleut, je resterai à la maison.',
    'Premier conditionnel : pas de will après if.'],
  [['If', 'I', 'had', 'money', 'I', 'would', 'travel'], 'Si j’avais de l’argent, je voyagerais.',
    'Deuxième conditionnel.'],
  [['You', 'must', 'not', 'park', 'here'], 'Il est interdit de se garer ici.', 'must not = interdiction.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...useSorting(),
    ...politenessQuestions(),
    ...conditionalQuestions(),
    ...gapQuestions(),
    ...modalMeaningQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

function useSorting() {
  return [0, 1, 2].map((round) => {
    const chosen = sample(Object.keys(USE_LABELS), 3);
    return {
      type: 'sort',
      id: `en-modal-sort-${round}`,
      kicker: 'À quoi sert ce modal ?',
      categories: chosen.map((use) => ({ id: use, label: USE_LABELS[use] })),
      items: chosen.flatMap((use) =>
        sample(
          MODALS.filter(([, kind]) => kind === use),
          3
        ).map(([modal, , translation, example, exampleFr]) => ({
          id: `modal-${modal}`,
          text: modal,
          lang: LANG,
          gloss: translation,
          cat: use,
          why: t('explain.exampleIs', { example, meaning: exampleFr, use: USE_LABELS[use].toLowerCase() }),
        }))
      ),
      explain: 'Chaque modal a un rôle. Les confondre change le sens de la phrase.',
      reviewLabel: chosen.map((use) => USE_LABELS[use]).join(', '),
    };
  });
}

/** Register, treated as content: this is where French speakers sound abrupt. */
function politenessQuestions() {
  const polite = POLITENESS.filter(([, , level]) => level >= 3);
  const blunt = POLITENESS.filter(([, , level]) => level <= 1);

  return [
    ...polite.map(([phrase, translation, , why]) => ({
      type: 'qcm',
      id: `en-polite-${phrase}`,
      kicker: 'Cette formule est-elle polie ?',
      prompt: { text: phrase, lang: LANG },
      audio: { text: phrase, lang: LANG },
      options: shuffle([
        { text: 'Oui, elle passe partout', correct: true },
        { text: 'Non, elle sonne brutale', why },
      ]),
      explain: t('explain.phraseWhy', { phrase, translation, why }),
      reviewLabel: phrase,
      reviewLang: LANG,
    })),
    ...blunt.map(([phrase, translation, , why]) => ({
      type: 'qcm',
      id: `en-blunt-${phrase}`,
      kicker: 'Cette formule est-elle polie ?',
      prompt: { text: phrase, lang: LANG },
      audio: { text: phrase, lang: LANG },
      options: shuffle([
        { text: 'Non, elle sonne brutale', correct: true },
        { text: 'Oui, elle passe partout', why },
      ]),
      explain: t('explain.preferPolite', { phrase, translation, why }),
      reviewLabel: phrase,
      reviewLang: LANG,
    })),
    {
      type: 'sort',
      id: 'en-polite-sort',
      kicker: 'Poli, ou trop direct ?',
      categories: [
        { id: 'poli', label: 'Poli', hint: 'utilisable avec un inconnu' },
        { id: 'direct', label: 'Trop direct', hint: 'réservé aux proches' },
      ],
      items: POLITENESS.filter(([, , level]) => level !== 2).map(
        ([phrase, translation, level, why]) => ({
          id: `pol-${phrase}`,
          text: phrase,
          lang: LANG,
          gloss: translation,
          cat: level >= 3 ? 'poli' : 'direct',
          why,
        })
      ),
      explain:
        'En anglais la politesse tient au modal choisi, pas au ton. Could et ' +
        'would font tout le travail.',
      reviewLabel: 'registre poli',
    },
  ];
}

function conditionalQuestions() {
  return CONDITIONALS.map(([type, form, when, example, exampleFr]) => ({
    type: 'qcm',
    id: `en-cond-${type}`,
    kicker: `« ${exampleFr} » — quelle construction ?`,
    prompt: { text: example, lang: LANG },
    audio: { text: example, lang: LANG },
    options: shuffle([
      { text: form, correct: true },
      ...sample(
        CONDITIONALS.filter(([other]) => other !== type),
        2
      ).map(([otherType, otherForm, otherWhen]) => ({
        text: otherForm,
        why: t('explain.otherConditional', { type: otherType, when: otherWhen }),
      })),
    ]),
    explain: t('explain.conditionalIs', { type, form, when }),
    reviewLabel: example,
    reviewLang: LANG,
  }));
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `en-modal-gap-${index}`,
    kicker: 'Quel modal ?',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: shuffle([{ text: answer }, { text: wrong, why }]),
    hint: why,
    explain: t('explain.gap', { sentence: `${before}${answer}${after}`, why }),
    reviewLabel: `${before}${answer}${after}`,
    reviewLang: LANG,
  }));
}

function modalMeaningQuestions() {
  return MODALS.map(([modal, use, translation, example, exampleFr]) => ({
    type: 'qcm',
    id: `en-modal-mean-${modal}`,
    kicker: `« ${example} » veut dire…`,
    prompt: { text: example, lang: LANG },
    audio: { text: example, lang: LANG },
    options: shuffle([
      { text: exampleFr, correct: true },
      ...sample(
        MODALS.filter(([other, , , , otherFr]) => other !== modal && otherFr !== exampleFr),
        2
      ).map(([otherModal, , , , otherFr]) => ({
        text: otherFr,
        why: t('explain.thatIsModal', { modal: otherModal }),
      })),
    ]),
    explain: t('explain.modalFull', { modal, translation, example, meaning: exampleFr }),
    reviewLabel: example,
    reviewLang: LANG,
  }));
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `en-modal-build-${answer.join('-')}`,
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
    ...MODALS.map(([modal, use, translation, example, exampleFr]) => ({
      type: 'flashcard',
      id: `en-modal-card-${modal}`,
      front: { text: modal, lang: LANG },
      hint: USE_LABELS[use],
      back: { text: `${translation} — « ${example} »` },
      note: exampleFr,
      audio: { text: example, lang: LANG },
      reviewLabel: modal,
      reviewLang: LANG,
    })),
    ...CONDITIONALS.map(([type, form, when, example, exampleFr]) => ({
      type: 'flashcard',
      id: `en-cond-card-${type}`,
      front: { text: `Conditionnel ${type}` },
      hint: when,
      back: { text: form },
      note: `${example} — ${exampleFr}`,
      audio: { text: example, lang: LANG },
      reviewLabel: `conditionnel ${type}`,
    })),
  ];
}
