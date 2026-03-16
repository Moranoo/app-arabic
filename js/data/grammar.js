// ============================================================
// grammar.js - Donnees de grammaire arabe coranique
// ============================================================

// ------------------------------------------------------------
// 1. CATEGORIES DE MOTS (اَلْأَقْسَامُ الثَّلَاثَةُ)
// ------------------------------------------------------------
export const WORD_CATEGORIES = [
  {
    id: 'ism',
    nameFr: 'Nom (Ism)',
    nameAr: 'اِسْمٌ',
    description:
      "Le nom (اِسْمٌ) designe une personne, un objet, un concept ou une qualite. " +
      "Il est independant du temps. C'est la categorie la plus frequente dans le Coran.",
    indicators: [
      "Accepte l'article defini (ال)",
      'Accepte le tanwin (ـًـٍـٌ)',
      'Peut suivre une preposition (حَرْفُ الْجَرِّ)',
    ],
    examples: [
      {
        arabic: 'كِتَابٌ',
        meaning: 'un livre',
        explanation: "Accepte ال (الْكِتَابُ) et le tanwin (كِتَابٌ), c'est donc un nom.",
      },
      {
        arabic: 'رَجُلٌ',
        meaning: 'un homme',
        explanation:
          "On peut dire الرَّجُلُ (avec ال) et رَجُلٍ (avec tanwin kasra), c'est un nom.",
      },
      {
        arabic: 'سَمَاءٌ',
        meaning: 'un ciel',
        explanation:
          'Peut etre precede de في (فِي السَّمَاءِ = dans le ciel), confirmant son statut de nom.',
      },
      {
        arabic: 'الْأَرْضُ',
        meaning: 'la terre',
        explanation:
          "Porte l'article ال et peut suivre une preposition (فِي الْأَرْضِ), c'est un nom.",
      },
    ],
  },
  {
    id: 'fil',
    nameFr: 'Verbe (Fi\'l)',
    nameAr: 'فِعْلٌ',
    description:
      "Le verbe (فِعْلٌ) indique une action ou un etat lie au temps (passe, present/futur, imperatif). " +
      'Il se conjugue selon la personne, le genre et le nombre.',
    indicators: [
      'Accepte la particule قَدْ avant lui',
      'Accepte سَ ou سَوْفَ (pour le futur)',
      'Se conjugue selon la personne, le genre et le nombre',
    ],
    examples: [
      {
        arabic: 'كَتَبَ',
        meaning: 'il a ecrit',
        explanation:
          "Verbe au passe (الْمَاضِي). On peut dire قَدْ كَتَبَ, confirmant que c'est un verbe.",
      },
      {
        arabic: 'يَكْتُبُ',
        meaning: 'il ecrit / il ecrira',
        explanation:
          "Verbe au present/futur (الْمُضَارِعُ). On peut dire سَيَكْتُبُ (il ecrira).",
      },
      {
        arabic: 'قَالَ',
        meaning: 'il a dit',
        explanation:
          'Verbe au passe tres frequent dans le Coran (قَالَ اللَّهُ = Allah (عز وجل) a dit).',
      },
      {
        arabic: 'آمَنُوا',
        meaning: 'ils ont cru',
        explanation:
          "Verbe au passe conjugue au pluriel. Tres courant dans le Coran : الَّذِينَ آمَنُوا.",
      },
    ],
  },
  {
    id: 'harf',
    nameFr: 'Particule (Harf)',
    nameAr: 'حَرْفٌ',
    description:
      "La particule (حَرْفٌ) est un mot-outil qui n'a de sens complet qu'avec d'autres mots. " +
      "Elle ne se conjugue pas et n'accepte ni l'article ni le tanwin.",
    indicators: [
      "N'accepte ni l'article (ال) ni le tanwin",
      'Ne se conjugue pas',
      'Joue un role grammatical (liaison, negation, preposition...)',
    ],
    examples: [
      {
        arabic: 'فِي',
        meaning: 'dans',
        explanation:
          "Preposition (حَرْفُ جَرٍّ). Ne peut recevoir ni ال ni tanwin, c'est une particule.",
      },
      {
        arabic: 'وَ',
        meaning: 'et',
        explanation:
          "Conjonction de coordination (حَرْفُ عَطْفٍ). Mot invariable, c'est une particule.",
      },
      {
        arabic: 'لَا',
        meaning: 'ne...pas',
        explanation:
          "Particule de negation (حَرْفُ نَفْيٍ). Invariable et sans sens propre seul.",
      },
      {
        arabic: 'مِنْ',
        meaning: 'de / parmi',
        explanation:
          "Preposition (حَرْفُ جَرٍّ). Mot invariable reliant d'autres mots entre eux.",
      },
    ],
  },
];

