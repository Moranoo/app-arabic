// Conjugaison de l'arabe coranique — verbes de base (Forme I/IV), formes verbales, phrases utiles
// Toutes les conjugaisons ont été verifiees pour l'exactitude grammaticale (madi/moudari/amr)

// ─── PRONOMS UTILISES DANS LES TABLES DE CONJUGAISON ─────────────────────────

export const CONJUGATION_PRONOUNS = {
  huwa:  { ar: 'هُوَ',  fr: 'il' },
  hiya:  { ar: 'هِيَ',  fr: 'elle' },
  anta:  { ar: 'أَنْتَ', fr: 'tu (masc.)' },
  anti:  { ar: 'أَنْتِ', fr: 'tu (fém.)' },
  ana:   { ar: 'أَنَا',  fr: 'je' },
  nahnu: { ar: 'نَحْنُ', fr: 'nous' },
  hum:   { ar: 'هُمْ',  fr: 'ils' },
  antum: { ar: 'أَنْتُمْ', fr: 'vous' }
};

// ─── VERBES DE BASE (12 verbes coraniques frequents) ─────────────────────────
// madi = passe, mudari = present/futur, amr = imperatif (2e personne uniquement)

export const VERBS = [
  {
    id: 'khalaqa',
    root: 'خ ل ق',
    meaning: 'créer',
    form: 'I',
    madi:   { huwa: 'خَلَقَ', hiya: 'خَلَقَتْ', anta: 'خَلَقْتَ', anti: 'خَلَقْتِ', ana: 'خَلَقْتُ', nahnu: 'خَلَقْنَا', hum: 'خَلَقُوا' },
    mudari: { huwa: 'يَخْلُقُ', hiya: 'تَخْلُقُ', anta: 'تَخْلُقُ', anti: 'تَخْلُقِينَ', ana: 'أَخْلُقُ', nahnu: 'نَخْلُقُ', hum: 'يَخْلُقُونَ' },
    amr:    { anta: 'اُخْلُقْ', anti: 'اُخْلُقِي', antum: 'اُخْلُقُوا' },
    example: { text: 'خَلَقَ اللَّهُ السَّمَاوَاتِ وَالْأَرْضَ', meaning: 'Allah (عز وجل) a créé les cieux et la terre' }
  },
  {
    id: 'alima',
    root: 'ع ل م',
    meaning: 'savoir',
    form: 'I',
    madi:   { huwa: 'عَلِمَ', hiya: 'عَلِمَتْ', anta: 'عَلِمْتَ', anti: 'عَلِمْتِ', ana: 'عَلِمْتُ', nahnu: 'عَلِمْنَا', hum: 'عَلِمُوا' },
    mudari: { huwa: 'يَعْلَمُ', hiya: 'تَعْلَمُ', anta: 'تَعْلَمُ', anti: 'تَعْلَمِينَ', ana: 'أَعْلَمُ', nahnu: 'نَعْلَمُ', hum: 'يَعْلَمُونَ' },
    amr:    { anta: 'اِعْلَمْ', anti: 'اِعْلَمِي', antum: 'اِعْلَمُوا' },
    example: { text: 'وَاللَّهُ يَعْلَمُ وَأَنْتُمْ لَا تَعْلَمُونَ', meaning: 'Et Allah (عز وجل) sait, alors que vous ne savez pas' }
  },
  {
    id: 'qaala',
    root: 'ق و ل',
    meaning: 'dire',
    form: 'I',
    note: 'Verbe "creux" (أجوف) : la voyelle longue du milieu se raccourcit devant certains suffixes (قُلْتُ et non قَالْتُ).',
    madi:   { huwa: 'قَالَ', hiya: 'قَالَتْ', anta: 'قُلْتَ', anti: 'قُلْتِ', ana: 'قُلْتُ', nahnu: 'قُلْنَا', hum: 'قَالُوا' },
    mudari: { huwa: 'يَقُولُ', hiya: 'تَقُولُ', anta: 'تَقُولُ', anti: 'تَقُولِينَ', ana: 'أَقُولُ', nahnu: 'نَقُولُ', hum: 'يَقُولُونَ' },
    amr:    { anta: 'قُلْ', anti: 'قُولِي', antum: 'قُولُوا' },
    example: { text: 'قُلْ هُوَ اللَّهُ أَحَدٌ', meaning: 'Dis : « Il est Allah (عز وجل), Unique »' }
  },
  {
    id: 'aamana',
    root: 'أ م ن',
    meaning: 'croire',
    form: 'IV',
    note: 'Forme IV (أَفْعَلَ) : le sens devient causatif/déclaratif par rapport à la racine de base.',
    madi:   { huwa: 'آمَنَ', hiya: 'آمَنَتْ', anta: 'آمَنْتَ', anti: 'آمَنْتِ', ana: 'آمَنْتُ', nahnu: 'آمَنَّا', hum: 'آمَنُوا' },
    mudari: { huwa: 'يُؤْمِنُ', hiya: 'تُؤْمِنُ', anta: 'تُؤْمِنُ', anti: 'تُؤْمِنِينَ', ana: 'أُومِنُ', nahnu: 'نُؤْمِنُ', hum: 'يُؤْمِنُونَ' },
    amr:    { anta: 'آمِنْ', anti: 'آمِنِي', antum: 'آمِنُوا' },
    example: { text: 'آمَنَّا بِاللَّهِ وَمَا أُنْزِلَ إِلَيْنَا', meaning: 'Nous croyons en Allah (عز وجل) et en ce qui nous a été révélé' }
  },
  {
    id: 'abada',
    root: 'ع ب د',
    meaning: 'adorer',
    form: 'I',
    madi:   { huwa: 'عَبَدَ', hiya: 'عَبَدَتْ', anta: 'عَبَدْتَ', anti: 'عَبَدْتِ', ana: 'عَبَدْتُ', nahnu: 'عَبَدْنَا', hum: 'عَبَدُوا' },
    mudari: { huwa: 'يَعْبُدُ', hiya: 'تَعْبُدُ', anta: 'تَعْبُدُ', anti: 'تَعْبُدِينَ', ana: 'أَعْبُدُ', nahnu: 'نَعْبُدُ', hum: 'يَعْبُدُونَ' },
    amr:    { anta: 'اُعْبُدْ', anti: 'اُعْبُدِي', antum: 'اُعْبُدُوا' },
    example: { text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', meaning: "C'est Toi [Seul] que nous adorons, et c'est Toi [Seul] dont nous implorons secours" }
  },
  {
    id: 'hadaa',
    root: 'ه د ي',
    meaning: 'guider',
    form: 'I',
    note: 'Verbe "défectueux" (ناقص) : la dernière lettre faible (ي) se transforme selon la personne.',
    madi:   { huwa: 'هَدَى', hiya: 'هَدَتْ', anta: 'هَدَيْتَ', anti: 'هَدَيْتِ', ana: 'هَدَيْتُ', nahnu: 'هَدَيْنَا', hum: 'هَدَوْا' },
    mudari: { huwa: 'يَهْدِي', hiya: 'تَهْدِي', anta: 'تَهْدِي', anti: 'تَهْدِينَ', ana: 'أَهْدِي', nahnu: 'نَهْدِي', hum: 'يَهْدُونَ' },
    amr:    { anta: 'اِهْدِ', anti: 'اِهْدِي', antum: 'اِهْدُوا' },
    example: { text: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', meaning: 'Guide-nous dans le droit chemin' }
  },
  {
    id: 'ghafara',
    root: 'غ ف ر',
    meaning: 'pardonner',
    form: 'I',
    madi:   { huwa: 'غَفَرَ', hiya: 'غَفَرَتْ', anta: 'غَفَرْتَ', anti: 'غَفَرْتِ', ana: 'غَفَرْتُ', nahnu: 'غَفَرْنَا', hum: 'غَفَرُوا' },
    mudari: { huwa: 'يَغْفِرُ', hiya: 'تَغْفِرُ', anta: 'تَغْفِرُ', anti: 'تَغْفِرِينَ', ana: 'أَغْفِرُ', nahnu: 'نَغْفِرُ', hum: 'يَغْفِرُونَ' },
    amr:    { anta: 'اِغْفِرْ', anti: 'اِغْفِرِي', antum: 'اِغْفِرُوا' },
    example: { text: 'رَبِّ اغْفِرْ لِي', meaning: 'Seigneur, pardonne-moi' }
  },
  {
    id: 'rahima',
    root: 'ر ح م',
    meaning: 'avoir pitié / faire miséricorde',
    form: 'I',
    madi:   { huwa: 'رَحِمَ', hiya: 'رَحِمَتْ', anta: 'رَحِمْتَ', anti: 'رَحِمْتِ', ana: 'رَحِمْتُ', nahnu: 'رَحِمْنَا', hum: 'رَحِمُوا' },
    mudari: { huwa: 'يَرْحَمُ', hiya: 'تَرْحَمُ', anta: 'تَرْحَمُ', anti: 'تَرْحَمِينَ', ana: 'أَرْحَمُ', nahnu: 'نَرْحَمُ', hum: 'يَرْحَمُونَ' },
    amr:    { anta: 'اِرْحَمْ', anti: 'اِرْحَمِي', antum: 'اِرْحَمُوا' },
    example: { text: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', meaning: 'Ô mon Seigneur, fais-leur miséricorde comme ils m\'ont élevé tout petit' }
  },
  {
    id: 'kataba',
    root: 'ك ت ب',
    meaning: 'écrire / décréter',
    form: 'I',
    madi:   { huwa: 'كَتَبَ', hiya: 'كَتَبَتْ', anta: 'كَتَبْتَ', anti: 'كَتَبْتِ', ana: 'كَتَبْتُ', nahnu: 'كَتَبْنَا', hum: 'كَتَبُوا' },
    mudari: { huwa: 'يَكْتُبُ', hiya: 'تَكْتُبُ', anta: 'تَكْتُبُ', anti: 'تَكْتُبِينَ', ana: 'أَكْتُبُ', nahnu: 'نَكْتُبُ', hum: 'يَكْتُبُونَ' },
    amr:    { anta: 'اُكْتُبْ', anti: 'اُكْتُبِي', antum: 'اُكْتُبُوا' },
    example: { text: 'كَتَبَ اللَّهُ لَأَغْلِبَنَّ أَنَا وَرُسُلِي', meaning: 'Allah (عز وجل) a décrété : « Moi et Mes messagers, nous serons vainqueurs »' }
  },
  {
    id: 'jaala',
    root: 'ج ع ل',
    meaning: 'faire / établir',
    form: 'I',
    madi:   { huwa: 'جَعَلَ', hiya: 'جَعَلَتْ', anta: 'جَعَلْتَ', anti: 'جَعَلْتِ', ana: 'جَعَلْتُ', nahnu: 'جَعَلْنَا', hum: 'جَعَلُوا' },
    mudari: { huwa: 'يَجْعَلُ', hiya: 'تَجْعَلُ', anta: 'تَجْعَلُ', anti: 'تَجْعَلِينَ', ana: 'أَجْعَلُ', nahnu: 'نَجْعَلُ', hum: 'يَجْعَلُونَ' },
    amr:    { anta: 'اِجْعَلْ', anti: 'اِجْعَلِي', antum: 'اِجْعَلُوا' },
    example: { text: 'جَعَلَ اللَّهُ الْكَعْبَةَ قِيَامًا لِلنَّاسِ', meaning: 'Allah (عز وجل) a fait de la Kaaba un lieu de rassemblement pour les gens' }
  },
  {
    id: 'raaa',
    root: 'ر أ ي',
    meaning: 'voir',
    form: 'I',
    note: 'Verbe doublement irrégulier (hamza + lettre faible finale) : le Mudari\' perd complètement le hamza (يَرَى et non يَرْأَى). Pas d\'impératif d\'usage courant pour ce verbe.',
    madi:   { huwa: 'رَأَى', hiya: 'رَأَتْ', anta: 'رَأَيْتَ', anti: 'رَأَيْتِ', ana: 'رَأَيْتُ', nahnu: 'رَأَيْنَا', hum: 'رَأَوْا' },
    mudari: { huwa: 'يَرَى', hiya: 'تَرَى', anta: 'تَرَى', anti: 'تَرَيْنَ', ana: 'أَرَى', nahnu: 'نَرَى', hum: 'يَرَوْنَ' },
    amr: null,
    example: { text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ', meaning: "N'as-tu pas vu comment ton Seigneur a agi" }
  },
  {
    id: 'samia',
    root: 'س م ع',
    meaning: 'entendre',
    form: 'I',
    madi:   { huwa: 'سَمِعَ', hiya: 'سَمِعَتْ', anta: 'سَمِعْتَ', anti: 'سَمِعْتِ', ana: 'سَمِعْتُ', nahnu: 'سَمِعْنَا', hum: 'سَمِعُوا' },
    mudari: { huwa: 'يَسْمَعُ', hiya: 'تَسْمَعُ', anta: 'تَسْمَعُ', anti: 'تَسْمَعِينَ', ana: 'أَسْمَعُ', nahnu: 'نَسْمَعُ', hum: 'يَسْمَعُونَ' },
    amr:    { anta: 'اِسْمَعْ', anti: 'اِسْمَعِي', antum: 'اِسْمَعُوا' },
    example: { text: 'سَمِعْنَا وَأَطَعْنَا', meaning: 'Nous avons entendu et nous avons obéi' }
  }
];

// ─── TABLE DE REFERENCE : LES FORMES VERBALES (الأوزان) ──────────────────────
// Un exemple par forme, parmi les plus courantes en arabe coranique.
// Table de reference (contenu de lecon) — pas conjugue en exhaustivite.

export const VERB_FORMS = [
  {
    form: 'I',
    nameAr: 'فَعَلَ',
    pattern: 'فَعَلَ (madi) / يَفْعُلُ ou يَفْعَلُ ou يَفْعِلُ (mudari)',
    meaning: 'La forme de base, le sens premier de la racine.',
    example: { madi: 'خَلَقَ', mudari: 'يَخْلُقُ', meaning: 'créer' }
  },
  {
    form: 'II',
    nameAr: 'فَعَّلَ',
    pattern: 'فَعَّلَ (madi) / يُفَعِّلُ (mudari) — doublement de la lettre du milieu',
    meaning: 'Sens souvent causatif ou intensif : "faire faire" ou répéter l\'action.',
    example: { madi: 'عَلَّمَ', mudari: 'يُعَلِّمُ', meaning: 'enseigner (faire savoir)' }
  },
  {
    form: 'IV',
    nameAr: 'أَفْعَلَ',
    pattern: 'أَفْعَلَ (madi) / يُفْعِلُ (mudari) — prefixe أَ au madi',
    meaning: 'Sens causatif : "faire faire l\'action de la racine".',
    example: { madi: 'أَسْلَمَ', mudari: 'يُسْلِمُ', meaning: 'se soumettre (d\'où le mot "Islam")' }
  },
  {
    form: 'V',
    nameAr: 'تَفَعَّلَ',
    pattern: 'تَفَعَّلَ (madi) / يَتَفَعَّلُ (mudari) — reflexif de la Forme II',
    meaning: 'Sens reflexif ou progressif : "faire l\'action sur soi-même, petit a petit".',
    example: { madi: 'تَعَلَّمَ', mudari: 'يَتَعَلَّمُ', meaning: 'apprendre (s\'enseigner a soi-même)' }
  },
  {
    form: 'VII',
    nameAr: 'اِنْفَعَلَ',
    pattern: 'اِنْفَعَلَ (madi) / يَنْفَعِلُ (mudari) — prefixe اِنْ',
    meaning: 'Sens passif ou reflexif : "subir l\'action, se retrouver dans cet etat".',
    example: { madi: 'اِنْشَقَّ', mudari: 'يَنْشَقُّ', meaning: 'se fendre' }
  },
  {
    form: 'VIII',
    nameAr: 'اِفْتَعَلَ',
    pattern: 'اِفْتَعَلَ (madi) / يَفْتَعِلُ (mudari) — infixe تْ apres la 1ere lettre',
    meaning: 'Sens reflexif ou reciproque : "faire l\'action entre soi / pour soi-même".',
    example: { madi: 'اِجْتَمَعَ', mudari: 'يَجْتَمِعُ', meaning: 'se rassembler' }
  },
  {
    form: 'X',
    nameAr: 'اِسْتَفْعَلَ',
    pattern: 'اِسْتَفْعَلَ (madi) / يَسْتَفْعِلُ (mudari) — prefixe اِسْتَ',
    meaning: 'Sens de demande ou de recherche : "chercher/demander a obtenir l\'action".',
    example: { madi: 'اِسْتَغْفَرَ', mudari: 'يَسْتَغْفِرُ', meaning: 'demander pardon' }
  }
];

// ─── PHRASES-REPONSES UTILES ──────────────────────────────────────────────────
// Reutilisent les verbes enseignes ci-dessus, format "Comment dit-on... ?"

export const USEFUL_PHRASES = [
  { id: 'p1', fr: "J'ai cru", ar: 'آمَنْتُ', phonetic: 'aamantu' },
  { id: 'p2', fr: 'Nous adorons', ar: 'نَعْبُدُ', phonetic: 'na\'budu' },
  { id: 'p3', fr: 'Il a créé les cieux et la terre', ar: 'خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ', phonetic: 'khalaqa s-samaawaati wal-ard' },
  { id: 'p4', fr: 'Nous demandons pardon à Allah (عز وجل)', ar: 'نَسْتَغْفِرُ اللَّهَ', phonetic: 'nastaghfiru Llaah' },
  { id: 'p5', fr: 'Nous savons', ar: 'نَعْلَمُ', phonetic: 'na\'lamu' },
  { id: 'p6', fr: 'Il a dit', ar: 'قَالَ', phonetic: 'qaala' },
  { id: 'p7', fr: "J'entends", ar: 'أَسْمَعُ', phonetic: 'asma\'u' },
  { id: 'p8', fr: 'Que Allah (عز وجل) te pardonne', ar: 'غَفَرَ اللَّهُ لَكَ', phonetic: 'ghafara Llaahu laka' },
  { id: 'p9', fr: 'Nous avons entendu et nous avons obéi', ar: 'سَمِعْنَا وَأَطَعْنَا', phonetic: 'sami\'naa wa ata\'naa' },
  { id: 'p10', fr: 'Guide-nous vers le droit chemin', ar: 'اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', phonetic: 'ihdinaa s-siraata l-mustaqiim' },
  { id: 'p11', fr: 'Il voit tout ce que tu fais', ar: 'يَرَى كُلَّ مَا تَفْعَلُ', phonetic: 'yaraa kulla maa taf\'alu' },
  { id: 'p12', fr: 'Écris ton nom', ar: 'اُكْتُبْ اسْمَكَ', phonetic: 'uktub ismaka' },
  { id: 'p13', fr: 'Nous croyons en Allah (عز وجل)', ar: 'نُؤْمِنُ بِاللَّهِ', phonetic: 'nu\'minu billaah' },
  { id: 'p14', fr: 'Il a établi la terre', ar: 'جَعَلَ الْأَرْضَ', phonetic: 'ja\'ala l-ard' },
  { id: 'p15', fr: 'Pardonne-moi', ar: 'اِغْفِرْ لِي', phonetic: 'ighfir lii' },
  { id: 'p16', fr: 'As-tu vu cela ?', ar: 'هَلْ رَأَيْتَ ذَلِكَ؟', phonetic: 'hal ra\'ayta dhaalik?' },
  { id: 'p17', fr: 'Je sais', ar: 'أَعْلَمُ', phonetic: 'a\'lamu' },
  { id: 'p18', fr: 'Ils croient', ar: 'يُؤْمِنُونَ', phonetic: 'yu\'minoun' },
  { id: 'p19', fr: 'Aie pitié de nous', ar: 'اِرْحَمْنَا', phonetic: 'irhamnaa' },
  { id: 'p20', fr: 'Apprends-moi', ar: 'عَلِّمْنِي', phonetic: 'allimnii' }
];

// ─── CONTENU EXPLICATIF (utilise par createExplanationCard) ──────────────────

export const CONJUGATION_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "Conjuguer un verbe, c'est pouvoir enfin comprendre QUI fait quoi et QUAND dans une phrase du Coran — un mot comme خَلَقَ change de forme selon qu'il s'agisse d'Allah (عز وجل), d'un prophète, ou de \"nous\"."
  },
  details: {
    fr: "L'arabe classique a 3 temps/modes principaux : le Madi (اَلْمَاضِي) pour le passé, le Mudari' (اَلْمُضَارِعُ) pour le présent/futur, et l'Amr (اَلْأَمْرُ) pour l'impératif. Le Madi se conjugue en ajoutant un suffixe à la racine ; le Mudari' en ajoutant un préfixe (et parfois un suffixe)."
  },
  context: {
    fr: "Au-delà de la Forme I (la forme de base), l'arabe utilise des \"formes dérivées\" (أَوْزَان) qui changent le sens d'une racine : par exemple عَلِمَ (savoir) devient عَلَّمَ (enseigner) à la Forme II simplement en doublant une lettre."
  },
  tips: {
    fr: "Ne cherchez pas à tout mémoriser d'un coup : concentrez-vous d'abord sur le Madi (passé), le temps le plus fréquent dans les récits coraniques, puis ajoutez le Mudari' une fois à l'aise."
  }
};
