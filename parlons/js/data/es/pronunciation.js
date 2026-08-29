/**
 * Spanish level 1 — pronunciation and word stress.
 *
 * Content is chosen against the francophone's actual failure modes: nasal
 * vowels, silent h, the "ll"/"j"/"g" letters, and above all the stress
 * position, since French stresses the end of a word and Spanish usually does
 * not. Every wrong option carries its own `why` — the exercise engines never
 * invent explanations, they only display the ones written here.
 */

import { shuffle, sample } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/* ------------------------------------------------------------------ lesson */

export const lesson = {
  intro:
    "Bonne nouvelle : l'espagnol se lit comme il s'écrit. Une lettre, un son, " +
    'toujours le même. Une fois quinze règles apprises, vous pouvez lire à voix ' +
    "haute n'importe quel mot, même inconnu. Le vrai travail est ailleurs : sur " +
    "la place de l'accent tonique.",
  blocks: [
    {
      kind: 'text',
      title: 'Cinq voyelles, cinq sons, jamais plus',
      body: [
        'L’espagnol n’a que cinq voyelles, et chacune se prononce toujours de la ' +
          'même façon, quelle que soit sa place dans le mot.',
        'Pour un arabophone, l’effort porte sur deux d’entre elles. L’arabe ' +
          'distingue trois voyelles — a, i, u ; l’espagnol en ajoute deux, le e et ' +
          'le o, qu’il ne faut pas rabattre sur i et u. mesa n’est pas « misa », ' +
          'ojo n’est pas « oujou ».',
        'Un réflexe français à ne pas importer si vous êtes passé par l’école ' +
          'française : il n’y a pas de voyelle nasale en espagnol. Le « on » de ' +
          '« bon » n’existe pas, et les lettres ne se combinent jamais pour former ' +
          'un son nouveau.',
      ],
    },
    {
      kind: 'rules',
      title: 'Ce qui est déjà acquis pour vous',
      intro:
        'Trois sons que les manuels présentent comme difficiles ne le sont pas ' +
        'pour un arabophone : vous les produisez tous les jours. Autant ne pas y ' +
        'passer de temps.',
      rows: [
        {
          when: 'j, et g devant e/i',
          then: 'c’est خ, ni plus ni moins',
          ex: 'trabajo',
          gloss: 'travail',
        },
        { when: 'r initial et rr', then: 'c’est ر, roulé de la même façon', ex: 'perro', gloss: 'chien' },
        { when: 'z, c + e/i (Espagne)', then: 'c’est ث', ex: 'zapato', gloss: 'chaussure' },
      ],
      note:
        'Un francophone met des mois sur la jota et le r roulé. Vous partez avec ' +
        'ces trois-là déjà en poche : concentrez votre effort sur le p, le e et ' +
        'le o, et sur l’accent tonique.',
    },
    {
      kind: 'rules',
      title: 'Le vrai piège : p contre b',
      intro:
        'L’arabe n’a pas de /p/. C’est la difficulté numéro un d’un arabophone en ' +
        'espagnol — et elle change des mots entiers.',
      rows: [
        { when: 'p', then: 'lèvres fermées, souffle sec, sans voix', ex: 'pan', gloss: 'pain' },
        { when: 'b', then: 'même position, mais la gorge vibre', ex: 'ban~co~', gloss: 'banque' },
        { when: 'Le test', then: 'la main sur la gorge : elle vibre sur b, pas sur p', ex: 'peso', gloss: 'poids' },
      ],
      note:
        'peso (poids) et beso (baiser) ne diffèrent que par là. De même pino ' +
        '(pin) et vino (vin) — car en espagnol le v se prononce b.',
    },
    {
      kind: 'rules',
      title: 'Les voyelles',
      rows: [
        { when: 'a', then: 'comme « patte », jamais « pâte »', ex: 'casa', gloss: 'maison' },
        { when: 'e', then: 'toujours « é » — jamais muet, jamais « è »', ex: 'mesa', gloss: 'table' },
        { when: 'i', then: 'comme « lit »', ex: 'libro', gloss: 'livre' },
        { when: 'o', then: 'comme « pot », bouche bien ronde', ex: 'ojo', gloss: 'œil' },
        { when: 'u', then: 'comme « loup » — c’est notre « ou »', ex: 'luna', gloss: 'lune' },
      ],
      note:
        'Donc « un » se dit « ou-n », pas « un » à la française. Et « nunca » se dit ' +
        '« noun-ka ».',
    },
    {
      kind: 'rules',
      title: 'Le reste des consonnes',
      rows: [
        { when: 'h', then: 'ne se prononce jamais, dans aucun mot', ex: '~h~ola', gloss: 'salut' },
        { when: 'ñ', then: 'le « gn » de « agneau »', ex: 'espa*ñ*ol', gloss: 'espagnol' },
        { when: 'll', then: 'le « y » de « yaourt » — jamais un double l', ex: 'calle', gloss: 'rue' },
        { when: 'y', then: 'même son que « ll »', ex: 'playa', gloss: 'plage' },
        { when: 'ch', then: 'le « tch » de « tchèque »', ex: 'coche', gloss: 'voiture' },
        { when: 'j', then: 'le son خ', ex: 'trabajo', gloss: 'travail' },
        { when: 'g + e, i', then: 'exactement le même son que « j » : خ', ex: 'gente', gloss: 'gens' },
        { when: 'g + a, o, u', then: 'un « g » dur, comme « gare »', ex: 'gato', gloss: 'chat' },
        {
          when: 'gue, gui',
          then: 'le « g » reste dur, le u ne se prononce pas',
          ex: 'g~u~itarra',
          gloss: 'guitare',
        },
        {
          when: 'güe, güi',
          then: 'le tréma rallume le u : on l’entend',
          ex: 'bilingüe',
          gloss: 'bilingue',
        },
        { when: 'qu', then: '« k », le u ne se prononce pas', ex: 'q~u~eso', gloss: 'fromage' },
        { when: 'r au début', then: 'ر roulé, appuyé', ex: 'rojo', gloss: 'rouge' },
        {
          when: 'rr',
          then: 'ر roulé plus long — il distingue des mots entiers',
          ex: 'perro',
          gloss: 'chien (≠ pero, « mais »)',
        },
        {
          when: 'v',
          then: 'se prononce comme un « b » — l’espagnol n’a pas de /v/, comme l’arabe',
          ex: 'vino',
          gloss: 'vin',
        },
        {
          when: 'z, c + e/i',
          then: 'ث en Espagne ; un simple « s » en Amérique latine',
          ex: 'zapato',
          gloss: 'chaussure',
        },
        { when: 'c + a, o, u', then: '« k »', ex: 'casa', gloss: 'maison' },
      ],
    },
    {
      kind: 'text',
      title: 'L’accent tonique : le vrai enjeu',
      body: [
        'Bonne nouvelle de nouveau : comme l’arabe, l’espagnol place son accent ' +
          'selon des règles, pas au hasard. Vous avez déjà l’habitude d’une langue ' +
          'où la syllabe forte se calcule — il suffit d’apprendre un autre calcul.',
        'Attention en revanche si vous êtes passé par l’école française : le ' +
          'français appuie la fin du mot (« chocoLAT »), et importer ce réflexe est ' +
          'la première cause d’accent étranger en espagnol, où c’est le plus souvent ' +
          'l’avant-dernière syllabe qui porte.',
        'Trois règles suffisent, et elles ne souffrent aucune exception.',
      ],
    },
    {
      kind: 'rules',
      title: 'Les trois règles',
      rows: [
        {
          when: 'Le mot finit par une voyelle, par -n ou par -s',
          then: 'accent sur l’AVANT-DERNIÈRE syllabe',
          ex: '*ca*sa',
          gloss: 'maison',
        },
        {
          when: 'Le mot finit par toute autre consonne',
          then: 'accent sur la DERNIÈRE syllabe',
          ex: 'ha*blar*',
          gloss: 'parler',
        },
        {
          when: 'Le mot porte un accent écrit',
          then: 'l’accent écrit gagne, toujours',
          ex: 'te*lé*fono',
          gloss: 'téléphone',
        },
      ],
      note:
        'L’accent écrit espagnol ne change pas le son de la voyelle, contrairement au ' +
        'français. Il dit seulement : « c’est ici qu’on appuie ».',
    },
    {
      kind: 'examples',
      title: 'Entendez la différence',
      intro:
        'Mêmes lettres, accent déplacé, sens différent. Écoutez chaque paire deux fois.',
      items: [
        { target: 'hablo', gloss: 'je parle', note: 'HA-blo' },
        { target: 'habló', gloss: 'il a parlé', note: 'ha-BLÓ' },
        { target: 'papa', gloss: 'pomme de terre', note: 'PA-pa' },
        { target: 'papá', gloss: 'papa', note: 'pa-PÁ' },
        { target: 'esta', gloss: 'cette', note: 'ES-ta' },
        { target: 'está', gloss: 'il est', note: 'es-TÁ' },
      ],
    },
    {
      kind: 'table',
      title: 'L’accent qui change le mot',
      intro: 'Sur ces petits mots très fréquents, l’accent écrit n’est pas décoratif.',
      head: ['Sans accent', 'Avec accent'],
      rows: [
        ['el — le', 'él — lui'],
        ['tu — ton', 'tú — toi'],
        ['si — si', 'sí — oui'],
        ['mas — mais (littéraire)', 'más — plus'],
        ['se — se', 'sé — je sais'],
        ['te — te', 'té — thé'],
      ],
    },
    {
      kind: 'note',
      body:
        'Un dernier réflexe à perdre : en espagnol, on ne « mange » pas les fins de mots. ' +
        'Chaque syllabe est prononcée nettement, à vitesse égale. C’est ce qui donne à ' +
        'la langue son rythme régulier.',
    },
  ],
};

