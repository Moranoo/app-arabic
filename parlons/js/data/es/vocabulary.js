/**
 * Spanish level 1 — essential vocabulary, by frequency then by theme.
 *
 * Frequency first is not a stylistic choice: the three hundred commonest words
 * cover most of an ordinary conversation, so they buy far more comprehension
 * per hour than any themed list. Themes come second, because that is how words
 * are actually retrieved when you need them ("I'm in a shop, I need…").
 *
 * The `group` field on every entry is what the distractor generator uses to
 * build tempting wrong answers: a colour is offered against other colours.
 */

import { shuffle, sample } from '../../engine/random.js';
import { pickDistractors } from '../../engine/distractors.js';
import { t, tc } from '../../i18n.js';

const LANG = 'es';

/**
 * Version arabe. La leçon française vend la proximité français/espagnol ;
 * celle-ci vend la proximité arabe/espagnol, qui est réelle et plus rentable,
 * et renvoie au niveau 3 pour l'exploiter à fond.
 */
export const lessonAr = {
  intro:
    'من يعرف الفرنسية يبدأ الإسبانية بأفضلية كبيرة: آلاف الكلمات متشابهة، ' +
    'والفروق تتبع قواعد منتظمة. ومن يعرف العربية يملك أفضلية ثانية، أقلّ ' +
    'شهرة وأشدّ نفعاً — لكن الأهمّ أولاً: تعلّم الكلمات الصحيحة قبل غيرها.',
  blocks: [
    {
      kind: 'text',
      title: 'لماذا التواتر أولاً',
      body: [
        'الكلمات ليست متساوية في الفائدة. حفنة من الأفعال وأدوات الربط تعود في ' +
          'كل جملة تقريباً، بينما معظم القاموس لا يظهر في الكلام أبداً.',
        'تعلّم ثلاثمائة كلمة مختارة بالتواتر يتيح متابعة محادثة عادية أسرع ' +
          'بكثير من ثلاثمائة كلمة مختارة بالموضوع. والمواضيع تأتي بعد ذلك، لأن ' +
          'هكذا تُستعاد الكلمة عند الحاجة: في السوق، في المحطة، على المائدة.',
      ],
    },
    {
      kind: 'rules',
      title: 'التقابلات المنتظمة مع الفرنسية',
      intro:
        'إن كنت متمدرساً بالفرنسية، هذه النهايات تتجاوب دائماً تقريباً، وهي ' +
        'أسرع اختصار نحو الإسبانية.',
      rows: [
        { when: 'tion- ← ción-', then: 'station, nation, attention', ex: 'estación', gloss: 'محطة' },
        { when: 'té- ← dad-', then: 'liberté, université', ex: 'ciudad', gloss: 'مدينة' },
        { when: 'ment- ← mente-', then: 'الظروف، بلا استثناء', ex: 'rápidamente', gloss: 'بسرعة' },
        { when: 'eur- ← or-', then: 'professeur, docteur', ex: 'profesor', gloss: 'أستاذ' },
        { when: 'ique- ← ico-', then: 'musique, politique', ex: 'música', gloss: 'موسيقى' },
        {
          when: 's + ساكن ← es-',
          then: 'الإسبانية لا تبدأ أبداً بـ s متبوعة بساكن',
          ex: 'especial',
          gloss: 'خاصّ',
        },
      ],
      note:
        'انتباه: التشابه ليس ضماناً. بضع كلمات شائعة جداً تشبه الفرنسية وتعني ' +
        'شيئاً آخر — وهي موضوع المستوى الثالث.',
    },
    {
      kind: 'text',
      title: 'وأفضليتك أنت',
      body: [
        'العربية هي المصدر الثاني لمفردات الإسبانية بعد اللاتينية. azúcar من ' +
          '«السكر»، aceite من «الزيت»، arroz من «الرز»، almacén من «المخزن». ' +
          'أنت تعرف هذه الكلمات سلفاً دون أن تكون تعلّمتها.',
        'مستوى كامل مخصّص لهذا في المستوى الثالث: «كلمات إسبانية من أصل عربي». ' +
          'ابدأ به مبكراً، فهو أسرع مردود في المسار.',
      ],
    },
    {
      kind: 'examples',
      title: 'الأفعال العشرة قبل كل شيء',
      intro: 'بهذه وحدها تمسك محادثة. استمع إلى كل واحد.',
      items: [
        { target: 'ser', gloss: 'كان (الهويّة)' },
        { target: 'estar', gloss: 'كان (المكان والحال)' },
        { target: 'tener', gloss: 'يملك' },
        { target: 'hacer', gloss: 'يفعل' },
        { target: 'ir', gloss: 'يذهب' },
        { target: 'poder', gloss: 'يستطيع' },
        { target: 'querer', gloss: 'يريد، يحبّ' },
        { target: 'saber', gloss: 'يعرف' },
        { target: 'decir', gloss: 'يقول' },
        { target: 'ver', gloss: 'يرى' },
      ],
    },
    {
      kind: 'examples',
      title: 'ما يُقال كل يوم',
      intro: 'عبارات جاهزة تُستعمل كما هي.',
      items: [
        { target: 'hola', gloss: 'مرحباً' },
        { target: 'buenos días', gloss: 'صباح الخير' },
        { target: 'por favor', gloss: 'من فضلك' },
        { target: 'gracias', gloss: 'شكراً' },
        { target: 'de nada', gloss: 'عفواً' },
        { target: 'perdón', gloss: 'المعذرة' },
        { target: '¿cómo estás?', gloss: 'كيف حالك؟' },
        { target: 'no entiendo', gloss: 'لا أفهم' },
        { target: 'hasta luego', gloss: 'إلى اللقاء' },
      ],
    },
    {
      kind: 'table',
      title: 'المواضيع التي تغطّيها التمارين',
      intro: 'بعد ترسيخ الكلمات الشائعة، تُرتَّب المفردات حسب الموقف.',
      head: ['الموضوع', 'أمثلة'],
      rows: [
        ['التحيّات', 'hola, gracias, por favor, perdón'],
        ['الأعداد', 'uno, dos, tres… diez, veinte, cien'],
        ['الألوان', 'rojo, azul, verde, amarillo, negro'],
        ['العائلة', 'padre, madre, hermano, hija, abuela'],
        ['الطعام', 'pan, agua, queso, pollo, manzana'],
        ['البيت', 'puerta, ventana, mesa, cama, llave'],
        ['في المدينة', 'calle, tienda, estación, hotel, coche'],
        ['الزمن', 'lunes, hoy, mañana, ayer, semana'],
        ['الصفات', 'grande, pequeño, caro, fácil, frío'],
        ['الجسم', 'cabeza, ojo, mano, pie, brazo'],
      ],
    },
    {
      kind: 'note',
      body:
        'كيف تحفظ: بحزم من سبع كلمات، دائماً داخل جملة، ولا تحفظ قائمة معزولة ' +
        'أبداً. كلمة تُصادَف خمس مرّات في خمسة سياقات مختلفة تُكتسب؛ والكلمة ' +
        'نفسها تُقرأ عشرين مرّة في عمود لا تُكتسب.',
    },
  ],
};