// ------------------------------------------------------------
// 2. PHRASE NOMINALE (اَلْجُمْلَةُ الاِسْمِيَّةُ)
// ------------------------------------------------------------
export const NOMINAL_SENTENCE = {
  nameFr: 'Phrase nominale (Jumlah Ismiyyah)',
  nameAr: 'الْجُمْلَةُ الاِسْمِيَّةُ',
  description:
    "La phrase nominale commence par un nom. Elle se compose d'un sujet (مُبْتَدَأٌ) et " +
    "d'un predicat (خَبَرٌ). Il n'y a pas de verbe \"etre\" au present en arabe. " +
    'Ce type de phrase est tres courant dans le Coran pour exprimer des verites intemporelles.',
  structure: ['مُبْتَدَأٌ (sujet)', 'خَبَرٌ (predicat)'],
  examples: [
    {
      arabic: 'اللَّهُ أَكْبَرُ',
      parts: [
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        { text: 'أَكْبَرُ', role: 'خَبَرٌ (predicat)', meaning: 'est le plus grand' },
      ],
      fullMeaning: 'Allah (عز وجل) est le plus grand.',
    },
    {
      arabic: 'الْحَمْدُ لِلَّهِ',
      parts: [
        { text: 'الْحَمْدُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'la louange' },
        { text: 'لِلَّهِ', role: 'خَبَرٌ (predicat)', meaning: 'est a Allah (عز وجل)' },
      ],
      fullMeaning: 'La louange est a Allah (عز وجل).',
    },
    {
      arabic: 'هُوَ اللَّهُ أَحَدٌ',
      parts: [
        { text: 'هُوَ', role: 'ضَمِيرُ الشَّأْنِ (pronom)', meaning: 'Il / C\'est' },
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        { text: 'أَحَدٌ', role: 'خَبَرٌ (predicat)', meaning: 'est Un (unique)' },
      ],
      fullMeaning: 'Il est Allah (عز وجل), l\'Unique.',
    },
    {
      arabic: 'اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
      parts: [
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'نُورُ السَّمَاوَاتِ وَالْأَرْضِ',
          role: 'خَبَرٌ (predicat)',
          meaning: 'est la lumiere des cieux et de la terre',
        },
      ],
      fullMeaning: 'Allah (عز وجل) est la lumiere des cieux et de la terre.',
    },
    {
      arabic: 'اللَّهُ عَلِيمٌ حَكِيمٌ',
      parts: [
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        { text: 'عَلِيمٌ', role: 'خَبَرٌ اَوَّلٌ (1er predicat)', meaning: 'est Omniscient' },
        { text: 'حَكِيمٌ', role: 'خَبَرٌ ثَانٍ (2e predicat)', meaning: 'est Sage' },
      ],
      fullMeaning: 'Allah (عز وجل) est Omniscient et Sage.',
    },
    {
      arabic: 'ذَلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ',
      parts: [
        { text: 'ذَلِكَ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'voici / ce' },
        { text: 'الْكِتَابُ', role: 'بَدَلٌ (apposition)', meaning: 'le Livre' },
        { text: 'لَا رَيْبَ فِيهِ', role: 'خَبَرٌ (predicat)', meaning: 'aucun doute en lui' },
      ],
      fullMeaning: 'Voici le Livre au sujet duquel il n\'y a aucun doute.',
    },
    {
      arabic: 'وَاللَّهُ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      parts: [
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'عَلَى كُلِّ شَيْءٍ',
          role: 'شِبْهُ جُمْلَةٍ (semi-phrase)',
          meaning: 'sur toute chose',
        },
        { text: 'قَدِيرٌ', role: 'خَبَرٌ (predicat)', meaning: 'est Omnipotent' },
      ],
      fullMeaning: 'Et Allah (عز وجل) est Omnipotent sur toute chose.',
    },
    {
      arabic: 'وَاللَّهُ غَفُورٌ رَحِيمٌ',
      parts: [
        { text: 'اللَّهُ', role: 'مُبْتَدَأٌ (sujet)', meaning: 'Allah (عز وجل)' },
        { text: 'غَفُورٌ', role: 'خَبَرٌ اَوَّلٌ (1er predicat)', meaning: 'est Pardonneur' },
        {
          text: 'رَحِيمٌ',
          role: 'خَبَرٌ ثَانٍ (2e predicat)',
          meaning: 'est Misericordieux',
        },
      ],
      fullMeaning: 'Et Allah (عز وجل) est Pardonneur et Misericordieux.',
    },
  ],
};

