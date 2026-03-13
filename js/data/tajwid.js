// Tajwid rules data — articulation points, prolongation, nun/mim sakinah, qalqalah
// All descriptions in French, Arabic names with tashkeel where appropriate

// ─── 1. Makhaarij al-Huruf (Points d'articulation) ───────────────────────────

export const MAKHAARIJ = [
  {
    id: 'halq',
    nameFr: 'La gorge (Al-Halq)',
    nameAr: 'الحَلْق',
    description:
      "Les lettres gutturales sont produites depuis trois zones de la gorge : " +
      "le fond (أقصى الحلق), le milieu (وسط الحلق) et le devant (أدنى الحلق). " +
      "Ces sons n'existent pas en francais et demandent un entrainement particulier.",
    letters: [
      {
        letter: 'ء',
        name: 'Hamza',
        position: 'Fond de la gorge (أقصى الحلق)',
        confusionWith: null
      },
      {
        letter: 'ه',
        name: 'Ha',
        position: 'Fond de la gorge (أقصى الحلق)',
        confusionWith: 'ح'
      },
      {
        letter: 'ع',
        name: 'Ayn',
        position: 'Milieu de la gorge (وسط الحلق)',
        confusionWith: 'أ'
      },
      {
        letter: 'ح',
        name: 'Haa',
        position: 'Milieu de la gorge (وسط الحلق)',
        confusionWith: 'ه'
      },
      {
        letter: 'غ',
        name: 'Ghayn',
        position: 'Devant de la gorge (أدنى الحلق)',
        confusionWith: 'خ'
      },
      {
        letter: 'خ',
        name: 'Kha',
        position: 'Devant de la gorge (أدنى الحلق)',
        confusionWith: 'غ'
      }
    ]
  },
  {
    id: 'lisan',
    nameFr: 'La langue (Al-Lisan)',
    nameAr: 'اللِّسَان',
    description:
      "La langue est le point d'articulation le plus riche : elle produit 18 lettres " +
      "en utilisant differentes parties (racine, milieu, bords, pointe) contre differentes " +
      "zones du palais, des dents et des gencives.",
    letters: [
      {
        letter: 'ق',
        name: 'Qaf',
        position: 'Racine de la langue contre le palais mou (أقصى اللسان)',
        confusionWith: 'ك'
      },
      {
        letter: 'ك',
        name: 'Kaf',
        position: 'Racine de la langue, legerement en avant du Qaf (أقصى اللسان)',
        confusionWith: 'ق'
      },
      {
        letter: 'ج',
        name: 'Jim',
        position: 'Milieu de la langue contre le palais dur (وسط اللسان)',
        confusionWith: null
      },
      {
        letter: 'ش',
        name: 'Shin',
        position: 'Milieu de la langue contre le palais dur (وسط اللسان)',
        confusionWith: null
      },
      {
        letter: 'ض',
        name: 'Dad',
        position: 'Bord lateral de la langue contre les molaires (حافة اللسان)',
        confusionWith: 'د'
      },
      {
        letter: 'ل',
        name: 'Lam',
        position: 'Bord de la pointe de la langue contre les gencives superieures (أدنى حافة اللسان)',
        confusionWith: null
      },
      {
        letter: 'ن',
        name: 'Nun',
        position: 'Pointe de la langue contre les gencives superieures (طرف اللسان)',
        confusionWith: null
      },
      {
        letter: 'ر',
        name: 'Ra',
        position: 'Pointe de la langue, legerement en arriere du Nun (طرف اللسان)',
        confusionWith: null
      },
      {
        letter: 'ط',
        name: 'Ta emphatique',
        position: 'Pointe de la langue contre la base des incisives superieures (طرف اللسان)',
        confusionWith: 'ت'
      },
      {
        letter: 'د',
        name: 'Dal',
        position: 'Pointe de la langue contre la base des incisives superieures (طرف اللسان)',
        confusionWith: 'ض'
      },
      {
        letter: 'ت',
        name: 'Ta',
        position: 'Pointe de la langue contre la base des incisives superieures (طرف اللسان)',
        confusionWith: 'ط'
      },
      {
        letter: 'ظ',
        name: 'Dha emphatique',
        position: 'Pointe de la langue entre les incisives (طرف اللسان مع أطراف الثنايا)',
        confusionWith: 'ذ'
      },
      {
        letter: 'ذ',
        name: 'Dhal',
        position: 'Pointe de la langue entre les incisives (طرف اللسان مع أطراف الثنايا)',
        confusionWith: 'ظ'
      },
      {
        letter: 'ث',
        name: 'Tha',
        position: 'Pointe de la langue entre les incisives (طرف اللسان مع أطراف الثنايا)',
        confusionWith: null
      },
      {
        letter: 'ز',
        name: 'Zay',
        position: 'Pointe de la langue pres des incisives inferieures (طرف اللسان قريباً من الثنايا)',
        confusionWith: null
      },
      {
        letter: 'س',
        name: 'Sin',
        position: 'Pointe de la langue pres des incisives inferieures (طرف اللسان قريباً من الثنايا)',
        confusionWith: 'ص'
      },
      {
        letter: 'ص',
        name: 'Sad',
        position: 'Pointe de la langue pres des incisives inferieures (طرف اللسان قريباً من الثنايا)',
        confusionWith: 'س'
      }
    ]
  },
  {
    id: 'shafatan',
    nameFr: 'Les levres (Ash-Shafatan)',
    nameAr: 'الشَّفَتَان',
    description:
      "Quatre lettres sont articulees a l'aide des levres : certaines avec les deux levres " +
      "ensemble, d'autres avec la levre inferieure contre les incisives superieures.",
    letters: [
      {
        letter: 'ب',
        name: 'Ba',
        position: 'Les deux levres jointes (باطن الشفة السفلى مع العليا)',
        confusionWith: null
      },
      {
        letter: 'م',
        name: 'Mim',
        position: 'Les deux levres jointes (باطن الشفة السفلى مع العليا)',
        confusionWith: null
      },
      {
        letter: 'و',
        name: 'Waw',
        position: 'Les deux levres arrondies (الشفتان معاً مع انفتاح)',
        confusionWith: null
      },
      {
        letter: 'ف',
        name: 'Fa',
        position: 'Levre inferieure contre les incisives superieures (باطن الشفة السفلى مع أطراف الثنايا العليا)',
        confusionWith: null
      }
    ]
  },
  {
    id: 'khayshum',
    nameFr: 'Le nez / nasalite (Al-Khayshum)',
    nameAr: 'الخَيْشُوم',
    description:
      "Le khayshum est la cavite nasale situee au-dessus du palais. La nasalite (ghunnah) " +
      "est un son nasal qui accompagne les lettres Nun et Mim dans certaines regles de Tajwid, " +
      "comme l'idgham avec ghunnah, l'ikhfa et l'iqlab.",
    letters: [
      {
        letter: 'ن',
        name: 'Nun (nasalise)',
        position: 'Cavite nasale (الخيشوم)',
        confusionWith: null
      },
      {
        letter: 'م',
        name: 'Mim (nasalise)',
        position: 'Cavite nasale (الخيشوم)',
        confusionWith: null
      }
    ]
  }
];

