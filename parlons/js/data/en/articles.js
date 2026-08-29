/**
 * English level 2 — a, an, the, and no article at all.
 *
 * For a French speaker the difficulty is almost never a/an/the in isolation:
 * it is the *fourth* option. French puts an article in front of nearly every
 * noun, English very often puts nothing — "I like music", "cats are
 * independent", "she speaks English", "at breakfast". Saying "the music"
 * there is the single most recognisable French mistake in English.
 *
 * So the zero article gets the weight here, and every sorting exercise offers
 * it as a real category.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

/**
 * Noun phrases in context. [phrase, translation, article, why]
 *   article: 'a' | 'an' | 'the' | 'zero'
 * The phrase carries a ___ where the article goes (or would not go).
 */
const USES = [
  ['I need ___ car.', 'J’ai besoin d’une voiture.', 'a', 'Un objet indéfini, consonne au son initial : a.'],
  ['She is ___ doctor.', 'Elle est médecin.', 'a', 'En anglais un métier prend un article, contrairement au français.'],
  ['I have ___ question.', 'J’ai une question.', 'a', 'Un parmi d’autres : a.'],
  ['It is ___ university.', 'C’est une université.', 'a', 'university commence par le son « you » : a, pas an.'],
  ['We waited ___ whole hour.', 'Nous avons attendu une heure entière.', 'a', 'whole commence par un son de consonne.'],

  ['It takes ___ hour.', 'Ça prend une heure.', 'an', 'Le h de hour est muet : le mot commence par un son de voyelle.'],
  ['He is ___ engineer.', 'Il est ingénieur.', 'an', 'Son de voyelle initial : an.'],
  ['I ate ___ apple.', 'J’ai mangé une pomme.', 'an', 'Son de voyelle initial : an.'],
  ['She is ___ honest person.', 'C’est quelqu’un d’honnête.', 'an', 'Le h de honest est muet.'],
  ['Give me ___ old one.', 'Donne-moi le vieux.', 'an', 'C’est le son qui suit qui décide, pas le nom.'],

  ['Close ___ door, please.', 'Ferme la porte, s’il te plaît.', 'the', 'Une porte précise, connue des deux.'],
  ['I loved ___ book you lent me.', 'J’ai adoré le livre que tu m’as prêté.', 'the', 'Précisé par la suite de la phrase.'],
  ['She plays ___ piano.', 'Elle joue du piano.', 'the', 'Les instruments de musique prennent the.'],
  ['We sat in ___ sun.', 'Nous étions assis au soleil.', 'the', 'Ce qui est unique au monde prend the.'],
  ['I saw ___ film we talked about.', 'J’ai vu le film dont on a parlé.', 'the', 'Déjà mentionné : the.'],

  ['I like ___ music.', 'J’aime la musique.', 'zero', 'Une généralité : pas d’article, contrairement au français.'],
  ['I think ___ cats are independent.', 'Je trouve que les chats sont indépendants.', 'zero', 'Un pluriel général : pas d’article.'],
  ['She speaks ___ English.', 'Elle parle anglais.', 'zero', 'Les langues ne prennent pas d’article.'],
  ['We have lunch at ___ noon.', 'Nous déjeunons à midi.', 'zero', 'Les repas et les heures fixes : pas d’article.'],
  ['I go to ___ school by bus.', 'Je vais à l’école en bus.', 'zero', 'school, work, home comme institution : pas d’article.'],
  ['They say ___ life is short.', 'On dit que la vie est courte.', 'zero', 'Un nom abstrait pris en général : pas d’article.'],
  ['He went to ___ bed early.', 'Il s’est couché tôt.', 'zero', 'go to bed est une expression figée, sans article.'],
  ['I love ___ coffee.', 'J’adore le café.', 'zero', 'Un nom indénombrable en général : pas d’article.'],
  ['They live in ___ France.', 'Ils vivent en France.', 'zero', 'Les noms de pays au singulier ne prennent pas the.'],
];

