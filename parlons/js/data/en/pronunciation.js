/**
 * English level 1 — pronunciation, for an Arabic speaker.
 *
 * The organising idea is the opposite of the Spanish level: Spanish is read as
 * written, so its lesson is a set of rules. English spelling is not a reliable
 * guide at all, so teaching letter-to-sound rules would be teaching a lie.
 * Instead this level works on *families* — the handful of contrasts the learner
 * actually gets wrong, drilled by ear.
 *
 * Which contrasts those are depends entirely on the first language, and the
 * usual French-oriented list is wrong here:
 *
 *  - `th` is presented everywhere as the great difficulty. It is, for a French
 *    speaker. Arabic has ث and ذ, so a learner schooled in Fusha already owns
 *    both sounds. Moroccan Darija has largely merged them into t/d, so the
 *    contrast is worth a reminder — not a whole chapter.
 *  - aspirated `h` is a French problem, not an Arabic one: ه and ح are used
 *    daily. Nearly free.
 *  - what Arabic genuinely lacks is /p/ and /v/. Those are the expensive ones,
 *    they separate very common words, and no French-written course mentions
 *    them because a French speaker has both.
 */

import { shuffle, sample, sampleBalanced } from '../../engine/random.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

/* ------------------------------------------------------------ sound data */

/** Minimal pairs: [a, b, glossA, glossB, contrast, why] */
export const MINIMAL_PAIRS = [
  // Les deux consonnes absentes de l'arabe : de loin les contrastes les plus
  // coûteux pour un arabophone, et ils séparent des mots très courants.
  ['park', 'bark', 'parc', 'aboyer', 'p / b',
    'L’arabe n’a pas de /p/. Souffle sec et sans voix pour park ; la gorge vibre pour bark.'],
  ['pig', 'big', 'cochon', 'grand', 'p / b',
    'Même position des lèvres : seule la vibration de la gorge change.'],
  ['pen', 'Ben', 'stylo', 'Ben (prénom)', 'p / b',
    'Sans /p/ franc, « pen » s’entend « Ben ».'],
  ['very', 'ferry', 'très', 'ferry', 'v / f',
    'L’arabe n’a pas de /v/. Pour v, les dents touchent la lèvre ET la gorge vibre ; pour f, elle ne vibre pas.'],
  ['van', 'fan', 'camionnette', 'ventilateur', 'v / f',
    'Même point d’articulation, seule la voix change.'],
  ['vine', 'fine', 'vigne', 'bien', 'v / f',
    'Deux mots courants que seul le /v/ sépare.'],
  ['vote', 'boat', 'voter', 'bateau', 'v / b',
    'Piège double : /v/ n’existe pas en arabe, et le remplacer par /b/ donne un autre mot.'],

  ['ship', 'sheep', 'navire', 'mouton', 'i court / i long',
    'ship a un i bref et relâché ; sheep a un i long et tendu.'],
  ['live', 'leave', 'vivre', 'partir', 'i court / i long',
    'live rime avec give ; leave rime avec believe.'],
  ['bit', 'beat', 'morceau', 'battre', 'i court / i long',
    'Le i de bit est bref, celui de beat s’étire.'],
  ['fill', 'feel', 'remplir', 'ressentir', 'i court / i long',
    'Un i bref pour fill, un i long pour feel.'],
  ['full', 'fool', 'plein', 'idiot', 'ou court / ou long',
    'full a un ou bref, fool un ou long.'],
  ['pull', 'pool', 'tirer', 'piscine', 'ou court / ou long',
    'pull est bref, pool s’étire.'],
  ['bad', 'bed', 'mauvais', 'lit', 'a ouvert / è',
    'bad a un a très ouvert, bed le è de « bête ».'],
  ['man', 'men', 'homme', 'hommes', 'a ouvert / è',
    'C’est le singulier et le pluriel : les confondre change le nombre.'],
  ['sat', 'set', 'assis', 'poser', 'a ouvert / è',
    'sat est le passé de sit ; set est un autre verbe.'],
  ['cut', 'cat', 'couper', 'chat', 'eu / a ouvert',
    'cut a un son proche du « eu » de « peur », cat un a franc.'],
  ['run', 'ran', 'courir', 'courut', 'eu / a ouvert',
    'C’est le présent et le passé du même verbe.'],
  ['think', 'sink', 'penser', 'évier', 'th / s',
    'Le th anglais est le ث arabe. Ce n’est pas un s.'],
  ['three', 'tree', 'trois', 'arbre', 'th / t',
    'La darija rabat souvent ث sur t : ici c’est bien ث qu’il faut, langue entre les dents.'],
  ['thin', 'tin', 'mince', 'étain', 'th / t',
    'Langue entre les dents pour thin, derrière les dents pour tin.'],
  ['they', 'day', 'ils', 'jour', 'th sonore / d',
    'Le th de they vibre, la langue sort ; day commence par un d net.'],
  ['work', 'walk', 'travailler', 'marcher', 'eur / ô',
    'work a le son de « heure », walk celui de « or ».'],
];