// ─── 2. Paires de confusion pour les francophones ────────────────────────────

export const CONFUSION_PAIRS = [
  {
    pair: ['ح', 'ه'],
    hint:
      "Le ح (Haa) est un souffle fort et frictionnel du milieu de la gorge. " +
      "Le ه (Ha) est un souffle leger du fond de la gorge, plus doux et aerien. " +
      "Pensez a la buee sur un miroir pour le ه."
  },
  {
    pair: ['ع', 'أ'],
    hint:
      "Le ع (Ayn) est une contraction musculaire du milieu de la gorge, un son " +
      "qui n'existe pas du tout en francais. Le أ (Hamza) est un simple coup de glotte " +
      "comme dans le 'oh-oh' francais. Le ع demande d'ecraser les muscles de la gorge."
  },
  {
    pair: ['غ', 'خ'],
    hint:
      "Le غ (Ghayn) est un son voise (vibration des cordes vocales) comme un 'r' parisien appuye. " +
      "Le خ (Kha) est non-voise, comme la jota espagnole ou le 'ch' allemand dans 'Bach'. " +
      "Posez la main sur la gorge : le غ vibre, pas le خ."
  },
  {
    pair: ['ص', 'س'],
    hint:
      "Le ص (Sad) est la version emphatique du س (Sin). Pour le ص, la langue recule " +
      "et s'epaissit contre le palais, donnant un son plus grave et lourd. " +
      "Le س est un simple 's' comme en francais."
  },
  {
    pair: ['ض', 'د'],
    hint:
      "Le ض (Dad) est la version emphatique du د (Dal). Le ض est unique a l'arabe " +
      "(d'ou le surnom 'langue du Dad'). La langue s'epaissit lateralement et le son " +
      "est plus profond et resonnant que le simple د."
  },
  {
    pair: ['ط', 'ت'],
    hint:
      "Le ط (Ta emphatique) est articule au meme endroit que le ت (Ta) mais avec " +
      "emphase : la langue s'epaissit et recule, produisant un son plus grave. " +
      "Le ت est un 't' leger comme en francais."
  },
  {
    pair: ['ظ', 'ذ'],
    hint:
      "Le ظ (Dha emphatique) est la version emphatique du ذ (Dhal). Tous deux se prononcent " +
      "avec la langue entre les dents (comme 'th' anglais), mais le ظ a l'epaississement " +
      "de la langue typique des lettres emphatiques, rendant le son plus lourd."
  },
  {
    pair: ['ق', 'ك'],
    hint:
      "Le ق (Qaf) est articule plus profondement que le ك (Kaf) : la racine de la " +
      "langue touche la luette pour le ق, alors que pour le ك elle touche le palais mou. " +
      "Le ق est plus 'guttural' et explosif."
  }
];