/* ------------------------------------------------------------------ words */

/** [es, fr, group, emoji?] */
const RAW = [
  // --- verbes les plus fréquents ---
  ['ser', 'être (essence)', 'verbe'],
  ['estar', 'être (état, lieu)', 'verbe'],
  ['tener', 'avoir', 'verbe'],
  ['hacer', 'faire', 'verbe'],
  ['poder', 'pouvoir', 'verbe'],
  ['decir', 'dire', 'verbe'],
  ['ir', 'aller', 'verbe'],
  ['ver', 'voir', 'verbe'],
  ['dar', 'donner', 'verbe'],
  ['saber', 'savoir', 'verbe'],
  ['querer', 'vouloir, aimer', 'verbe'],
  ['llegar', 'arriver', 'verbe'],
  ['hablar', 'parler', 'verbe'],
  ['llevar', 'porter, emmener', 'verbe'],
  ['dejar', 'laisser', 'verbe'],
  ['encontrar', 'trouver', 'verbe'],
  ['llamar', 'appeler', 'verbe'],
  ['venir', 'venir', 'verbe'],
  ['pensar', 'penser', 'verbe'],
  ['salir', 'sortir', 'verbe'],
  ['volver', 'revenir', 'verbe'],
  ['tomar', 'prendre', 'verbe'],
  ['vivir', 'vivre, habiter', 'verbe'],
  ['trabajar', 'travailler', 'verbe'],
  ['comer', 'manger', 'verbe'],
  ['beber', 'boire', 'verbe'],
  ['comprar', 'acheter', 'verbe'],
  ['necesitar', 'avoir besoin de', 'verbe'],
  ['empezar', 'commencer', 'verbe'],
  ['esperar', 'attendre, espérer', 'verbe'],
  ['entender', 'comprendre', 'verbe'],
  ['costar', 'coûter', 'verbe'],

  // --- mots-outils ---
  ['pero', 'mais', 'outil'],
  ['porque', 'parce que', 'outil'],
  ['cuando', 'quand', 'outil'],
  ['donde', 'où', 'outil'],
  ['también', 'aussi', 'outil'],
  ['muy', 'très', 'outil'],
  ['mucho', 'beaucoup', 'outil'],
  ['poco', 'peu', 'outil'],
  ['siempre', 'toujours', 'outil'],
  ['nunca', 'jamais', 'outil'],
  ['ahora', 'maintenant', 'outil'],
  ['aquí', 'ici', 'outil'],
  ['allí', 'là-bas', 'outil'],
  ['nada', 'rien', 'outil'],
  ['algo', 'quelque chose', 'outil'],
  ['todo', 'tout', 'outil'],
  ['sin', 'sans', 'outil'],
  ['con', 'avec', 'outil'],
  ['entre', 'entre', 'outil'],
  ['hasta', 'jusqu’à', 'outil'],

  // --- salutations et politesse ---
  // No pictures on greetings or family: neither theme is in VISUAL_GROUPS,
  // because no drawing distinguishes "hola" from "adiós" or a son from a
  // brother. Carrying emoji here would only be dead — and misleading — data.
  ['hola', 'salut, bonjour', 'salutation'],
  ['buenos días', 'bonjour (matin)', 'salutation'],
  ['buenas tardes', 'bonjour (après-midi)', 'salutation'],
  ['buenas noches', 'bonsoir, bonne nuit', 'salutation'],
  ['adiós', 'au revoir', 'salutation'],
  ['hasta luego', 'à plus tard', 'salutation'],
  ['por favor', 's’il vous plaît', 'salutation'],
  ['gracias', 'merci', 'salutation'],
  ['de nada', 'de rien', 'salutation'],
  ['perdón', 'pardon', 'salutation'],
  ['lo siento', 'je suis désolé', 'salutation'],
  ['mucho gusto', 'enchanté', 'salutation'],

  // --- nombres ---
  ['uno', 'un', 'nombre'],
  ['dos', 'deux', 'nombre'],
  ['tres', 'trois', 'nombre'],
  ['cuatro', 'quatre', 'nombre'],
  ['cinco', 'cinq', 'nombre'],
  ['seis', 'six', 'nombre'],
  ['siete', 'sept', 'nombre'],
  ['ocho', 'huit', 'nombre'],
  ['nueve', 'neuf', 'nombre'],
  ['diez', 'dix', 'nombre'],
  ['veinte', 'vingt', 'nombre'],
  ['cien', 'cent', 'nombre'],

  // --- couleurs ---
  ['rojo', 'rouge', 'couleur', '🔴'],
  ['azul', 'bleu', 'couleur', '🔵'],
  ['verde', 'vert', 'couleur', '🟢'],
  ['amarillo', 'jaune', 'couleur', '🟡'],
  ['negro', 'noir', 'couleur', '⚫'],
  ['blanco', 'blanc', 'couleur', '⚪'],
  ['gris', 'gris', 'couleur'],
  ['naranja', 'orange', 'couleur', '🟠'],
  ['rosa', 'rose', 'couleur', '🌸'],
  ['marrón', 'marron', 'couleur', '🟤'],

  // --- famille ---
  ['padre', 'père', 'famille'],
  ['madre', 'mère', 'famille'],
  ['hijo', 'fils', 'famille'],
  ['hija', 'fille (enfant)', 'famille'],
  ['hermano', 'frère', 'famille'],
  ['hermana', 'sœur', 'famille'],
  ['abuelo', 'grand-père', 'famille'],
  ['abuela', 'grand-mère', 'famille'],
  ['tío', 'oncle', 'famille'],
  ['tía', 'tante', 'famille'],
  ['bebé', 'bébé', 'famille'],
  ['amigo', 'ami', 'famille'],

  // --- nourriture ---
  ['pan', 'pain', 'nourriture', '🍞'],
  ['agua', 'eau', 'nourriture', '💧'],
  ['leche', 'lait', 'nourriture', '🥛'],
  ['café', 'café', 'nourriture', '☕'],
  ['queso', 'fromage', 'nourriture', '🧀'],
  ['carne', 'viande', 'nourriture', '🥩'],
  ['pescado', 'poisson', 'nourriture', '🐟'],
  ['pollo', 'poulet', 'nourriture', '🍗'],
  ['arroz', 'riz', 'nourriture', '🍚'],
  ['huevo', 'œuf', 'nourriture', '🥚'],
  ['manzana', 'pomme', 'nourriture', '🍎'],
  ['plátano', 'banane', 'nourriture', '🍌'],
  ['tomate', 'tomate', 'nourriture', '🍅'],
  ['patata', 'pomme de terre', 'nourriture', '🥔'],
  ['sal', 'sel', 'nourriture', '🧂'],
  ['azúcar', 'sucre', 'nourriture'],
  ['vino', 'vin', 'nourriture', '🍷'],
  ['vaso', 'verre', 'nourriture', '🥤'],

  // --- la maison ---
  ['casa', 'maison', 'maison', '🏠'],
  ['puerta', 'porte', 'maison', '🚪'],
  ['ventana', 'fenêtre', 'maison', '🪟'],
  // No emoji for "mesa": the only plausible one is the chair glyph, already
  // taken by "silla" — an ambiguous picture teaches the wrong word.
  ['mesa', 'table', 'maison'],
  ['silla', 'chaise', 'maison', '🪑'],
  ['cama', 'lit', 'maison', '🛏️'],
  ['cocina', 'cuisine', 'maison', '🍳'],
  ['baño', 'salle de bain', 'maison', '🚿'],
  ['llave', 'clé', 'maison', '🔑'],
  ['luz', 'lumière', 'maison', '💡'],

  // --- la ville ---
  ['calle', 'rue', 'ville', '🛣️'],
  ['tienda', 'magasin', 'ville', '🏪'],
  ['mercado', 'marché', 'ville', '🧺'],
  ['restaurante', 'restaurant', 'ville', '🍽️'],
  ['hotel', 'hôtel', 'ville', '🏨'],
  ['estación', 'gare', 'ville', '🚉'],
  ['aeropuerto', 'aéroport', 'ville', '🛫'],
  ['hospital', 'hôpital', 'ville', '🏥'],
  ['farmacia', 'pharmacie', 'ville', '💊'],
  ['banco', 'banque', 'ville', '🏦'],
  ['parque', 'parc', 'ville', '🌳'],
  ['playa', 'plage', 'ville', '🏖️'],
  ['coche', 'voiture', 'ville', '🚗'],
  ['tren', 'train', 'ville', '🚆'],
  ['autobús', 'bus', 'ville', '🚌'],
  ['avión', 'avion', 'ville', '✈️'],

  // --- le temps ---
  ['lunes', 'lundi', 'temps'],
  ['martes', 'mardi', 'temps'],
  ['miércoles', 'mercredi', 'temps'],
  ['jueves', 'jeudi', 'temps'],
  ['viernes', 'vendredi', 'temps'],
  ['sábado', 'samedi', 'temps'],
  ['domingo', 'dimanche', 'temps'],
  ['hoy', 'aujourd’hui', 'temps'],
  ['mañana', 'demain, matin', 'temps'],
  ['ayer', 'hier', 'temps'],
  ['semana', 'semaine', 'temps'],
  ['hora', 'heure', 'temps'],

  // --- adjectifs ---
  ['grande', 'grand', 'adjectif'],
  ['pequeño', 'petit', 'adjectif'],
  ['bueno', 'bon', 'adjectif'],
  ['malo', 'mauvais', 'adjectif'],
  ['nuevo', 'neuf, nouveau', 'adjectif'],
  ['viejo', 'vieux', 'adjectif'],
  ['caro', 'cher', 'adjectif'],
  ['barato', 'bon marché', 'adjectif'],
  ['fácil', 'facile', 'adjectif'],
  ['difícil', 'difficile', 'adjectif'],
  ['caliente', 'chaud', 'adjectif'],
  ['frío', 'froid', 'adjectif'],
  ['feliz', 'heureux', 'adjectif'],
  ['cansado', 'fatigué', 'adjectif'],

  // --- le corps ---
  // 🧠 reads as "cerveau", not "tête" — better no picture than a wrong one.
  ['cabeza', 'tête', 'corps'],
  ['ojo', 'œil', 'corps', '👁️'],
  ['nariz', 'nez', 'corps', '👃'],
  ['boca', 'bouche', 'corps', '👄'],
  ['oreja', 'oreille', 'corps', '👂'],
  ['mano', 'main', 'corps', '✋'],
  ['pie', 'pied', 'corps', '🦶'],
  ['pierna', 'jambe', 'corps', '🦵'],
  ['brazo', 'bras', 'corps', '💪'],
  ['pelo', 'cheveux', 'corps'],
];