/** [word, gloss, family] — the two th sounds. */
export const TH_WORDS = [
  ['think', 'penser', 'sourd'],
  ['three', 'trois', 'sourd'],
  ['thank', 'remercier', 'sourd'],
  ['month', 'mois', 'sourd'],
  ['both', 'les deux', 'sourd'],
  ['teeth', 'dents', 'sourd'],
  ['thing', 'chose', 'sourd'],
  ['through', 'à travers', 'sourd'],
  ['this', 'ceci', 'sonore'],
  ['that', 'cela', 'sonore'],
  ['these', 'ceux-ci', 'sonore'],
  ['mother', 'mère', 'sonore'],
  ['brother', 'frère', 'sonore'],
  ['weather', 'temps qu’il fait', 'sonore'],
  ['with', 'avec', 'sonore'],
  ['together', 'ensemble', 'sonore'],
];

/** Past endings. [verb, past, sound, gloss] */
export const ED_ENDINGS = [
  ['want', 'wanted', 'id', 'vouloir'],
  ['need', 'needed', 'id', 'avoir besoin'],
  ['decide', 'decided', 'id', 'décider'],
  ['start', 'started', 'id', 'commencer'],
  ['wait', 'waited', 'id', 'attendre'],
  ['visit', 'visited', 'id', 'visiter'],
  ['work', 'worked', 't', 'travailler'],
  ['watch', 'watched', 't', 'regarder'],
  ['stop', 'stopped', 't', 'arrêter'],
  ['wash', 'washed', 't', 'laver'],
  ['laugh', 'laughed', 't', 'rire'],
  ['ask', 'asked', 't', 'demander'],
  ['play', 'played', 'd', 'jouer'],
  ['call', 'called', 'd', 'appeler'],
  ['live', 'lived', 'd', 'vivre'],
  ['open', 'opened', 'd', 'ouvrir'],
  ['arrive', 'arrived', 'd', 'arriver'],
  ['listen', 'listened', 'd', 'écouter'],
];

const ED_LABELS = {
  id: '/ɪd/ — une syllabe en plus',
  t: '/t/ — un t sec',
  d: '/d/ — un d',
};

const ED_WHY = {
  id: 'Le verbe se termine déjà par un son t ou d : il faut une syllabe de plus.',
  t: 'Le verbe se termine par un son sourd (p, k, f, s, ch) : le -ed se dit /t/.',
  d: 'Le verbe se termine par un son sonore ou une voyelle : le -ed se dit /d/.',
};

/** Stress shifts that change the part of speech. [word, nounGloss, verbGloss] */
export const STRESS_PAIRS = [
  ['record', 'un disque, un enregistrement', 'enregistrer'],
  ['present', 'un cadeau', 'présenter'],
  ['object', 'un objet', 'objecter'],
  ['permit', 'un permis', 'autoriser'],
  ['increase', 'une augmentation', 'augmenter'],
  ['export', 'une exportation', 'exporter'],
  ['contrast', 'un contraste', 'contraster'],
  ['produce', 'des produits frais', 'produire'],
  ['suspect', 'un suspect', 'soupçonner'],
  ['conduct', 'la conduite', 'diriger'],
];