// ------------------------------------------------------------
// 3. PHRASE VERBALE (اَلْجُمْلَةُ الْفِعْلِيَّةُ)
// ------------------------------------------------------------
export const VERBAL_SENTENCE = {
  nameFr: 'Phrase verbale (Jumlah Fi\'liyyah)',
  nameAr: 'الْجُمْلَةُ الْفِعْلِيَّةُ',
  description:
    'La phrase verbale commence par un verbe. Elle se compose au minimum d\'un verbe (فِعْلٌ) ' +
    "et d'un sujet/agent (فَاعِلٌ), et peut comporter un complement d'objet (مَفْعُولٌ بِهِ). " +
    'Dans le Coran, elle exprime des actions, des recits et des commandements divins.',
  structure: [
    "فِعْلٌ (verbe)",
    "فَاعِلٌ (sujet / agent)",
    "مَفْعُولٌ بِهِ (complement d'objet)",
  ],
  examples: [
    {
      arabic: 'خَلَقَ اللَّهُ السَّمَاوَاتِ وَالْأَرْضَ',
      parts: [
        { text: 'خَلَقَ', role: 'فِعْلٌ (verbe)', meaning: 'a cree' },
        { text: 'اللَّهُ', role: 'فَاعِلٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'السَّمَاوَاتِ وَالْأَرْضَ',
          role: "مَفْعُولٌ بِهِ (complement d'objet)",
          meaning: 'les cieux et la terre',
        },
      ],
      fullMeaning: 'Allah (عز وجل) a cree les cieux et la terre.',
    },
    {
      arabic: 'قَالَ رَبُّكَ لِلْمَلَائِكَةِ',
      parts: [
        { text: 'قَالَ', role: 'فِعْلٌ (verbe)', meaning: 'a dit' },
        { text: 'رَبُّكَ', role: 'فَاعِلٌ (sujet)', meaning: 'ton Seigneur' },
        {
          text: 'لِلْمَلَائِكَةِ',
          role: 'جَارٌّ وَمَجْرُورٌ (compl. prepositionnel)',
          meaning: 'aux anges',
        },
      ],
      fullMeaning: 'Ton Seigneur a dit aux anges.',
    },
    {
      arabic: 'أَنْزَلَ اللَّهُ الْكِتَابَ',
      parts: [
        { text: 'أَنْزَلَ', role: 'فِعْلٌ (verbe)', meaning: 'a fait descendre / a revele' },
        { text: 'اللَّهُ', role: 'فَاعِلٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'الْكِتَابَ',
          role: "مَفْعُولٌ بِهِ (complement d'objet)",
          meaning: 'le Livre',
        },
      ],
      fullMeaning: 'Allah (عز وجل) a revele le Livre.',
    },
    {
      arabic: 'جَعَلَ اللَّهُ الْكَعْبَةَ قِيَامًا لِلنَّاسِ',
      parts: [
        { text: 'جَعَلَ', role: 'فِعْلٌ (verbe)', meaning: 'a fait / a etabli' },
        { text: 'اللَّهُ', role: 'فَاعِلٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'الْكَعْبَةَ',
          role: "مَفْعُولٌ بِهِ اَوَّلٌ (1er complement)",
          meaning: 'la Kaaba',
        },
        {
          text: 'قِيَامًا لِلنَّاسِ',
          role: "مَفْعُولٌ بِهِ ثَانٍ (2e complement)",
          meaning: 'un lieu de rassemblement pour les gens',
        },
      ],
      fullMeaning: 'Allah (عز وجل) a fait de la Kaaba un lieu de rassemblement pour les gens.',
    },
    {
      arabic: 'كَتَبَ اللَّهُ لَأَغْلِبَنَّ أَنَا وَرُسُلِي',
      parts: [
        { text: 'كَتَبَ', role: 'فِعْلٌ (verbe)', meaning: 'a decrete' },
        { text: 'اللَّهُ', role: 'فَاعِلٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'لَأَغْلِبَنَّ أَنَا وَرُسُلِي',
          role: "مَفْعُولٌ بِهِ (complement d'objet - phrase)",
          meaning: 'que Moi et Mes messagers serons vainqueurs',
        },
      ],
      fullMeaning: 'Allah (عز وجل) a decrete : "Moi et Mes messagers, nous serons certainement vainqueurs."',
    },
    {
      arabic: 'يَغْفِرُ اللَّهُ الذُّنُوبَ جَمِيعًا',
      parts: [
        { text: 'يَغْفِرُ', role: 'فِعْلٌ (verbe)', meaning: 'pardonne' },
        { text: 'اللَّهُ', role: 'فَاعِلٌ (sujet)', meaning: 'Allah (عز وجل)' },
        {
          text: 'الذُّنُوبَ جَمِيعًا',
          role: "مَفْعُولٌ بِهِ (complement d'objet)",
          meaning: 'tous les peches',
        },
      ],
      fullMeaning: 'Allah (عز وجل) pardonne tous les peches.',
    },
    {
      arabic: 'فَتَحْنَا أَبْوَابَ السَّمَاءِ بِمَاءٍ مُنْهَمِرٍ',
      parts: [
        { text: 'فَتَحْنَا', role: 'فِعْلٌ + فَاعِلٌ (verbe + sujet)', meaning: 'Nous avons ouvert' },
        {
          text: 'أَبْوَابَ السَّمَاءِ',
          role: "مَفْعُولٌ بِهِ (complement d'objet)",
          meaning: 'les portes du ciel',
        },
        {
          text: 'بِمَاءٍ مُنْهَمِرٍ',
          role: 'جَارٌّ وَمَجْرُورٌ (compl. prepositionnel)',
          meaning: 'avec une eau torrentielle',
        },
      ],
      fullMeaning: 'Nous avons ouvert les portes du ciel avec une eau torrentielle.',
    },
    {
      arabic: 'وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا',
      parts: [
        { text: 'عَلَّمَ', role: 'فِعْلٌ (verbe)', meaning: 'a enseigne' },
        {
          text: 'آدَمَ',
          role: "مَفْعُولٌ بِهِ اَوَّلٌ (1er complement)",
          meaning: 'a Adam',
        },
        {
          text: 'الْأَسْمَاءَ كُلَّهَا',
          role: "مَفْعُولٌ بِهِ ثَانٍ (2e complement)",
          meaning: 'tous les noms',
        },
      ],
      fullMeaning: 'Et Il a enseigne a Adam tous les noms.',
    },
  ],
};