/**
 * Version arabe. Écrite pour quelqu'un dont la langue première est l'arabe :
 * les sons partagés (خ, ر, ث) sont nommés directement, et l'effort est placé
 * là où il coûte vraiment — le /p/, puis les voyelles e et o.
 */
export const lessonAr = {
  intro:
    'خبر سارّ أولاً: الإسبانية تُقرأ كما تُكتب. حرف واحد، صوت واحد، دائماً. ' +
    'وبعد خمس عشرة قاعدة، يمكنك قراءة أي كلمة بصوت عالٍ، حتى لو لم ترها من ' +
    'قبل. العمل الحقيقي في مكان آخر: في موضع النبر.',
  blocks: [
    {
      kind: 'text',
      title: 'خمس حركات، خمسة أصوات، لا أكثر',
      body: [
        'للإسبانية خمس حركات فقط، وكل واحدة تُنطق دائماً بالطريقة نفسها، أياً ' +
          'كان موضعها في الكلمة.',
        'بالنسبة إليك، الجهد ينصبّ على اثنتين منها. العربية تميّز ثلاث حركات — ' +
          'a وi وu؛ والإسبانية تضيف اثنتين، الـ e والـ o، ولا يصحّ ردّهما إلى ' +
          'i وu. فـ mesa ليست «misa»، وojo ليست «oujou».',
      ],
    },
    {
      kind: 'rules',
      title: 'ما هو مكتسب لديك سلفاً',
      intro:
        'ثلاثة أصوات تقدّمها الكتب على أنها صعبة، وهي ليست كذلك بالنسبة إليك: ' +
        'أنت تنطقها كل يوم. فلا داعي لإنفاق الوقت عليها.',
      rows: [
        { when: 'j، وg أمام e/i', then: 'هو خ، لا أكثر', ex: 'trabajo', gloss: 'عمل' },
        { when: 'r في أول الكلمة، وrr', then: 'هو ر، بالتكرار نفسه', ex: 'perro', gloss: 'كلب' },
        { when: 'z، وc أمام e/i (في إسبانيا)', then: 'هو ث', ex: 'zapato', gloss: 'حذاء' },
      ],
      note:
        'من يتعلّم انطلاقاً من الفرنسية يقضي شهوراً على الـ jota وعلى الراء ' +
        'المكرّرة. أنت تبدأ وهذه الثلاثة في جيبك: وجّه جهدك إلى الـ p وإلى ' +
        'الـ e والـ o، وإلى النبر.',
    },
    {
      kind: 'rules',
      title: 'الفخّ الحقيقي: p مقابل b',
      intro:
        'العربية لا تملك صوت /p/. وهذه هي الصعوبة الأولى لمن لغته العربية — ' +
        'وهي تغيّر كلمات بأكملها.',
      rows: [
        { when: 'p', then: 'شفتان مطبقتان، نفَس جافّ، بلا صوت', ex: 'pan', gloss: 'خبز' },
        { when: 'b', then: 'الوضع نفسه، لكن الحنجرة تهتزّ', ex: 'ban~co~', gloss: 'بنك' },
        { when: 'الاختبار', then: 'اليد على الحنجرة: تهتزّ مع b، لا مع p', ex: 'peso', gloss: 'وزن' },
      ],
      note:
        'peso (وزن) وbeso (قبلة) لا يفترقان إلا بذلك. وكذلك pino (صنوبر) ' +
        'وvino (نبيذ) — لأن الـ v في الإسبانية تُنطق b.',
    },
    {
      kind: 'rules',
      title: 'الحركات',
      rows: [
        { when: 'a', then: 'فتحة صافية', ex: 'casa', gloss: 'بيت' },
        { when: 'e', then: 'بين الفتحة والكسرة — لا تردّها إلى i', ex: 'mesa', gloss: 'طاولة' },
        { when: 'i', then: 'كسرة', ex: 'libro', gloss: 'كتاب' },
        { when: 'o', then: 'ضمّة مفتوحة، الفم مستدير — لا تردّها إلى u', ex: 'ojo', gloss: 'عين' },
        { when: 'u', then: 'ضمّة، مثل «ou» تماماً', ex: 'luna', gloss: 'قمر' },
      ],
      note: 'إذن «un» تُنطق «oun»، و«nunca» تُنطق «noun-ka».',
    },
    {
      kind: 'rules',
      title: 'بقيّة الحروف الساكنة',
      rows: [
        { when: 'h', then: 'لا تُنطق أبداً، في أي كلمة', ex: '~h~ola', gloss: 'مرحباً' },
        { when: 'ñ', then: 'مثل «ني» مدغمة', ex: 'espa*ñ*ol', gloss: 'إسباني' },
        { when: 'll', then: 'مثل الياء — لا لامَين', ex: 'calle', gloss: 'شارع' },
        { when: 'y', then: 'الصوت نفسه مثل ll', ex: 'playa', gloss: 'شاطئ' },
        { when: 'ch', then: 'مثل «تش»', ex: 'coche', gloss: 'سيارة' },
        { when: 'g أمام a, o, u', then: 'جيم صلبة', ex: 'gato', gloss: 'قطّ' },
        { when: 'gue, gui', then: 'الجيم تبقى صلبة، والـ u لا تُنطق', ex: 'g~u~itarra', gloss: 'قيثارة' },
        { when: 'qu', then: 'ك، والـ u لا تُنطق', ex: 'q~u~eso', gloss: 'جبن' },
        { when: 'v', then: 'تُنطق b — الإسبانية بلا /v/، مثل العربية', ex: 'vino', gloss: 'نبيذ' },
        { when: 'c أمام a, o, u', then: 'ك', ex: 'casa', gloss: 'بيت' },
      ],
    },
    {
      kind: 'text',
      title: 'النبر: الرهان الحقيقي',
      body: [
        'خبر سارّ آخر: الإسبانية، مثل العربية، تضع نبرها بقواعد لا اعتباطاً. ' +
          'أنت معتاد على لغة يُحسب فيها المقطع القويّ — يكفي أن تتعلّم حساباً آخر.',
        'وثلاث قواعد تكفي، ولا تقبل أي استثناء.',
      ],
    },
    {
      kind: 'rules',
      title: 'القواعد الثلاث',
      rows: [
        {
          when: 'تنتهي الكلمة بحركة أو بـ n- أو بـ s-',
          then: 'النبر على المقطع ما قبل الأخير',
          ex: '*ca*sa',
          gloss: 'بيت',
        },
        {
          when: 'تنتهي الكلمة بأي ساكن آخر',
          then: 'النبر على المقطع الأخير',
          ex: 'ha*blar*',
          gloss: 'يتكلّم',
        },
        {
          when: 'تحمل الكلمة علامة نبر مكتوبة',
          then: 'العلامة المكتوبة تغلب، دائماً',
          ex: 'te*lé*fono',
          gloss: 'هاتف',
        },
      ],
      note:
        'علامة النبر الإسبانية لا تغيّر صوت الحركة. هي تقول شيئاً واحداً: ' +
        '«هنا يقع الضغط».',
    },
    {
      kind: 'examples',
      title: 'اسمع الفرق',
      intro: 'الحروف نفسها، النبر منتقل، والمعنى مختلف. استمع إلى كل زوج مرّتين.',
      items: [
        { target: 'hablo', gloss: 'أتكلّم', note: 'HA-blo' },
        { target: 'habló', gloss: 'تكلّم', note: 'ha-BLÓ' },
        { target: 'papa', gloss: 'بطاطس', note: 'PA-pa' },
        { target: 'papá', gloss: 'أب', note: 'pa-PÁ' },
        { target: 'esta', gloss: 'هذه', note: 'ES-ta' },
        { target: 'está', gloss: 'هو موجود', note: 'es-TÁ' },
      ],
    },
    {
      kind: 'table',
      title: 'النبر الذي يغيّر الكلمة',
      intro: 'في هذه الكلمات القصيرة الشائعة جداً، علامة النبر ليست زينة.',
      head: ['بلا علامة', 'مع علامة'],
      rows: [
        ['el — أداة التعريف', 'él — هو'],
        ['tu — ـك', 'tú — أنت'],
        ['si — إذا', 'sí — نعم'],
        ['mas — لكن (أدبي)', 'más — أكثر'],
        ['se — ضمير', 'sé — أعرف'],
        ['te — ـك', 'té — شاي'],
      ],
    },
    {
      kind: 'note',
      body:
        'عادة أخيرة يجب التخلّص منها: الإسبانية لا «تبتلع» أواخر الكلمات. كل ' +
        'مقطع يُنطق بوضوح وبسرعة متساوية. وهذا ما يمنح اللغة إيقاعها المنتظم.',
    },
  ],
};

