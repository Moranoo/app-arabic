/**
 * Spanish level 4 — future, conditional and subjunctive.
 *
 * Another place where French is an advantage rarely pointed out: French has a
 * subjunctive too, and the triggers largely overlap (vouloir que, il faut que,
 * pour que, bien que). The lesson leads with that overlap, then isolates the
 * three places where Spanish goes further than French — cuando about the
 * future, the negated verbs of opinion, and the fact that the trigger is the
 * conjunction, not the emotion.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t } from '../../i18n.js';

const LANG = 'es';

const PRONOUNS = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas'];

/* ------------------------------------------------------------ conjugation */

/** Future and conditional are built on the whole infinitive. */
const FUTURE_ENDINGS = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const CONDITIONAL_ENDINGS = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];

/** [infinitive, irregular stem, french] — the stem serves both tenses. */
const STEMS = [
  ['hablar', 'hablar', 'parler'],
  ['comer', 'comer', 'manger'],
  ['vivir', 'vivir', 'vivre'],
  ['tener', 'tendr', 'avoir'],
  ['poner', 'pondr', 'mettre'],
  ['salir', 'saldr', 'sortir'],
  ['venir', 'vendr', 'venir'],
  ['poder', 'podr', 'pouvoir'],
  ['saber', 'sabr', 'savoir'],
  ['hacer', 'har', 'faire'],
  ['decir', 'dir', 'dire'],
  ['querer', 'querr', 'vouloir'],
  ['haber', 'habr', 'avoir (auxiliaire)'],
];