/** Letters written but not said. [word, gloss, silent] */
export const SILENT = [
  ['know', 'savoir', 'k'],
  ['knee', 'genou', 'k'],
  ['write', 'écrire', 'w'],
  ['wrong', 'faux', 'w'],
  ['half', 'moitié', 'l'],
  ['calm', 'calme', 'l'],
  ['listen', 'écouter', 't'],
  ['castle', 'château', 't'],
  ['island', 'île', 's'],
  ['hour', 'heure', 'h'],
  ['honest', 'honnête', 'h'],
  ['comb', 'peigne', 'b'],
  ['lamb', 'agneau', 'b'],
  ['Wednesday', 'mercredi', 'd'],
];

/** The -ough family: same spelling, six different sounds. */
export const OUGH = [
  ['through', 'à travers', 'rime avec « brou »'],
  ['though', 'bien que', 'rime avec « oh »'],
  ['thought', 'pensée', 'rime avec « or »'],
  ['tough', 'dur', 'rime avec « euf »'],
  ['cough', 'toux', 'rime avec « of »'],
  ['enough', 'assez', 'rime avec « euf »'],
];

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Mauvaise nouvelle d’abord : l’orthographe anglaise ne vous dira pas ' +
    'comment prononcer. Bonne nouvelle : vous n’avez pas besoin de tout ' +
    'apprendre, et surtout, la liste des difficultés n’est pas la même pour ' +
    'vous que pour un francophone.',
  blocks: [
    {
      kind: 'text',
      title: 'Vos vraies difficultés ne sont pas celles des manuels',
      body: [
        'La plupart des cours d’anglais publiés en France ouvrent sur le th et ' +
          'le h aspiré. Pour vous, ce sont deux non-problèmes : ث et ذ existent ' +
          'en arabe, et ه comme ح se prononcent tous les jours. Passez vite.',
        'Ce qui vous coûtera réellement, c’est /p/ et /v/ — deux sons que ' +
          'l’arabe n’a pas. park et bark, very et ferry, vote et boat : ce sont ' +
          'des mots courants, et les confondre change la phrase. Aucun manuel ' +
          'écrit pour un francophone n’en parle, puisque le français a les deux.',
        'Le reste — voyelles longues et courtes, consonnes finales, accent ' +
          'tonique — vaut pour tout le monde.',
      ],
    },
    {
      kind: 'rules',
      title: '1. p et b — la difficulté numéro un',
      intro:
        'L’arabe n’a pas de /p/. Le réflexe naturel est de le remplacer par /b/, ' +
        'et cela produit d’autres mots.',
      rows: [
        { when: 'p', then: 'lèvres fermées, souffle sec, gorge muette', ex: 'park', gloss: 'parc' },
        { when: 'b', then: 'même position, mais la gorge vibre', ex: 'bark', gloss: 'aboyer' },
        { when: 'Le test', then: 'la main sur la gorge : rien sur p, ça vibre sur b', ex: 'pen', gloss: 'stylo' },
      ],
      note:
        'Un truc qui marche : tenez une feuille devant la bouche. Sur « park » ' +
        'elle doit bouger ; sur « bark », presque pas.',
    },
    {
      kind: 'rules',
      title: '2. v et f — la difficulté numéro deux',
      intro:
        'L’arabe n’a pas de /v/ non plus. Il se remplace le plus souvent par /f/, ' +
        'parfois par /b/ — deux erreurs différentes.',
      rows: [
        { when: 'v', then: 'dents sur la lèvre, ET la gorge vibre', ex: 'very', gloss: 'très' },
        { when: 'f', then: 'même position, gorge muette', ex: 'ferry', gloss: 'ferry' },
        { when: 'Le piège en plus', then: 'v n’est pas b : les dents touchent la lèvre', ex: 'vote', gloss: 'voter' },
      ],
      note:
        'vote et boat sont deux mots différents. Si les dents ne touchent pas la ' +
        'lèvre inférieure, vous dites le second.',
    },
    {
      kind: 'rules',
      title: '3. Le th — un rappel, pas un obstacle',
      intro:
        'Vous avez déjà ces deux sons : ث pour le th sourd, ذ pour le th sonore. ' +
        'Le seul point de vigilance vient de la darija, qui les rabat souvent sur ' +
        't et d.',
      rows: [
        { when: 'th sourd = ث', then: 'souffle, pas de vibration', ex: 'think', gloss: 'penser' },
        { when: 'th sonore = ذ', then: 'la gorge vibre', ex: 'this', gloss: 'ceci' },
        { when: 'Le piège', then: 'think n’est pas sink', ex: 'three trees', gloss: 'trois arbres' },
      ],
      note:
        'Pour sentir la différence : posez un doigt sur la gorge. Sur this elle ' +
        'vibre, sur think elle ne vibre pas.',
    },
    {
      kind: 'note',
      body:
        'Le h anglais, lui, ne demande aucun travail : c’est ه, que vous ' +
        'prononcez déjà. Sachez seulement qu’il est muet dans quelques mots — ' +
        'hour, honest, heir.',
    },
    {
      kind: 'text',
      title: '4. Voyelles longues et voyelles courtes',
      body: [
        'L’arabe distingue déjà les voyelles brèves des longues — كَتَب contre ' +
          'كَاتَب. Le principe vous est donc familier ; ce sont les timbres ' +
          'anglais qui sont nouveaux.',
        'ship n’est pas sheep, full n’est pas fool, live n’est pas leave. Et ce ' +
          'n’est pas qu’une affaire de durée : la voyelle courte est aussi plus ' +
          'relâchée, la longue plus tendue. Le plus efficace est de les entendre ' +
          'côte à côte — c’est ce que font les exercices.',
      ],
    },
    {
      kind: 'rules',
      title: '5. Les consonnes finales s’entendent',
      intro:
        'L’anglais prononce ses consonnes finales, et elles portent souvent ' +
        'l’information grammaticale.',
      rows: [
        { when: 'Le pluriel', then: 'le s final se dit', ex: 'cats', gloss: 'des chats' },
        { when: 'Le passé', then: 'le -ed final se dit', ex: 'worked', gloss: 'a travaillé' },
        { when: 'La 3ᵉ personne', then: 'le s final se dit', ex: 'he works', gloss: 'il travaille' },
      ],
      note:
        'Avaler ces finales, c’est effacer le temps et le nombre : « I work » ' +
        'et « I worked » deviennent le même mot.',
    },
    {
      kind: 'table',
      title: 'Le -ed du passé se dit de trois façons',
      intro: 'La règle est mécanique et sans exception : elle dépend du son qui précède.',
      head: ['Son du -ed', 'Quand', 'Exemples'],
      rows: [
        ['/ɪd/', 'après un son t ou d', 'wanted, needed, started'],
        ['/t/', 'après un son sourd (p, k, f, s, ch)', 'worked, stopped, watched'],
        ['/d/', 'après un son sonore ou une voyelle', 'played, called, lived'],
      ],
    },
    {
      kind: 'text',
      title: '6. L’accent tonique bouge, et il change le mot',
      body: [
        'Comme en espagnol, une syllabe domine. Mais contrairement à l’espagnol, ' +
          'aucune règle ne dit laquelle : elle s’apprend avec le mot.',
        'Et elle peut distinguer deux mots écrits pareil : un REcord est un disque, ' +
          'to reCORD veut dire enregistrer. Le nom accentue la première syllabe, ' +
          'le verbe la seconde. Cette paire nom/verbe revient sur des dizaines de mots.',
      ],
    },
    {
      kind: 'examples',
      title: 'Les lettres qu’on écrit sans les dire',
      intro: 'Elles sont nombreuses et se retiennent mot par mot.',
      items: SILENT.slice(0, 8).map(([word, gloss, silent]) => ({
        target: word,
        gloss,
        note: `${silent} muet`,
      })),
    },
    {
      kind: 'note',
      body:
        'Une chose à ne pas viser : l’accent « parfait ». Ce qui compte est ' +
        'd’être compris. Les cinq points ci-dessus suffisent à l’être ; le reste ' +
        'est du confort.',
    },
  ],
};