/* -------------------------------------------------------------- sound rules */

/** Letter → sound. Feeds both the QCM and the flashcards. */
export const sounds = [
  {
    id: 's-h',
    letter: 'h',
    prompt: 'Comment se prononce le « h » de « hola » ?',
    correct: 'Il ne se prononce pas du tout',
    example: { target: 'hola', gloss: 'salut' },
    wrong: [
      {
        text: 'Comme un « h » aspiré anglais',
        why: 'Le h aspiré existe en anglais, pas en espagnol. « hola » se dit « ola », « hombre » se dit « ombré ».',
      },
      {
        text: 'Comme le « ch » de « chat »',
        why: 'C’est le son de « ch » en espagnol… mais écrit « ch ». Le h seul est toujours muet.',
      },
    ],
  },
  {
    id: 's-enye',
    letter: 'ñ',
    prompt: 'Comment se prononce le « ñ » de « español » ?',
    correct: 'Comme le « gn » de « agneau »',
    example: { target: 'mañana', gloss: 'demain / matin' },
    wrong: [
      {
        text: 'Comme un « n » ordinaire',
        why: 'Le tilde change le mot : « año » (année) et « ano » (anus) ne se confondent pas.',
      },
      {
        text: 'Comme « ni » dans « panier »',
        why: 'C’est proche, mais le son espagnol est une seule consonne mouillée, pas « n » + « i ».',
      },
    ],
  },
  {
    id: 's-ll',
    letter: 'll',
    prompt: 'Comment se prononce le « ll » de « llave » ?',
    correct: 'Comme le « y » de « yaourt »',
    example: { target: 'calle', gloss: 'rue' },
    wrong: [
      {
        text: 'Comme le « ll » de « aller »',
        why: 'C’est le réflexe français, et il s’entend beaucoup. « calle » se dit « ka-yé », jamais « kal-le ».',
      },
      {
        text: 'Comme le « ill » de « fille »',
        why: 'Proche à l’oreille, mais l’espagnol attaque franchement le son, comme au début de « yaourt ».',
      },
    ],
  },
  {
    id: 's-j',
    letter: 'j',
    prompt: 'Comment se prononce le « j » de « trabajo » ?',
    correct: 'Comme le خ arabe',
    example: { target: 'jamón', gloss: 'jambon' },
    wrong: [
      {
        text: 'Comme le « j » de « jour »',
        why: 'Ce « j » doux n’existe pas en espagnol. « jamón » commence par un خ.',
      },
      {
        text: 'Comme le ح arabe',
        why: 'ح est plus doux et vient de plus bas. Le « j » espagnol est bien un خ, râpeux.',
      },
    ],
  },
  {
    id: 's-ge',
    letter: 'g + e / i',
    prompt: 'Comment se prononce le « g » de « gente » ?',
    correct: 'Exactement comme le « j » espagnol : خ',
    example: { target: 'gigante', gloss: 'géant' },
    wrong: [
      {
        text: 'Comme le « g » de « gens »',
        why: 'Devant e et i, le g espagnol devient خ : « gente » se dit « khén-té », pas « jan-te ».',
      },
      {
        text: 'Comme le « g » de « gare »',
        why: 'Le g dur ne survit que devant a, o, u — ou écrit « gu » devant e et i.',
      },
    ],
  },
  {
    id: 's-gui',
    letter: 'gue / gui',
    prompt: 'Comment se prononce « gui » dans « guitarra » ?',
    correct: 'Un « g » dur, et le u ne se prononce pas',
    example: { target: 'guerra', gloss: 'guerre' },
    wrong: [
      {
        text: 'Un « g » dur et un « ou » qu’on entend',
        why: 'Le u n’est là que pour protéger le g. On ne l’entend que s’il porte un tréma : « bilingüe ».',
      },
      {
        text: 'Un « g » raclé comme dans « gente »',
        why: 'C’est précisément ce que le u empêche : sans lui, « gitarra » se prononcerait avec le son râpeux.',
      },
    ],
  },
  {
    id: 's-qu',
    letter: 'qu',
    prompt: 'Comment se prononce « qu » dans « queso » ?',
    correct: '« k », et le u est muet',
    example: { target: 'quiero', gloss: 'je veux' },
    wrong: [
      {
        text: '« kou »',
        why: 'Comme en français dans « quiche » : le u de « qu » ne s’entend pas. « queso » se dit « ké-so ».',
      },
      {
        text: 'Comme « kw » dans « quartz »',
        why: 'Ce son existe en espagnol, mais il s’écrit « cu » : « cuatro », « cuando ».',
      },
    ],
  },
  {
    id: 's-rr',
    letter: 'rr',
    prompt: 'Qu’est-ce qui distingue « pero » de « perro » ?',
    correct: 'Le « rr » est roulé long ; « pero » veut dire « mais », « perro » veut dire « chien »',
    example: { target: 'perro', gloss: 'chien' },
    wrong: [
      {
        text: 'Rien à l’oral, seulement l’orthographe',
        why: 'La différence est parfaitement audible, et elle sépare deux mots courants. C’est un vrai contraste, pas un détail.',
      },
      {
        text: 'Le « r » simple est roulé, le « rr » ne l’est pas',
        why: 'C’est l’inverse : les deux sont des ر, mais le « rr » est tenu plus longtemps. Le « r » simple de « pero » est un battement unique.',
      },
    ],
  },
  {
    id: 's-v',
    letter: 'v',
    prompt: 'Comment se prononce le « v » de « vino » ?',
    correct: 'Comme un « b »',
    example: { target: 'vivir', gloss: 'vivre' },
    wrong: [
      {
        text: 'Comme le « v » de « vin »',
        why: 'L’espagnol ne distingue pas b et v. Les hispanophones eux-mêmes hésitent à l’écrit pour cette raison.',
      },
      {
        text: 'Comme le « f » de « fin »',
        why: 'Le v espagnol est sonore, pas soufflé : il vibre, comme un b.',
      },
    ],
  },
  {
    id: 's-z',
    letter: 'z',
    prompt: 'Comment se prononce le « z » de « zapato » ?',
    correct: 'Un « s » en Amérique latine, le « th » anglais en Espagne',
    example: { target: 'zapato', gloss: 'chaussure' },
    wrong: [
      {
        text: 'Comme le « z » de « zéro »',
        why: 'Le z vibrant français n’existe pas en espagnol. Le son est toujours sourd, jamais bourdonnant.',
      },
      {
        text: 'Comme le « ts » de « tsar »',
        why: 'C’est le z allemand ou italien. En espagnol, aucun « t » ne précède le son.',
      },
    ],
  },
  {
    id: 's-ch',
    letter: 'ch',
    prompt: 'Comment se prononce le « ch » de « coche » ?',
    correct: 'Comme le « tch » de « tchèque »',
    example: { target: 'mucho', gloss: 'beaucoup' },
    wrong: [
      {
        text: 'Comme le « ch » de « chat »',
        why: 'Le « ch » français est doux ; l’espagnol attaque avec un « t ». « mucho » se dit « mou-tcho ».',
      },
      {
        text: 'Comme le « k » de « chorale »',
        why: 'C’est la valeur grecque du ch. L’espagnol, lui, n’a qu’une seule prononciation pour « ch ».',
      },
    ],
  },
  {
    id: 's-u',
    letter: 'u',
    prompt: 'Comment se prononce le « u » de « luna » ?',
    correct: 'Comme le « ou » de « loup »',
    example: { target: 'luna', gloss: 'lune' },
    wrong: [
      {
        text: 'Comme le « u » de « lune »',
        why: 'Le u français n’existe pas en espagnol. « luna » se dit « lou-na ».',
      },
      {
        text: 'Comme le « eu » de « peur »',
        why: 'Aucune voyelle espagnole ne ressemble à ce son : il n’y en a que cinq, et toutes sont franches.',
      },
    ],
  },
];