// ─── 3. Regles de Madd (prolongation) ────────────────────────────────────────

export const MADD_RULES = [
  {
    id: 'madd-tabii',
    nameFr: 'Madd naturel (Tabii)',
    nameAr: 'مَدّ طَبِيعِي',
    description:
      "Prolongation naturelle de 2 temps (harakat). Elle se produit quand une lettre " +
      "de madd (ا apres fatha, و apres damma, ي apres kasra) n'est suivie ni d'un hamza " +
      "ni d'un sukun. C'est la base de toute prolongation.",
    duration: '2 temps (حركتان)',
    examples: [
      {
        text: 'قَالَ',
        phonetic: 'qaaa-la',
        meaning: 'il a dit'
      },
      {
        text: 'يَقُولُ',
        phonetic: 'ya-qouu-lu',
        meaning: 'il dit'
      },
      {
        text: 'فِيهَا',
        phonetic: 'fiii-haa',
        meaning: 'en elle / dedans'
      }
    ]
  },
  {
    id: 'madd-muttasil',
    nameFr: 'Madd joint (Muttasil)',
    nameAr: 'مَدّ مُتَّصِل',
    description:
      "Prolongation obligatoire de 4 a 5 temps. Elle se produit quand une lettre de madd " +
      "est suivie d'un hamza dans le meme mot. On l'appelle 'joint' car le madd et le hamza " +
      "sont dans le meme mot. Son allongement est obligatoire (wajib).",
    duration: '4-5 temps (٤-٥ حركات)',
    examples: [
      {
        text: 'جَاءَ',
        phonetic: 'jaaaa-a',
        meaning: 'il est venu'
      },
      {
        text: 'سُوءٌ',
        phonetic: 'suuuu-un',
        meaning: 'un mal'
      },
      {
        text: 'سِيئَتْ',
        phonetic: 'siiiii-at',
        meaning: 'elle est devenue mauvaise'
      }
    ]
  },
  {
    id: 'madd-munfasil',
    nameFr: 'Madd separe (Munfasil)',
    nameAr: 'مَدّ مُنْفَصِل',
    description:
      "Prolongation permise de 4 a 5 temps. Elle se produit quand une lettre de madd se " +
      "trouve a la fin d'un mot et qu'un hamza commence le mot suivant. On l'appelle 'separe' " +
      "car le madd et le hamza sont dans deux mots differents. Son allongement est permis (jaiz).",
    duration: '4-5 temps (٤-٥ حركات)',
    examples: [
      {
        text: 'يَا أَيُّهَا',
        phonetic: 'yaaaa ay-yu-haa',
        meaning: 'O vous (appel)'
      },
      {
        text: 'قَالُوا إِنَّا',
        phonetic: 'qaaluuuu in-naa',
        meaning: 'ils ont dit : certes nous'
      },
      {
        text: 'فِي أَنْفُسِهِمْ',
        phonetic: 'fiiiii an-fu-si-him',
        meaning: 'en eux-memes'
      }
    ]
  },
  {
    id: 'madd-lazim',
    nameFr: 'Madd obligatoire (Lazim)',
    nameAr: 'مَدّ لَازِم',
    description:
      "Prolongation obligatoire de 6 temps. Elle se produit quand une lettre de madd est " +
      "suivie d'un sukun permanent (original) dans le meme mot. C'est le madd le plus long " +
      "et il est toujours de 6 temps exactement, sans variation.",
    duration: '6 temps (٦ حركات)',
    examples: [
      {
        text: 'الْحَاقَّةُ',
        phonetic: 'al-haaaaaaq-qah',
        meaning: 'l\'inevitable (sourate 69)'
      },
      {
        text: 'الضَّالِّينَ',
        phonetic: 'ad-daaaaaaal-liiin',
        meaning: 'les egares (Al-Fatiha)'
      },
      {
        text: 'الٓمٓ',
        phonetic: 'alif-laaaaaaam-miiiiim',
        meaning: 'Alif Lam Mim (lettres lumineuses)'
      }
    ]
  }
];

