/**
 * English level 3 — French/English false friends.
 *
 * Same design as the Spanish level, and for the same reason: the word is
 * recognised, so it is never checked. Each entry carries the English word that
 * *does* mean what the learner intended, because naming the mistake is only
 * half the lesson.
 *
 * English has more of these than Spanish, and worse ones: several are common
 * enough to derail a sentence entirely (actually, eventually, sensible).
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

/** [english, realMeaning, looksLike, frenchWordIsActually, example, exampleFr] */
const FRIENDS = [
  ['actually', 'en fait, à vrai dire', 'actuellement', 'currently',
    'Actually, I disagree.', 'En fait, je ne suis pas d’accord.'],
  ['eventually', 'finalement, au bout du compte', 'éventuellement', 'possibly',
    'He eventually agreed.', 'Il a fini par accepter.'],
  ['library', 'bibliothèque', 'librairie', 'bookshop',
    'I borrowed it from the library.', 'Je l’ai emprunté à la bibliothèque.'],
  ['sensible', 'raisonnable, sensé', 'sensible', 'sensitive',
    'That is a sensible decision.', 'C’est une décision raisonnable.'],
  ['attend', 'assister à', 'attendre', 'wait for',
    'She attended the meeting.', 'Elle a assisté à la réunion.'],
  ['deceive', 'tromper', 'décevoir', 'disappoint',
    'He deceived his own family.', 'Il a trompé sa propre famille.'],
  ['achieve', 'accomplir, atteindre', 'achever', 'finish',
    'She achieved her goal.', 'Elle a atteint son objectif.'],
  ['sympathetic', 'compatissant', 'sympathique', 'nice, friendly',
    'He was very sympathetic.', 'Il s’est montré très compatissant.'],
  ['agenda', 'ordre du jour', 'agenda (carnet)', 'diary, planner',
    'What is on the agenda?', 'Qu’y a-t-il à l’ordre du jour ?'],
  ['journey', 'voyage, trajet', 'journée', 'day',
    'It was a long journey.', 'Ce fut un long trajet.'],
  ['location', 'emplacement, lieu', 'location (louer)', 'rental',
    'The location is perfect.', 'L’emplacement est parfait.'],
  ['novel', 'roman', 'nouvelle', 'short story',
    'She wrote a novel.', 'Elle a écrit un roman.'],
  ['lecture', 'cours magistral, conférence', 'lecture', 'reading',
    'The lecture lasted two hours.', 'Le cours a duré deux heures.'],
  ['injury', 'blessure', 'injure', 'insult',
    'He had a knee injury.', 'Il avait une blessure au genou.'],
  ['ignore', 'ne pas tenir compte de', 'ignorer (ne pas savoir)', 'not know',
    'She ignored my advice.', 'Elle n’a pas tenu compte de mon conseil.'],
  ['rest', 'repos, se reposer', 'rester', 'stay',
    'You need some rest.', 'Tu as besoin de repos.'],
  ['sale', 'vente, soldes', 'sale (adjectif)', 'dirty',
    'The shop has a sale.', 'Le magasin fait des soldes.'],
  ['stage', 'scène, étape', 'stage (formation)', 'internship',
    'She walked onto the stage.', 'Elle est montée sur scène.'],
  ['pass an exam', 'réussir un examen', 'passer un examen', 'take an exam',
    'He passed the exam.', 'Il a réussi l’examen.'],
  ['comprehensive', 'complet, exhaustif', 'compréhensif', 'understanding',
    'A comprehensive report.', 'Un rapport exhaustif.'],
  ['delay', 'retard', 'délai', 'deadline',
    'There was a long delay.', 'Il y a eu un long retard.'],
  ['formidable', 'redoutable', 'formidable (génial)', 'great, wonderful',
    'A formidable opponent.', 'Un adversaire redoutable.'],
  ['gentle', 'doux', 'gentil', 'kind',
    'Be gentle with the cat.', 'Sois doux avec le chat.'],
  ['physician', 'médecin', 'physicien', 'physicist',
    'Ask your physician.', 'Demandez à votre médecin.'],
  ['preservative', 'conservateur (alimentaire)', 'préservatif', 'condom',
    'No preservatives added.', 'Sans conservateurs.'],
  ['resume', 'reprendre', 'résumer', 'summarise',
    'Work resumed on Monday.', 'Le travail a repris lundi.'],
  ['support', 'soutenir', 'supporter (endurer)', 'put up with, bear',
    'I support your decision.', 'Je soutiens ta décision.'],
  ['assist', 'aider', 'assister à', 'attend',
    'A nurse assisted the doctor.', 'Une infirmière a aidé le médecin.'],
];