/**
 * Version arabe. C'est la leçon où l'écart avec un manuel français est le plus
 * grand : ce qu'ils ouvrent en chapitre premier (th, h) est ici un rappel, et
 * ce dont ils ne parlent jamais (/p/, /v/) occupe les deux premières places.
 */
export const lessonAr = {
  intro:
    'الخبر السيّئ أولاً: الإملاء الإنجليزي لن يدلّك على النطق. والخبر السارّ: ' +
    'لست مضطراً إلى تعلّم كل شيء، والأهمّ أن قائمة الصعوبات ليست هي نفسها ' +
    'بالنسبة إليك وبالنسبة لمن لغته الفرنسية.',
  blocks: [
    {
      kind: 'text',
      title: 'صعوباتك الحقيقية ليست تلك التي في الكتب',
      body: [
        'معظم كتب الإنجليزية الصادرة بالفرنسية تفتتح بالـ th وبالهاء المنفوسة. ' +
          'وهما بالنسبة إليك مشكلتان غير قائمتين: ث وذ موجودتان في العربية، ' +
          'وه وح تُنطقان كل يوم. تجاوزهما بسرعة.',
        'ما سيكلّفك فعلاً هو /p/ و/v/ — صوتان لا تملكهما العربية. park وbark، ' +
          'very وferry، vote وboat: كلمات شائعة، والخلط بينها يغيّر الجملة. ' +
          'ولا يذكرها أي كتاب موجّه لفرنسي، لأن الفرنسية تملك الصوتين.',
        'أما الباقي — الحركات الطويلة والقصيرة، والسواكن الأخيرة، والنبر — ' +
          'فيصلح للجميع.',
      ],
    },
    {
      kind: 'rules',
      title: '1. p وb — الصعوبة الأولى',
      intro:
        'العربية لا تملك /p/. والانعكاس الطبيعي هو استبدالها بـ /b/، وهذا ' +
        'يُنتج كلمات أخرى.',
      rows: [
        { when: 'p', then: 'شفتان مطبقتان، نفَس جافّ، حنجرة صامتة', ex: 'park', gloss: 'حديقة' },
        { when: 'b', then: 'الوضع نفسه، لكن الحنجرة تهتزّ', ex: 'bark', gloss: 'ينبح' },
        { when: 'الاختبار', then: 'اليد على الحنجرة: لا شيء مع p، واهتزاز مع b', ex: 'pen', gloss: 'قلم' },
      ],
      note:
        'حيلة ناجعة: أمسك ورقة أمام فمك. مع «park» يجب أن تتحرّك؛ ومع «bark» ' +
        'لا تكاد تتحرّك.',
    },
    {
      kind: 'rules',
      title: '2. v وf — الصعوبة الثانية',
      intro:
        'العربية لا تملك /v/ أيضاً. وتُستبدل غالباً بـ /f/، وأحياناً بـ /b/ — ' +
        'وهما خطآن مختلفان.',
      rows: [
        { when: 'v', then: 'الأسنان على الشفة، والحنجرة تهتزّ', ex: 'very', gloss: 'جداً' },
        { when: 'f', then: 'الوضع نفسه، والحنجرة صامتة', ex: 'ferry', gloss: 'عبّارة' },
        { when: 'الفخّ الإضافي', then: 'v ليست b: الأسنان تلمس الشفة', ex: 'vote', gloss: 'يصوّت' },
      ],
      note:
        'vote وboat كلمتان مختلفتان. إن لم تلمس الأسنانُ الشفةَ السفلى، فأنت ' +
        'تقول الثانية.',
    },
    {
      kind: 'rules',
      title: '3. الـ th — تذكير لا عقبة',
      intro:
        'أنت تملك الصوتين سلفاً: ث للـ th المهموس، وذ للـ th المجهور. نقطة ' +
        'الانتباه الوحيدة تأتي من الدارجة، التي تردّهما غالباً إلى t وd.',
      rows: [
        { when: 'th مهموس = ث', then: 'نفَس، بلا اهتزاز', ex: 'think', gloss: 'يفكّر' },
        { when: 'th مجهور = ذ', then: 'الحنجرة تهتزّ', ex: 'this', gloss: 'هذا' },
      ],
      note: 'ضع إصبعك على الحنجرة: تهتزّ مع this، ولا تهتزّ مع think.',
    },
    {
      kind: 'note',
      body:
        'أما الهاء الإنجليزية فلا تتطلّب أي جهد: هي ه، وأنت تنطقها أصلاً. ' +
        'اعلم فقط أنها صامتة في بضع كلمات — hour وhonest وheir.',
    },
    {
      kind: 'text',
      title: '4. حركات طويلة وحركات قصيرة',
      body: [
        'العربية تميّز أصلاً بين الحركة القصيرة والطويلة — كَتَب مقابل كاتَب. ' +
          'فالمبدأ مألوف لديك؛ الجديد هو أجراس الحركات الإنجليزية.',
        'ship ليست sheep، وfull ليست fool، وlive ليست leave. وليست المسألة ' +
          'مسألة طول فحسب: القصيرة أكثر استرخاءً، والطويلة أكثر شدّاً. وأنجع ' +
          'وسيلة سماعهما جنباً إلى جنب — وهذا ما تفعله التمارين.',
      ],
    },
    {
      kind: 'rules',
      title: '5. السواكن الأخيرة تُسمع',
      intro:
        'الإنجليزية تنطق سواكنها الأخيرة، وهي تحمل غالباً المعلومة النحوية.',
      rows: [
        { when: 'الجمع', then: 'الـ s الأخيرة تُنطق', ex: 'cats', gloss: 'قطط' },
        { when: 'الماضي', then: 'الـ ed- الأخيرة تُنطق', ex: 'worked', gloss: 'عمل' },
        { when: 'الغائب المفرد', then: 'الـ s الأخيرة تُنطق', ex: 'he works', gloss: 'هو يعمل' },
      ],
      note:
        'ابتلاع هذه النهايات يمحو الزمن والعدد: «I work» و«I worked» تصيران ' +
        'الكلمة نفسها.',
    },
    {
      kind: 'table',
      title: 'الـ ed- في الماضي تُنطق بثلاث طرق',
      intro: 'القاعدة آلية وبلا استثناء: تتوقّف على الصوت الذي يسبقها.',
      head: ['صوت الـ ed-', 'متى', 'أمثلة'],
      rows: [
        ['/ɪd/', 'بعد صوت t أو d', 'wanted, needed, started'],
        ['/t/', 'بعد صوت مهموس (p, k, f, s, ch)', 'worked, stopped, watched'],
        ['/d/', 'بعد صوت مجهور أو حركة', 'played, called, lived'],
      ],
    },
    {
      kind: 'text',
      title: '6. النبر يتنقّل، وهو يغيّر الكلمة',
      body: [
        'كما في العربية، مقطع واحد يسيطر. لكن خلافاً للعربية والإسبانية، لا ' +
          'قاعدة تحدّد أيّها: يُتعلَّم مع الكلمة.',
        'وقد يفرّق بين كلمتين تُكتبان بالطريقة نفسها: REcord اسم يعني تسجيلاً، ' +
          'وto reCORD فعل يعني «يسجّل». الاسم ينبر المقطع الأول، والفعل الثاني. ' +
          'وهذا الزوج يتكرّر في عشرات الكلمات.',
      ],
    },
    {
      kind: 'examples',
      title: 'حروف تُكتب ولا تُنطق',
      intro: 'وهي كثيرة، وتُحفظ كلمة كلمة.',
      items: [
        { target: 'know', gloss: 'يعرف', note: 'k صامتة' },
        { target: 'knee', gloss: 'ركبة', note: 'k صامتة' },
        { target: 'write', gloss: 'يكتب', note: 'w صامتة' },
        { target: 'wrong', gloss: 'خاطئ', note: 'w صامتة' },
        { target: 'half', gloss: 'نصف', note: 'l صامتة' },
        { target: 'calm', gloss: 'هادئ', note: 'l صامتة' },
        { target: 'listen', gloss: 'يستمع', note: 't صامتة' },
        { target: 'island', gloss: 'جزيرة', note: 's صامتة' },
      ],
    },
    {
      kind: 'note',
      body:
        'ما يجب ألا تستهدفه: اللكنة «المثالية». المهمّ أن تكون مفهوماً. النقاط ' +
        'أعلاه تكفي لذلك؛ وما بعدها راحة إضافية.',
    },
  ],
};

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...minimalPairListening(),
    ...minimalPairMeaning(),
    ...thSorting(),
    ...edSorting(),
    ...edQuestions(),
    ...stressQuestions(),
    ...silentQuestions(),
    ...oughQuestions(),
    ...cardQuestions(),
  ]);
}