// ─── 4. Regles du Nun Sakinah et Tanwin ──────────────────────────────────────

export const NUN_SAKINAH_RULES = [
  {
    id: 'izhar',
    nameFr: 'Izhar halqi (prononciation claire)',
    nameAr: 'إِظْهَار حَلْقِي',
    description:
      "Le Nun sakinah ou le tanwin se prononce clairement, sans nasalite ni assimilation, " +
      "lorsqu'il est suivi par l'une des 6 lettres gutturales. Le mot 'Izhar' signifie " +
      "'rendre clair'. On articule distinctement le Nun puis la lettre de la gorge.",
    triggerLetters: ['ء', 'ه', 'ع', 'ح', 'غ', 'خ'],
    examples: [
      {
        text: 'مِنْ عِنْدِ',
        meaning: 'de aupres de',
        triggerLetter: 'ع'
      },
      {
        text: 'مَنْ حَادَّ',
        meaning: 'celui qui s\'oppose',
        triggerLetter: 'ح'
      },
      {
        text: 'أَنْعَمْتَ',
        meaning: 'Tu as accorde Tes bienfaits',
        triggerLetter: 'ع'
      },
      {
        text: 'مُنْخَنِقَةٌ',
        meaning: 'etranglee',
        triggerLetter: 'خ'
      }
    ]
  },
  {
    id: 'idgham',
    nameFr: 'Idgham (assimilation)',
    nameAr: 'إِدْغَام',
    description:
      "Le Nun sakinah ou le tanwin est assimile (fusionne) dans la lettre suivante quand " +
      "celle-ci fait partie des 6 lettres du mot mnemonique يَرْمَلُونَ. L'idgham est de " +
      "deux types : avec ghunnah (nasalite) pour ي ن م و, et sans ghunnah pour ل ر.",
    triggerLetters: ['ي', 'ر', 'م', 'ل', 'و', 'ن'],
    examples: [
      {
        text: 'مِنْ يَعْمَلْ',
        meaning: 'quiconque fait',
        triggerLetter: 'ي'
      },
      {
        text: 'مِنْ رَبِّهِمْ',
        meaning: 'de leur Seigneur',
        triggerLetter: 'ر'
      },
      {
        text: 'مِنْ وَلِيٍّ',
        meaning: 'd\'un protecteur',
        triggerLetter: 'و'
      }
    ]
  },
  {
    id: 'iqlab',
    nameFr: 'Iqlab (conversion)',
    nameAr: 'إِقْلَاب',
    description:
      "Le Nun sakinah ou le tanwin est converti en un Mim (م) nasalise quand il est suivi " +
      "de la lettre Ba (ب). Le mot 'Iqlab' signifie 'conversion'. On cache le Nun et on " +
      "prononce un Mim avec une ghunnah (nasalite) de 2 temps avant le Ba.",
    triggerLetters: ['ب'],
    examples: [
      {
        text: 'مِنْ بَعْدِ',
        meaning: 'apres / d\'apres',
        triggerLetter: 'ب'
      },
      {
        text: 'أَنْبِئْهُمْ',
        meaning: 'informe-les',
        triggerLetter: 'ب'
      },
      {
        text: 'سَمِيعٌ بَصِيرٌ',
        meaning: 'Audient, Clairvoyant',
        triggerLetter: 'ب'
      }
    ]
  },
  {
    id: 'ikhfa',
    nameFr: 'Ikhfa (dissimulation)',
    nameAr: 'إِخْفَاء',
    description:
      "Le Nun sakinah ou le tanwin est prononce de maniere cachee (entre l'izhar et l'idgham) " +
      "avec une ghunnah de 2 temps quand il est suivi de l'une des 15 lettres restantes. " +
      "Le mot 'Ikhfa' signifie 'cacher'. Le degre de dissimulation varie selon la proximite " +
      "du point d'articulation de la lettre avec celui du Nun.",
    triggerLetters: ['ت', 'ث', 'ج', 'د', 'ذ', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ف', 'ق', 'ك'],
    examples: [
      {
        text: 'مِنْ قَبْلُ',
        meaning: 'auparavant / d\'avant',
        triggerLetter: 'ق'
      },
      {
        text: 'أَنْتُمْ',
        meaning: 'vous (masculin pluriel)',
        triggerLetter: 'ت'
      },
      {
        text: 'مُنْذُ',
        meaning: 'depuis',
        triggerLetter: 'ذ'
      },
      {
        text: 'إِنْسَانٌ',
        meaning: 'etre humain',
        triggerLetter: 'س'
      }
    ]
  }
];

// ─── 5. Regles du Mim Sakinah ────────────────────────────────────────────────

export const MIM_SAKINAH_RULES = [
  {
    id: 'ikhfa-shafawi',
    nameFr: 'Ikhfa Shafawi (dissimulation labiale)',
    nameAr: 'إِخْفَاء شَفَوِي',
    description:
      "Le Mim sakinah est prononce de maniere cachee avec une ghunnah (nasalite) de 2 temps " +
      "quand il est suivi de la lettre Ba (ب). Les levres se rapprochent sans se fermer " +
      "completement. On l'appelle 'shafawi' car il implique les levres (شفتان).",
    triggerLetters: ['ب'],
    examples: [
      {
        text: 'تَرْمِيهِمْ بِحِجَارَةٍ',
        meaning: 'tu les bombardes de pierres',
        triggerLetter: 'ب'
      },
      {
        text: 'أَنْتُمْ بِهِ',
        meaning: 'vous en lui / vous y',
        triggerLetter: 'ب'
      },
      {
        text: 'هُمْ بِالْآخِرَةِ',
        meaning: 'eux en l\'au-dela',
        triggerLetter: 'ب'
      }
    ]
  },
  {
    id: 'idgham-mithlayn',
    nameFr: 'Idgham Mithlayn (assimilation des deux identiques)',
    nameAr: 'إِدْغَام مِثْلَيْن',
    description:
      "Le Mim sakinah est completement assimile dans un Mim qui le suit, formant un Mim " +
      "renforce (mushaddad) avec une ghunnah de 2 temps. On l'appelle 'mithlayn' car les " +
      "deux lettres sont identiques (مم). Le premier Mim disparait dans le second.",
    triggerLetters: ['م'],
    examples: [
      {
        text: 'لَهُمْ مَا يَشَاءُونَ',
        meaning: 'pour eux ce qu\'ils desirent',
        triggerLetter: 'م'
      },
      {
        text: 'كُنْتُمْ مُسْلِمِينَ',
        meaning: 'vous etiez musulmans',
        triggerLetter: 'م'
      },
      {
        text: 'أَمْ مَنْ',
        meaning: 'ou bien celui qui',
        triggerLetter: 'م'
      }
    ]
  },
  {
    id: 'izhar-shafawi',
    nameFr: 'Izhar Shafawi (prononciation claire labiale)',
    nameAr: 'إِظْهَار شَفَوِي',
    description:
      "Le Mim sakinah est prononce clairement, sans nasalite supplementaire ni assimilation, " +
      "quand il est suivi de toute lettre autre que Ba (ب) et Mim (م). " +
      "Les levres se ferment brievement pour le Mim puis s'ouvrent pour la lettre suivante.",
    triggerLetters: [
      'ء', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش',
      'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'ن', 'ه', 'و', 'ي'
    ],
    examples: [
      {
        text: 'أَمْ لَهُمْ',
        meaning: 'ou pour eux',
        triggerLetter: 'ل'
      },
      {
        text: 'هُمْ فِيهَا',
        meaning: 'ils y sont (dedans)',
        triggerLetter: 'ف'
      },
      {
        text: 'عَلَيْهِمْ وَلَا',
        meaning: 'sur eux et pas',
        triggerLetter: 'و'
      }
    ]
  }
];

// ─── 6. Qalqalah (vibration / echo) ─────────────────────────────────────────

export const QALQALAH = {
  nameFr: 'Qalqalah (vibration)',
  nameAr: 'قَلْقَلَة',
  description:
    "La Qalqalah est une legere vibration ou echo produite lors de la prononciation " +
    "de l'une des 5 lettres (ق ط ب ج د) lorsqu'elles portent un sukun. Le son rebondit " +
    "brievement apres l'articulation, sans ajouter de voyelle. Il y a deux niveaux : " +
    "Qalqalah sughra (mineure, en milieu de mot) et Qalqalah kubra (majeure, en fin de mot ou lors d'un arret).",
  letters: ['ق', 'ط', 'ب', 'ج', 'د'],
  mnemonic: 'قُطْبُ جَدٍّ',
  examples: [
    {
      text: 'يَخْلُقْ',
      highlight: 'ق',
      meaning: 'Il cree (verbe au majzum)'
    },
    {
      text: 'أَحَدْ',
      highlight: 'د',
      meaning: 'un seul (fin de sourate Al-Ikhlas lors de l\'arret)'
    },
    {
      text: 'يَطْمَعُ',
      highlight: 'ط',
      meaning: 'il convoite / il espere'
    },
    {
      text: 'اجْتَنِبُوا',
      highlight: 'ج',
      meaning: 'evitez'
    },
    {
      text: 'أَبْوَابُ',
      highlight: 'ب',
      meaning: 'des portes'
    }
  ]
};
