// Vocabulaire coranique - Particules, pronoms, mots fréquents et familles de racines
// Données avec tashkeel complet et significations en français

// ─── PARTICULES / MOTS-OUTILS ────────────────────────────────────────────────

export const PARTICLES = [
  {
    id: "part-wa",
    arabic: "وَ",
    phonetic: "wa",
    meaning: "et",
    category: "conjonction",
    frequency: "very-high",
    example: { text: "وَالسَّمَاءِ وَالطَّارِقِ", meaning: "Par le ciel et l'astre nocturne" }
  },
  {
    id: "part-fi",
    arabic: "فِي",
    phonetic: "fī",
    meaning: "dans, en",
    category: "préposition",
    frequency: "very-high",
    example: { text: "فِي الْأَرْضِ", meaning: "sur la terre" }
  },
  {
    id: "part-min",
    arabic: "مِنْ",
    phonetic: "min",
    meaning: "de, parmi, depuis",
    category: "préposition",
    frequency: "very-high",
    example: { text: "مِنَ السَّمَاءِ", meaning: "du ciel" }
  },
  {
    id: "part-ila",
    arabic: "إِلَى",
    phonetic: "ilā",
    meaning: "vers, à, jusqu'à",
    category: "préposition",
    frequency: "very-high",
    example: { text: "إِلَى اللَّهِ", meaning: "vers Allah (عز وجل)" }
  },
  {
    id: "part-ala",
    arabic: "عَلَى",
    phonetic: "'alā",
    meaning: "sur, contre",
    category: "préposition",
    frequency: "very-high",
    example: { text: "عَلَى كُلِّ شَيْءٍ قَدِيرٌ", meaning: "capable de toute chose" }
  },
  {
    id: "part-la",
    arabic: "لَا",
    phonetic: "lā",
    meaning: "non, ne…pas",
    category: "négation",
    frequency: "very-high",
    example: { text: "لَا إِلَٰهَ إِلَّا اللَّهُ", meaning: "il n'y a de divinité qu'Allah (عز وجل)" }
  },
  {
    id: "part-ma",
    arabic: "مَا",
    phonetic: "mā",
    meaning: "ce que, ne…pas, quoi",
    category: "pronom relatif / négation",
    frequency: "very-high",
    example: { text: "مَا خَلَقَ اللَّهُ", meaning: "ce qu'Allah (عز وجل) a créé" }
  },
  {
    id: "part-alladhi",
    arabic: "الَّذِي",
    phonetic: "alladhī",
    meaning: "celui qui, lequel",
    category: "pronom relatif",
    frequency: "very-high",
    example: { text: "الَّذِي خَلَقَ السَّمَاوَاتِ", meaning: "Celui qui a créé les cieux" }
  },
  {
    id: "part-inna",
    arabic: "إِنَّ",
    phonetic: "inna",
    meaning: "certes, en vérité",
    category: "particule d'emphase",
    frequency: "very-high",
    example: { text: "إِنَّ اللَّهَ غَفُورٌ رَحِيمٌ", meaning: "Certes, Allah (عز وجل) est Pardonneur et Miséricordieux" }
  },
  {
    id: "part-qad",
    arabic: "قَدْ",
    phonetic: "qad",
    meaning: "déjà, certes, peut-être",
    category: "particule verbale",
    frequency: "high",
    example: { text: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ", meaning: "Certes les croyants ont réussi" }
  },
  {
    id: "part-thumma",
    arabic: "ثُمَّ",
    phonetic: "thumma",
    meaning: "puis, ensuite",
    category: "conjonction",
    frequency: "high",
    example: { text: "ثُمَّ إِلَيْهِ تُرْجَعُونَ", meaning: "Puis c'est vers Lui que vous serez ramenés" }
  },
  {
    id: "part-anna",
    arabic: "أَنَّ",
    phonetic: "anna",
    meaning: "que (conjonction)",
    category: "particule d'emphase",
    frequency: "very-high",
    example: { text: "اعْلَمُوا أَنَّ اللَّهَ شَدِيدُ الْعِقَابِ", meaning: "Sachez qu'Allah (عز وجل) est sévère en châtiment" }
  },
  {
    id: "part-lam",
    arabic: "لَمْ",
    phonetic: "lam",
    meaning: "ne…pas (passé)",
    category: "négation",
    frequency: "high",
    example: { text: "لَمْ يَلِدْ وَلَمْ يُولَدْ", meaning: "Il n'a pas engendré et n'a pas été engendré" }
  },
  {
    id: "part-hal",
    arabic: "هَلْ",
    phonetic: "hal",
    meaning: "est-ce que…?",
    category: "particule interrogative",
    frequency: "high",
    example: { text: "هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ", meaning: "T'est-il parvenu le récit de l'Enveloppante ?" }
  },
  {
    id: "part-bi",
    arabic: "بِ",
    phonetic: "bi",
    meaning: "par, avec, au moyen de",
    category: "préposition",
    frequency: "very-high",
    example: { text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", meaning: "Au nom d'Allah (عز وجل), le Tout Miséricordieux, le Très Miséricordieux" }
  },
  {
    id: "part-li",
    arabic: "لِ",
    phonetic: "li",
    meaning: "pour, à, afin de",
    category: "préposition",
    frequency: "very-high",
    example: { text: "لِلَّهِ مَا فِي السَّمَاوَاتِ", meaning: "À Allah (عز وجل) appartient ce qui est dans les cieux" }
  },
  {
    id: "part-an",
    arabic: "عَنْ",
    phonetic: "'an",
    meaning: "de, au sujet de, loin de",
    category: "préposition",
    frequency: "high",
    example: { text: "عَنِ الْيَمِينِ وَعَنِ الشِّمَالِ", meaning: "à droite et à gauche" }
  },
  {
    id: "part-kull",
    arabic: "كُلّ",
    phonetic: "kull",
    meaning: "chaque, tout, tous",
    category: "quantifieur",
    frequency: "very-high",
    example: { text: "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ", meaning: "Toute âme goûtera la mort" }
  },
  {
    id: "part-bal",
    arabic: "بَلْ",
    phonetic: "bal",
    meaning: "plutôt, mais, au contraire",
    category: "conjonction",
    frequency: "high",
    example: { text: "بَلْ هُوَ قُرْآنٌ مَجِيدٌ", meaning: "C'est plutôt un Coran glorieux" }
  },
  {
    id: "part-idha",
    arabic: "إِذَا",
    phonetic: "idhā",
    meaning: "quand, lorsque",
    category: "particule temporelle",
    frequency: "high",
    example: { text: "إِذَا جَاءَ نَصْرُ اللَّهِ", meaning: "Lorsque vient le secours d'Allah (عز وجل)" }
  },
  {
    id: "part-aw",
    arabic: "أَوْ",
    phonetic: "aw",
    meaning: "ou",
    category: "conjonction",
    frequency: "very-high",
    example: { text: "قَلِيلًا أَوْ كَثِيرًا", meaning: "peu ou beaucoup" }
  },
  {
    id: "part-hatta",
    arabic: "حَتَّى",
    phonetic: "ḥattā",
    meaning: "jusqu'à ce que, même",
    category: "préposition",
    frequency: "high",
    example: { text: "حَتَّىٰ يَأْتِيَكَ الْيَقِينُ", meaning: "jusqu'à ce que te vienne la certitude" }
  },
  {
    id: "part-fa",
    arabic: "فَ",
    phonetic: "fa",
    meaning: "alors, et donc, puis",
    category: "conjonction",
    frequency: "very-high",
    example: { text: "فَاعْبُدْنِي", meaning: "alors adore-Moi" }
  },
  {
    id: "part-lan",
    arabic: "لَنْ",
    phonetic: "lan",
    meaning: "ne…jamais (futur)",
    category: "négation",
    frequency: "high",
    example: { text: "لَنْ تَنَالُوا الْبِرَّ", meaning: "vous n'atteindrez jamais la piété" }
  },
  {
    id: "part-laysa",
    arabic: "لَيْسَ",
    phonetic: "laysa",
    meaning: "ne…pas, n'est pas",
    category: "négation",
    frequency: "high",
    example: { text: "لَيْسَ كَمِثْلِهِ شَيْءٌ", meaning: "il n'y a rien qui Lui ressemble" }
  }
];

// ─── PRONOMS ─────────────────────────────────────────────────────────────────

export const PRONOUNS = [
  // Pronoms indépendants
  {
    id: "pron-huwa",
    arabic: "هُوَ",
    phonetic: "huwa",
    meaning: "il, lui",
    type: "independent",
    person: "3e personne masculin singulier",
    example: { text: "هُوَ اللَّهُ أَحَدٌ", meaning: "Lui, Allah (عز وجل), est Un" }
  },
  {
    id: "pron-hiya",
    arabic: "هِيَ",
    phonetic: "hiya",
    meaning: "elle",
    type: "independent",
    person: "3e personne féminin singulier",
    example: { text: "هِيَ عَصَايَ", meaning: "C'est mon bâton" }
  },
  {
    id: "pron-hum",
    arabic: "هُمْ",
    phonetic: "hum",
    meaning: "ils, eux",
    type: "independent",
    person: "3e personne masculin pluriel",
    example: { text: "هُمْ فِيهَا خَالِدُونَ", meaning: "Ils y demeureront éternellement" }
  },
  {
    id: "pron-anta",
    arabic: "أَنْتَ",
    phonetic: "anta",
    meaning: "tu, toi (masc.)",
    type: "independent",
    person: "2e personne masculin singulier",
    example: { text: "إِنَّكَ أَنْتَ الْعَلِيمُ الْحَكِيمُ", meaning: "C'est Toi l'Omniscient, le Sage" }
  },
  {
    id: "pron-anti",
    arabic: "أَنْتِ",
    phonetic: "anti",
    meaning: "tu, toi (fém.)",
    type: "independent",
    person: "2e personne féminin singulier",
    example: { text: "وَأَنْتِ حِلٌّ بِهَٰذَا الْبَلَدِ", meaning: "Et toi tu es libre dans cette cité" }
  },
  {
    id: "pron-ana",
    arabic: "أَنَا",
    phonetic: "anā",
    meaning: "je, moi",
    type: "independent",
    person: "1re personne singulier",
    example: { text: "أَنَا رَبُّكُمُ الْأَعْلَى", meaning: "Je suis votre seigneur le plus haut" }
  },
  {
    id: "pron-nahnu",
    arabic: "نَحْنُ",
    phonetic: "naḥnu",
    meaning: "nous",
    type: "independent",
    person: "1re personne pluriel",
    example: { text: "نَحْنُ خَلَقْنَاكُمْ", meaning: "C'est Nous qui vous avons créés" }
  },
  {
    id: "pron-antum",
    arabic: "أَنْتُمْ",
    phonetic: "antum",
    meaning: "vous (masc. pl.)",
    type: "independent",
    person: "2e personne masculin pluriel",
    example: { text: "أَنْتُمُ الْفُقَرَاءُ إِلَى اللَّهِ", meaning: "C'est vous les indigents envers Allah (عز وجل)" }
  },
  // Pronoms suffixes (attachés)
  {
    id: "pron-hu",
    arabic: "ـهُ",
    phonetic: "-hu",
    meaning: "lui, le, son",
    type: "attached",
    person: "3e personne masculin singulier",
    example: { text: "كِتَابُهُ", meaning: "son livre" }
  },
  {
    id: "pron-ha",
    arabic: "ـهَا",
    phonetic: "-hā",
    meaning: "elle, la, sa",
    type: "attached",
    person: "3e personne féminin singulier",
    example: { text: "رَبُّهَا", meaning: "son Seigneur (à elle)" }
  },
  {
    id: "pron-hum-attached",
    arabic: "ـهُمْ",
    phonetic: "-hum",
    meaning: "eux, les, leur",
    type: "attached",
    person: "3e personne masculin pluriel",
    example: { text: "رَبُّهُمْ", meaning: "leur Seigneur" }
  },
  {
    id: "pron-ka",
    arabic: "ـكَ",
    phonetic: "-ka",
    meaning: "toi, te, ton (masc.)",
    type: "attached",
    person: "2e personne masculin singulier",
    example: { text: "رَبُّكَ", meaning: "ton Seigneur" }
  },
  {
    id: "pron-kum",
    arabic: "ـكُمْ",
    phonetic: "-kum",
    meaning: "vous, votre (pl.)",
    type: "attached",
    person: "2e personne masculin pluriel",
    example: { text: "رَبُّكُمْ", meaning: "votre Seigneur" }
  },
  {
    id: "pron-na",
    arabic: "ـنَا",
    phonetic: "-nā",
    meaning: "nous, notre",
    type: "attached",
    person: "1re personne pluriel",
    example: { text: "رَبَّنَا", meaning: "notre Seigneur" }
  },
  {
    id: "pron-i",
    arabic: "ـي",
    phonetic: "-ī / -ya",
    meaning: "moi, me, mon",
    type: "attached",
    person: "1re personne singulier",
    example: { text: "رَبِّي", meaning: "mon Seigneur" }
  }
];

// ─── MOTS CORANIQUES FRÉQUENTS (noms et verbes) ─────────────────────────────

export const QURANIC_WORDS = [
  // --- Thème : divin ---
  {
    id: "qw-allah",
    arabic: "اللَّهُ",
    phonetic: "Allāh",
    meaning: "Allah (عز وجل), Dieu",
    category: "noun",
    root: null,
    frequency: "very-high",
    theme: "divine",
    derived: ["إِلَٰهٌ", "اللَّهُمَّ"]
  },
  {
    id: "qw-rabb",
    arabic: "رَبّ",
    phonetic: "rabb",
    meaning: "Seigneur, Maître",
    category: "noun",
    root: "ر-ب-ب",
    frequency: "very-high",
    theme: "divine",
    derived: ["رَبَّانِيّ", "رُبُوبِيَّة"]
  },
  {
    id: "qw-rahma",
    arabic: "رَحْمَة",
    phonetic: "raḥma",
    meaning: "miséricorde",
    category: "noun",
    root: "ر-ح-م",
    frequency: "very-high",
    theme: "divine",
    derived: ["رَحِيم", "رَحْمَٰن", "أَرْحَم"]
  },
  {
    id: "qw-ghafara",
    arabic: "غَفَرَ",
    phonetic: "ghafara",
    meaning: "pardonner",
    category: "verb",
    root: "غ-ف-ر",
    frequency: "high",
    theme: "divine",
    derived: ["غَفُور", "مَغْفِرَة", "غَفَّار"]
  },
  // --- Thème : foi ---
  {
    id: "qw-amana",
    arabic: "آمَنَ",
    phonetic: "āmana",
    meaning: "croire, avoir la foi",
    category: "verb",
    root: "أ-م-ن",
    frequency: "very-high",
    theme: "faith",
    derived: ["إِيمَان", "مُؤْمِن", "مُؤْمِنُون"]
  },
  {
    id: "qw-iman",
    arabic: "إِيمَان",
    phonetic: "īmān",
    meaning: "foi, croyance",
    category: "noun",
    root: "أ-م-ن",
    frequency: "very-high",
    theme: "faith"
  },
  {
    id: "qw-kafara",
    arabic: "كَفَرَ",
    phonetic: "kafara",
    meaning: "mécroire, nier",
    category: "verb",
    root: "ك-ف-ر",
    frequency: "very-high",
    theme: "faith",
    derived: ["كَافِر", "كُفْر", "كَافِرُون"]
  },
  {
    id: "qw-salat",
    arabic: "صَلَاة",
    phonetic: "ṣalāt",
    meaning: "prière rituelle",
    category: "noun",
    root: "ص-ل-و",
    frequency: "very-high",
    theme: "faith",
    derived: ["صَلَّى", "مُصَلِّي", "مُصَلَّى"]
  },
  {
    id: "qw-abada",
    arabic: "عَبَدَ",
    phonetic: "'abada",
    meaning: "adorer, vouer un culte",
    category: "verb",
    root: "ع-ب-د",
    frequency: "very-high",
    theme: "faith",
    derived: ["عِبَادَة", "عَبْد", "عِبَاد"]
  },
  // --- Thème : connaissance ---
  {
    id: "qw-alima",
    arabic: "عَلِمَ",
    phonetic: "'alima",
    meaning: "savoir, connaître",
    category: "verb",
    root: "ع-ل-م",
    frequency: "very-high",
    theme: "knowledge",
    derived: ["عِلْم", "عَلِيم", "عَالِم"]
  },
  {
    id: "qw-ilm",
    arabic: "عِلْم",
    phonetic: "'ilm",
    meaning: "science, savoir",
    category: "noun",
    root: "ع-ل-م",
    frequency: "very-high",
    theme: "knowledge"
  },
  {
    id: "qw-kitab",
    arabic: "كِتَاب",
    phonetic: "kitāb",
    meaning: "livre, écrit",
    category: "noun",
    root: "ك-ت-ب",
    frequency: "very-high",
    theme: "knowledge",
    derived: ["كَتَبَ", "كَاتِب", "مَكْتُوب"]
  },
  {
    id: "qw-aya",
    arabic: "آيَة",
    phonetic: "āya",
    meaning: "verset, signe",
    category: "noun",
    root: null,
    frequency: "very-high",
    theme: "knowledge",
    derived: ["آيَات"]
  },
  {
    id: "qw-haqq",
    arabic: "حَقّ",
    phonetic: "ḥaqq",
    meaning: "vérité, droit",
    category: "noun",
    root: "ح-ق-ق",
    frequency: "very-high",
    theme: "knowledge"
  },
  {
    id: "qw-batil",
    arabic: "بَاطِل",
    phonetic: "bāṭil",
    meaning: "faux, vain",
    category: "noun",
    root: "ب-ط-ل",
    frequency: "high",
    theme: "knowledge"
  },
  // --- Thème : création ---
  {
    id: "qw-khalaqa",
    arabic: "خَلَقَ",
    phonetic: "khalaqa",
    meaning: "créer",
    category: "verb",
    root: "خ-ل-ق",
    frequency: "very-high",
    theme: "creation",
    derived: ["خَلْق", "خَالِق", "مَخْلُوق"]
  },
  {
    id: "qw-ard",
    arabic: "أَرْضٌ",
    phonetic: "arḍ",
    meaning: "terre",
    category: "noun",
    root: null,
    frequency: "very-high",
    theme: "creation"
  },
  {
    id: "qw-sama",
    arabic: "سَمَاء",
    phonetic: "samā'",
    meaning: "ciel",
    category: "noun",
    root: "س-م-و",
    frequency: "very-high",
    theme: "creation",
    derived: ["سَمَاوَات"]
  },
  {
    id: "qw-nas",
    arabic: "نَاس",
    phonetic: "nās",
    meaning: "gens, humanité",
    category: "noun",
    root: null,
    frequency: "very-high",
    theme: "creation"
  },
  // --- Thème : guidance ---
  {
    id: "qw-hada",
    arabic: "هَدَى",
    phonetic: "hadā",
    meaning: "guider",
    category: "verb",
    root: "ه-د-ي",
    frequency: "very-high",
    theme: "guidance",
    derived: ["هُدًى", "هَادِي", "مُهْتَدِي"]
  },
  {
    id: "qw-nur",
    arabic: "نُور",
    phonetic: "nūr",
    meaning: "lumière",
    category: "noun",
    root: "ن-و-ر",
    frequency: "high",
    theme: "guidance",
    derived: ["مُنِير", "أَنَارَ"]
  },
  {
    id: "qw-zulm",
    arabic: "ظُلْم",
    phonetic: "ẓulm",
    meaning: "injustice, oppression",
    category: "noun",
    root: "ظ-ل-م",
    frequency: "high",
    theme: "guidance",
    derived: ["ظَالِم", "ظَلَمَ", "ظُلُمَات"]
  },
  // --- Thème : révélation ---
  {
    id: "qw-nazzala",
    arabic: "نَزَّلَ",
    phonetic: "nazzala",
    meaning: "révéler, faire descendre",
    category: "verb",
    root: "ن-ز-ل",
    frequency: "very-high",
    theme: "revelation",
    derived: ["تَنْزِيل", "مُنَزَّل", "أَنْزَلَ"]
  },
  {
    id: "qw-nabiy",
    arabic: "نَبِيّ",
    phonetic: "nabiyy",
    meaning: "prophète",
    category: "noun",
    root: "ن-ب-أ",
    frequency: "high",
    theme: "revelation",
    derived: ["نُبُوَّة", "أَنْبِيَاء"]
  },
  {
    id: "qw-rasul",
    arabic: "رَسُول",
    phonetic: "rasūl",
    meaning: "messager, envoyé",
    category: "noun",
    root: "ر-س-ل",
    frequency: "very-high",
    theme: "revelation",
    derived: ["رِسَالَة", "مُرْسَل", "رُسُل"]
  },
  // --- Thème : jugement ---
  {
    id: "qw-yawm",
    arabic: "يَوْم",
    phonetic: "yawm",
    meaning: "jour",
    category: "noun",
    root: null,
    frequency: "very-high",
    theme: "judgment",
    derived: ["أَيَّام", "يَوْمَئِذٍ"]
  },
  {
    id: "qw-adhab",
    arabic: "عَذَاب",
    phonetic: "'adhāb",
    meaning: "châtiment, supplice",
    category: "noun",
    root: "ع-ذ-ب",
    frequency: "very-high",
    theme: "judgment",
    derived: ["عَذَّبَ", "مُعَذَّب"]
  },
  {
    id: "qw-janna",
    arabic: "جَنَّة",
    phonetic: "janna",
    meaning: "paradis, jardin",
    category: "noun",
    root: "ج-ن-ن",
    frequency: "very-high",
    theme: "judgment",
    derived: ["جَنَّات", "جِنَان"]
  },
  {
    id: "qw-nar",
    arabic: "نَار",
    phonetic: "nār",
    meaning: "feu, enfer",
    category: "noun",
    root: "ن-و-ر",
    frequency: "very-high",
    theme: "judgment"
  },
  // --- Thème : action ---
  {
    id: "qw-qala",
    arabic: "قَالَ",
    phonetic: "qāla",
    meaning: "dire",
    category: "verb",
    root: "ق-و-ل",
    frequency: "very-high",
    theme: "action",
    derived: ["قَوْل", "قَائِل", "مَقَالَة"]
  },
  {
    id: "qw-jaala",
    arabic: "جَعَلَ",
    phonetic: "ja'ala",
    meaning: "faire, rendre, placer",
    category: "verb",
    root: "ج-ع-ل",
    frequency: "very-high",
    theme: "action"
  },
  {
    id: "qw-ataa",
    arabic: "أَتَى",
    phonetic: "atā",
    meaning: "venir, apporter",
    category: "verb",
    root: "أ-ت-ي",
    frequency: "high",
    theme: "action",
    derived: ["إِيتَاء"]
  },
  {
    id: "qw-dakha",
    arabic: "دَخَلَ",
    phonetic: "dakhala",
    meaning: "entrer",
    category: "verb",
    root: "د-خ-ل",
    frequency: "high",
    theme: "action",
    derived: ["مَدْخَل", "أَدْخَلَ"]
  },
  {
    id: "qw-kharaja",
    arabic: "خَرَجَ",
    phonetic: "kharaja",
    meaning: "sortir",
    category: "verb",
    root: "خ-ر-ج",
    frequency: "high",
    theme: "action",
    derived: ["مَخْرَج", "أَخْرَجَ"]
  },
  // --- Thème : temps ---
  {
    id: "qw-hayat",
    arabic: "حَيَاة",
    phonetic: "ḥayāt",
    meaning: "vie",
    category: "noun",
    root: "ح-ي-ي",
    frequency: "very-high",
    theme: "time",
    derived: ["حَيّ", "أَحْيَا", "يُحْيِي"]
  },
  {
    id: "qw-mawt",
    arabic: "مَوْت",
    phonetic: "mawt",
    meaning: "mort",
    category: "noun",
    root: "م-و-ت",
    frequency: "very-high",
    theme: "time",
    derived: ["مَاتَ", "مَيِّت", "يُمِيتُ"]
  },
  {
    id: "qw-akhira",
    arabic: "آخِرَة",
    phonetic: "ākhira",
    meaning: "au-delà, vie dernière",
    category: "noun",
    root: "أ-خ-ر",
    frequency: "very-high",
    theme: "time",
    derived: ["آخِر", "أُخْرَى"]
  },
  {
    id: "qw-dunya",
    arabic: "دُنْيَا",
    phonetic: "dunyā",
    meaning: "vie d'ici-bas, monde",
    category: "noun",
    root: "د-ن-و",
    frequency: "very-high",
    theme: "time"
  },
  // --- Thème : peuple ---
  {
    id: "qw-qalb",
    arabic: "قَلْب",
    phonetic: "qalb",
    meaning: "coeur",
    category: "noun",
    root: "ق-ل-ب",
    frequency: "high",
    theme: "people",
    derived: ["قُلُوب", "تَقَلُّب"]
  },
  {
    id: "qw-nafs",
    arabic: "نَفْس",
    phonetic: "nafs",
    meaning: "âme, soi-même",
    category: "noun",
    root: "ن-ف-س",
    frequency: "very-high",
    theme: "people",
    derived: ["أَنْفُس", "تَنَفَّسَ"]
  },
  {
    id: "qw-abd",
    arabic: "عَبْد",
    phonetic: "'abd",
    meaning: "serviteur, adorateur",
    category: "noun",
    root: "ع-ب-د",
    frequency: "very-high",
    theme: "people",
    derived: ["عِبَاد", "عَبِيد"]
  },
  {
    id: "qw-qawm",
    arabic: "قَوْم",
    phonetic: "qawm",
    meaning: "peuple, communauté",
    category: "noun",
    root: "ق-و-م",
    frequency: "high",
    theme: "people",
    derived: ["أَقَامَ", "قِيَامَة", "مُقِيم"]
  }
];

// --- Thème : nature ---

QURANIC_WORDS.push(
  {
    id: "qw-shams",
    arabic: "شَمْس",
    phonetic: "shams",
    meaning: "soleil",
    category: "noun",
    root: "ش-م-س",
    frequency: "high",
    theme: "nature"
  },
  {
    id: "qw-qamar",
    arabic: "قَمَر",
    phonetic: "qamar",
    meaning: "lune",
    category: "noun",
    root: "ق-م-ر",
    frequency: "high",
    theme: "nature",
    derived: ["أَقْمَار"]
  },
  {
    id: "qw-maa",
    arabic: "مَاء",
    phonetic: "mā'",
    meaning: "eau",
    category: "noun",
    root: "م-و-ه",
    frequency: "very-high",
    theme: "nature",
    derived: ["مِيَاه", "أَمْوَاه"]
  },
  {
    id: "qw-bahr",
    arabic: "بَحْر",
    phonetic: "baḥr",
    meaning: "mer",
    category: "noun",
    root: "ب-ح-ر",
    frequency: "high",
    theme: "nature",
    derived: ["بِحَار", "بَحْرَيْن"]
  },
  {
    id: "qw-nahr",
    arabic: "نَهْر",
    phonetic: "nahr",
    meaning: "fleuve, rivière",
    category: "noun",
    root: "ن-ه-ر",
    frequency: "high",
    theme: "nature",
    derived: ["أَنْهَار"]
  },
  {
    id: "qw-jabal",
    arabic: "جَبَل",
    phonetic: "jabal",
    meaning: "montagne",
    category: "noun",
    root: "ج-ب-ل",
    frequency: "high",
    theme: "nature",
    derived: ["جِبَال"]
  },
  {
    id: "qw-shajar",
    arabic: "شَجَر",
    phonetic: "shajar",
    meaning: "arbre(s)",
    category: "noun",
    root: "ش-ج-ر",
    frequency: "high",
    theme: "nature",
    derived: ["شَجَرَة", "أَشْجَار"]
  },
  {
    id: "qw-rih",
    arabic: "رِيح",
    phonetic: "rīḥ",
    meaning: "vent",
    category: "noun",
    root: "ر-و-ح",
    frequency: "high",
    theme: "nature",
    derived: ["رِيَاح"]
  },
  {
    id: "qw-layl",
    arabic: "لَيْل",
    phonetic: "layl",
    meaning: "nuit",
    category: "noun",
    root: "ل-ي-ل",
    frequency: "very-high",
    theme: "nature"
  },
  {
    id: "qw-nahar-day",
    arabic: "نَهَار",
    phonetic: "nahār",
    meaning: "jour (lumière du jour)",
    category: "noun",
    root: "ن-ه-ر",
    frequency: "very-high",
    theme: "nature"
  }
);

// --- Thème : famille ---

QURANIC_WORDS.push(
  {
    id: "qw-ab",
    arabic: "أَب",
    phonetic: "ab",
    meaning: "père",
    category: "noun",
    root: "أ-ب-و",
    frequency: "high",
    theme: "family",
    derived: ["آبَاء", "أَبُو"]
  },
  {
    id: "qw-umm",
    arabic: "أُمّ",
    phonetic: "umm",
    meaning: "mère",
    category: "noun",
    root: "أ-م-م",
    frequency: "high",
    theme: "family",
    derived: ["أُمَّهَات"]
  },
  {
    id: "qw-ibn",
    arabic: "اِبْن",
    phonetic: "ibn",
    meaning: "fils",
    category: "noun",
    root: "ب-ن-ي",
    frequency: "very-high",
    theme: "family",
    derived: ["أَبْنَاء", "بَنُو"]
  },
  {
    id: "qw-bint",
    arabic: "بِنْت",
    phonetic: "bint",
    meaning: "fille",
    category: "noun",
    root: "ب-ن-ت",
    frequency: "high",
    theme: "family",
    derived: ["بَنَات"]
  },
  {
    id: "qw-akh",
    arabic: "أَخ",
    phonetic: "akh",
    meaning: "frère",
    category: "noun",
    root: "أ-خ-و",
    frequency: "high",
    theme: "family",
    derived: ["إِخْوَة", "إِخْوَان"]
  },
  {
    id: "qw-ukht",
    arabic: "أُخْت",
    phonetic: "ukht",
    meaning: "soeur",
    category: "noun",
    root: "أ-خ-و",
    frequency: "high",
    theme: "family",
    derived: ["أَخَوَات"]
  },
  {
    id: "qw-zawj",
    arabic: "زَوْج",
    phonetic: "zawj",
    meaning: "époux, conjoint, paire",
    category: "noun",
    root: "ز-و-ج",
    frequency: "high",
    theme: "family",
    derived: ["أَزْوَاج", "زَوْجَة"]
  },
  {
    id: "qw-walad",
    arabic: "وَلَد",
    phonetic: "walad",
    meaning: "enfant",
    category: "noun",
    root: "و-ل-د",
    frequency: "very-high",
    theme: "family",
    derived: ["أَوْلَاد", "وَالِد", "وَالِدَة"]
  }
);

// --- Thème : corps et âme ---

QURANIC_WORDS.push(
  {
    id: "qw-ayn",
    arabic: "عَيْن",
    phonetic: "'ayn",
    meaning: "oeil, source",
    category: "noun",
    root: "ع-ي-ن",
    frequency: "high",
    theme: "body",
    derived: ["أَعْيُن", "عُيُون"]
  },
  {
    id: "qw-yad",
    arabic: "يَد",
    phonetic: "yad",
    meaning: "main",
    category: "noun",
    root: "ي-د-ي",
    frequency: "high",
    theme: "body",
    derived: ["أَيْدِي"]
  },
  {
    id: "qw-wajh",
    arabic: "وَجْه",
    phonetic: "wajh",
    meaning: "visage, face",
    category: "noun",
    root: "و-ج-ه",
    frequency: "high",
    theme: "body",
    derived: ["وُجُوه"]
  },
  {
    id: "qw-ras",
    arabic: "رَأْس",
    phonetic: "ra's",
    meaning: "tête",
    category: "noun",
    root: "ر-أ-س",
    frequency: "high",
    theme: "body",
    derived: ["رُؤُوس"]
  },
  {
    id: "qw-sadr",
    arabic: "صَدْر",
    phonetic: "ṣadr",
    meaning: "poitrine, coeur (intérieur)",
    category: "noun",
    root: "ص-د-ر",
    frequency: "high",
    theme: "body",
    derived: ["صُدُور"]
  },
  {
    id: "qw-sam",
    arabic: "سَمْع",
    phonetic: "sam'",
    meaning: "ouïe, audition",
    category: "noun",
    root: "س-م-ع",
    frequency: "high",
    theme: "body",
    derived: ["سَمِيع", "سَمِعَ", "أَسْمَاع"]
  },
  {
    id: "qw-basar",
    arabic: "بَصَر",
    phonetic: "baṣar",
    meaning: "vue, regard",
    category: "noun",
    root: "ب-ص-ر",
    frequency: "high",
    theme: "body",
    derived: ["بَصِير", "أَبْصَار", "بَصِيرَة"]
  },
  {
    id: "qw-lisaan",
    arabic: "لِسَان",
    phonetic: "lisān",
    meaning: "langue",
    category: "noun",
    root: "ل-س-ن",
    frequency: "high",
    theme: "body",
    derived: ["أَلْسِنَة"]
  }
);

// --- Thème : émotions et états ---

QURANIC_WORDS.push(
  {
    id: "qw-khawf",
    arabic: "خَوْف",
    phonetic: "khawf",
    meaning: "peur, crainte",
    category: "noun",
    root: "خ-و-ف",
    frequency: "very-high",
    theme: "emotions",
    derived: ["خَافَ", "خَائِف", "يَخَافُ"]
  },
  {
    id: "qw-hubb",
    arabic: "حُبّ",
    phonetic: "ḥubb",
    meaning: "amour",
    category: "noun",
    root: "ح-ب-ب",
    frequency: "high",
    theme: "emotions",
    derived: ["أَحَبَّ", "مَحَبَّة", "حَبِيب"]
  },
  {
    id: "qw-huzn",
    arabic: "حُزْن",
    phonetic: "ḥuzn",
    meaning: "tristesse, chagrin",
    category: "noun",
    root: "ح-ز-ن",
    frequency: "high",
    theme: "emotions",
    derived: ["حَزِنَ", "مَحْزُون"]
  },
  {
    id: "qw-farah",
    arabic: "فَرَح",
    phonetic: "faraḥ",
    meaning: "joie",
    category: "noun",
    root: "ف-ر-ح",
    frequency: "high",
    theme: "emotions",
    derived: ["فَرِحَ", "فَرِحُون"]
  },
  {
    id: "qw-sabr",
    arabic: "صَبْر",
    phonetic: "ṣabr",
    meaning: "patience, endurance",
    category: "noun",
    root: "ص-ب-ر",
    frequency: "very-high",
    theme: "emotions",
    derived: ["صَبَرَ", "صَابِر", "صَابِرُون"]
  },
  {
    id: "qw-shukr",
    arabic: "شُكْر",
    phonetic: "shukr",
    meaning: "gratitude, remerciement",
    category: "noun",
    root: "ش-ك-ر",
    frequency: "high",
    theme: "emotions",
    derived: ["شَكَرَ", "شَاكِر", "شَكُور"]
  },
  {
    id: "qw-tawba",
    arabic: "تَوْبَة",
    phonetic: "tawba",
    meaning: "repentir",
    category: "noun",
    root: "ت-و-ب",
    frequency: "high",
    theme: "emotions",
    derived: ["تَابَ", "تَائِب", "تَوَّاب"]
  },
  {
    id: "qw-raja",
    arabic: "رَجَاء",
    phonetic: "rajā'",
    meaning: "espoir, espérance",
    category: "noun",
    root: "ر-ج-و",
    frequency: "high",
    theme: "emotions",
    derived: ["رَجَا", "يَرْجُو"]
  },
  {
    id: "qw-taqwa",
    arabic: "تَقْوَى",
    phonetic: "taqwā",
    meaning: "piété, crainte révérencielle",
    category: "noun",
    root: "و-ق-ي",
    frequency: "very-high",
    theme: "emotions",
    derived: ["اتَّقَى", "مُتَّقِي", "مُتَّقُون"]
  },
  {
    id: "qw-dhikr",
    arabic: "ذِكْر",
    phonetic: "dhikr",
    meaning: "rappel, mention, souvenir",
    category: "noun",
    root: "ذ-ك-ر",
    frequency: "very-high",
    theme: "emotions",
    derived: ["ذَكَرَ", "تَذْكِرَة", "ذَاكِر"]
  }
);

// --- Thème : invocations et du'ā ---
// Formules courtes que l'on retrouve souvent dans les invocations

QURANIC_WORDS.push(
  {
    id: "qw-rabbana",
    arabic: "رَبَّنَا",
    phonetic: "rabbana",
    meaning: "Notre Seigneur !",
    category: "expression",
    root: "ر-ب-ب",
    frequency: "very-high",
    theme: "dua",
    derived: ["رَبِّي", "رَبُّنَا", "رَبُّكُمْ"]
  },
  {
    id: "qw-astaghfirullah",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    phonetic: "astaghfiru llāh",
    meaning: "Je demande pardon à Allah (عز وجل)",
    category: "expression",
    root: "غ-ف-ر",
    frequency: "high",
    theme: "dua",
    derived: ["اسْتِغْفَار", "غَفُور"]
  },
  {
    id: "qw-hasbuna",
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    phonetic: "ḥasbunā llāhu wa niʿma l-wakīl",
    meaning: "Allah (عز وجل) nous suffit, quel excellent Protecteur !",
    category: "expression",
    root: "ح-س-ب",
    frequency: "medium",
    theme: "dua",
    derived: ["حَسْب", "مَحْسُوب"]
  },
  {
    id: "qw-duha",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي",
    phonetic: "allāhumma ighfir lī wa rḥamnī",
    meaning: "Ô Allah (عز وجل), pardonne-moi et fais-moi miséricorde",
    category: "expression",
    root: "غ-ف-ر",
    frequency: "medium",
    theme: "dua",
    derived: ["مَغْفِرَة", "رَحْمَة"]
  }
);

// --- Thème : vocabulaire et phrases à la mosquée / sermons ---

QURANIC_WORDS.push(
  {
    id: "qw-khutba",
    arabic: "خُطْبَة",
    phonetic: "khuṭba",
    meaning: "sermon, prêche",
    category: "noun",
    root: "خ-ط-ب",
    frequency: "medium",
    theme: "mosque",
    derived: ["خَطِيب", "خَطَبَ"]
  },
  {
    id: "qw-ikhwati",
    arabic: "يَا أَيُّهَا الْإِخْوَةُ",
    phonetic: "yā ayyuhā l-ikhwa",
    meaning: "Ô chers frères",
    category: "expression",
    root: "أ-خ-و",
    frequency: "medium",
    theme: "mosque",
    derived: ["إِخْوَة", "أَخ"]
  },
  {
    id: "qw-ittaqoullah",
    arabic: "اتَّقُوا اللَّهَ",
    phonetic: "ittaqū llāh",
    meaning: "Craignez Allah (عز وجل)",
    category: "expression",
    root: "و-ق-ي",
    frequency: "high",
    theme: "mosque",
    derived: ["تَقْوَى", "وِقَايَة"]
  },
  {
    id: "qw-hamd-khutba",
    arabic: "الْحَمْدُ لِلَّهِ نَحْمَدُهُ وَنَسْتَعِينُهُ",
    phonetic: "al-ḥamdu lillāhi naḥmaduhu wa nastaʿīnuhu",
    meaning: "Louange à Allah (عز وجل), nous Le louons et implorons Son aide",
    category: "expression",
    root: "ح-م-د",
    frequency: "medium",
    theme: "mosque",
    derived: ["حَمْد", "مَحْمُود"]
  },
  {
    id: "qw-amma-baad",
    arabic: "أَمَّا بَعْدُ",
    phonetic: "ammā baʿd",
    meaning: "Ceci dit / Pour la suite",
    category: "expression",
    root: null,
    frequency: "medium",
    theme: "mosque"
  }
);

// --- Thème : formules de la prière ---

QURANIC_WORDS.push(
  {
    id: "qw-takbir",
    arabic: "اللَّهُ أَكْبَر",
    phonetic: "allāhu akbar",
    meaning: "Allah (عز وجل) est plus Grand",
    category: "expression",
    root: "ك-ب-ر",
    frequency: "very-high",
    theme: "prayer",
    derived: ["كَبِير", "أَكْبَر"]
  },
  {
    id: "qw-taslim",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    phonetic: "as-salāmu ʿalaykum wa raḥmatu llāh",
    meaning: "Que la paix et la miséricorde d’Allah (عز وجل) soient sur vous",
    category: "expression",
    root: "س-ل-م",
    frequency: "very-high",
    theme: "prayer",
    derived: ["سَلَام", "إِسْلَام"]
  },
  {
    id: "qw-ruku",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيم",
    phonetic: "subḥāna rabbīya l-ʿaẓīm",
    meaning: "Gloire à mon Seigneur le Très Grand",
    category: "expression",
    root: "س-ب-ح",
    frequency: "high",
    theme: "prayer",
    derived: ["تَسْبِيح", "سُبْحَانَ اللَّه"]
  },
  {
    id: "qw-opening-dua",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ",
    phonetic: "subḥānaka allāhumma wa biḥamdik",
    meaning: "Gloire à Toi, ô Allah (عز وجل), et à Toi la louange",
    category: "expression",
    root: "س-ب-ح",
    frequency: "medium",
    theme: "prayer",
    derived: ["تَسْبِيح", "حَمْد"]
  },
  {
    id: "qw-tashahhud",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ",
    phonetic: "at-taḥiyyātu lillāhi waṣ-ṣalawātu waṭ-ṭayyibāt",
    meaning: "Les salutations, les prières et les bonnes choses appartiennent à Allah (عز وجل)",
    category: "expression",
    root: null,
    frequency: "medium",
    theme: "prayer"
  },
  {
    id: "qw-salat-ibrahim",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ",
    phonetic: "allāhumma ṣalli ʿalā muḥammad wa ʿalā āli muḥammad",
    meaning: "Ô Allah (عز وجل), prie sur Muhammad (ﷺ) et sur la famille de Muhammad (ﷺ)",
    category: "expression",
    root: "ص-ل-ي",
    frequency: "medium",
    theme: "prayer",
    derived: ["صَلَاة", "مُصَلٍّ"]
  }
);

// ─── FAMILLES DE RACINES TRILITÈRES ──────────────────────────────────────────

export const ROOT_FAMILIES = [
  {
    root: "ك-ت-ب",
    meaning: "écrire",
    words: [
      { arabic: "كَتَبَ", meaning: "il a écrit" },
      { arabic: "كِتَاب", meaning: "livre" },
      { arabic: "كَاتِب", meaning: "écrivain, scribe" },
      { arabic: "مَكْتُوب", meaning: "écrit, destin" },
      { arabic: "كُتُب", meaning: "livres" },
      { arabic: "مَكْتَبَة", meaning: "bibliothèque" }
    ]
  },
  {
    root: "ع-ل-م",
    meaning: "savoir, connaître",
    words: [
      { arabic: "عَلِمَ", meaning: "il a su" },
      { arabic: "عِلْم", meaning: "science, savoir" },
      { arabic: "عَالِم", meaning: "savant" },
      { arabic: "عَلِيم", meaning: "Omniscient (attribut divin)" },
      { arabic: "مَعْلُوم", meaning: "connu" },
      { arabic: "تَعَلَّمَ", meaning: "apprendre" },
      { arabic: "عَلَّمَ", meaning: "enseigner" }
    ]
  },
  {
    root: "ق-و-ل",
    meaning: "dire, parler",
    words: [
      { arabic: "قَالَ", meaning: "il a dit" },
      { arabic: "قَوْل", meaning: "parole, propos" },
      { arabic: "قَائِل", meaning: "celui qui dit" },
      { arabic: "يَقُولُ", meaning: "il dit" },
      { arabic: "قِيلَ", meaning: "il a été dit" },
      { arabic: "مَقَالَة", meaning: "article, propos" }
    ]
  },
  {
    root: "أ-م-ن",
    meaning: "croire, être en sécurité",
    words: [
      { arabic: "آمَنَ", meaning: "il a cru" },
      { arabic: "إِيمَان", meaning: "foi" },
      { arabic: "مُؤْمِن", meaning: "croyant" },
      { arabic: "أَمَان", meaning: "sécurité, paix" },
      { arabic: "أَمِين", meaning: "fidèle, digne de confiance" },
      { arabic: "أَمَانَة", meaning: "dépôt, honnêteté" }
    ]
  },
  {
    root: "خ-ل-ق",
    meaning: "créer",
    words: [
      { arabic: "خَلَقَ", meaning: "il a créé" },
      { arabic: "خَلْق", meaning: "création" },
      { arabic: "خَالِق", meaning: "Créateur" },
      { arabic: "مَخْلُوق", meaning: "créature" },
      { arabic: "خُلُق", meaning: "caractère, morale" },
      { arabic: "يَخْلُقُ", meaning: "il crée" }
    ]
  },
  {
    root: "ع-ب-د",
    meaning: "adorer, servir",
    words: [
      { arabic: "عَبَدَ", meaning: "il a adoré" },
      { arabic: "عَبْد", meaning: "serviteur" },
      { arabic: "عِبَادَة", meaning: "adoration, culte" },
      { arabic: "عِبَاد", meaning: "serviteurs" },
      { arabic: "مَعْبُود", meaning: "adoré, divinité" },
      { arabic: "اعْبُدُوا", meaning: "adorez !" }
    ]
  },
  {
    root: "ر-ح-م",
    meaning: "faire miséricorde",
    words: [
      { arabic: "رَحِمَ", meaning: "il a fait miséricorde" },
      { arabic: "رَحْمَة", meaning: "miséricorde" },
      { arabic: "رَحْمَٰن", meaning: "le Tout Miséricordieux" },
      { arabic: "رَحِيم", meaning: "le Très Miséricordieux" },
      { arabic: "أَرْحَم", meaning: "le plus miséricordieux" },
      { arabic: "رَحِم", meaning: "utérus, lien de parenté" }
    ]
  },
  {
    root: "ه-د-ي",
    meaning: "guider",
    words: [
      { arabic: "هَدَى", meaning: "il a guidé" },
      { arabic: "هُدًى", meaning: "guidance, bonne direction" },
      { arabic: "هَادِي", meaning: "guide" },
      { arabic: "مُهْتَدِي", meaning: "bien guidé" },
      { arabic: "اهْدِنَا", meaning: "guide-nous" },
      { arabic: "هَدِيَّة", meaning: "cadeau" }
    ]
  },
  {
    root: "ج-ع-ل",
    meaning: "faire, rendre, placer",
    words: [
      { arabic: "جَعَلَ", meaning: "il a fait / rendu" },
      { arabic: "يَجْعَلُ", meaning: "il fait / rend" },
      { arabic: "جَعَلْنَا", meaning: "Nous avons fait" },
      { arabic: "اجْعَلْ", meaning: "fais ! rends !" },
      { arabic: "جَعَلَكُمْ", meaning: "Il vous a rendus" }
    ]
  },
  {
    root: "ن-ز-ل",
    meaning: "descendre, révéler",
    words: [
      { arabic: "نَزَلَ", meaning: "il est descendu" },
      { arabic: "نَزَّلَ", meaning: "il a fait descendre, révéler" },
      { arabic: "أَنْزَلَ", meaning: "il a révélé" },
      { arabic: "تَنْزِيل", meaning: "révélation" },
      { arabic: "مُنَزَّل", meaning: "révélé, descendu" },
      { arabic: "نُزُول", meaning: "descente" }
    ]
  },
  {
    root: "س-م-ع",
    meaning: "entendre, écouter",
    words: [
      { arabic: "سَمِعَ", meaning: "il a entendu" },
      { arabic: "سَمْع", meaning: "ouïe, audition" },
      { arabic: "سَمِيع", meaning: "Celui qui entend tout (attribut divin)" },
      { arabic: "اسْتَمَعَ", meaning: "écouter attentivement" },
      { arabic: "أَسْمَعَ", meaning: "faire entendre" },
      { arabic: "مُسْتَمِع", meaning: "auditeur" }
    ]
  },
  {
    root: "ب-ص-ر",
    meaning: "voir, percevoir",
    words: [
      { arabic: "بَصُرَ", meaning: "il a vu" },
      { arabic: "بَصَر", meaning: "vue, regard" },
      { arabic: "بَصِير", meaning: "Clairvoyant (attribut divin)" },
      { arabic: "بَصِيرَة", meaning: "discernement, clairvoyance" },
      { arabic: "أَبْصَرَ", meaning: "apercevoir" },
      { arabic: "أَبْصَار", meaning: "regards, yeux" }
    ]
  },
  {
    root: "ح-ك-م",
    meaning: "juger, gouverner",
    words: [
      { arabic: "حَكَمَ", meaning: "il a jugé" },
      { arabic: "حُكْم", meaning: "jugement, sagesse" },
      { arabic: "حَكِيم", meaning: "Sage (attribut divin)" },
      { arabic: "حِكْمَة", meaning: "sagesse" },
      { arabic: "حَاكِم", meaning: "juge, gouverneur" },
      { arabic: "مُحْكَم", meaning: "précis, sans équivoque" }
    ]
  },
  {
    root: "ش-ك-ر",
    meaning: "remercier, être reconnaissant",
    words: [
      { arabic: "شَكَرَ", meaning: "il a remercié" },
      { arabic: "شُكْر", meaning: "gratitude" },
      { arabic: "شَكُور", meaning: "Très Reconnaissant (attribut divin)" },
      { arabic: "شَاكِر", meaning: "reconnaissant" },
      { arabic: "اشْكُرُوا", meaning: "remerciez !" },
      { arabic: "شَكُور", meaning: "très reconnaissant" }
    ]
  },
  {
    root: "ص-ب-ر",
    meaning: "patienter, endurer",
    words: [
      { arabic: "صَبَرَ", meaning: "il a patienté" },
      { arabic: "صَبْر", meaning: "patience" },
      { arabic: "صَابِر", meaning: "patient, endurant" },
      { arabic: "صَابِرُون", meaning: "les patients" },
      { arabic: "اصْبِرْ", meaning: "patiente !" },
      { arabic: "صَبَّار", meaning: "très patient" }
    ]
  }
];

// Vocabulary level explanation
export const VOCABULARY_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "Le vocabulaire coranique contient les mots les plus fréquents et les plus importants de la langue arabe.",
    ar: "المفردات القرآنية تحتوي على الكلمات الأكثر تكراراً والأكثر أهمية في اللغة العربية."
  },
  details: {
    fr: "Apprendre les racines (جَذْر) vous permet de comprendre de nombreuses dérivations d'une même racine.",
    ar: "تعلم الجذور تسمح لك بفهم العديد من الاشتقاقات من نفس الجذر."
  },
  context: {
    fr: "Les racines ternaires (3 lettres) sont la base de la morphologie arabe. Chaque racine génère plusieurs mots.",
    ar: "الجذور الثلاثية (3 حروف) هي أساس صرف اللغة العربية. كل جذر ينتج عدة كلمات."
  },
  tips: {
    fr: "Mémoriser les racines est plus efficace que mémoriser des mots individuels car cela vous aide à deduire de nouveaux mots.",
    ar: "حفظ الجذور أكثر كفاءة من حفظ الكلمات الفردية لأنه يساعدك على استنتاج كلمات جديدة."
  }
};