export const words = RAW.map(([es, fr, group, art]) => ({
  id: `w-${es.replace(/\s/g, '-')}`,
  es,
  fr,
  group,
  art,
}));

const byGroup = (group) => words.filter((word) => word.group === group);

/**
 * Themes where a picture identifies the word on its own.
 * Family and adjectives are deliberately excluded: no drawing distinguishes
 * "hijo" from "hermano", so an image match there would test guessing.
 */
const VISUAL_GROUPS = new Set(['couleur', 'nourriture', 'maison', 'ville', 'corps']);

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

/* ----------------------------------------------------------------- lesson */

export const lesson = {
  intro:
    'Un francophone part avec une avance considérable en espagnol : des milliers ' +
    'de mots se ressemblent, et les différences suivent des règles régulières. ' +
    'Reste à apprendre les bons mots en premier — ceux qui reviennent sans arrêt.',
  blocks: [
    {
      kind: 'text',
      title: 'Pourquoi la fréquence d’abord',
      body: [
        'Les mots ne servent pas tous autant. Une poignée de verbes et de mots-outils ' +
          'revient dans presque chaque phrase, tandis que la majorité du dictionnaire ' +
          'n’apparaît quasiment jamais à l’oral.',
        'Apprendre trois cents mots choisis par fréquence permet de suivre une ' +
          'conversation ordinaire bien plus vite que trois cents mots choisis par thème. ' +
          'Les thèmes viennent ensuite, parce que c’est ainsi qu’on retrouve un mot ' +
          'quand on en a besoin : au marché, à la gare, à table.',
      ],
    },
    {
      kind: 'rules',
      title: 'Les correspondances régulières',
      intro:
        'Quand ces terminaisons se répondent, le mot est presque toujours transparent. ' +
        'C’est le raccourci le plus rentable du français vers l’espagnol.',
      rows: [
        { when: '-tion → -ción', then: 'station, nation, attention', ex: 'estación', gloss: 'gare, station' },
        { when: '-té → -dad', then: 'liberté, université, cité', ex: 'ciudad', gloss: 'ville' },
        { when: '-ment → -mente', then: 'les adverbes, sans exception', ex: 'rápidamente', gloss: 'rapidement' },
        { when: '-eur → -or', then: 'professeur, docteur, moteur', ex: 'profesor', gloss: 'professeur' },
        { when: '-aire → -ario', then: 'nécessaire, ordinaire', ex: 'necesario', gloss: 'nécessaire' },
        { when: '-ique → -ico', then: 'musique, politique, classique', ex: 'música', gloss: 'musique' },
        {
          when: 's- + consonne → es-',
          then: 'l’espagnol ne commence jamais par s + consonne',
          ex: 'especial',
          gloss: 'spécial',
        },
      ],
      note:
        'Attention : la ressemblance n’est pas une garantie. Quelques mots très ' +
        'courants ressemblent au français et veulent dire autre chose — ils font ' +
        'l’objet du niveau 3.',
    },
    {
      kind: 'examples',
      title: 'Les dix verbes à connaître avant tout',
      intro: 'Avec ceux-là, on tient déjà une conversation. Écoutez chacun.',
      items: [
        { target: 'ser', gloss: 'être (ce qu’on est)' },
        { target: 'estar', gloss: 'être (où on est, comment on va)' },
        { target: 'tener', gloss: 'avoir' },
        { target: 'hacer', gloss: 'faire' },
        { target: 'ir', gloss: 'aller' },
        { target: 'poder', gloss: 'pouvoir' },
        { target: 'querer', gloss: 'vouloir, aimer' },
        { target: 'saber', gloss: 'savoir' },
        { target: 'decir', gloss: 'dire' },
        { target: 'ver', gloss: 'voir' },
      ],
    },
    {
      kind: 'examples',
      title: 'Ce qu’on dit tous les jours',
      intro: 'Ces formules toutes faites s’emploient telles quelles.',
      items: [
        { target: 'hola', gloss: 'salut, bonjour' },
        { target: 'buenos días', gloss: 'bonjour (le matin)' },
        { target: 'por favor', gloss: 's’il vous plaît' },
        { target: 'gracias', gloss: 'merci' },
        { target: 'de nada', gloss: 'de rien' },
        { target: 'perdón', gloss: 'pardon' },
        { target: '¿cómo estás?', gloss: 'comment vas-tu ?' },
        { target: 'no entiendo', gloss: 'je ne comprends pas' },
        { target: 'hasta luego', gloss: 'à plus tard' },
      ],
    },
    {
      kind: 'table',
      title: 'Les thèmes couverts par les exercices',
      intro: 'Une fois les mots fréquents en place, le vocabulaire se range par situation.',
      head: ['Thème', 'Exemples'],
      rows: [
        ['Salutations', 'hola, gracias, por favor, perdón'],
        ['Nombres', 'uno, dos, tres… diez, veinte, cien'],
        ['Couleurs', 'rojo, azul, verde, amarillo, negro'],
        ['Famille', 'padre, madre, hermano, hija, abuela'],
        ['Nourriture', 'pan, agua, queso, pollo, manzana'],
        ['La maison', 'puerta, ventana, mesa, cama, llave'],
        ['En ville', 'calle, tienda, estación, hotel, coche'],
        ['Le temps', 'lunes, hoy, mañana, ayer, semana'],
        ['Adjectifs', 'grande, pequeño, caro, fácil, frío'],
        ['Le corps', 'cabeza, ojo, mano, pie, brazo'],
      ],
    },
    {
      kind: 'note',
      body:
        'Comment retenir : par petits paquets de sept, toujours dans une phrase, ' +
        'jamais en liste isolée. Un mot rencontré cinq fois dans cinq contextes ' +
        'différents est acquis ; le même mot relu vingt fois dans une colonne ne l’est pas.',
    },
  ],
};