// ------------------------------------------------------------
// 4. PREPOSITIONS (حُرُوفُ الْجَرِّ)
// ------------------------------------------------------------
export const PREPOSITIONS = [
  {
    arabic: 'فِي',
    meaning: 'dans / en',
    examples: [
      'فِي السَّمَاءِ - dans le ciel',
      'فِي الْأَرْضِ - sur la terre',
      'فِي سَبِيلِ اللَّهِ - dans le chemin d\'Allah (عز وجل)',
    ],
  },
  {
    arabic: 'مِنْ',
    meaning: 'de / parmi / depuis',
    examples: [
      'مِنَ السَّمَاءِ - du ciel',
      'مِنَ النَّاسِ - parmi les gens',
      'مِنْ قَبْلُ - depuis avant',
    ],
  },
  {
    arabic: 'إِلَى',
    meaning: 'vers / jusqu\'a',
    examples: [
      'إِلَى اللَّهِ - vers Allah (عز وجل)',
      'إِلَى الْمَسْجِدِ - vers la mosquee',
      'إِلَى يَوْمِ الْقِيَامَةِ - jusqu\'au Jour de la Resurrection',
    ],
  },
  {
    arabic: 'عَلَى',
    meaning: 'sur / contre / envers',
    examples: [
      'عَلَى الْأَرْضِ - sur la terre',
      'عَلَى كُلِّ شَيْءٍ - sur toute chose',
      'عَلَيْهِمْ - sur eux / contre eux',
    ],
  },
  {
    arabic: 'بِ',
    meaning: 'par / avec / au moyen de',
    examples: [
      'بِسْمِ اللَّهِ - au nom d\'Allah (عز وجل)',
      'بِالْحَقِّ - avec la verite',
      'بِمَا كُنْتُمْ - a cause de ce que vous faisiez',
    ],
  },
  {
    arabic: 'لِ',
    meaning: 'pour / a / appartenant a',
    examples: [
      'لِلَّهِ - a/pour Allah (عز وجل)',
      'لِلنَّاسِ - pour les gens',
      'لَكُمْ - pour vous',
    ],
  },
  {
    arabic: 'عَنْ',
    meaning: 'de / au sujet de / loin de',
    examples: [
      'عَنِ الْحَقِّ - loin de la verite',
      'عَنْهُمْ - d\'eux / a leur sujet',
      'عَنِ السَّاعَةِ - au sujet de l\'Heure',
    ],
  },
  {
    arabic: 'مَعَ',
    meaning: 'avec / en compagnie de',
    examples: [
      'مَعَ الصَّابِرِينَ - avec les patients',
      'مَعَ اللَّهِ - avec Allah (عز وجل)',
      'مَعَكُمْ - avec vous',
    ],
  },
  {
    arabic: 'كَ',
    meaning: 'comme / tel que',
    examples: [
      'كَمِثْلِهِ - comme Son semblable',
      'كَالْأَنْعَامِ - comme les bestiaux',
      'كَمَاءٍ - comme de l\'eau',
    ],
  },
  {
    arabic: 'حَتَّى',
    meaning: 'jusqu\'a / jusqu\'a ce que',
    examples: [
      'حَتَّى حِينٍ - jusqu\'a un moment',
      'حَتَّى يَتَبَيَّنَ - jusqu\'a ce qu\'apparaisse',
      'حَتَّى مَطْلَعِ الْفَجْرِ - jusqu\'au lever de l\'aube',
    ],
  },
];