// Category explanations
export const VOCABULARY_CATEGORY_EXPLANATIONS = {
  'particles': {
    whyLearn: {
      fr: "Les particules sont les mots les plus fréquents et forment la base de chaque phrase.",
      ar: "الجزيئات هي الكلمات الأكثر تكراراً وتشكل أساس كل جملة."
    },
    tips: {
      fr: "Ces petits mots تغيير complètement le sens. Concentrez-vous sur les fonctions grammaticales.",
      ar: "هذه الكلمات الصغيرة تغير المعنى كلياً. ركز على الوظائف النحوية."
    }
  },
  'pronouns': {
    whyLearn: {
      fr: "Les pronoms sont essentiels pour comprendre qui fait l'action dans une phrase.",
      ar: "الضمائر ضرورية لفهم من يقوم بالفعل في الجملة."
    },
    tips: {
      fr: "Maîtrisez les suffixes de pronom (ي، ك، ه، ها، نا، كم، ن، هم، هن) car ils se fixent aux verbes et noms.",
      ar: "أتقن لواحق الضمائر لأنها تلتصق بالأفعال والأسماء."
    }
  },
  'roots': {
    whyLearn: {
      fr: "Les racines coraniques fréquentes vous permettront de reconnaître la majorité des mots du Coran.",
      ar: "الجذور القرآنية الشائعة تسمح لك بالتعرف على أغلب كلمات القرآن."
    },
    details: {
      fr: "Chaque racine peut avoir plusieurs dérivations selon les modèles (صيغ) appliqués.",
      ar: "كل جذر يمكن أن يكون له عدة اشتقاقات حسب الصيغ المطبقة."
    },
    tips: {
      fr: "Concentrez-vous d'abord sur les 50 racines les plus fréquentes du Coran.",
      ar: "ركز أولاً على أكثر 50 جذراً تكراراً في القرآن."
    }
  },
  'quranic-words': {
    whyLearn: {
      fr: "Le vocabulaire coranique regroupe des mots clés qui reviennent dans de très nombreux versets.",
      ar: "المفردات القرآنية تجمع كلمات أساسية تتكرر في آيات كثيرة جداً."
    },
    details: {
      fr: "En apprenant ces mots par thèmes (foi, connaissance, création, etc.), vous comprenez mieux le message global du Coran.",
      ar: "بتعلم هذه الكلمات حسب المحاور (الإيمان، العلم، الخلق، وغيرها) تفهم الرسالة العامة للقرآن بشكل أعمق."
    },
    tips: {
      fr: "Repérez ces mots dans votre lecture quotidienne du Coran et essayez de les retrouver dans différents contextes.",
      ar: "حاول أن تلاحظ هذه الكلمات في قراءتك اليومية للقرآن، وابحث عنها في سياقات مختلفة." 
    }
  },
  'frequency-markers': {
    whyLearn: {
      fr: "Les marqueurs de fréquence vous aident à prioriser votre apprentissage des mots.",
      ar: "علامات التكرار تساعدك على ترتيب أولويات تعلم الكلمات."
    }
  }
};

// ─── POOLS PAR NIVEAU ────────────────────────────────────────────────────────
// Niveau 1 : Mots-outils (particules + pronoms)
export const VOCAB_LEVEL_1_POOL = [...PARTICLES, ...PRONOUNS];

// Niveau 2 : Mots du Coran (noms + verbes coraniques)
export const VOCAB_LEVEL_2_POOL = QURANIC_WORDS;

// Niveau 3 : Racines et dérivation (familles de racines)
export const VOCAB_LEVEL_3_POOL = ROOT_FAMILIES;