/* -------------------------------------------------------------- sentences */

/** Gap-fill sentences. Everyday, short, and always translated. */
const GAPS = [
  ['Buenos ', ', ¿cómo estás?', 'días', 'Bonjour, comment vas-tu ?', ['días', 'noches', 'tardes']],
  ['Un café, por ', '.', 'favor', 'Un café, s’il vous plaît.', ['favor', 'gracias', 'nada']],
  ['Mi ', ' se llama Ana.', 'hermana', 'Ma sœur s’appelle Ana.', ['hermana', 'hermano', 'padre']],
  ['La casa es muy ', '.', 'grande', 'La maison est très grande.', ['grande', 'mucho', 'muy']],
  ['Voy al ', ' a comprar pan.', 'mercado', 'Je vais au marché acheter du pain.', ['mercado', 'parque', 'hotel']],
  ['El coche es de color ', '.', 'rojo', 'La voiture est de couleur rouge.', ['rojo', 'roja', 'rojos']],
  ['¿Dónde está la ', '?', 'estación', 'Où est la gare ?', ['estación', 'estacion', 'station']],
  ['Me gusta el café con ', '.', 'leche', 'J’aime le café au lait.', ['leche', 'agua', 'vino']],
  ['Necesito la ', ' de la puerta.', 'llave', 'J’ai besoin de la clé de la porte.', ['llave', 'luz', 'mesa']],
  ['Hoy estoy muy ', '.', 'cansado', 'Aujourd’hui je suis très fatigué.', ['cansado', 'caliente', 'barato']],
  ['¿Cuánto ', ' este libro?', 'cuesta', 'Combien coûte ce livre ?', ['cuesta', 'costa', 'cuenta']],
  ['No ', ' nada, lo siento.', 'entiendo', 'Je ne comprends rien, désolé.', ['entiendo', 'entender', 'entiende']],
  ['El tren llega a las ', '.', 'ocho', 'Le train arrive à huit heures.', ['ocho', 'noche', 'hoy']],
  ['Quiero un ', ' de agua.', 'vaso', 'Je voudrais un verre d’eau.', ['vaso', 'plato', 'queso']],
];

