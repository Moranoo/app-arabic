/**
 * English level 2 — present and past tenses.
 *
 * The famous difficulty is present perfect versus preterite, and the reason is
 * precise: French uses the passé composé for both, so "I have seen him
 * yesterday" feels perfectly natural and is simply wrong. The rule that
 * actually works is not about how recent the action is — it is about whether
 * the *time period* is closed.
 *
 * The level also covers present simple versus continuous, where French again
 * has one form for two English ones.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'en';

/** Time markers that decide the tense. [marker, translation, tense, why] */
const MARKERS = [
  ['yesterday', 'hier', 'past', 'Une période fermée : prétérit.'],
  ['last week', 'la semaine dernière', 'past', 'Une période fermée : prétérit.'],
  ['two years ago', 'il y a deux ans', 'past', 'ago marque toujours le prétérit.'],
  ['in 2019', 'en 2019', 'past', 'Une date passée et close : prétérit.'],
  ['when I was a child', 'quand j’étais enfant', 'past', 'Une période révolue : prétérit.'],
  ['last night', 'hier soir', 'past', 'Une période fermée : prétérit.'],
  ['this morning (terminé)', 'ce matin, s’il est passé', 'past', 'Si la matinée est finie, la période est fermée.'],

  ['since 2019', 'depuis 2019', 'perfect', 'since ouvre une période qui continue : present perfect.'],
  ['for three years', 'depuis trois ans', 'perfect', 'for + durée qui continue : present perfect.'],
  ['already', 'déjà', 'perfect', 'Un bilan au moment présent : present perfect.'],
  ['yet', 'pas encore, déjà ?', 'perfect', 'yet interroge le présent : present perfect.'],
  ['ever', 'jamais (dans une question)', 'perfect', 'Une expérience de vie : present perfect.'],
  ['never', 'jamais', 'perfect', 'Un bilan jusqu’à maintenant : present perfect.'],
  ['just', 'à l’instant', 'perfect', 'Un lien direct avec le présent : present perfect.'],
  ['so far', 'jusqu’ici', 'perfect', 'La période n’est pas close : present perfect.'],
];

/** Present simple vs continuous. [sentence, translation, form, why] */
const PRESENT_USES = [
  ['I ___ coffee every morning.', 'Je bois du café tous les matins.', 'simple',
    'Une habitude : présent simple.'],
  ['She ___ in a bank.', 'Elle travaille dans une banque.', 'simple',
    'Une situation permanente : présent simple.'],
  ['Water ___ at 100 degrees.', 'L’eau bout à 100 degrés.', 'simple',
    'Une vérité générale : présent simple.'],
  ['He always ___ the bus.', 'Il prend toujours le bus.', 'simple',
    'always signale une habitude : présent simple.'],
  ['I ___ you.', 'Je te comprends.', 'simple',
    'Les verbes d’état (know, understand, like, want) ne se mettent pas en -ing.'],
  ['Look! It ___ .', 'Regarde ! Il pleut.', 'continuous',
    'En ce moment précis : présent continu.'],
  ['I ___ to Ana right now.', 'Je parle à Ana en ce moment.', 'continuous',
    'Une action en cours : présent continu.'],
  ['They ___ dinner at the moment.', 'Ils dînent en ce moment.', 'continuous',
    'at the moment : présent continu.'],
  ['She ___ in Paris this month.', 'Elle habite à Paris ce mois-ci.', 'continuous',
    'Une situation temporaire : présent continu.'],
  ['We ___ a new project these days.', 'Nous montons un nouveau projet ces temps-ci.', 'continuous',
    'Une période limitée autour du présent : présent continu.'],
];

