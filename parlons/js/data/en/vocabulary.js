/**
 * English level 1 — essential vocabulary, by frequency then by theme.
 *
 * Same principle as the Spanish level: the commonest few hundred words buy
 * far more comprehension per hour than any themed list, and themes come second
 * because that is how a word is retrieved when it is needed.
 *
 * One difference worth knowing: English and French share thousands of words
 * through Latin, but the shared ones are the *formal* register (commence,
 * purchase, respond) while everyday English prefers the short Germanic word
 * (start, buy, answer). Recognising French-looking words is easy; the work is
 * learning the short ones people actually say.
 */

import { shuffle, sample } from '../../engine/random.js';
import { pickDistractors } from '../../engine/distractors.js';
import { t, tc } from '../../i18n.js';

const LANG = 'en';

/** [en, fr, group, emoji?] */
const RAW = [
  // --- verbes les plus fréquents ---
  ['be', 'être', 'verbe'],
  ['have', 'avoir', 'verbe'],
  ['do', 'faire', 'verbe'],
  ['say', 'dire', 'verbe'],
  ['go', 'aller', 'verbe'],
  ['get', 'obtenir, devenir', 'verbe'],
  ['make', 'fabriquer, faire', 'verbe'],
  ['know', 'savoir, connaître', 'verbe'],
  ['think', 'penser', 'verbe'],
  ['take', 'prendre', 'verbe'],
  ['see', 'voir', 'verbe'],
  ['come', 'venir', 'verbe'],
  ['want', 'vouloir', 'verbe'],
  ['use', 'utiliser', 'verbe'],
  ['find', 'trouver', 'verbe'],
  ['give', 'donner', 'verbe'],
  ['tell', 'raconter, dire à', 'verbe'],
  ['work', 'travailler', 'verbe'],
  ['call', 'appeler', 'verbe'],
  ['ask', 'demander', 'verbe'],
  ['need', 'avoir besoin de', 'verbe'],
  ['feel', 'ressentir', 'verbe'],
  ['leave', 'partir, laisser', 'verbe'],
  ['put', 'poser, mettre', 'verbe'],
  ['keep', 'garder', 'verbe'],
  ['let', 'laisser, permettre', 'verbe'],
  ['begin', 'commencer', 'verbe'],
  ['help', 'aider', 'verbe'],
  ['talk', 'parler', 'verbe'],
  ['turn', 'tourner', 'verbe'],
  ['start', 'commencer', 'verbe'],
  ['buy', 'acheter', 'verbe'],
  ['eat', 'manger', 'verbe'],
  ['drink', 'boire', 'verbe'],
  ['read', 'lire', 'verbe'],
  ['write', 'écrire', 'verbe'],
  ['live', 'vivre, habiter', 'verbe'],
  ['learn', 'apprendre', 'verbe'],
  ['understand', 'comprendre', 'verbe'],
  ['wait', 'attendre', 'verbe'],

  // --- mots-outils ---
  ['but', 'mais', 'outil'],
  ['because', 'parce que', 'outil'],
  ['when', 'quand', 'outil'],
  ['where', 'où', 'outil'],
  ['also', 'aussi', 'outil'],
  ['very', 'très', 'outil'],
  ['much', 'beaucoup', 'outil'],
  ['few', 'peu', 'outil'],
  ['always', 'toujours', 'outil'],
  ['never', 'jamais', 'outil'],
  ['now', 'maintenant', 'outil'],
  ['here', 'ici', 'outil'],
  ['there', 'là-bas', 'outil'],
  ['nothing', 'rien', 'outil'],
  ['something', 'quelque chose', 'outil'],
  ['everything', 'tout', 'outil'],
  ['without', 'sans', 'outil'],
  ['with', 'avec', 'outil'],
  ['between', 'entre', 'outil'],
  ['until', 'jusqu’à', 'outil'],
  ['still', 'encore, toujours', 'outil'],
  ['already', 'déjà', 'outil'],

  // --- salutations et politesse ---
  ['hello', 'bonjour, salut', 'salutation'],
  ['good morning', 'bonjour (matin)', 'salutation'],
  ['good evening', 'bonsoir', 'salutation'],
  ['goodbye', 'au revoir', 'salutation'],
  ['see you later', 'à plus tard', 'salutation'],
  ['please', 's’il vous plaît', 'salutation'],
  ['thank you', 'merci', 'salutation'],
  ['you’re welcome', 'de rien', 'salutation'],
  ['sorry', 'désolé, pardon', 'salutation'],
  ['excuse me', 'excusez-moi', 'salutation'],
  ['nice to meet you', 'enchanté', 'salutation'],

  // --- nombres ---
  ['one', 'un', 'nombre'],
  ['two', 'deux', 'nombre'],
  ['three', 'trois', 'nombre'],
  ['four', 'quatre', 'nombre'],
  ['five', 'cinq', 'nombre'],
  ['six', 'six', 'nombre'],
  ['seven', 'sept', 'nombre'],
  ['eight', 'huit', 'nombre'],
  ['nine', 'neuf', 'nombre'],
  ['ten', 'dix', 'nombre'],
  ['twenty', 'vingt', 'nombre'],
  ['hundred', 'cent', 'nombre'],

  // --- couleurs ---
  ['red', 'rouge', 'couleur', '🔴'],
  ['blue', 'bleu', 'couleur', '🔵'],
  ['green', 'vert', 'couleur', '🟢'],
  ['yellow', 'jaune', 'couleur', '🟡'],
  ['black', 'noir', 'couleur', '⚫'],
  ['white', 'blanc', 'couleur', '⚪'],
  ['orange', 'orange', 'couleur', '🟠'],
  ['pink', 'rose', 'couleur', '🌸'],
  ['brown', 'marron', 'couleur', '🟤'],
  ['grey', 'gris', 'couleur'],

  // --- famille ---
  ['father', 'père', 'famille'],
  ['mother', 'mère', 'famille'],
  ['son', 'fils', 'famille'],
  ['daughter', 'fille (enfant)', 'famille'],
  ['brother', 'frère', 'famille'],
  ['sister', 'sœur', 'famille'],
  ['grandfather', 'grand-père', 'famille'],
  ['grandmother', 'grand-mère', 'famille'],
  ['uncle', 'oncle', 'famille'],
  ['aunt', 'tante', 'famille'],
  ['child', 'enfant', 'famille'],
  ['friend', 'ami', 'famille'],

  // --- nourriture ---
  ['bread', 'pain', 'nourriture', '🍞'],
  ['water', 'eau', 'nourriture', '💧'],
  ['milk', 'lait', 'nourriture', '🥛'],
  ['coffee', 'café', 'nourriture', '☕'],
  ['cheese', 'fromage', 'nourriture', '🧀'],
  ['meat', 'viande', 'nourriture', '🥩'],
  ['fish', 'poisson', 'nourriture', '🐟'],
  ['chicken', 'poulet', 'nourriture', '🍗'],
  ['rice', 'riz', 'nourriture', '🍚'],
  ['egg', 'œuf', 'nourriture', '🥚'],
  ['apple', 'pomme', 'nourriture', '🍎'],
  ['banana', 'banane', 'nourriture', '🍌'],
  ['tomato', 'tomate', 'nourriture', '🍅'],
  ['potato', 'pomme de terre', 'nourriture', '🥔'],
  ['salt', 'sel', 'nourriture', '🧂'],
  ['wine', 'vin', 'nourriture', '🍷'],
  ['glass', 'verre', 'nourriture', '🥤'],

  // --- la maison ---
  ['house', 'maison', 'maison', '🏠'],
  ['door', 'porte', 'maison', '🚪'],
  ['window', 'fenêtre', 'maison', '🪟'],
  ['table', 'table', 'maison'],
  ['chair', 'chaise', 'maison', '🪑'],
  ['bed', 'lit', 'maison', '🛏️'],
  ['kitchen', 'cuisine', 'maison', '🍳'],
  ['bathroom', 'salle de bain', 'maison', '🚿'],
  ['key', 'clé', 'maison', '🔑'],
  ['light', 'lumière', 'maison', '💡'],

  // --- la ville ---
  ['street', 'rue', 'ville', '🛣️'],
  ['shop', 'magasin', 'ville', '🏪'],
  ['market', 'marché', 'ville', '🧺'],
  ['restaurant', 'restaurant', 'ville', '🍽️'],
  ['hotel', 'hôtel', 'ville', '🏨'],
  ['station', 'gare', 'ville', '🚉'],
  ['airport', 'aéroport', 'ville', '🛫'],
  ['hospital', 'hôpital', 'ville', '🏥'],
  ['bank', 'banque', 'ville', '🏦'],
  ['park', 'parc', 'ville', '🌳'],
  ['beach', 'plage', 'ville', '🏖️'],
  ['car', 'voiture', 'ville', '🚗'],
  ['train', 'train', 'ville', '🚆'],
  ['bus', 'bus', 'ville', '🚌'],
  ['plane', 'avion', 'ville', '✈️'],

  // --- le temps ---
  ['Monday', 'lundi', 'temps'],
  ['Tuesday', 'mardi', 'temps'],
  ['Wednesday', 'mercredi', 'temps'],
  ['Thursday', 'jeudi', 'temps'],
  ['Friday', 'vendredi', 'temps'],
  ['Saturday', 'samedi', 'temps'],
  ['Sunday', 'dimanche', 'temps'],
  ['today', 'aujourd’hui', 'temps'],
  ['tomorrow', 'demain', 'temps'],
  ['yesterday', 'hier', 'temps'],
  ['week', 'semaine', 'temps'],
  ['hour', 'heure', 'temps'],

  // --- adjectifs ---
  ['big', 'grand', 'adjectif'],
  ['small', 'petit', 'adjectif'],
  ['good', 'bon', 'adjectif'],
  ['bad', 'mauvais', 'adjectif'],
  ['new', 'neuf, nouveau', 'adjectif'],
  ['old', 'vieux', 'adjectif'],
  ['expensive', 'cher', 'adjectif'],
  ['cheap', 'bon marché', 'adjectif'],
  ['easy', 'facile', 'adjectif'],
  ['hard', 'difficile, dur', 'adjectif'],
  ['hot', 'chaud', 'adjectif'],
  ['cold', 'froid', 'adjectif'],
  ['happy', 'heureux', 'adjectif'],
  ['tired', 'fatigué', 'adjectif'],

  // --- le corps ---
  ['head', 'tête', 'corps'],
  ['eye', 'œil', 'corps', '👁️'],
  ['nose', 'nez', 'corps', '👃'],
  ['mouth', 'bouche', 'corps', '👄'],
  ['ear', 'oreille', 'corps', '👂'],
  ['hand', 'main', 'corps', '✋'],
  ['foot', 'pied', 'corps', '🦶'],
  ['leg', 'jambe', 'corps', '🦵'],
  ['arm', 'bras', 'corps', '💪'],
  ['hair', 'cheveux', 'corps'],
];