/** Sentences to rebuild word by word. */
const SENTENCES = [
  [['Me', 'llamo', 'Ana'], 'Je m’appelle Ana.', 'Littéralement « je m’appelle ». Le verbe est llamarse.'],
  [['Quiero', 'un', 'café', 'por', 'favor'], 'Je voudrais un café, s’il vous plaît.', 'por favor se place en fin de phrase.'],
  [['La', 'casa', 'es', 'muy', 'grande'], 'La maison est très grande.', 'muy porte sur l’adjectif, jamais sur un verbe.'],
  [['No', 'entiendo', 'nada'], 'Je ne comprends rien.', 'La double négation no… nada est obligatoire en espagnol.'],
  [['¿Dónde', 'está', 'el', 'baño?'], 'Où sont les toilettes ?', 'Un lieu appelle estar, jamais ser.'],
  [['Mi', 'hermano', 'vive', 'en', 'Madrid'], 'Mon frère habite à Madrid.', 'vivir en, et non vivir a.'],
  [['Hoy', 'hace', 'mucho', 'frío'], 'Aujourd’hui il fait très froid.', 'Le temps qu’il fait se dit avec hacer.'],
  [['El', 'tren', 'llega', 'a', 'las', 'ocho'], 'Le train arrive à huit heures.', 'a las + heure, au féminin pluriel.'],
  [['Tengo', 'dos', 'hermanas'], 'J’ai deux sœurs.', 'tener sans article devant le nombre.'],
  [['¿Cuánto', 'cuesta', 'esto?'], 'Combien ça coûte ?', 'La question la plus utile dans un magasin.'],
];