/** Irregular verbs a beginner cannot avoid. [base, past, participle, french] */
export const IRREGULAR = [
  ['be', 'was / were', 'been', 'être'],
  ['have', 'had', 'had', 'avoir'],
  ['do', 'did', 'done', 'faire'],
  ['go', 'went', 'gone', 'aller'],
  ['see', 'saw', 'seen', 'voir'],
  ['take', 'took', 'taken', 'prendre'],
  ['come', 'came', 'come', 'venir'],
  ['give', 'gave', 'given', 'donner'],
  ['make', 'made', 'made', 'faire, fabriquer'],
  ['know', 'knew', 'known', 'savoir'],
  ['think', 'thought', 'thought', 'penser'],
  ['say', 'said', 'said', 'dire'],
  ['get', 'got', 'got / gotten', 'obtenir'],
  ['write', 'wrote', 'written', 'écrire'],
  ['read', 'read', 'read', 'lire'],
  ['eat', 'ate', 'eaten', 'manger'],
  ['drink', 'drank', 'drunk', 'boire'],
  ['speak', 'spoke', 'spoken', 'parler'],
  ['buy', 'bought', 'bought', 'acheter'],
  ['leave', 'left', 'left', 'partir, laisser'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Le français dit « j’ai vu » aussi bien pour hier que pour une expérience ' +
    'de vie. L’anglais fait deux phrases différentes, et le critère n’est pas ' +
    'celui qu’on croit : ce n’est pas l’ancienneté, c’est la fermeture de la ' +
    'période dont on parle.',
  blocks: [
    {
      kind: 'text',
      title: 'La règle qui marche vraiment',
      body: [
        'On entend souvent que le present perfect serait pour le passé « récent ». ' +
          'C’est faux, et ça produit des erreurs : I have seen him ten years ago ' +
          'est incorrect, alors que I have never seen him est parfait.',
        'Le vrai critère : la période dont vous parlez est-elle fermée ? Si elle ' +
          'l’est (hier, la semaine dernière, en 2019), c’est le prétérit. Si elle ' +
          'est encore ouverte, ou si le fait compte maintenant, c’est le present ' +
          'perfect.',
      ],
    },
    {
      kind: 'rules',
      title: 'Les marqueurs qui décident',
      intro: 'Les repérer suffit à trancher dans la plupart des phrases.',
      rows: [
        { when: 'yesterday, last week, ago, in 2019', then: 'prétérit', ex: 'I saw him yesterday.', gloss: 'Je l’ai vu hier.' },
        { when: 'since, for', then: 'present perfect', ex: 'I have lived here for three years.', gloss: 'J’habite ici depuis trois ans.' },
        { when: 'already, yet, just', then: 'present perfect', ex: 'I have already eaten.', gloss: 'J’ai déjà mangé.' },
        { when: 'ever, never', then: 'present perfect', ex: 'Have you ever been to Spain?', gloss: 'Es-tu déjà allé en Espagne ?' },
      ],
      note:
        'ago et since sont l’opposé l’un de l’autre : ago compte à rebours depuis ' +
        'maintenant et ferme la période ; since l’ouvre et la laisse courir.',
    },
    {
      kind: 'table',
      title: 'La même idée, deux phrases différentes',
      intro: 'Le français ne distingue pas ; l’anglais oblige à choisir.',
      head: ['Français', 'Anglais', 'Pourquoi'],
      rows: [
        ['Je l’ai vu hier', 'I saw him yesterday', 'yesterday ferme la période'],
        ['Je l’ai déjà vu', 'I have already seen him', 'bilan au moment présent'],
        ['J’habite ici depuis 3 ans', 'I have lived here for 3 years', 'ça continue'],
        ['J’ai habité ici 3 ans', 'I lived here for 3 years', 'c’est fini'],
        ['Tu es déjà allé en Espagne ?', 'Have you ever been to Spain?', 'expérience de vie'],
        ['Je viens de manger', 'I have just eaten', 'lien direct avec maintenant'],
      ],
    },
    {
      kind: 'text',
      title: 'Attention à « depuis »',
      body: [
        'Le français dit « j’habite ici depuis trois ans » au présent. L’anglais ' +
          'ne le fait pas : il emploie le present perfect, I have lived here for ' +
          'three years. Dire I live here since three years est l’une des erreurs ' +
          'les plus fréquentes.',
        'since introduit un point de départ (since 2019, since Monday), for une ' +
          'durée (for three years, for two hours).',
      ],
    },
    {
      kind: 'text',
      title: 'Présent simple ou présent en -ing',
      body: [
        'Là encore le français a une seule forme. L’anglais oppose ce qui est ' +
          'habituel — I drink coffee every morning — à ce qui se passe en ce ' +
          'moment : Look, it is raining.',
        'Une exception à connaître : les verbes d’état ne se mettent pas en -ing. ' +
          'On dit I know, I understand, I want, I like — jamais I am knowing.',
      ],
    },
    {
      kind: 'table',
      title: 'Les verbes irréguliers incontournables',
      intro: 'Le prétérit et le participe passé s’apprennent ensemble, jamais séparément.',
      head: ['Base', 'Prétérit', 'Participe passé', 'Sens'],
      rows: IRREGULAR.map(([base, past, participle, french]) => [base, past, participle, french]),
    },
    {
      kind: 'note',
      body:
        'Le contrôle en une question : « la période dont je parle est-elle ' +
        'terminée ? » Oui → prétérit. Non, ou ça compte encore maintenant → ' +
        'present perfect.',
    },
  ],
};

/**
 * Version arabe. Le raccourci de la version française — « traduis en passé
 * composé ou imparfait » — n'existe pas ici : l'arabe n'a pas ces deux formes.
 * Le critère de la période fermée doit donc être enseigné pour lui-même, et
 * c'est une bonne nouvelle : c'est le critère qui marche vraiment.
 */
export const lessonAr = {
  intro:
    'العربية تملك ماضياً واحداً؛ والإنجليزية تفرض الاختيار بين صيغتين. ' +
    'والمعيار ليس ما يُشاع: ليس قِدَم الحدث، بل هل المدّة الزمنية التي ' +
    'تتحدّث عنها مغلقة أم لا.',
  blocks: [
    {
      kind: 'text',
      title: 'القاعدة التي تعمل فعلاً',
      body: [
        'يُقال كثيراً إن الـ present perfect للماضي «القريب». هذا خطأ، وهو ' +
          'يُنتج أخطاء: I have seen him ten years ago غير صحيحة، بينما ' +
          'I have never seen him سليمة تماماً.',
        'المعيار الحقيقي: هل المدّة التي تتحدّث عنها مغلقة؟ إن كانت كذلك ' +
          '(أمس، الأسبوع الماضي، سنة 2019) فهو الـ preterit. وإن كانت ما تزال ' +
          'مفتوحة، أو كان الأمر يهمّ الآن، فهو الـ present perfect.',
      ],
    },
    {
      kind: 'rules',
      title: 'المؤشّرات التي تحسم',
      intro: 'رصدها يكفي للحسم في معظم الجمل.',
      rows: [
        { when: 'yesterday, last week, ago, in 2019', then: 'preterit', ex: 'I saw him yesterday.', gloss: 'رأيته أمس.' },
        { when: 'since, for', then: 'present perfect', ex: 'I have lived here for three years.', gloss: 'أسكن هنا منذ ثلاث سنوات.' },
        { when: 'already, yet, just', then: 'present perfect', ex: 'I have already eaten.', gloss: 'أكلت سلفاً.' },
        { when: 'ever, never', then: 'present perfect', ex: 'Have you ever been to Spain?', gloss: 'هل سبق أن ذهبت إلى إسبانيا؟' },
      ],
      note:
        'ago وsince متعاكستان: ago تعدّ إلى الوراء انطلاقاً من الآن فتغلق ' +
        'المدّة؛ وsince تفتحها وتتركها جارية.',
    },
    {
      kind: 'table',
      title: 'الفكرة نفسها، وجملتان مختلفتان',
      intro: 'العربية لا تفرّق؛ والإنجليزية تلزمك بالاختيار.',
      head: ['بالعربية', 'بالإنجليزية', 'لماذا'],
      rows: [
        ['رأيته أمس', 'I saw him yesterday', 'yesterday تغلق المدّة'],
        ['سبق أن رأيته', 'I have already seen him', 'حصيلة في اللحظة الحاضرة'],
        ['أسكن هنا منذ ثلاث سنوات', 'I have lived here for 3 years', 'الأمر مستمرّ'],
        ['سكنت هنا ثلاث سنوات', 'I lived here for 3 years', 'انتهى'],
        ['هل سبق أن ذهبت إلى إسبانيا؟', 'Have you ever been to Spain?', 'تجربة حياة'],
        ['أكلت للتوّ', 'I have just eaten', 'صلة مباشرة بالآن'],
      ],
    },
    {
      kind: 'text',
      title: 'انتبه إلى «منذ»',
      body: [
        'بالعربية نقول «أسكن هنا منذ ثلاث سنوات» بصيغة الحاضر. والإنجليزية لا ' +
          'تفعل: تستعمل الـ present perfect، أي I have lived here for three ' +
          'years. وقول I live here since three years من أكثر الأخطاء شيوعاً.',
        'since تُدخل نقطة بداية (since 2019، since Monday)، وfor تُدخل مدّة ' +
          '(for three years، for two hours).',
      ],
    },
    {
      kind: 'text',
      title: 'الحاضر البسيط أم الحاضر بـ ing-',
      body: [
        'هنا أيضاً تملك العربية صيغة واحدة. والإنجليزية تقابل بين ما هو معتاد ' +
          '— I drink coffee every morning — وما يجري الآن: Look, it is raining.',
        'استثناء يجب حفظه: أفعال الحال لا توضع في ing-. نقول I know وI ' +
          'understand وI want وI like — ولا نقول أبداً I am knowing.',
      ],
    },
    {
      kind: 'table',
      title: 'الأفعال الشاذّة التي لا مفرّ منها',
      intro: 'الـ preterit واسم المفعول يُحفظان معاً، لا منفصلين أبداً.',
      // Trois colonnes seulement : les sens sont en français dans IRREGULAR, et
      // une colonne vide vaut mieux qu'une colonne dans la mauvaise langue.
      head: ['الأصل', 'Preterit', 'اسم المفعول'],
      rows: IRREGULAR.map(([base, past, participle]) => [base, past, participle]),
    },
    {
      kind: 'note',
      body:
        'التحقّق في سؤال واحد: «هل انتهت المدّة التي أتحدّث عنها؟» نعم ← ' +
        'preterit. لا، أو ما زالت تهمّ الآن ← present perfect.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['I ', ' him yesterday.', 'saw', 'have seen', 'Je l’ai vu hier.',
    'yesterday ferme la période : prétérit.'],
  ['I ', ' here for three years.', 'have lived', 'live', 'J’habite ici depuis trois ans.',
    'for + durée qui continue : present perfect, jamais le présent.'],
  ['She ', ' to Spain three times.', 'has been', 'was', 'Elle est allée en Espagne trois fois.',
    'Un bilan de vie, période ouverte : present perfect.'],
  ['We ', ' to London in 2019.', 'went', 'have gone', 'Nous sommes allés à Londres en 2019.',
    'Une date close : prétérit.'],
  ['I ', ' finished my work.', 'have already', 'already', 'J’ai déjà fini mon travail.',
    'already appelle le present perfect.'],
  ['He ', ' the film last night.', 'watched', 'has watched', 'Il a regardé le film hier soir.',
    'last night ferme la période : prétérit.'],
  ['', ' you ever been to Italy?', 'Have', 'Did', 'Es-tu déjà allé en Italie ?',
    'ever interroge une expérience de vie : present perfect.'],
  ['They ', ' married two years ago.', 'got', 'have got', 'Ils se sont mariés il y a deux ans.',
    'ago impose le prétérit.'],
  ['Look! It ', ' .', 'is raining', 'rains', 'Regarde ! Il pleut.',
    'En ce moment précis : présent continu.'],
  ['I ', ' coffee every morning.', 'drink', 'am drinking', 'Je bois du café tous les matins.',
    'Une habitude : présent simple.'],
  ['I ', ' what you mean.', 'understand', 'am understanding', 'Je comprends ce que tu veux dire.',
    'understand est un verbe d’état : jamais en -ing.'],
  ['She ', ' in Paris this month.', 'is staying', 'stays', 'Elle est à Paris ce mois-ci.',
    'Une situation temporaire : présent continu.'],
];

const SENTENCES = [
  [['I', 'saw', 'him', 'yesterday'], 'Je l’ai vu hier.', 'yesterday ferme la période : prétérit.'],
  [['I', 'have', 'lived', 'here', 'for', 'three', 'years'], 'J’habite ici depuis trois ans.',
    'for + durée en cours : present perfect.'],
  [['Have', 'you', 'ever', 'been', 'to', 'Spain?'], 'Es-tu déjà allé en Espagne ?',
    'ever : expérience de vie, present perfect.'],
  [['I', 'have', 'just', 'eaten'], 'Je viens de manger.', 'just appelle le present perfect.'],
  [['It', 'is', 'raining', 'now'], 'Il pleut en ce moment.', 'Action en cours : présent continu.'],
  [['She', 'works', 'in', 'a', 'bank'], 'Elle travaille dans une banque.',
    'Situation permanente : présent simple, avec le -s de la 3ᵉ personne.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...markerSorting(),
    ...presentSorting(),
    ...gapQuestions(),
    ...irregularQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

function markerSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `en-tense-sort-${round}`,
    kicker: 'Ce marqueur appelle quel temps ?',
    categories: [
      { id: 'past', label: 'Prétérit', hint: 'période fermée — « I saw »' },
      { id: 'perfect', label: 'Present perfect', hint: 'période ouverte — « I have seen »' },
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
      'Le critère n’est pas l’ancienneté mais la fermeture de la période. ' +
      'ago ferme, since ouvre.',
    reviewLabel: 'prétérit ou present perfect',
  }));
}

function presentSorting() {
  return [0, 1].map((round) => ({
    type: 'sort',
    id: `en-present-sort-${round}`,
    kicker: 'Présent simple ou présent en -ing ?',
    categories: [
      { id: 'simple', label: 'Présent simple', hint: 'habitude, vérité générale' },
      { id: 'continuous', label: 'Présent en -ing', hint: 'en ce moment, temporaire' },
    ],
    items: sampleBalanced(PRESENT_USES, 6, ([, , form]) => form).map(
      ([sentence, translation, form, why]) => ({
        id: `pres-${sentence}`,
        text: sentence,
        lang: LANG,
        gloss: translation,
        cat: form,
        why,
      })
    ),
    explain: 'Habituel d’un côté, en cours de l’autre. Les verbes d’état restent au simple.',
    reviewLabel: 'présent simple ou continu',
  }));
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `en-tense-gap-${index}`,
    kicker: 'Quel temps ?',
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

/** Preterite and past participle, drilled separately — they differ. */
function irregularQuestions() {
  return IRREGULAR.flatMap(([base, past, participle, french]) => {
    const questions = [
      {
        type: 'qcm',
        id: `en-irr-past-${base}`,
        kicker: `${base} (${french}) — au prétérit`,
        prompt: { text: `Yesterday I …`, lang: LANG },
        options: shuffle([
          { text: past, lang: LANG, correct: true },
          ...sample(
            IRREGULAR.filter(([other]) => other !== base),
            2
          ).map(([otherBase, otherPast]) => ({
            text: otherPast,
            lang: LANG,
            why: t('explain.preteritOf', { form: otherPast, verb: otherBase }),
          })),
        ]),
        explain: t('explain.threeForms', { base, past, participle }),
        reviewLabel: `${base} → ${past}`,
        reviewLang: LANG,
      },
    ];

    // Only worth asking where the two forms differ; "made / made" teaches
    // nothing as a distinction.
    if (participle !== past) {
      questions.push({
        type: 'qcm',
        id: `en-irr-part-${base}`,
        kicker: `${base} (${french}) — participe passé`,
        prompt: { text: `I have …`, lang: LANG },
        options: shuffle([
          { text: participle, lang: LANG, correct: true },
          {
            text: past,
            lang: LANG,
            why: t('explain.needParticiple', { past, participle }),
          },
        ]),
        explain: t('explain.haveNot', { participle, past }),
        reviewLabel: `have ${participle}`,
        reviewLang: LANG,
      });
    }

    return questions;
  });
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `en-tense-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return IRREGULAR.map(([base, past, participle, french]) => ({
    type: 'flashcard',
    id: `en-tense-card-${base}`,
    front: { text: `${base} — ${french}`, lang: LANG },
    hint: 'Prétérit et participe passé',
    back: { text: `${past} · ${participle}`, lang: LANG },
    audio: { text: `${base}, ${past}, ${participle}`, lang: LANG },
    reviewLabel: `${base} / ${past} / ${participle}`,
    reviewLang: LANG,
  }));
}