/* ---------------------------------------------------------- stress patterns */

const RULES = {
  vowel: {
    id: 'vowel',
    label: 'voyelle, -n ou -s → avant-dernière',
    explain: (word, syllables, tonic) =>
      t('explain.stressVowel', {
        word,
        ending: endingLabel(word),
        syllables: emphasise(syllables, tonic),
      }),
  },
  consonant: {
    id: 'consonant',
    label: 'autre consonne → dernière',
    explain: (word, syllables, tonic) =>
      t('explain.stressConsonant', {
        word,
        last: word.slice(-1),
        syllables: emphasise(syllables, tonic),
      }),
  },
  written: {
    id: 'written',
    label: 'accent écrit → il gagne',
    explain: (word, syllables, tonic) =>
      t('explain.stressWritten', {
        word,
        syllables: emphasise(syllables, tonic),
      }),
  },
};

function endingLabel(word) {
  const last = word.slice(-1);
  if (last === 'n') return '« -n »';
  if (last === 's') return '« -s »';
  return t('explain.aVowel');
}

function emphasise(syllables, tonic) {
  return syllables.map((s, i) => (i === tonic ? s.toUpperCase() : s)).join('-');
}

/** [word, gloss, syllables, tonic index, rule] */
export const stressWords = [
  ['casa', 'maison', ['ca', 'sa'], 0, 'vowel'],
  ['mesa', 'table', ['me', 'sa'], 0, 'vowel'],
  ['libro', 'livre', ['li', 'bro'], 0, 'vowel'],
  ['ventana', 'fenêtre', ['ven', 'ta', 'na'], 1, 'vowel'],
  ['zapato', 'chaussure', ['za', 'pa', 'to'], 1, 'vowel'],
  ['semana', 'semaine', ['se', 'ma', 'na'], 1, 'vowel'],
  ['camisa', 'chemise', ['ca', 'mi', 'sa'], 1, 'vowel'],
  ['naranja', 'orange', ['na', 'ran', 'ja'], 1, 'vowel'],
  ['hablan', 'ils parlent', ['ha', 'blan'], 0, 'vowel'],
  ['comen', 'ils mangent', ['co', 'men'], 0, 'vowel'],
  ['amigos', 'amis', ['a', 'mi', 'gos'], 1, 'vowel'],
  ['viernes', 'vendredi', ['vier', 'nes'], 0, 'vowel'],
  ['joven', 'jeune', ['jo', 'ven'], 0, 'vowel'],
  ['pelota', 'ballon', ['pe', 'lo', 'ta'], 1, 'vowel'],

  ['hablar', 'parler', ['ha', 'blar'], 1, 'consonant'],
  ['comer', 'manger', ['co', 'mer'], 1, 'consonant'],
  ['ciudad', 'ville', ['ciu', 'dad'], 1, 'consonant'],
  ['feliz', 'heureux', ['fe', 'liz'], 1, 'consonant'],
  ['reloj', 'montre', ['re', 'loj'], 1, 'consonant'],
  ['papel', 'papier', ['pa', 'pel'], 1, 'consonant'],
  ['hotel', 'hôtel', ['ho', 'tel'], 1, 'consonant'],
  ['azul', 'bleu', ['a', 'zul'], 1, 'consonant'],
  ['nariz', 'nez', ['na', 'riz'], 1, 'consonant'],
  ['trabajar', 'travailler', ['tra', 'ba', 'jar'], 2, 'consonant'],
  ['profesor', 'professeur', ['pro', 'fe', 'sor'], 2, 'consonant'],
  ['español', 'espagnol', ['es', 'pa', 'ñol'], 2, 'consonant'],

  ['teléfono', 'téléphone', ['te', 'lé', 'fo', 'no'], 1, 'written'],
  ['canción', 'chanson', ['can', 'ción'], 1, 'written'],
  ['fácil', 'facile', ['fá', 'cil'], 0, 'written'],
  ['médico', 'médecin', ['mé', 'di', 'co'], 0, 'written'],
  ['azúcar', 'sucre', ['a', 'zú', 'car'], 1, 'written'],
  ['jamón', 'jambon', ['ja', 'món'], 1, 'written'],
  ['lápiz', 'crayon', ['lá', 'piz'], 0, 'written'],
  ['música', 'musique', ['mú', 'si', 'ca'], 0, 'written'],
  ['inglés', 'anglais', ['in', 'glés'], 1, 'written'],
  ['estación', 'gare', ['es', 'ta', 'ción'], 2, 'written'],
  ['árbol', 'arbre', ['ár', 'bol'], 0, 'written'],
  ['rápido', 'rapide', ['rá', 'pi', 'do'], 0, 'written'],
];