export const words = RAW.map(([en, fr, group, art]) => ({
  id: `w-${en.replace(/[\s’]/g, '-')}`,
  en,
  fr,
  group,
  art,
}));

const byGroup = (group) => words.filter((word) => word.group === group);

export const GROUP_LABELS = {
  verbe: 'Verbes',
  outil: 'Mots-outils',
  salutation: 'Salutations',
  nombre: 'Nombres',
  couleur: 'Couleurs',
  famille: 'Famille',
  nourriture: 'Nourriture',
  maison: 'La maison',
  ville: 'En ville',
  temps: 'Le temps',
  adjectif: 'Adjectifs',
  corps: 'Le corps',
};

/** Themes where a picture identifies the word on its own. */
const VISUAL_GROUPS = new Set(['couleur', 'nourriture', 'maison', 'ville', 'corps']);

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Un francophone connaît déjà des milliers de mots anglais sans le savoir : ' +
    'huit siècles d’emprunts au français ont laissé un vocabulaire commun ' +
    'considérable. Le piège est que ce vocabulaire-là est le registre soutenu, ' +
    'pas celui qu’on entend au quotidien.',
  blocks: [
    {
      kind: 'text',
      title: 'Le mot français existe — mais on dit l’autre',
      body: [
        'L’anglais possède presque toujours deux mots pour la même idée : un mot ' +
          'court d’origine germanique, et un mot long venu du français. Les deux ' +
          'sont corrects, mais l’un se dit et l’autre s’écrit.',
        'commence et start, purchase et buy, respond et answer, request et ask : ' +
          'à chaque fois, c’est le mot que vous ne reconnaissez pas qui est le plus ' +
          'fréquent à l’oral.',
      ],
    },
    {
      kind: 'table',
      title: 'Le mot qu’on comprend, le mot qu’on dit',
      intro: 'Apprenez la colonne de droite : c’est celle qu’on entend.',
      head: ['Vous reconnaissez', 'On dit plutôt', 'Sens'],
      rows: [
        ['commence', 'start, begin', 'commencer'],
        ['purchase', 'buy', 'acheter'],
        ['respond', 'answer', 'répondre'],
        ['request', 'ask', 'demander'],
        ['comprehend', 'understand', 'comprendre'],
        ['assist', 'help', 'aider'],
        ['obtain', 'get', 'obtenir'],
        ['depart', 'leave', 'partir'],
        ['reside', 'live', 'habiter'],
        ['sufficient', 'enough', 'assez'],
      ],
    },
    {
      kind: 'rules',
      title: 'Les correspondances régulières',
      intro:
        'Pour la moitié soutenue du vocabulaire, les terminaisons se répondent ' +
        'presque toujours. C’est autant de mots à ne pas apprendre.',
      rows: [
        { when: '-tion → -tion', then: 'identique, ou presque', ex: 'station', gloss: 'gare, station' },
        { when: '-té → -ty', then: 'liberté, université, cité', ex: 'city', gloss: 'ville' },
        { when: '-ment (nom) → -ment', then: 'gouvernement, mouvement', ex: 'movement', gloss: 'mouvement' },
        { when: '-eur → -or', then: 'docteur, acteur, moteur', ex: 'doctor', gloss: 'médecin' },
        { when: '-aire → -ary', then: 'nécessaire, ordinaire', ex: 'necessary', gloss: 'nécessaire' },
        { when: '-ique → -ic(al)', then: 'musique, politique', ex: 'music', gloss: 'musique' },
      ],
      note:
        'Attention : la ressemblance n’est pas une garantie. Une trentaine de mots ' +
        'très courants ressemblent au français et veulent dire autre chose — ils ' +
        'font l’objet du niveau 3.',
    },
    {
      kind: 'examples',
      title: 'Les dix verbes à connaître avant tout',
      intro: 'Ils sont courts, irréguliers, et présents dans presque chaque phrase.',
      items: [
        { target: 'be', gloss: 'être' },
        { target: 'have', gloss: 'avoir' },
        { target: 'do', gloss: 'faire (et auxiliaire des questions)' },
        { target: 'go', gloss: 'aller' },
        { target: 'get', gloss: 'obtenir, devenir, recevoir' },
        { target: 'make', gloss: 'fabriquer' },
        { target: 'take', gloss: 'prendre' },
        { target: 'know', gloss: 'savoir, connaître' },
        { target: 'say', gloss: 'dire' },
        { target: 'come', gloss: 'venir' },
      ],
    },
    {
      kind: 'examples',
      title: 'Ce qu’on dit tous les jours',
      intro: 'Des formules toutes faites, à employer telles quelles.',
      items: [
        { target: 'hello', gloss: 'bonjour, salut' },
        { target: 'please', gloss: 's’il vous plaît' },
        { target: 'thank you', gloss: 'merci' },
        { target: 'you’re welcome', gloss: 'de rien' },
        { target: 'excuse me', gloss: 'excusez-moi' },
        { target: 'sorry', gloss: 'désolé, pardon' },
        { target: 'I don’t understand', gloss: 'je ne comprends pas' },
        { target: 'nice to meet you', gloss: 'enchanté' },
        { target: 'see you later', gloss: 'à plus tard' },
      ],
    },
    {
      kind: 'table',
      title: 'Les thèmes couverts par les exercices',
      head: ['Thème', 'Exemples'],
      rows: [
        ['Salutations', 'hello, please, thank you, sorry'],
        ['Nombres', 'one, two, three… ten, twenty, hundred'],
        ['Couleurs', 'red, blue, green, yellow, black'],
        ['Famille', 'father, mother, brother, daughter'],
        ['Nourriture', 'bread, water, cheese, chicken, apple'],
        ['La maison', 'door, window, table, bed, key'],
        ['En ville', 'street, shop, station, hotel, car'],
        ['Le temps', 'Monday, today, tomorrow, week'],
        ['Adjectifs', 'big, small, cheap, easy, cold'],
        ['Le corps', 'head, eye, hand, foot, arm'],
      ],
    },
    {
      kind: 'note',
      body:
        'Comment retenir : par petits paquets de sept, toujours dans une phrase. ' +
        'Et prononcez à voix haute — en anglais, un mot appris uniquement à l’écrit ' +
        'ne sera reconnu ni à l’oreille, ni par votre interlocuteur.',
    },
  ],
};