// ------------------------------------------------------------
// 5. EXERCICE DE CLASSIFICATION (تَصْنِيفُ الْكَلِمَاتِ)
// ------------------------------------------------------------
export const CLASSIFY_WORDS = [
  // --- Noms (اِسْمٌ) ---
  { arabic: 'كِتَابٌ', category: 'ism', meaning: 'livre' },
  { arabic: 'رَسُولٌ', category: 'ism', meaning: 'messager' },
  { arabic: 'السَّمَاءُ', category: 'ism', meaning: 'le ciel' },
  { arabic: 'نَارٌ', category: 'ism', meaning: 'feu' },
  { arabic: 'جَنَّةٌ', category: 'ism', meaning: 'jardin / paradis' },
  { arabic: 'مَاءٌ', category: 'ism', meaning: 'eau' },
  { arabic: 'قَلْبٌ', category: 'ism', meaning: 'coeur' },
  { arabic: 'الْمُؤْمِنُونَ', category: 'ism', meaning: 'les croyants' },
  { arabic: 'عِلْمٌ', category: 'ism', meaning: 'science / savoir' },
  { arabic: 'الْأَرْضُ', category: 'ism', meaning: 'la terre' },
  { arabic: 'رَحْمَةٌ', category: 'ism', meaning: 'misericorde' },
  { arabic: 'نَبِيٌّ', category: 'ism', meaning: 'prophete' },
  { arabic: 'حَقٌّ', category: 'ism', meaning: 'verite / droit' },
  { arabic: 'صَلَاةٌ', category: 'ism', meaning: 'priere' },
  { arabic: 'يَوْمٌ', category: 'ism', meaning: 'jour' },
  { arabic: 'شَمْسٌ', category: 'ism', meaning: 'soleil' },
  { arabic: 'نَفْسٌ', category: 'ism', meaning: 'ame' },
  { arabic: 'حَيَاةٌ', category: 'ism', meaning: 'vie' },
  // --- Verbes (فِعْلٌ) ---
  { arabic: 'قَالَ', category: 'fil', meaning: 'il a dit' },
  { arabic: 'خَلَقَ', category: 'fil', meaning: 'il a cree' },
  { arabic: 'عَلِمَ', category: 'fil', meaning: 'il a su' },
  { arabic: 'يُؤْمِنُونَ', category: 'fil', meaning: 'ils croient' },
  { arabic: 'أَنْزَلَ', category: 'fil', meaning: 'il a fait descendre' },
  { arabic: 'يَعْلَمُ', category: 'fil', meaning: 'il sait' },
  { arabic: 'كَتَبَ', category: 'fil', meaning: 'il a ecrit / il a decrete' },
  { arabic: 'اتَّقُوا', category: 'fil', meaning: 'craignez (imperatif)' },
  { arabic: 'يَقُولُ', category: 'fil', meaning: 'il dit' },
  { arabic: 'آمَنَ', category: 'fil', meaning: 'il a cru' },
  { arabic: 'هَدَى', category: 'fil', meaning: 'il a guide' },
  { arabic: 'جَعَلَ', category: 'fil', meaning: 'il a fait / rendu' },
  { arabic: 'نَزَّلَ', category: 'fil', meaning: 'il a revele' },
  { arabic: 'غَفَرَ', category: 'fil', meaning: 'il a pardonne' },
  { arabic: 'سَمِعَ', category: 'fil', meaning: 'il a entendu' },
  { arabic: 'رَحِمَ', category: 'fil', meaning: 'il a fait misericorde' },
  { arabic: 'كَفَرَ', category: 'fil', meaning: 'il a mecru' },
  { arabic: 'دَخَلَ', category: 'fil', meaning: 'il est entre' },
  // --- Particules (حَرْفٌ) ---
  { arabic: 'فِي', category: 'harf', meaning: 'dans' },
  { arabic: 'إِلَى', category: 'harf', meaning: 'vers' },
  { arabic: 'عَلَى', category: 'harf', meaning: 'sur' },
  { arabic: 'إِنَّ', category: 'harf', meaning: 'certes / en verite' },
  { arabic: 'لَا', category: 'harf', meaning: 'ne...pas' },
  { arabic: 'مِنْ', category: 'harf', meaning: 'de / parmi' },
  { arabic: 'وَ', category: 'harf', meaning: 'et' },
  { arabic: 'ثُمَّ', category: 'harf', meaning: 'ensuite / puis' },
  { arabic: 'بِ', category: 'harf', meaning: 'par / avec' },
  { arabic: 'لِ', category: 'harf', meaning: 'pour / a' },
  { arabic: 'قَدْ', category: 'harf', meaning: 'certes / deja' },
  { arabic: 'هَلْ', category: 'harf', meaning: 'est-ce que ?' },
  { arabic: 'لَمْ', category: 'harf', meaning: 'ne...pas (passe)' },
  { arabic: 'حَتَّى', category: 'harf', meaning: 'jusqu\'a' },
  { arabic: 'أَنَّ', category: 'harf', meaning: 'que (conj.)' },
  { arabic: 'بَلْ', category: 'harf', meaning: 'plutot / mais' },
];