/* --------------------------------------------------------------- builders */

export function buildQuestions() {
  return shuffle([
    ...translationQuestions(),
    ...listeningQuestions(),
    ...matchQuestions(),
    ...gapQuestions(),
    ...buildQuestionsFromSentences(),
    ...sortQuestions(),
    ...cardQuestions(),
  ]);
}

/** Kid variant: pictures and sounds only, no rules, no writing. */
export function buildKidQuestions() {
  const visual = words.filter((word) => word.art && VISUAL_GROUPS.has(word.group));
  return shuffle([...matchQuestions(visual, 4), ...cardQuestions(visual, { visual: true })]);
}

/** es → fr and fr → es, with distractors drawn from the same theme. */
function translationQuestions() {
  return words.flatMap((word) => {
    const distractors = pickDistractors(word, words, {
      count: 3,
      textOf: (w) => w.es,
      groupOf: (w) => w.group,
    });

    const toFrench = {
      type: 'qcm',
      id: `es-fr-${word.id}`,
      kicker: 'Que veut dire ce mot ?',
      prompt: { text: word.es, lang: LANG },
      audio: { text: word.es, lang: LANG },
      options: [
        { text: word.fr, correct: true },
        ...distractors.map((other) => ({
          text: other.fr,
          why: t('explain.saidThenMeans', { a: other.fr, b: other.es, c: word.es, d: word.fr }),
        })),
      ],
      explain: t('explain.equals', { a: word.es, b: word.fr }),
      reviewLabel: word.es,
      reviewLang: LANG,
    };

    const toSpanish = {
      type: 'qcm',
      id: `fr-es-${word.id}`,
      kicker: 'Comment dit-on en espagnol ?',
      prompt: { text: word.fr },
      options: [
        { text: word.es, lang: LANG, correct: true },
        ...distractors.map((other) => ({
          text: other.es,
          lang: LANG,
          why: t('explain.meansForSay', { a: other.es, b: other.fr, c: word.fr, d: word.es }),
        })),
      ],
      explain: t('explain.equals', { a: word.fr, b: word.es }),
      reviewLabel: word.es,
      reviewLang: LANG,
    };

    return [toFrench, toSpanish];
  });
}