/** Minimal pairs: the whole point is that one sound carries the meaning. */
export const minimalPairs = [
  ['pero', 'mais', 'perro', 'chien', 'Un seul r battu contre un r roulé long.'],
  ['caro', 'cher', 'carro', 'voiture', 'Même contraste r / rr.'],
  ['pera', 'poire', 'perra', 'chienne', 'Même contraste r / rr.'],
  ['cana', 'cheveu blanc', 'caña', 'canne', 'n simple contre ñ mouillé.'],
  ['mono', 'singe', 'moño', 'chignon', 'n simple contre ñ mouillé.'],
  ['casa', 'maison', 'caza', 'chasse', 's contre z (audible surtout en Espagne).'],
  ['vino', 'vin', 'fino', 'fin', 'v se dit « b » : le contraste est b / f.'],
  ['hombre', 'homme', 'nombre', 'prénom', 'Le h est muet : on entend « ombré ».'],
  ['sopa', 'soupe', 'ropa', 'vêtements', 's initial contre r roulé initial.'],
  ['coro', 'chœur', 'corro', 'je cours', 'Même contraste r / rr.'],
];

/* --------------------------------------------------------------- questions */

/**
 * Builds the exercise pool. Called fresh on every run so distractors are
 * redrawn: the same question never looks quite the same twice.
 */