/** Hear one of the two, pick which. The core drill of this level. */
function minimalPairListening() {
  return MINIMAL_PAIRS.flatMap(([a, b, glossA, glossB, contrast, why]) =>
    [
      [a, b, glossA, glossB],
      [b, a, glossB, glossA],
    ].map(([heard, other, heardGloss, otherGloss]) => ({
      type: 'listen',
      id: `en-pair-${heard}-vs-${other}`,
      mode: 'choose',
      kicker: `Lequel entendez-vous ? (${contrast})`,
      audio: { text: heard, lang: LANG },
      options: shuffle([
        { text: `${heard} — ${heardGloss}`, lang: LANG, correct: true },
        { text: `${other} — ${otherGloss}`, lang: LANG, why },
      ]),
      explain: t('explain.heardIs', { heard, meaning: tc(heardGloss), why: tc(why) }),
      reviewLabel: `${heard} / ${other}`,
      reviewLang: LANG,
    }))
  );
}

/** The pair matters because the two words mean different things. */
function minimalPairMeaning() {
  return MINIMAL_PAIRS.map(([a, b, glossA, glossB, contrast, why]) => ({
    type: 'qcm',
    id: `en-pairmean-${a}-${b}`,
    kicker: `« ${glossA} » se dit…`,
    prompt: { text: glossA },
    audio: { text: a, lang: LANG },
    options: shuffle([
      { text: a, lang: LANG, correct: true },
      { text: b, lang: LANG, why: t('explain.otherMeansWhy', { other: b, meaning: tc(glossB), why: tc(why) }) },
    ]),
    explain: t('explain.pairIs', { a, glossA: tc(glossA), b, glossB: tc(glossB), why: tc(why) }),
    reviewLabel: `${a} / ${b}`,
    reviewLang: LANG,
  }));
}

function thSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `en-th-sort-${round}`,
    kicker: 'Ce th vibre-t-il ?',
    categories: [
      { id: 'sourd', label: 'th sourd', hint: 'un souffle, comme think' },
      { id: 'sonore', label: 'th sonore', hint: 'la gorge vibre, comme this' },
    ],
    items: sampleBalanced(TH_WORDS, 8, ([, , family]) => family).map(
      ([word, gloss, family]) => ({
        id: `th-${word}`,
        text: word,
        lang: LANG,
        gloss,
        cat: family,
        why:
          family === 'sonore'
            ? t('explain.thVoiced', { word })
            : t('explain.thVoiceless', { word }),
      })
    ),
    explain:
      'Les mots grammaticaux courants (this, that, they, with) ont le th sonore ; ' +
      'la plupart des autres ont le th sourd.',
    reviewLabel: 'th sourd ou sonore',
  }));
}

function edSorting() {
  return [0, 1, 2].map((round) => ({
    type: 'sort',
    id: `en-ed-sort-${round}`,
    kicker: 'Comment se prononce ce -ed ?',
    categories: Object.entries(ED_LABELS).map(([id, label]) => ({ id, label })),
    items: sampleBalanced(ED_ENDINGS, 9, ([, , sound]) => sound).map(
      ([verb, past, sound, gloss]) => ({
        id: `ed-${past}`,
        text: past,
        lang: LANG,
        gloss,
        cat: sound,
        why: t('explain.edSound', { why: tc(ED_WHY[sound]), verb, past }),
      })
    ),
    explain: 'La règle est mécanique : elle dépend uniquement du son qui précède le -ed.',
    reviewLabel: 'prononciation du -ed',
  }));
}