function listeningQuestions() {
  // Longer words carry more information for the ear; single syllables make a
  // poor listening test.
  const pool = words.filter((word) => word.es.length >= 4 && !word.es.includes(' '));
  return sample(pool, 24).map((word) => {
    const distractors = pickDistractors(word, pool, {
      count: 3,
      textOf: (w) => w.es,
      groupOf: (w) => w.group,
    });
    return {
      type: 'listen',
      id: `hear-${word.id}`,
      mode: 'choose',
      kicker: 'Quel mot entendez-vous ?',
      audio: { text: word.es, lang: LANG },
      options: shuffle([
        { text: word.es, lang: LANG, correct: true },
        ...distractors.map((other) => ({
          text: other.es,
          lang: LANG,
          why: t('explain.notPronounced', { a: other.es, b: other.fr }),
        })),
      ]),
      explain: t('explain.equals', { a: word.es, b: word.fr }),
      reviewLabel: word.es,
      reviewLang: LANG,
    };
  });
}

/** Word ↔ translation, or word ↔ picture when the theme has emoji. */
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
        id: `match-${group}-${i}`,
        kicker: visual ? 'Reliez chaque image à son mot' : 'Reliez chaque mot à sa traduction',
        pairs: slice.map((word) => ({
          a: visual
            ? { text: word.fr, art: word.art }
            : { text: word.fr },
          b: { text: word.es, lang: LANG },
        })),
        explain: t('explain.theme', { a: GROUP_LABELS[group] || group }),
        reviewLabel: GROUP_LABELS[group] || group,
      });
    }
    return chunks;
  });
}