/**
 * Version arabe. La leçon française repose entièrement sur les emprunts
 * français de l'anglais — un levier qui n'existe pas si le lecteur ne parle
 * pas français. Elle est donc reformulée : le levier devient la distinction
 * mot court parlé / mot long écrit, qui vaut pour tout le monde, et les
 * correspondances françaises deviennent un bonus conditionnel.
 */
export const lessonAr = {
  intro:
    'للإنجليزية كلمتان لكل فكرة تقريباً: كلمة قصيرة تُقال، وكلمة طويلة ' +
    'تُكتب. من يعرف الفرنسية يتعرّف على الطويلة فوراً — لكنها ليست التي ' +
    'تُسمع. والقصيرة هي التي يجب تعلّمها أولاً.',
  blocks: [
    {
      kind: 'text',
      title: 'الكلمة التي تُقال ليست الكلمة التي تُفهم',
      body: [
        'تملك الإنجليزية دائماً تقريباً كلمتين للمعنى نفسه: واحدة قصيرة ' +
          'جرمانية الأصل، وأخرى طويلة جاءت من الفرنسية واللاتينية. كلتاهما ' +
          'صحيحة، لكن إحداهما تُقال والأخرى تُكتب.',
        'commence وstart، purchase وbuy، respond وanswer، request وask: في كل ' +
          'مرّة، الكلمة القصيرة هي الأكثر تواتراً في الكلام.',
        'وإن كنت متمدرساً بالفرنسية، فالكلمة الطويلة مجانية لك سلفاً. ركّز ' +
          'جهدك إذن على العمود الأيمن من الجدول التالي.',
      ],
    },
    {
      kind: 'table',
      title: 'ما تفهمه، وما يُقال فعلاً',
      intro: 'تعلّم العمود الأوسط: هو الذي تسمعه.',
      head: ['تتعرّف عليها', 'لكن يُقال', 'المعنى'],
      rows: [
        ['commence', 'start, begin', 'يبدأ'],
        ['purchase', 'buy', 'يشتري'],
        ['respond', 'answer', 'يجيب'],
        ['request', 'ask', 'يطلب'],
        ['comprehend', 'understand', 'يفهم'],
        ['assist', 'help', 'يساعد'],
        ['obtain', 'get', 'يحصل على'],
        ['depart', 'leave', 'يغادر'],
        ['reside', 'live', 'يسكن'],
        ['sufficient', 'enough', 'كافٍ'],
      ],
    },
    {
      kind: 'rules',
      title: 'التقابلات المنتظمة مع الفرنسية',
      intro:
        'إن كنت تعرف الفرنسية، فنصف المفردات الرصينة مجاني: هذه النهايات ' +
        'تتجاوب دائماً تقريباً.',
      rows: [
        { when: 'tion- ← tion-', then: 'مطابقة أو تكاد', ex: 'station', gloss: 'محطة' },
        { when: 'té- ← ty-', then: 'liberté, université', ex: 'city', gloss: 'مدينة' },
        { when: 'eur- ← or-', then: 'docteur, acteur', ex: 'doctor', gloss: 'طبيب' },
        { when: 'aire- ← ary-', then: 'nécessaire, ordinaire', ex: 'necessary', gloss: 'ضروري' },
        { when: 'ique- ← ic-', then: 'musique, politique', ex: 'music', gloss: 'موسيقى' },
      ],
      note:
        'انتباه: التشابه ليس ضماناً. نحو ثلاثين كلمة شائعة تشبه الفرنسية وتعني ' +
        'شيئاً آخر — وهي موضوع المستوى الثالث.',
    },
    {
      kind: 'examples',
      title: 'الأفعال العشرة قبل كل شيء',
      intro: 'قصيرة، وشاذّة، وحاضرة في كل جملة تقريباً.',
      items: [
        { target: 'be', gloss: 'يكون' },
        { target: 'have', gloss: 'يملك' },
        { target: 'do', gloss: 'يفعل (وأداة السؤال)' },
        { target: 'go', gloss: 'يذهب' },
        { target: 'get', gloss: 'يحصل، يصير' },
        { target: 'make', gloss: 'يصنع' },
        { target: 'take', gloss: 'يأخذ' },
        { target: 'know', gloss: 'يعرف' },
        { target: 'say', gloss: 'يقول' },
        { target: 'come', gloss: 'يأتي' },
      ],
    },
    {
      kind: 'examples',
      title: 'ما يُقال كل يوم',
      intro: 'عبارات جاهزة تُستعمل كما هي.',
      items: [
        { target: 'hello', gloss: 'مرحباً' },
        { target: 'please', gloss: 'من فضلك' },
        { target: 'thank you', gloss: 'شكراً' },
        { target: 'you’re welcome', gloss: 'عفواً' },
        { target: 'excuse me', gloss: 'اعذرني' },
        { target: 'sorry', gloss: 'آسف' },
        { target: 'I don’t understand', gloss: 'لا أفهم' },
        { target: 'nice to meet you', gloss: 'تشرّفنا' },
        { target: 'see you later', gloss: 'إلى اللقاء' },
      ],
    },
    {
      kind: 'table',
      title: 'المواضيع التي تغطّيها التمارين',
      head: ['الموضوع', 'أمثلة'],
      rows: [
        ['التحيّات', 'hello, please, thank you, sorry'],
        ['الأعداد', 'one, two, three… ten, twenty'],
        ['الألوان', 'red, blue, green, yellow, black'],
        ['العائلة', 'father, mother, brother, daughter'],
        ['الطعام', 'bread, water, cheese, chicken, apple'],
        ['البيت', 'door, window, table, bed, key'],
        ['في المدينة', 'street, shop, station, hotel, car'],
        ['الزمن', 'Monday, today, tomorrow, week'],
        ['الصفات', 'big, small, cheap, easy, cold'],
        ['الجسم', 'head, eye, hand, foot, arm'],
      ],
    },
    {
      kind: 'note',
      body:
        'كيف تحفظ: بحزم من سبع كلمات، دائماً داخل جملة. وانطق بصوت عالٍ — في ' +
        'الإنجليزية، كلمة تُتعلَّم بالكتابة وحدها لن تتعرّف عليها أذنك، ولن ' +
        'يتعرّف عليها محدّثك.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

const GAPS = [
  ['Good ', ', how are you?', 'morning', 'Bonjour, comment allez-vous ?', ['morning', 'evening', 'night']],
  ['A coffee, ', ' .', 'please', 'Un café, s’il vous plaît.', ['please', 'thanks', 'sorry']],
  ['My ', ' is called Ana.', 'sister', 'Ma sœur s’appelle Ana.', ['sister', 'brother', 'father']],
  ['The house is very ', '.', 'big', 'La maison est très grande.', ['big', 'much', 'very']],
  ['I go to the ', ' to buy bread.', 'shop', 'Je vais au magasin acheter du pain.', ['shop', 'park', 'hotel']],
  ['The car is ', '.', 'red', 'La voiture est rouge.', ['red', 'reds', 'a red']],
  ['Where is the ', '?', 'station', 'Où est la gare ?', ['station', 'stationing', 'stations']],
  ['I like coffee with ', '.', 'milk', 'J’aime le café au lait.', ['milk', 'water', 'wine']],
  ['I need the ', ' to the door.', 'key', 'J’ai besoin de la clé de la porte.', ['key', 'light', 'table']],
  ['I am very ', ' today.', 'tired', 'Je suis très fatigué aujourd’hui.', ['tired', 'hot', 'cheap']],
  ['How much does it ', '?', 'cost', 'Combien ça coûte ?', ['cost', 'costs', 'costing']],
  ['I don’t ', ' anything, sorry.', 'understand', 'Je ne comprends rien, désolé.',
    ['understand', 'understands', 'understanding']],
  ['The train arrives at ', ' o’clock.', 'eight', 'Le train arrive à huit heures.', ['eight', 'night', 'today']],
  ['I would like a ', ' of water.', 'glass', 'Je voudrais un verre d’eau.', ['glass', 'plate', 'cheese']],
];

const SENTENCES = [
  [['My', 'name', 'is', 'Ana'], 'Je m’appelle Ana.', 'Littéralement « mon nom est Ana ».'],
  [['I', 'would', 'like', 'a', 'coffee', 'please'], 'Je voudrais un café, s’il vous plaît.',
    'would like est plus poli que want.'],
  [['The', 'house', 'is', 'very', 'big'], 'La maison est très grande.',
    'very porte sur l’adjectif ; much ne s’emploie pas ainsi.'],
  [['I', 'don’t', 'understand'], 'Je ne comprends pas.',
    'La négation passe par do not, jamais par « I understand not ».'],
  [['Where', 'is', 'the', 'bathroom?'], 'Où sont les toilettes ?',
    'Question en Where + be + sujet.'],
  [['My', 'brother', 'lives', 'in', 'London'], 'Mon frère habite à Londres.',
    'live in, et le -s de la 3ᵉ personne.'],
  [['It', 'is', 'very', 'cold', 'today'], 'Il fait très froid aujourd’hui.',
    'Le temps qu’il fait se dit avec it is.'],
  [['I', 'have', 'two', 'sisters'], 'J’ai deux sœurs.', 'Pas d’article devant le nombre.'],
  [['How', 'much', 'is', 'this?'], 'Combien coûte ceci ?', 'La question la plus utile en magasin.'],
  [['See', 'you', 'later'], 'À plus tard.', 'Formule figée pour se quitter.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...translationQuestions(),
    ...listeningQuestions(),
    ...matchQuestions(),
    ...gapQuestions(),
    ...sentenceQuestions(),
    ...sortQuestions(),
    ...cardQuestions(),
  ]);
}

export function buildKidQuestions() {
  const visual = words.filter((word) => word.art && VISUAL_GROUPS.has(word.group));
  return shuffle([...matchQuestions(visual, 4), ...cardQuestions(visual, { visual: true })]);
}

/**
 * Two different English words can share one French gloss — begin and start are
 * both "commencer". Offered side by side they would be two identical options,
 * one of them wrong for no discernible reason. Deduplicating on the *displayed*
 * text is what prevents that; the correct option is kept first so it always
 * survives.
 */
function uniqueBy(options, textOf) {
  return options.filter(
    (option, index) => options.findIndex((other) => textOf(other) === textOf(option)) === index
  );
}

function translationQuestions() {
  return words.flatMap((word) => {
    const distractors = pickDistractors(word, words, {
      count: 3,
      textOf: (w) => w.en,
      groupOf: (w) => w.group,
    });

    return [
      {
        type: 'qcm',
        id: `en-fr-${word.id}`,
        kicker: 'Que veut dire ce mot ?',
        prompt: { text: word.en, lang: LANG },
        audio: { text: word.en, lang: LANG },
        options: uniqueBy(
          [
            { text: word.fr, correct: true },
            ...distractors.map((other) => ({
              text: other.fr,
              why: t('explain.saidThenMeans', { a: other.fr, b: other.en, c: word.en, d: word.fr }),
            })),
          ],
          (option) => option.text
        ),
        explain: t('explain.equals', { a: word.en, b: word.fr }),
        reviewLabel: word.en,
        reviewLang: LANG,
      },
      {
        type: 'qcm',
        id: `fr-en-${word.id}`,
        kicker: 'Comment dit-on en anglais ?',
        prompt: { text: word.fr },
        options: uniqueBy(
          [
            { text: word.en, lang: LANG, correct: true },
            ...distractors.map((other) => ({
              text: other.en,
              lang: LANG,
              why: t('explain.meansForSay', { a: other.en, b: other.fr, c: word.fr, d: word.en }),
            })),
          ],
          (option) => option.text
        ),
        explain: t('explain.equals', { a: word.fr, b: word.en }),
        reviewLabel: word.en,
        reviewLang: LANG,
      },
    ];
  });
}

function listeningQuestions() {
  const pool = words.filter((word) => word.en.length >= 4 && !word.en.includes(' '));
  return sample(pool, 24).map((word) => {
    const distractors = pickDistractors(word, pool, {
      count: 3,
      textOf: (w) => w.en,
      groupOf: (w) => w.group,
    });
    return {
      type: 'listen',
      id: `en-hear-${word.id}`,
      mode: 'choose',
      kicker: 'Quel mot entendez-vous ?',
      audio: { text: word.en, lang: LANG },
      options: shuffle([
        { text: word.en, lang: LANG, correct: true },
        ...distractors.map((other) => ({
          text: other.en,
          lang: LANG,
          why: t('explain.notPronounced', { a: other.en, b: other.fr }),
        })),
      ]),
      explain: t('explain.equals', { a: word.en, b: word.fr }),
      reviewLabel: word.en,
      reviewLang: LANG,
    };
  });
}

function matchQuestions(pool = words, size = 5) {
  const groups = [...new Set(pool.map((word) => word.group))];
  return groups.flatMap((group) => {
    const list = pool.filter((word) => word.group === group);
    if (list.length < 4) return [];
    const chunks = [];
    for (let i = 0; i + 4 <= list.length; i += size) {
      const slice = list.slice(i, i + size);
      if (slice.length < 4) break;
      const visual = VISUAL_GROUPS.has(group) && slice.every((word) => word.art);
      chunks.push({
        type: 'match',
        id: `en-match-${group}-${i}`,
        kicker: visual ? 'Reliez chaque image à son mot' : 'Reliez chaque mot à sa traduction',
        pairs: slice.map((word) => ({
          a: visual ? { text: word.fr, art: word.art } : { text: word.fr },
          b: { text: word.en, lang: LANG },
        })),
        explain: t('explain.theme', { a: GROUP_LABELS[group] || group }),
        reviewLabel: GROUP_LABELS[group] || group,
      });
    }
    return chunks;
  });
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, translation, options], index) => ({
    type: 'gap',
    id: `en-vocab-gap-${index}`,
    kicker: 'Complétez la phrase',
    before,
    after,
    answer,
    lang: LANG,
    translation,
    options: options.map((text) => ({ text })),
    explain: t('explain.dash', { a: `${before}${answer}${after}`, b: tc(translation) }),
    reviewLabel: answer,
    reviewLang: LANG,
  }));
}