export function buildQuestions() {
  return shuffle([
    ...stressQuestions(),
    ...soundQuestions(),
    ...minimalPairQuestions(),
    ...spellingQuestions(),
    ...soundCards(),
  ]);
}

/** Kid profile never sees this level, but keep the hook uniform across levels. */
export function buildKidQuestions() {
  return shuffle(soundCards());
}

function stressQuestions() {
  return stressWords.map(([word, gloss, syllables, tonic, ruleId]) => {
    const rule = RULES[ruleId];
    return {
      type: 'qcm',
      id: `stress-${word}`,
      kicker: 'Quelle syllabe est accentuée ?',
      prompt: { text: syllables.join(' · '), lang: LANG },
      sub: `${word} — ${gloss}`,
      audio: { text: word, lang: LANG },
      options: syllables.map((syllable, index) => ({
        text: syllable.toUpperCase(),
        lang: LANG,
        correct: index === tonic,
        why: wrongStressWhy(word, syllables, tonic, index, rule),
      })),
      explain: rule.explain(word, syllables, tonic),
      reviewLabel: word,
      reviewLang: LANG,
    };
  });
}

function wrongStressWhy(word, syllables, tonic, chosen, rule) {
  const french =
    chosen === syllables.length - 1 && tonic !== syllables.length - 1
      ? t('explain.frenchReflex')
      : '';
  return [french, rule.explain(word, syllables, tonic)].filter(Boolean).join(' ');
}