function gapQuestions() {
  return GAPS.map(([before, after, answer, translation, options]) => ({
    type: 'gap',
    id: `gap-${answer}`,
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

function buildQuestionsFromSentences() {
  return SENTENCES.map(([answer, translation, explain]) => ({
    type: 'build',
    id: `build-${answer.join('-')}`,
    kicker: 'Remettez la phrase dans l’ordre',
    answer,
    lang: LANG,
    translation,
    explain,
    reviewLabel: answer.join(' '),
    reviewLang: LANG,
  }));
}

/** Sort words into their theme — the retrieval skill, in reverse. */
function sortQuestions() {
  const themes = ['couleur', 'nourriture', 'famille', 'ville', 'corps', 'temps'];
  return [0, 1].map((round) => {
    const chosen = sample(themes, 3);
    const items = chosen.flatMap((group) =>
      sample(byGroup(group), 3).map((word) => ({
        id: word.id,
        text: word.es,
        lang: LANG,
        gloss: word.fr,
        cat: group,
        why:
          `« ${word.es} » veut dire « ${word.fr} » : c’est du vocabulaire ` +
          `« ${(GROUP_LABELS[group] || group).toLowerCase()} ».`,
      }))
    );
    return {
      type: 'sort',
      id: `sort-themes-${round}-${chosen.join('-')}`,
      kicker: 'À quel thème appartient ce mot ?',
      categories: chosen.map((group) => ({ id: group, label: GROUP_LABELS[group] || group })),
      items,
      explain: 'Ranger un mot par thème, c’est ce qui permet de le retrouver au bon moment.',
      reviewLabel: chosen.map((g) => GROUP_LABELS[g]).join(', '),
    };
  });
}

function cardQuestions(pool = words, { visual = false } = {}) {
  return sample(pool, Math.min(30, pool.length)).map((word) => {
    // Alternating the direction matters: recognising "casa" is a much easier
    // skill than producing it, and only drilling the easy one feels like
    // progress without being any.
    const fromSpanish = Math.random() < 0.5;
    const front = visual
      ? { text: word.fr, art: word.art }
      : fromSpanish
        ? { text: word.es, lang: LANG }
        : { text: word.fr };

    return {
      type: 'flashcard',
      id: `card-${word.id}`,
      front,
      back: visual || fromSpanish ? { text: word.fr } : { text: word.es, lang: LANG },
      hint: visual ? null : fromSpanish ? 'Que veut dire ce mot ?' : 'Comment le dit-on ?',
      note: visual ? word.es : GROUP_LABELS[word.group],
      audio: { text: word.es, lang: LANG },
      reviewLabel: word.es,
      reviewLang: LANG,
    };
  });
}