function edQuestions() {
  return ED_ENDINGS.map(([verb, past, sound, gloss]) => ({
    type: 'qcm',
    id: `en-ed-${past}`,
    kicker: `${past} (${gloss}) — combien de syllabes entend-on ?`,
    prompt: { text: past, lang: LANG },
    audio: { text: past, lang: LANG },
    options: shuffle([
      {
        text: sound === 'id' ? 'Une syllabe de plus' : 'Pas de syllabe en plus',
        correct: true,
      },
      {
        text: sound === 'id' ? 'Pas de syllabe en plus' : 'Une syllabe de plus',
        why: ED_WHY[sound],
      },
    ]),
    explain: t('explain.edIs', { past, why: tc(ED_WHY[sound]) }),
    reviewLabel: past,
    reviewLang: LANG,
  }));
}

/** Noun on the first syllable, verb on the second. */
function stressQuestions() {
  return STRESS_PAIRS.flatMap(([word, nounGloss, verbGloss]) => [
    {
      type: 'qcm',
      id: `en-stress-noun-${word}`,
      kicker: `« ${nounGloss} » — où tombe l’accent ?`,
      prompt: { text: word, lang: LANG },
      options: shuffle([
        { text: 'Sur la première syllabe', correct: true },
        {
          text: 'Sur la seconde syllabe',
          why: t('explain.stressSecond', { word, meaning: tc(verbGloss) }),
        },
      ]),
      explain: t('explain.nounFirstVerbSecond', { meaning: tc(verbGloss) }),
      reviewLabel: word,
      reviewLang: LANG,
    },
    {
      type: 'qcm',
      id: `en-stress-verb-${word}`,
      kicker: `« ${verbGloss} » — où tombe l’accent ?`,
      prompt: { text: `to ${word}`, lang: LANG },
      options: shuffle([
        { text: 'Sur la seconde syllabe', correct: true },
        {
          text: 'Sur la première syllabe',
          why: t('explain.stressFirst', { word, meaning: tc(nounGloss) }),
        },
      ]),
      explain: t('explain.verbSecondNounFirst', { meaning: tc(nounGloss) }),
      reviewLabel: `to ${word}`,
      reviewLang: LANG,
    },
  ]);
}