function soundQuestions() {
  return sounds.map((sound) => ({
    type: 'qcm',
    id: `sound-${sound.id}`,
    kicker: 'Prononciation',
    prompt: { text: sound.prompt },
    audio: { text: sound.example.target, lang: LANG },
    options: [
      { text: sound.correct, correct: true },
      ...sound.wrong.map((w) => ({ text: w.text, why: w.why })),
    ],
    explain: t('explain.soundExample', {
      answer: tc(sound.correct),
      word: sound.example.target,
      meaning: tc(sound.example.gloss),
    }),
    reviewLabel: sound.letter,
    reviewLang: LANG,
  }));
}

/** Hear one member of a minimal pair, pick the right spelling. */
function minimalPairQuestions() {
  return minimalPairs.flatMap(([a, aGloss, b, bGloss, why]) =>
    [
      [a, aGloss, b, bGloss],
      [b, bGloss, a, aGloss],
    ].map(([target, targetGloss, other, otherGloss]) => ({
      type: 'listen',
      id: `pair-${target}-${other}`,
      mode: 'choose',
      kicker: 'Lequel entendez-vous ?',
      audio: { text: target, lang: LANG },
      options: [
        { text: `${target} (${targetGloss})`, lang: LANG, correct: true },
        {
          text: `${other} (${otherGloss})`,
          lang: LANG,
          why: t('explain.noHear', { why: tc(why), word: target, meaning: tc(targetGloss) }),
        },
      ],
      explain: t('explain.wordIs', { word: target, meaning: tc(targetGloss), why: tc(why) }),
      reviewLabel: `${a} / ${b}`,
      reviewLang: LANG,
    }))
  );
}

/** Hear a word, write it. Accent errors get their own message from the engine. */
function spellingQuestions() {
  const pool = stressWords.filter(([, , syllables]) => syllables.length <= 3);
  return sample(pool, 14).map(([word, gloss]) => ({
    type: 'listen',
    id: `write-${word}`,
    mode: 'write',
    kicker: 'Écrivez le mot que vous entendez',
    audio: { text: word, lang: LANG },
    answer: word,
    explain: t('explain.dash', { a: word, b: `${tc(gloss)}.` }),
    reviewLabel: word,
    reviewLang: LANG,
  }));
}

function soundCards() {
  return sounds.map((sound) => ({
    type: 'flashcard',
    id: `card-${sound.id}`,
    front: { text: sound.letter, lang: LANG },
    hint: 'Quel son ?',
    back: { text: sound.correct },
    note: `${sound.example.target} — ${sound.example.gloss}`,
    audio: { text: sound.example.target, lang: LANG },
    reviewLabel: sound.letter,
    reviewLang: LANG,
  }));
}