/** a or an — decided by SOUND, which is where French speakers slip. */
const SOUND_TRAPS = [
  ['hour', 'an', 'heure', 'Le h est muet : le mot commence par un son de voyelle.'],
  ['university', 'a', 'université', 'Se prononce « you-niversity » : son de consonne.'],
  ['honest', 'an', 'honnête', 'Le h est muet.'],
  ['European', 'a', 'européen', 'Se prononce « you-ropean » : son de consonne.'],
  ['umbrella', 'an', 'parapluie', 'Vrai son de voyelle.'],
  ['hotel', 'a', 'hôtel', 'Le h de hotel se prononce en anglais moderne.'],
  ['MP3', 'an', 'un MP3', 'On lit « em-pee-three » : son de voyelle.'],
  ['one-way ticket', 'a', 'un aller simple', 'one se dit « wun » : son de consonne.'],
  ['idea', 'an', 'idée', 'Son de voyelle.'],
  ['useful tool', 'a', 'un outil utile', 'useful se dit « youseful » : son de consonne.'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Le vrai piège des articles anglais n’est pas de choisir entre a, an et the. ' +
    'C’est de savoir quand ne rien mettre du tout — là où le français met ' +
    'systématiquement « le » ou « la ».',
  blocks: [
    {
      kind: 'rules',
      title: 'a ou an : c’est le SON qui décide',
      intro:
        'Pas la lettre. On écoute la première sonorité du mot qui suit, et non ' +
        'son orthographe.',
      rows: [
        { when: 'Son de consonne', then: 'a', ex: 'a car', gloss: 'une voiture' },
        { when: 'Son de voyelle', then: 'an', ex: 'an apple', gloss: 'une pomme' },
        { when: 'h muet', then: 'an, malgré le h écrit', ex: 'an hour', gloss: 'une heure' },
        { when: 'u qui se dit « you »', then: 'a, malgré la voyelle écrite', ex: 'a university', gloss: 'une université' },
        { when: 'C’est le mot suivant qui compte', then: 'pas le nom', ex: 'an old car', gloss: 'une vieille voiture' },
      ],
      note:
        'a university mais an hour : les deux contredisent l’orthographe. ' +
        'Prononcez le mot mentalement avant de choisir.',
    },
    {
      kind: 'text',
      title: 'the : quand l’interlocuteur sait de quoi vous parlez',
      body: [
        'On emploie the quand la chose est identifiable : elle a déjà été ' +
          'mentionnée, elle est précisée par la suite de la phrase, elle est ' +
          'évidente dans la situation, ou elle est unique.',
        'Close the door : il n’y a qu’une porte ici, vous savez laquelle. ' +
          'The book I lent you : la suite de la phrase l’identifie.',
      ],
    },
    {
      kind: 'text',
      title: 'Le piège : très souvent, il ne faut rien mettre',
      body: [
        'C’est l’erreur la plus reconnaissable chez un francophone. « J’aime la ' +
          'musique » ne se dit pas I like the music, mais I like music. Ajouter ' +
          'the change le sens : the music désignerait une musique précise, celle ' +
          'qu’on entend en ce moment.',
        'La règle : quand on parle d’une chose en général — et non d’un exemplaire ' +
          'particulier — l’anglais ne met rien.',
      ],
    },
    {
      kind: 'table',
      title: 'Là où le français met un article et l’anglais rien',
      head: ['Cas', 'Français', 'Anglais'],
      rows: [
        ['Généralité (pluriel)', 'Les chats sont indépendants', 'Cats are independent'],
        ['Généralité (indénombrable)', 'J’aime la musique', 'I like music'],
        ['Notion abstraite', 'La vie est courte', 'Life is short'],
        ['Langues', 'Elle parle anglais', 'She speaks English'],
        ['Repas', 'après le déjeuner', 'after lunch'],
        ['Pays au singulier', 'Ils vivent en France', 'They live in France'],
        ['Institutions', 'aller à l’école', 'go to school'],
        ['Expressions figées', 'aller au lit', 'go to bed'],
        ['Jours et mois', 'le lundi', 'on Monday'],
      ],
    },
    {
      kind: 'rules',
      title: 'Deux cas où l’anglais met un article et le français non',
      intro: 'Le décalage joue aussi dans l’autre sens, plus rarement.',
      rows: [
        { when: 'Les métiers', then: 'article obligatoire', ex: 'She is a doctor.', gloss: 'Elle est médecin.' },
        { when: 'Les instruments', then: 'the obligatoire', ex: 'He plays the guitar.', gloss: 'Il joue de la guitare.' },
      ],
    },
    {
      kind: 'note',
      body:
        'Le test qui tranche : remplacez mentalement par « en général ». Si la ' +
        'phrase garde son sens, ne mettez pas d’article. « J’aime la musique en ' +
        'général » → music. « Ferme la porte en général » n’a pas de sens → the door.',
    },
  ],
};

/**
 * Version arabe. Le décalage n'est pas le même : le français et l'arabe
 * partagent le réflexe de l'article devant les généralités, donc le zéro
 * article reste le piège principal. Mais `a/an` est en plus une catégorie
 * grammaticale que l'arabe n'a pas du tout — ce que la version française
 * n'avait aucune raison de dire.
 */
export const lessonAr = {
  intro:
    'العربية تملك أداة تعريف — الـ — ولا تملك أداة تنكير. والإنجليزية تملك ' +
    'الاثنتين، وتضيف حالة ثالثة: ألا تضع شيئاً على الإطلاق. ثلاث فئات مقابل ' +
    'واحدة، وهنا يقع الجهد.',
  blocks: [
    {
      kind: 'text',
      title: 'a وan: فئة جديدة كلّياً',
      body: [
        'حين تقول بالعربية «عندي سيارة»، لا شيء يسبق «سيارة». والإنجليزية ' +
          'تفرض شيئاً: I have a car. حذف الـ a ليس أسلوباً مختلفاً، بل خطأ.',
        'القاعدة البسيطة: كل اسم مفرد معدود يحتاج إلى شيء أمامه — a أو an أو ' +
          'the أو صفة ملكية. لا يبقى وحده أبداً.',
      ],
    },
    {
      kind: 'rules',
      title: 'a أم an: الصوت هو الذي يقرّر',
      intro: 'لا الحرف المكتوب. نستمع إلى أول صوت في الكلمة التي تلي، لا إلى إملائها.',
      rows: [
        { when: 'صوت ساكن', then: 'a', ex: 'a car', gloss: 'سيارة' },
        { when: 'صوت حركة', then: 'an', ex: 'an apple', gloss: 'تفّاحة' },
        { when: 'h صامتة', then: 'an، رغم الـ h المكتوبة', ex: 'an hour', gloss: 'ساعة' },
        { when: 'u تُنطق «يو»', then: 'a، رغم الحركة المكتوبة', ex: 'a university', gloss: 'جامعة' },
        { when: 'الكلمة التالية هي الحاسمة', then: 'لا الاسم', ex: 'an old car', gloss: 'سيارة قديمة' },
      ],
      note:
        'a university وan hour تخالفان الإملاء معاً. انطق الكلمة ذهنياً قبل ' +
        'أن تختار.',
    },
    {
      kind: 'text',
      title: 'the: حين يعرف المخاطب عمّ تتحدّث',
      body: [
        'هذه أقرب ما يكون إلى «الـ» العربية: نستعمل the حين يكون الشيء ' +
          'معيّناً — ذُكر سابقاً، أو حدّدته بقيّة الجملة، أو كان بديهياً في ' +
          'الموقف، أو كان فريداً.',
        'Close the door: لا يوجد إلا باب واحد هنا، وأنت تعرف أيّه. The book I ' +
          'lent you: بقيّة الجملة تعيّنه.',
      ],
    },
    {
      kind: 'text',
      title: 'الفخّ: غالباً لا تضع شيئاً',
      body: [
        'هنا يشترك العربي والفرنسي في الخطأ نفسه، ولسبب واحد: كلتا اللغتين ' +
          'تستعمل أداة التعريف للتعميم. نقول «أحبّ الموسيقى»، فيأتي I like ' +
          'the music. والصواب I like music.',
        'إضافة the تغيّر المعنى: the music تدلّ على موسيقى بعينها، تلك التي ' +
          'تُسمع الآن. القاعدة: حين تتحدّث عن شيء بصفة عامة — لا عن فرد منه — ' +
          'لا تضع الإنجليزية شيئاً.',
      ],
    },
    {
      kind: 'table',
      title: 'حيث تضع العربية «الـ» ولا تضع الإنجليزية شيئاً',
      head: ['الحالة', 'بالعربية', 'بالإنجليزية'],
      rows: [
        ['تعميم بالجمع', 'القطط مستقلّة', 'Cats are independent'],
        ['تعميم لغير المعدود', 'أحبّ الموسيقى', 'I like music'],
        ['مفهوم مجرّد', 'الحياة قصيرة', 'Life is short'],
        ['اللغات', 'تتكلّم الإنجليزية', 'She speaks English'],
        ['الوجبات', 'بعد الغداء', 'after lunch'],
        ['أسماء البلدان المفردة', 'يعيشون في فرنسا', 'They live in France'],
        ['المؤسّسات', 'يذهب إلى المدرسة', 'go to school'],
        ['تعابير مسكوكة', 'يذهب إلى النوم', 'go to bed'],
        ['الأيام والشهور', 'يوم الاثنين', 'on Monday'],
      ],
    },
    {
      kind: 'rules',
      title: 'حالتان تضع فيهما الإنجليزية أداة ولا تضعها العربية',
      intro: 'التفاوت يعمل في الاتجاه الآخر أيضاً، وإن كان أندر.',
      rows: [
        { when: 'المهن', then: 'أداة إلزامية', ex: 'She is a doctor.', gloss: 'هي طبيبة.' },
        { when: 'الآلات الموسيقية', then: 'the إلزامية', ex: 'He plays the guitar.', gloss: 'يعزف الغيتار.' },
      ],
    },
    {
      kind: 'note',
      body:
        'اختبار حاسم: استبدل ذهنياً بـ«بصفة عامة». إن بقي للجملة معناها فلا ' +
        'تضع أداة. «أحبّ الموسيقى بصفة عامة» ← music. أما «أغلق الباب بصفة ' +
        'عامة» فلا معنى لها ← the door.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const SENTENCES = [
  [['I', 'like', 'music'], 'J’aime la musique.', 'Généralité : pas d’article, contrairement au français.'],
  [['She', 'is', 'a', 'doctor'], 'Elle est médecin.', 'Un métier prend un article en anglais.'],
  [['Close', 'the', 'door', 'please'], 'Ferme la porte, s’il te plaît.', 'Une porte identifiable : the.'],
  [['It', 'takes', 'an', 'hour'], 'Ça prend une heure.', 'Le h de hour est muet, donc an.'],
  [['Cats', 'are', 'independent'], 'Les chats sont indépendants.', 'Pluriel général : rien du tout.'],
  [['He', 'plays', 'the', 'guitar'], 'Il joue de la guitare.', 'Les instruments prennent the.'],
  [['They', 'live', 'in', 'France'], 'Ils vivent en France.', 'Pas de the devant un pays au singulier.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...articleSorting(),
    ...articleChoice(),
    ...soundQuestions(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

const CATEGORIES = [
  { id: 'a', label: 'a' },
  { id: 'an', label: 'an' },
  { id: 'the', label: 'the' },
  { id: 'zero', label: 'rien du tout', hint: 'aucun article' },
];

function articleSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `en-art-sort-${round}`,
    kicker: 'Quel article dans cette phrase ?',
    categories: CATEGORIES,
    items: sampleBalanced(USES, 8, ([, , article]) => article).map(
      ([phrase, translation, article, why]) => ({
        id: `use-${phrase}`,
        text: phrase,
        lang: LANG,
        gloss: translation,
        cat: article,
        why,
      })
    ),
    explain:
      'La quatrième catégorie est la plus importante : très souvent l’anglais ne ' +
      'met rien là où le français met « le ».',
    reviewLabel: 'a / an / the / rien',
  }));
}

/** The same decision, one sentence at a time, with the trap named. */
function articleChoice() {
  return USES.map(([phrase, translation, article, why], index) => {
    // "—" stands for the zero article, so the fourth possibility is visible as
    // a choice rather than being something the learner has to think to omit.
    const shown = article === 'zero' ? '—' : article;
    const wrongShown = article === 'zero' ? 'the' : article === 'the' ? '—' : 'the';

    return {
      type: 'qcm',
      id: `en-art-choice-${index}`,
      kicker: translation,
      prompt: { text: phrase, lang: LANG },
      audio: { text: phrase.replace('___', shown === '—' ? '' : shown), lang: LANG },
      options: shuffle([
        { text: shown, correct: true },
        { text: wrongShown, why },
      ]),
      explain: t('explain.gap', {
        sentence: phrase.replace('___', shown === '—' ? '' : shown).replace('  ', ' '),
        why: tc(why),
      }),
      reviewLabel: phrase,
      reviewLang: LANG,
    };
  });
}

/** a or an, decided by sound. */
function soundQuestions() {
  return SOUND_TRAPS.map(([word, article, gloss, why]) => ({
    type: 'qcm',
    id: `en-art-sound-${word}`,
    kicker: `« ${gloss} » — a ou an ?`,
    prompt: { text: `___ ${word}`, lang: LANG },
    audio: { text: `${article} ${word}`, lang: LANG },
    options: shuffle([
      { text: `${article} ${word}`, lang: LANG, correct: true },
      {
        text: `${article === 'a' ? 'an' : 'a'} ${word}`,
        lang: LANG,
        why,
      },
    ]),
    explain: t('explain.dash', { a: `${article} ${word}`, b: why }),
    reviewLabel: `${article} ${word}`,
    reviewLang: LANG,
  }));
}

/**
 * Gap-fill on sentences where an article *is* needed. The zero-article cases
 * are deliberately left to the multiple-choice questions: a gap engine writes
 * the chosen word back into the sentence, and "I like rien music" would be a
 * nonsense to read.
 *
 * [before, after, answer, wrong, translation, why]
 */
const GAPS = [
  ['I need ', ' new phone.', 'a', 'an', 'J’ai besoin d’un nouveau téléphone.',
    'new commence par un son de consonne : a.'],
  ['It takes ', ' hour by train.', 'an', 'a', 'Ça prend une heure en train.',
    'Le h de hour est muet : le mot commence par un son de voyelle.'],
  ['She is ', ' engineer.', 'an', 'a', 'Elle est ingénieure.',
    'Son de voyelle initial : an. Et un métier prend toujours un article.'],
  ['He works at ', ' university.', 'a', 'an', 'Il travaille dans une université.',
    'university se dit « you-niversity » : son de consonne, donc a.'],
  ['Please close ', ' window.', 'the', 'a', 'Ferme la fenêtre, s’il te plaît.',
    'Une fenêtre précise, connue de tous les deux : the.'],
  ['She plays ', ' violin very well.', 'the', 'a', 'Elle joue très bien du violon.',
    'Les instruments de musique prennent the.'],
  ['I read ', ' book you gave me.', 'the', 'a', 'J’ai lu le livre que tu m’as donné.',
    'La suite de la phrase identifie le livre : the.'],
  ['That was ', ' honest answer.', 'an', 'a', 'C’était une réponse honnête.',
    'Le h de honest est muet.'],
  ['My brother is ', ' teacher.', 'a', 'the', 'Mon frère est professeur.',
    'Un métier prend a, pas the : il est professeur parmi d’autres.'],
  ['We saw ', ' film last night.', 'a', 'the', 'Nous avons vu un film hier soir.',
    'Premier mention, non identifié : a.'],
];

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `en-art-gap-${index}`,
    kicker: 'Quel article ?',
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

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `en-art-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return SOUND_TRAPS.map(([word, article, gloss, why]) => ({
    type: 'flashcard',
    id: `en-art-card-${word}`,
    front: { text: word, lang: LANG },
    hint: 'a ou an ?',
    back: { text: `${article} ${word}`, lang: LANG },
    note: why,
    audio: { text: `${article} ${word}`, lang: LANG },
    reviewLabel: `${article} ${word}`,
    reviewLang: LANG,
  }));
}