function silentQuestions() {
  return SILENT.map(([word, gloss, silent]) => ({
    type: 'qcm',
    id: `en-silent-${word}`,
    kicker: `Dans « ${word} » (${gloss}), quelle lettre ne s’entend pas ?`,
    prompt: { text: word, lang: LANG },
    audio: { text: word, lang: LANG },
    options: shuffle([
      { text: silent, correct: true },
      ...sample(
        [...new Set(word.toLowerCase().split(''))].filter(
          (letter) => letter !== silent.toLowerCase() && /[a-z]/.test(letter)
        ),
        2
      ).map((letter) => ({
        text: letter,
        why: t('explain.letterHeard', { letter, silent }),
      })),
    ]),
    explain: t('explain.silentLetter', { word, silent }),
    reviewLabel: word,
    reviewLang: LANG,
  }));
}

/** Same six letters, six different sounds. */
function oughQuestions() {
  return OUGH.map(([word, gloss, rhyme]) => ({
    type: 'listen',
    id: `en-ough-${word}`,
    mode: 'choose',
    kicker: 'Quel mot entendez-vous ?',
    audio: { text: word, lang: LANG },
    options: shuffle([
      { text: `${word} — ${gloss}`, lang: LANG, correct: true },
      ...sample(
        OUGH.filter(([other]) => other !== word),
        3
      ).map(([other, otherGloss, otherRhyme]) => ({
        text: `${other} — ${otherGloss}`,
        lang: LANG,
        why: t('explain.rhymes', { word: other, rhyme: tc(otherRhyme) }),
      })),
    ]),
    explain: t('explain.oughLearn', { word, rhyme: tc(rhyme) }),
    reviewLabel: word,
    reviewLang: LANG,
  }));
}

function cardQuestions() {
  return [
    ...STRESS_PAIRS.map(([word, nounGloss, verbGloss]) => ({
      type: 'flashcard',
      id: `en-card-stress-${word}`,
      front: { text: word, lang: LANG },
      hint: 'Deux mots, deux accents',
      back: { text: `nom : ${nounGloss} · verbe : ${verbGloss}` },
      note: 'Nom = 1ʳᵉ syllabe, verbe = 2ᵉ',
      audio: { text: word, lang: LANG },
      reviewLabel: word,
      reviewLang: LANG,
    })),
    ...OUGH.map(([word, gloss, rhyme]) => ({
      type: 'flashcard',
      id: `en-card-ough-${word}`,
      front: { text: word, lang: LANG },
      hint: 'Comment se prononce -ough ici ?',
      back: { text: `${gloss} — ${rhyme}` },
      audio: { text: word, lang: LANG },
      reviewLabel: word,
      reviewLang: LANG,
    })),
  ];
}