// Grammar level explanation
export const GRAMMAR_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "Comprendre les trois catégories de mots (nom, verbe, particule) est essentiel pour analyser toute phrase arabe.",
    ar: "فهم الأقسام الثلاثة للكلمات (اسم، فعل، حرف) ضروري لتحليل أي جملة عربية."
  },
  details: {
    fr: "Chaque mot arabe appartient à l'une de ces trois catégories. Identifier correctement la catégorie aide à comprendre le rôle du mot dans la phrase.",
    ar: "كل كلمة عربية تنتمي إلى إحدى هذه الفئات الثلاث. تحديد الفئة بشكل صحيح يساعد على فهم دور الكلمة في الجملة."
  },
  context: {
    fr: "Cette classification remonte aux plus anciens grammairiens arabes et reste le fondement de la grammaire arabe moderne.",
    ar: "تعود هذه التصنيفات إلى أقدم النحاة العرب وتظل أساس النحو العربي الحديث."
  },
  tips: {
    fr: "Commencez par identifier les verbes (ils changent) et les particules (courtes et fixes). Les noms sont tout ce qui ne tombe pas dans ces deux catégories.",
    ar: "ابدأ بتحديد الأفعال (تتغير) والحروف (قصيرة وثابتة). الأسماء هي كل ما لا يقع في تلك الفئتين."
  }
};