/** Present subjunctive: the vowel flips. [infinitive, forms, french] */
const SUBJUNCTIVE = [
  ['hablar', ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'], 'parler'],
  ['comer', ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'], 'manger'],
  ['vivir', ['viva', 'vivas', 'viva', 'vivamos', 'viváis', 'vivan'], 'vivre'],
  ['ser', ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'], 'être'],
  ['estar', ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'], 'être (situation)'],
  ['tener', ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'], 'avoir'],
  ['hacer', ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'], 'faire'],
  ['ir', ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'], 'aller'],
  ['saber', ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'], 'savoir'],
  ['poder', ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'], 'pouvoir'],
];

/** [trigger, translation, mood, why] */
const TRIGGERS = [
  ['quiero que', 'je veux que', 'subj', 'Une volonté sur quelqu’un d’autre : subjonctif, comme en français.'],
  ['espero que', 'j’espère que', 'subj', 'Contrairement au français, esperar que appelle le subjonctif.'],
  ['es necesario que', 'il faut que', 'subj', 'Nécessité : subjonctif, comme en français.'],
  ['para que', 'pour que', 'subj', 'But : subjonctif, comme en français.'],
  ['antes de que', 'avant que', 'subj', 'Antériorité : subjonctif, comme en français.'],
  ['ojalá', 'pourvu que, si seulement', 'subj', 'Souhait pur : toujours le subjonctif.'],
  ['no creo que', 'je ne crois pas que', 'subj', 'Nié, le verbe d’opinion bascule au subjonctif.'],
  ['dudo que', 'je doute que', 'subj', 'Le doute appelle le subjonctif.'],
  ['me alegro de que', 'je suis content que', 'subj', 'Une émotion sur le fait d’autrui : subjonctif.'],
  ['cuando (à venir)', 'quand (dans le futur)', 'subj', 'Piège majeur : un « quand » qui parle du futur prend le subjonctif.'],
  ['aunque (hypothèse)', 'même si', 'subj', 'Si le fait n’est pas acquis : subjonctif.'],

  ['creo que', 'je crois que', 'ind', 'Affirmé, le verbe d’opinion reste à l’indicatif.'],
  ['sé que', 'je sais que', 'ind', 'Une certitude : indicatif.'],
  ['es verdad que', 'il est vrai que', 'ind', 'Une certitude : indicatif.'],
  ['porque', 'parce que', 'ind', 'Une cause réelle : indicatif.'],
  ['cuando (habitude)', 'quand (d’habitude)', 'ind', 'Un « quand » qui décrit une habitude reste à l’indicatif.'],
  ['aunque (fait acquis)', 'bien que, alors que', 'ind', 'Si le fait est constaté : indicatif.'],
  ['está claro que', 'il est clair que', 'ind', 'Une évidence : indicatif.'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Le subjonctif effraie, à tort. Le français en a un, et déclenché par les ' +
    'mêmes tournures : « je veux que tu viennes », « pour que tu comprennes ». ' +
    'L’essentiel de votre intuition est déjà bonne — il reste trois écarts à ' +
    'apprendre, et ils sont précis.',
  blocks: [
    {
      kind: 'rules',
      title: 'Le futur : l’infinitif entier, plus une terminaison',
      intro:
        'Pas de radical à trouver : on colle la terminaison sur l’infinitif ' +
        'complet. C’est le temps le plus simple de la langue.',
      rows: [
        { when: 'hablar + é', then: 'yo hablaré', ex: 'Mañana hablaré con Ana.', gloss: 'Demain je parlerai avec Ana.' },
        { when: 'comer + ás', then: 'tú comerás', ex: '¿Comerás con nosotros?', gloss: 'Tu mangeras avec nous ?' },
        { when: 'vivir + án', then: 'ellos vivirán', ex: 'Vivirán en Madrid.', gloss: 'Ils habiteront à Madrid.' },
      ],
      note:
        'Douze verbes ont un radical raccourci — tendré, pondré, saldré, vendré, ' +
        'podré, sabré, haré, diré, querré, habré. Les terminaisons, elles, ne ' +
        'changent jamais.',
    },
    {
      kind: 'text',
      title: 'Le conditionnel : le même radical, d’autres terminaisons',
      body: [
        'Si vous savez le futur, vous savez le conditionnel : même radical, et ' +
          'les terminaisons de l’imparfait des verbes en -er. hablaría, comería, ' +
          'tendría, haría.',
        'Il sert exactement comme en français : la politesse (querría un café), ' +
          'l’hypothèse (yo iría), le conseil (deberías descansar).',
      ],
    },
    {
      kind: 'table',
      title: 'Les radicaux irréguliers, valables pour les deux temps',
      head: ['Infinitif', 'Radical', 'Futur', 'Conditionnel'],
      rows: STEMS.filter(([infinitive, stem]) => infinitive !== stem).map(([infinitive, stem]) => [
        infinitive,
        `${stem}-`,
        `${stem}é`,
        `${stem}ía`,
      ]),
    },
    {
      kind: 'text',
      title: 'Le subjonctif : la voyelle bascule',
      body: [
        'La formation est mécanique. On part de la première personne du présent, ' +
          'on retire le -o, et on met la voyelle opposée : les verbes en -ar ' +
          'prennent e, ceux en -er et -ir prennent a.',
        'hablo → hable. como → coma. vivo → viva. Et comme on part du présent, ' +
          'les irrégularités du présent sont automatiquement reprises : tengo → ' +
          'tenga, hago → haga, digo → diga.',
      ],
    },
    {
      kind: 'table',
      title: 'Les subjonctifs qu’il faut savoir sans réfléchir',
      head: ['Verbe', 'yo', 'tú', 'él', 'nosotros', 'ellos'],
      rows: SUBJUNCTIVE.slice(3).map(([infinitive, forms]) => [
        infinitive,
        forms[0],
        forms[1],
        forms[2],
        forms[3],
        forms[5],
      ]),
    },
    {
      kind: 'text',
      title: 'Les trois écarts avec le français',
      body: [
        'Premier écart, et le plus fréquent : cuando qui parle de l’avenir ' +
          'appelle le subjonctif. « Quand j’arriverai, je t’appellerai » se dit ' +
          'cuando llegue, te llamaré — jamais cuando llegaré. Le français met ' +
          'un futur là où l’espagnol met un subjonctif.',
        'Deuxième écart : les verbes d’opinion basculent quand ils sont niés. ' +
          'Creo que viene (indicatif), mais no creo que venga (subjonctif). Le ' +
          'français ne bouge pas ; l’espagnol, si.',
        'Troisième écart : esperar que appelle le subjonctif, alors que le ' +
          'français « j’espère que » prend l’indicatif. Espero que vengas.',
      ],
    },
    {
      kind: 'rules',
      title: 'Ce qui déclenche le subjonctif',
      intro: 'Le déclencheur est la tournure, pas le sentiment. Repérez-la, et le mode suit.',
      rows: [
        { when: 'quiero que…', then: 'volonté sur autrui', ex: 'Quiero que vengas.', gloss: 'Je veux que tu viennes.' },
        { when: 'espero que…', then: 'subjonctif, contrairement au français', ex: 'Espero que vengas.', gloss: 'J’espère que tu viendras.' },
        { when: 'es necesario que…', then: 'nécessité', ex: 'Es necesario que estudies.', gloss: 'Il faut que tu étudies.' },
        { when: 'para que…', then: 'but', ex: 'Te lo digo para que lo sepas.', gloss: 'Je te le dis pour que tu le saches.' },
        { when: 'cuando + à venir', then: 'subjonctif, jamais le futur', ex: 'Cuando llegue, te llamo.', gloss: 'Quand j’arriverai, je t’appelle.' },
        { when: 'no creo que…', then: 'opinion niée', ex: 'No creo que venga.', gloss: 'Je ne crois pas qu’il vienne.' },
        { when: 'ojalá…', then: 'souhait', ex: 'Ojalá haga sol.', gloss: 'Pourvu qu’il fasse soleil.' },
      ],
      note:
        'À l’inverse, creo que, sé que, es verdad que, porque, está claro que ' +
        'restent à l’indicatif : ce sont des faits posés, pas des souhaits.',
    },
    {
      kind: 'note',
      body:
        'Le contrôle qui marche : si la phrase pose un fait, indicatif. Si elle ' +
        'le souhaite, le redoute, le nie ou l’attend encore, subjonctif.',
    },
  ],
};

/**
 * Version arabe. La version française rassure en disant « le français a aussi
 * un subjonctif ». L'arabe en a un lui aussi — المنصوب, déclenché par أنْ, لِـ,
 * حتى — donc le même argument tient, mais il faut le nommer autrement.
 */
export const lessonAr = {
  intro:
    'السوبخونتيفو يخيف، ودون سبب. العربية تملك المنصوب، وتُدخله أدوات معيّنة: ' +
    'أنْ، لـِ، حتى، كي. الآلية مألوفة لديك — يبقى أن تتعلّم أدوات الإسبانية ' +
    'وصيغها.',
  blocks: [
    {
      kind: 'rules',
      title: 'المستقبل: المصدر كاملاً، ونهاية',
      intro:
        'لا جذر تبحث عنه: تُلصق النهاية بالمصدر كاملاً. وهو أبسط زمن في اللغة.',
      rows: [
        { when: 'hablar + é', then: 'yo hablaré', ex: 'Mañana hablaré con Ana.', gloss: 'غداً سأتكلّم مع آنا.' },
        { when: 'comer + ás', then: 'tú comerás', ex: '¿Comerás con nosotros?', gloss: 'هل ستأكل معنا؟' },
        { when: 'vivir + án', then: 'ellos vivirán', ex: 'Vivirán en Madrid.', gloss: 'سيسكنون في مدريد.' },
      ],
      note:
        'اثنا عشر فعلاً لها جذر مختصر — tendré، pondré، saldré، vendré، podré، ' +
        'sabré، haré، diré، querré، habré. أما النهايات فلا تتغيّر أبداً.',
    },
    {
      kind: 'text',
      title: 'الشرط: الجذر نفسه، ونهايات أخرى',
      body: [
        'إن كنت تعرف المستقبل فأنت تعرف الشرط: الجذر نفسه، ونهايات الـ ' +
          'imperfecto للأفعال في er-. hablaría، comería، tendría، haría.',
        'ويؤدّي الوظائف المعروفة: التأدّب (querría un café)، والافتراض ' +
          '(yo iría)، والنصح (deberías descansar).',
      ],
    },
    {
      kind: 'table',
      title: 'الجذور الشاذّة، صالحة للزمنين',
      head: ['المصدر', 'الجذر', 'المستقبل', 'الشرط'],
      rows: STEMS.filter(([infinitive, stem]) => infinitive !== stem).map(([infinitive, stem]) => [
        infinitive,
        `${stem}-`,
        `${stem}é`,
        `${stem}ía`,
      ]),
    },
    {
      kind: 'text',
      title: 'السوبخونتيفو: الحركة تنقلب',
      body: [
        'التكوين آليّ. تنطلق من المتكلّم المفرد في الحاضر، تحذف الـ o، وتضع ' +
          'الحركة المعاكسة: أفعال ar- تأخذ e، وأفعال er- وir- تأخذ a.',
        'hablo ← hable. como ← coma. vivo ← viva. ولأنك تنطلق من الحاضر، تُنقل ' +
          'شواذّه تلقائياً: tengo ← tenga، hago ← haga، digo ← diga.',
      ],
    },
    {
      kind: 'table',
      title: 'السوبخونتيفو الذي يجب معرفته دون تفكير',
      head: ['الفعل', 'yo', 'tú', 'él', 'nosotros', 'ellos'],
      rows: SUBJUNCTIVE.slice(3).map(([infinitive, forms]) => [
        infinitive,
        forms[0],
        forms[1],
        forms[2],
        forms[3],
        forms[5],
      ]),
    },
    {
      kind: 'text',
      title: 'ثلاثة مواضع تحتاج انتباهاً خاصاً',
      body: [
        'الأول، وهو الأكثر تواتراً: cuando حين تتحدّث عن المستقبل تستدعي ' +
          'السوبخونتيفو. «حين أصل، سأتّصل بك» تُقال cuando llegue, te llamaré — ' +
          'ولا تُقال cuando llegaré أبداً.',
        'الثاني: أفعال الرأي تنقلب حين تُنفى. Creo que viene بصيغة الخبر، لكن ' +
          'no creo que venga بالسوبخونتيفو.',
        'الثالث: esperar que تستدعي السوبخونتيفو دائماً. Espero que vengas.',
      ],
    },
    {
      kind: 'rules',
      title: 'ما يستدعي السوبخونتيفو',
      intro: 'المُستدعي هو التركيب، لا الشعور. ارصده، والصيغة تتبع.',
      rows: [
        { when: 'quiero que…', then: 'إرادة على غيرك', ex: 'Quiero que vengas.', gloss: 'أريد أن تأتي.' },
        { when: 'espero que…', then: 'سوبخونتيفو دائماً', ex: 'Espero que vengas.', gloss: 'آمل أن تأتي.' },
        { when: 'es necesario que…', then: 'ضرورة', ex: 'Es necesario que estudies.', gloss: 'يلزم أن تدرس.' },
        { when: 'para que…', then: 'غاية', ex: 'Te lo digo para que lo sepas.', gloss: 'أقول لك لتعرف.' },
        { when: 'cuando + المستقبل', then: 'سوبخونتيفو، لا مستقبل', ex: 'Cuando llegue, te llamo.', gloss: 'حين أصل، أتّصل بك.' },
        { when: 'no creo que…', then: 'رأي منفيّ', ex: 'No creo que venga.', gloss: 'لا أظنّه سيأتي.' },
        { when: 'ojalá…', then: 'تمنٍّ', ex: 'Ojalá haga sol.', gloss: 'ليت الشمس تُشرق.' },
      ],
      note:
        'وبالمقابل: creo que، sé que، es verdad que، porque، está claro que ' +
        'تبقى بصيغة الخبر — فهي وقائع مقرّرة، لا أمنيات.',
    },
    {
      kind: 'note',
      body:
        'وسيلة تحقّق تعمل: إن كانت الجملة تقرّر واقعة، فصيغة الخبر. وإن كانت ' +
        'تتمنّاها أو تخشاها أو تنفيها أو تنتظرها بعد، فالسوبخونتيفو.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['Quiero que ', ' conmigo.', 'vengas', 'vienes', 'Je veux que tu viennes avec moi.',
    'quiero que impose le subjonctif.'],
  ['Cuando ', ', te llamo.', 'llegue', 'llegaré', 'Quand j’arriverai, je t’appelle.',
    'cuando qui parle du futur prend le subjonctif, jamais le futur.'],
  ['No creo que ', ' hoy.', 'venga', 'viene', 'Je ne crois pas qu’il vienne aujourd’hui.',
    'Nié, creer que bascule au subjonctif.'],
  ['Creo que ', ' hoy.', 'viene', 'venga', 'Je crois qu’il vient aujourd’hui.',
    'Affirmé, creer que reste à l’indicatif.'],
  ['Espero que ', ' bien.', 'estés', 'estás', 'J’espère que tu vas bien.',
    'esperar que appelle le subjonctif, contrairement au français.'],
  ['Es necesario que ', ' más.', 'estudies', 'estudias', 'Il faut que tu étudies davantage.',
    'La nécessité appelle le subjonctif.'],
  ['Te lo digo para que lo ', '.', 'sepas', 'sabes', 'Je te le dis pour que tu le saches.',
    'para que : but, donc subjonctif.'],
  ['Mañana ', ' con Ana.', 'hablaré', 'hablaría', 'Demain je parlerai avec Ana.',
    'mañana : un fait à venir, donc futur.'],
  ['Yo ', ' un café, por favor.', 'querría', 'quiero', 'Je voudrais un café, s’il vous plaît.',
    'Le conditionnel adoucit la demande, exactement comme en français.'],
  ['Sé que ', ' razón.', 'tienes', 'tengas', 'Je sais que tu as raison.',
    'saber que pose un fait : indicatif.'],
  ['Ojalá ', ' sol mañana.', 'haga', 'hace', 'Pourvu qu’il fasse soleil demain.',
    'ojalá est un souhait pur : toujours le subjonctif.'],
  ['Si tuviera dinero, ', ' a España.', 'iría', 'iré', 'Si j’avais de l’argent, j’irais en Espagne.',
    'Une hypothèse irréelle appelle le conditionnel.'],
];

const SENTENCES = [
  [['Quiero', 'que', 'vengas', 'conmigo'], 'Je veux que tu viennes avec moi.',
    'quiero que + subjonctif.'],
  [['Cuando', 'llegue', 'te', 'llamaré'], 'Quand j’arriverai, je t’appellerai.',
    'cuando au futur → subjonctif, puis futur.'],
  [['No', 'creo', 'que', 'venga'], 'Je ne crois pas qu’il vienne.',
    'L’opinion niée bascule au subjonctif.'],
  [['Mañana', 'hablaré', 'con', 'Ana'], 'Demain je parlerai avec Ana.',
    'Futur simple : infinitif + terminaison.'],
  [['Querría', 'un', 'café', 'por', 'favor'], 'Je voudrais un café, s’il vous plaît.',
    'Le conditionnel de politesse.'],
  [['Espero', 'que', 'estés', 'bien'], 'J’espère que tu vas bien.',
    'esperar que → subjonctif.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...moodSorting(),
    ...gapQuestions(),
    ...futureQuestions(),
    ...conditionalQuestions(),
    ...subjunctiveQuestions(),
    ...sentenceQuestions(),
    ...cardQuestions(),
  ]);
}

/** Indicative or subjunctive — the decision the whole level is about. */
function moodSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `subj-sort-${round}`,
    kicker: 'Cette tournure appelle quel mode ?',
    categories: [
      { id: 'subj', label: 'Subjonctif', hint: 'souhait, doute, but, pas encore acquis' },
      { id: 'ind', label: 'Indicatif', hint: 'un fait posé' },
    ],
    items: sampleBalanced(TRIGGERS, 8, ([, , mood]) => mood).map(
      ([trigger, translation, mood, why]) => ({
        id: `trigger-${trigger}`,
        text: trigger,
        lang: LANG,
        gloss: translation,
        cat: mood,
        why,
      })
    ),
    explain:
      'Le déclencheur est la tournure, pas l’émotion. La repérer suffit à choisir.',
    reviewLabel: 'indicatif ou subjonctif',
  }));
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, wrong, translation, why], index) => ({
    type: 'gap',
    id: `subj-gap-${index}`,
    kicker: 'Quelle forme ?',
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

function futureQuestions() {
  return STEMS.flatMap(([infinitive, stem, french]) =>
    [0, 2, 5].map((person) => {
      const right = stem + FUTURE_ENDINGS[person];
      return {
        type: 'qcm',
        id: `fut-${infinitive}-${person}`,
        kicker: `${infinitive} (${french}) — ${PRONOUNS[person]}, au futur`,
        prompt: { text: `${PRONOUNS[person]} …`, lang: LANG },
        options: shuffle([
          { text: right, lang: LANG, correct: true },
          {
            text: stem + CONDITIONAL_ENDINGS[person],
            lang: LANG,
            why: 'C’est le conditionnel : « je ferais », pas « je ferai ».',
          },
          ...(infinitive === stem
            ? []
            : [
                {
                  text: infinitive + FUTURE_ENDINGS[person],
                  lang: LANG,
                  why: t('explain.shortStem', { verb: infinitive, stem }),
                },
              ]),
        ]),
        explain: t('explain.conjugated', { pronoun: PRONOUNS[person], form: right }),
        reviewLabel: right,
        reviewLang: LANG,
      };
    })
  );
}

function conditionalQuestions() {
  return STEMS.flatMap(([infinitive, stem, french]) =>
    [0, 2].map((person) => {
      const right = stem + CONDITIONAL_ENDINGS[person];
      return {
        type: 'qcm',
        id: `cond-${infinitive}-${person}`,
        kicker: `${infinitive} (${french}) — ${PRONOUNS[person]}, au conditionnel`,
        prompt: { text: `${PRONOUNS[person]} …`, lang: LANG },
        options: shuffle([
          { text: right, lang: LANG, correct: true },
          {
            text: stem + FUTURE_ENDINGS[person],
            lang: LANG,
            why: 'C’est le futur : « je ferai », pas « je ferais ».',
          },
        ]),
        explain: t('explain.sameStem', { pronoun: PRONOUNS[person], form: right }),
        reviewLabel: right,
        reviewLang: LANG,
      };
    })
  );
}

function subjunctiveQuestions() {
  return SUBJUNCTIVE.flatMap(([infinitive, forms, french]) =>
    [0, 1, 2, 5].map((person) => {
      // The paradigm has genuine duplicates — "hable" is both yo and él — so
      // the candidate forms must be deduplicated before sampling, otherwise
      // the same distractor can be offered twice.
      const distractors = [...new Set(forms.filter((form) => form !== forms[person]))];

      return {
        type: 'qcm',
        id: `subj-conj-${infinitive}-${person}`,
        kicker: `Quiero que ${PRONOUNS[person]}… — subjonctif de ${infinitive} (${french})`,
        prompt: { text: `Quiero que ${PRONOUNS[person]} …`, lang: LANG },
        options: shuffle([
          { text: forms[person], lang: LANG, correct: true },
          ...sample(distractors, 2).map((form) => ({
            text: form,
            lang: LANG,
            why: t('explain.formOf', { a: form, b: personsOf(forms, form) }),
          })),
        ]),
        explain: t('explain.thatPronoun', { pronoun: PRONOUNS[person], form: forms[person] }),
        reviewLabel: forms[person],
        reviewLang: LANG,
      };
    })
  );
}

/** Every pronoun that shares a given form — several do. */
function personsOf(forms, form) {
  return forms
    .map((candidate, i) => (candidate === form ? PRONOUNS[i] : null))
    .filter(Boolean)
    .join(' / ');
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `subj-build-${answer.join('-')}`,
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
    ...STEMS.filter(([infinitive, stem]) => infinitive !== stem).map(
      ([infinitive, stem, french]) => ({
        type: 'flashcard',
        id: `subj-card-stem-${infinitive}`,
        front: { text: `${infinitive} — ${french}`, lang: LANG },
        hint: 'Radical du futur et du conditionnel',
        back: { text: `${stem}é / ${stem}ía`, lang: LANG },
        audio: { text: `${stem}é`, lang: LANG },
        reviewLabel: `${stem}é`,
        reviewLang: LANG,
      })
    ),
    ...SUBJUNCTIVE.map(([infinitive, forms, french]) => ({
      type: 'flashcard',
      id: `subj-card-${infinitive}`,
      front: { text: `${infinitive} — ${french}`, lang: LANG },
      hint: 'Subjonctif présent, « yo »',
      back: { text: forms[0], lang: LANG },
      audio: { text: `que yo ${forms[0]}`, lang: LANG },
      reviewLabel: forms[0],
      reviewLang: LANG,
    })),
  ];
}