export const friends = FRIENDS.map(
  ([en, meaning, looksLike, actually, example, exampleFr]) => ({
    id: `ff-${en.replace(/\s/g, '-')}`,
    en,
    meaning,
    looksLike,
    actually,
    example,
    exampleFr,
  })
);

/** Genuinely transparent words: without them the sorting has only one side. */
const TRUE_FRIENDS = [
  ['restaurant', 'restaurant'],
  ['hospital', 'hôpital'],
  ['possible', 'possible'],
  ['important', 'important'],
  ['telephone', 'téléphone'],
  ['different', 'différent'],
  ['nation', 'nation'],
  ['animal', 'animal'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Le vocabulaire partagé avec le français est un cadeau immense — sauf sur ' +
    'une trentaine de mots où il se retourne contre vous. Et contrairement à ' +
    'l’espagnol, plusieurs de ceux-là sont assez fréquents pour faire dérailler ' +
    'une phrase entière.',
  blocks: [
    {
      kind: 'text',
      title: 'Les trois qui font le plus de dégâts',
      body: [
        'actually ne veut pas dire « actuellement » mais « en fait ». Dire ' +
          '« actually I work in Paris » signifie « en fait, je travaille à Paris » — ' +
          'ce qui laisse entendre une correction que vous n’aviez pas prévue.',
        'eventually ne veut pas dire « éventuellement » mais « finalement ». ' +
          '« I will eventually come » promet une venue certaine, pas une ' +
          'possibilité.',
        'sensible ne veut pas dire « sensible » mais « raisonnable ». Pour dire ' +
          'qu’une personne est sensible, c’est sensitive.',
      ],
    },
    {
      kind: 'table',
      title: 'Les faux-amis à connaître',
      intro:
        'Troisième colonne : le mot à employer pour dire ce que le français vous ' +
        'a fait croire.',
      head: ['Mot anglais', 'Veut dire', 'Pour le sens français, dites'],
      rows: FRIENDS.map(([en, meaning, looksLike, actually]) => [
        en,
        meaning,
        `${looksLike} → ${actually}`,
      ]),
    },
    {
      kind: 'rules',
      title: 'Trois pièges qui reviennent en conversation',
      intro: 'Ceux-ci apparaissent dans des phrases parfaitement banales.',
      rows: [
        { when: 'attend', then: 'assister à — pour « attendre », dites wait for', ex: 'I am waiting for you.', gloss: 'Je t’attends.' },
        { when: 'ignore', then: 'ne pas tenir compte — pour « ne pas savoir », dites not know', ex: 'I do not know his name.', gloss: 'J’ignore son nom.' },
        { when: 'pass an exam', then: 'le réussir — pour « le passer », dites take an exam', ex: 'I take the exam on Monday.', gloss: 'Je passe l’examen lundi.' },
      ],
      note:
        'attend et assist forment le piège croisé le plus fréquent : attend veut ' +
        'dire « assister à », et assist veut dire « aider ».',
    },
    {
      kind: 'examples',
      title: 'Le piège qu’il vaut mieux ne pas faire',
      intro:
        'Celui-ci est régulièrement cité pour de bonnes raisons : la confusion ' +
        'est spectaculaire.',
      items: [
        { target: 'preservative', gloss: 'conservateur alimentaire', note: 'préservatif → condom' },
      ],
    },
    {
      kind: 'note',
      body:
        'Le réflexe à prendre : quand un mot anglais vous paraît évident parce ' +
        'qu’il ressemble au français, c’est exactement le moment de vérifier. ' +
        'La facilité est le signal d’alarme.',
    },
  ],
};

/**
 * Version arabe. Même parti que pour l'espagnol : le niveau reste un niveau de
 * faux-amis francais-anglais, donc la version arabe dit d'où vient le piège
 * au lieu de le supposer connu — et signale à qui ne parle pas français que la
 * colonne du milieu lui suffit.
 */
export const lessonAr = {
  intro:
    'المفردات المشتركة بين الفرنسية والإنجليزية هديّة كبيرة — إلا في نحو ' +
    'ثلاثين كلمة تنقلب فيها عليك. وخلافاً للإسبانية، بعضها شائع بما يكفي ' +
    'لإخراج الجملة كلّها عن مسارها.',
  blocks: [
    {
      kind: 'text',
      title: 'الثلاثة الأكثر ضرراً',
      body: [
        'actually لا تعني «حالياً» بل «في الواقع». فقول «actually I work in ' +
          'Paris» يعني «في الواقع، أنا أعمل في باريس» — أي أنك تصحّح شيئاً لم ' +
          'تكن تنوي تصحيحه.',
        'eventually لا تعني «ربّما» بل «في نهاية المطاف». فـ«I will eventually ' +
          'come» وعد بالمجيء لا احتمال له.',
        'sensible لا تعني «حسّاس» بل «عاقل، معقول». وللقول إن شخصاً حسّاس، ' +
          'الكلمة هي sensitive.',
      ],
    },
    {
      kind: 'table',
      title: 'الأصدقاء الكاذبون',
      intro:
        'العمود الثالث: الكلمة التي يجب استعمالها للمعنى الذي أوهمتك به ' +
        'الفرنسية. وإن كنت لا تعرف الفرنسية، يكفيك العمود الأوسط.',
      head: ['الكلمة الإنجليزية', 'تعني', 'وللمعنى الفرنسي، قل'],
      rows: FRIENDS.map(([en, meaning, looksLike, actually]) => [
        en,
        meaning,
        `${looksLike} ← ${actually}`,
      ]),
    },
    {
      kind: 'rules',
      title: 'ثلاثة فخاخ تعود في المحادثة',
      intro: 'هذه تظهر في جمل عادية تماماً.',
      rows: [
        { when: 'attend', then: 'يحضر — وللانتظار قل wait for', ex: 'I am waiting for you.', gloss: 'أنا أنتظرك.' },
        { when: 'ignore', then: 'لا يأبه بـ — ولعدم المعرفة قل not know', ex: 'I do not know his name.', gloss: 'لا أعرف اسمه.' },
        { when: 'pass an exam', then: 'ينجح فيه — ولاجتيازه قل take an exam', ex: 'I take the exam on Monday.', gloss: 'أجتاز الامتحان يوم الاثنين.' },
      ],
      note:
        'attend وassist أشيع فخّ متقاطع: attend تعني «يحضر»، وassist تعني ' +
        '«يساعد».',
    },
    {
      kind: 'examples',
      title: 'الفخّ الذي يُستحسن تفاديه',
      intro: 'يُستشهد به كثيراً لسبب وجيه: الالتباس مذهل.',
      items: [
        { target: 'preservative', gloss: 'مادّة حافظة للأغذية', note: 'préservatif ← condom' },
      ],
    },
    {
      kind: 'note',
      body:
        'العادة التي يجب اكتسابها: حين تبدو لك كلمة إنجليزية بديهية لأنها تشبه ' +
        'الفرنسية، فتلك هي اللحظة المناسبة للتحقّق. السهولة هي جرس الإنذار.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

/** [before, after, answer, wrong, translation, why] */
const GAPS = [
  ['I am ', ' you at the station.', 'waiting for', 'attending',
    'Je t’attends à la gare.',
    'attend = assister à. « Attendre », c’est wait for.'],
  ['', ', I think you are right.', 'Actually', 'Currently',
    'En fait, je crois que tu as raison.',
    'actually = en fait. « Actuellement », c’est currently.'],
  ['He ', ' agreed to come.', 'eventually', 'possibly',
    'Il a fini par accepter de venir.',
    'eventually = finalement. « Éventuellement », c’est possibly.'],
  ['I borrowed the book from the ', '.', 'library', 'bookshop',
    'J’ai emprunté le livre à la bibliothèque.',
    'library = bibliothèque. La librairie, c’est un bookshop.'],
  ['That is a very ', ' decision.', 'sensible', 'sensitive',
    'C’est une décision très raisonnable.',
    'sensible = raisonnable. « Sensible », c’est sensitive.'],
  ['It was a very long ', '.', 'journey', 'day',
    'Ce fut un très long trajet.',
    'journey = trajet, voyage. « Journée », c’est day.'],
  ['She wrote her first ', ' last year.', 'novel', 'short story',
    'Elle a écrit son premier roman l’an dernier.',
    'novel = roman. Une nouvelle, c’est une short story.'],
  ['He had a serious knee ', '.', 'injury', 'insult',
    'Il avait une grave blessure au genou.',
    'injury = blessure. Une injure, c’est un insult.'],
  ['You look tired, you need some ', '.', 'rest', 'stay',
    'Tu as l’air fatigué, tu as besoin de repos.',
    'rest = repos. « Rester », c’est stay.'],
  ['She ', ' the exam without any trouble.', 'passed', 'took',
    'Elle a réussi l’examen sans difficulté.',
    'pass an exam = le réussir. Le passer, c’est take an exam.'],
  ['Please be ', ' with the baby.', 'gentle', 'kind',
    'Sois doux avec le bébé.',
    'gentle = doux. « Gentil », c’est kind.'],
  ['This yoghurt contains no ', '.', 'preservatives', 'condoms',
    'Ce yaourt ne contient pas de conservateurs.',
    'preservative = conservateur alimentaire. Rien à voir avec le mot français.'],
];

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

function meaningQuestions() {
  return friends.map((friend) => ({
    type: 'qcm',
    id: `en-ff-mean-${friend.id}`,
    kicker: 'Que veut dire ce mot en anglais ?',
    prompt: { text: friend.en, lang: LANG },
    audio: { text: friend.example, lang: LANG },
    options: shuffle([
      { text: friend.meaning, correct: true },
      {
        text: friend.looksLike,
        why:
          `C’est le piège : « ${friend.en} » ressemble à « ${friend.looksLike} » ` +
          `mais veut dire « ${friend.meaning} ». Pour « ${friend.looksLike} », ` +
          `on dit « ${friend.actually} ».`,
      },
      // "attend" means "assister à" and "assist" *looks like* "assister à":
      // without this guard the same French text could appear twice.
      ...sample(
        friends.filter(
          (other) =>
            other.id !== friend.id &&
            other.meaning !== friend.meaning &&
            other.meaning !== friend.looksLike
        ),
        1
      ).map((other) => ({
        text: other.meaning,
        why: t('explain.isSaid', { a: other.meaning, b: other.en }),
      })),
    ]),
    explain: t('explain.falseFriend', {
      word: friend.en,
      meaning: tc(friend.meaning),
      looksLike: friend.looksLike,
      actually: friend.actually,
    }),
    reviewLabel: friend.en,
    reviewLang: LANG,
  }));
}

function reverseQuestions() {
  return friends.map((friend) => ({
    type: 'qcm',
    id: `en-ff-rev-${friend.id}`,
    kicker: `Comment dit-on « ${friend.looksLike} » en anglais ?`,
    prompt: { text: friend.looksLike },
    options: shuffle([
      { text: friend.actually, lang: LANG, correct: true },
      {
        text: friend.en,
        lang: LANG,
        why: t('explain.meansNot', { a: friend.en, b: friend.meaning, c: friend.looksLike }),
      },
    ]),
    explain: t('explain.falseFriendBack', {
      looksLike: friend.looksLike,
      actually: friend.actually,
      word: friend.en,
      meaning: tc(friend.meaning),
    }),
    reviewLabel: friend.actually,
    reviewLang: LANG,
  }));
}

function trapSorting() {
  return [0, 1].map((round) => ({
    type: 'sort',
    id: `en-ff-sort-${round}`,
    kicker: 'Ce mot veut-il dire ce qu’il semble dire ?',
    categories: [
      { id: 'faux', label: 'C’est un piège', hint: 'le sens n’est pas celui du français' },
      { id: 'vrai', label: 'Sens identique', hint: 'le français fonctionne' },
    ],
    items: shuffle([
      ...sample(friends, 4).map((friend) => ({
        id: friend.id,
        text: friend.en,
        lang: LANG,
        cat: 'faux',
        why: t('explain.meansNot', { a: friend.en, b: friend.meaning, c: friend.looksLike }),
      })),
      ...sample(TRUE_FRIENDS, 4).map(([en, meaning]) => ({
        id: `tf-${en}`,
        text: en,
        lang: LANG,
        cat: 'vrai',
        why: t('explain.trueFriend', { a: en, b: tc(meaning) }),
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
  for (let i = 0; i + 4 <= friends.length; i += 5) {
    const slice = friends.slice(i, i + 5);
    if (slice.length < 4) break;
    chunks.push({
      type: 'match',
      id: `en-ff-match-${i}`,
      kicker: 'Reliez chaque mot à son vrai sens',
      pairs: slice.map((friend) => ({
        a: { text: friend.meaning },
        b: { text: friend.en, lang: LANG },
        why: t('explain.lookAlike', { a: friend.looksLike }),
      })),
      explain: 'Le sens réel, pas celui que le français suggère.',
      reviewLabel: 'faux-amis',
    });
  }
  return chunks;
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `en-ff-gap-${index}`,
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
    id: `en-ff-card-${friend.id}`,
    front: { text: friend.en, lang: LANG },
    hint: 'Piège : quel est le vrai sens ?',
    back: { text: friend.meaning },
    note: `« ${friend.looksLike} » se dit « ${friend.actually} »`,
    audio: { text: friend.example, lang: LANG },
    reviewLabel: friend.en,
    reviewLang: LANG,
  }));
}