// Detailed explanations for each word category
export const WORD_CATEGORY_EXPLANATIONS = {
  'ism': {
    whyLearn: {
      fr: "Les noms constituent la majorité des mots en arabe. Ils servent de base à la plupart des phrases.",
      ar: "الأسماء تشكل أكثرية الكلمات في العربية. تشكل أساس معظم الجمل."
    },
    tips: {
      fr: "Un truc pratique: les noms peuvent être 'définis' (avec ال) ou 'indéfinis' (avec tanwin).",
      ar: "نصيحة عملية: الأسماء يمكن أن تكون 'معرّفة' (مع ال) أو 'نكّرة' (مع التنوين)."
    }
  },
  'fil': {
    whyLearn: {
      fr: "Les verbes indiquent l'action. Ils se conjuguent pour indiquer le temps (passé/présent/futur) et la personne.",
      ar: "الأفعال تشير إلى الفعل. تتصرف لتشير إلى الزمن (ماضي/حاضر/مستقبل) والشخص."
    },
    details: {
      fr: "Trois temps: الْمَاضِي (passé), الْمُضَارِعُ (présent/futur), الْأَمْرُ (impératif).",
      ar: "ثلاثة أزمنة: الماضي، المضارع، الأمر."
    },
    tips: {
      fr: "Les verbes fréquents du Coran: كَانَ (être), قَالَ (dire), فَعَلَ (faire), عَلِمَ (savoir).",
      ar: "الأفعال الشائعة في القرآن: كان (يكون)، قال (قول)، فعل (فعل)، علم (علم)."
    }
  },
  'harf': {
    whyLearn: {
      fr: "Les particules sont l'équivalent des prépositions et conjonctions français. Elles connectent les mots et indiquent les relations.",
      ar: "الحروف هي ما يعادل حروف الجر والعطف الفرنسية. تربط الكلمات وتشير إلى العلاقات."
    },
    tips: {
      fr: "Les particules sont courtes, ne changent pas, et don't acceptent ال. Ex: في، من، على، و، إلى.",
      ar: "الحروف قصيرة، لا تتغير، ولا تقبل ال. مثال: في، من، على، و، إلى."
    }
  }
};