function sentenceQuestions() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `en-vocab-build-${answer.join('-')}`,
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

function sortQuestions() {
  const themes = ['couleur', 'nourriture', 'famille', 'ville', 'corps', 'temps'];
  return [0, 1].map((round) => {
    const chosen = sample(themes, 3);
    return {
      type: 'sort',
      id: `en-sort-themes-${round}`,
      kicker: 'À quel thème appartient ce mot ?',
      categories: chosen.map((group) => ({ id: group, label: GROUP_LABELS[group] })),
      items: chosen.flatMap((group) =>
        sample(byGroup(group), 3).map((word) => ({
          id: word.id,
          text: word.en,
          lang: LANG,
          gloss: word.fr,
          cat: group,
          why:
            `« ${word.en} » veut dire « ${word.fr} » : c’est du vocabulaire ` +
            `« ${GROUP_LABELS[group].toLowerCase()} ».`,
        }))
      ),
      explain: 'Ranger un mot par thème, c’est ce qui permet de le retrouver au bon moment.',
      reviewLabel: chosen.map((g) => GROUP_LABELS[g]).join(', '),
    };
  });
}

function cardQuestions(pool = words, { visual = false } = {}) {
  return sample(pool, Math.min(30, pool.length)).map((word) => {
    const fromEnglish = Math.random() < 0.5;
    const front = visual
      ? { text: word.fr, art: word.art }
      : fromEnglish
        ? { text: word.en, lang: LANG }
        : { text: word.fr };

    return {
      type: 'flashcard',
      id: `en-card-${word.id}`,
      front,
      back: visual || fromEnglish ? { text: word.fr } : { text: word.en, lang: LANG },
      hint: visual ? null : fromEnglish ? 'Que veut dire ce mot ?' : 'Comment le dit-on ?',
      note: visual ? word.en : GROUP_LABELS[word.group],
      audio: { text: word.en, lang: LANG },
      reviewLabel: word.en,
      reviewLang: LANG,
    };
  });
}
