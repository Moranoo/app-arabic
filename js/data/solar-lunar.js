// Solar and Lunar letters classification

// Solar letters - the lam of "al-" assimilates (is not pronounced)
export const SOLAR_LETTERS = [
  { letter: '\u062A', name: 'Ta' },
  { letter: '\u062B', name: 'Tha' },
  { letter: '\u062F', name: 'Dal' },
  { letter: '\u0630', name: 'Dhal' },
  { letter: '\u0631', name: 'Ra' },
  { letter: '\u0632', name: 'Zay' },
  { letter: '\u0633', name: 'Sin' },
  { letter: '\u0634', name: 'Shin' },
  { letter: '\u0635', name: 'Sad' },
  { letter: '\u0636', name: 'Dad' },
  { letter: '\u0637', name: 'Ta emp.' },
  { letter: '\u0638', name: 'Dha' },
  { letter: '\u0644', name: 'Lam' },
  { letter: '\u0646', name: 'Nun' }
];

// Lunar letters - the lam of "al-" is pronounced normally
export const LUNAR_LETTERS = [
  { letter: '\u0627', name: 'Alif' },
  { letter: '\u0628', name: 'Ba' },
  { letter: '\u062C', name: 'Jim' },
  { letter: '\u062D', name: 'Ha' },
  { letter: '\u062E', name: 'Kha' },
  { letter: '\u0639', name: 'Ayn' },
  { letter: '\u063A', name: 'Ghayn' },
  { letter: '\u0641', name: 'Fa' },
  { letter: '\u0642', name: 'Qaf' },
  { letter: '\u0643', name: 'Kaf' },
  { letter: '\u0645', name: 'Mim' },
  { letter: '\u0647', name: 'Ha (leger)' },
  { letter: '\u0648', name: 'Waw' },
  { letter: '\u064A', name: 'Ya' }
];

// Rules explanation
export const AL_RULES = {
  solar: {
    rule: "Quand \u0627\u0644 precede une lettre solaire, le \u0644 ne se prononce pas. La lettre solaire est doublee (shadda).",
    mnemonic: "Le soleil absorbe le son du Lam",
    example: {
      word: '\u0627\u0644\u0634\u0651\u064E\u0645\u0652\u0633',
      pronunciation: 'ash-shams',
      meaning: 'le soleil',
      explanation: "Le \u0644 disparait et le \u0634 est double"
    }
  },
  lunar: {
    rule: "Quand \u0627\u0644 precede une lettre lunaire, le \u0644 se prononce normalement.",
    mnemonic: "La lune laisse passer le son du Lam",
    example: {
      word: '\u0627\u0644\u0652\u0642\u064E\u0645\u064E\u0631',
      pronunciation: 'al-qamar',
      meaning: 'la lune',
      explanation: "Le \u0644 se prononce clairement"
    }
  }
};

// Word bank for exercises
export const AL_WORDS = [
  // Solar
  { word: '\u0627\u0644\u062A\u0651\u064F\u0641\u0651\u064E\u0627\u062D', type: 'solar', meaning: 'la pomme', pronunciation: 'at-tuffah' },
  { word: '\u0627\u0644\u062B\u0651\u064E\u0644\u0652\u062C', type: 'solar', meaning: 'la neige', pronunciation: 'ath-thalj' },
  { word: '\u0627\u0644\u062F\u0651\u064E\u0631\u0652\u0633', type: 'solar', meaning: 'la lecon', pronunciation: 'ad-dars' },
  { word: '\u0627\u0644\u0631\u0651\u064E\u062C\u064F\u0644', type: 'solar', meaning: "l'homme", pronunciation: 'ar-rajul' },
  { word: '\u0627\u0644\u0633\u0651\u064E\u0645\u064E\u0627\u0621', type: 'solar', meaning: 'le ciel', pronunciation: 'as-samaa' },
  { word: '\u0627\u0644\u0634\u0651\u064E\u0645\u0652\u0633', type: 'solar', meaning: 'le soleil', pronunciation: 'ash-shams' },
  { word: '\u0627\u0644\u0635\u0651\u064E\u0628\u064E\u0627\u062D', type: 'solar', meaning: 'le matin', pronunciation: 'as-sabah' },
  { word: '\u0627\u0644\u0646\u0651\u064E\u0627\u0633', type: 'solar', meaning: 'les gens', pronunciation: 'an-naas' },
  { word: '\u0627\u0644\u0644\u0651\u064E\u064A\u0652\u0644', type: 'solar', meaning: 'la nuit', pronunciation: 'al-layl' },
  { word: '\u0627\u0644\u0637\u0651\u064E\u0627\u0644\u0650\u0628', type: 'solar', meaning: "l'etudiant", pronunciation: 'at-taalib' },
  // Lunar
  { word: '\u0627\u0644\u0652\u0628\u064E\u064A\u0652\u062A', type: 'lunar', meaning: 'la maison', pronunciation: 'al-bayt' },
  { word: '\u0627\u0644\u0652\u062C\u064E\u0645\u064E\u0644', type: 'lunar', meaning: 'le chameau', pronunciation: 'al-jamal' },
  { word: '\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F', type: 'lunar', meaning: 'la louange', pronunciation: 'al-hamd' },
  { word: '\u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628', type: 'lunar', meaning: 'le livre', pronunciation: 'al-kitaab' },
  { word: '\u0627\u0644\u0652\u0645\u064E\u0627\u0621', type: 'lunar', meaning: "l'eau", pronunciation: 'al-maa' },
  { word: '\u0627\u0644\u0652\u0642\u064E\u0645\u064E\u0631', type: 'lunar', meaning: 'la lune', pronunciation: 'al-qamar' },
  { word: '\u0627\u0644\u0652\u0648\u064E\u0644\u064E\u062F', type: 'lunar', meaning: "l'enfant", pronunciation: 'al-walad' },
  { word: '\u0627\u0644\u0652\u064A\u064E\u062F', type: 'lunar', meaning: 'la main', pronunciation: 'al-yad' },
  { word: '\u0627\u0644\u0652\u0639\u064E\u064A\u0652\u0646', type: 'lunar', meaning: "l'oeil", pronunciation: 'al-ayn' },
  { word: '\u0627\u0644\u0652\u0641\u064E\u0645', type: 'lunar', meaning: 'la bouche', pronunciation: 'al-fam' },
];

// Solar-Lunar level explanation
export const SOLAR_LUNAR_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "Cette règle est essentielle pour prononcer correctement les mots avec l'article défini 'al-'.",
    ar: "هذه القاعدة ضرورية لنطق الكلمات بشكل صحيح مع أداة التعريف 'ال'."
  },
  details: {
    fr: "Il y a 14 lettres solaires et 14 lettres lunaires. Les lettres solaires assimilent le 'lam' de l'article, tandis que les lettres lunaires le conservent.",
    ar: "هناك 14 حرفاً شمسياً و 14 حرفاً قمرياً. الحروف الشمسية تدمج 'لام' أداة التعريف، بينما تحافظ الحروف القمرية عليها."
  },
  context: {
    fr: "Cette classification remonte à la linguistique arabe classique et est fondamentale pour la récitation du Coran correcte.",
    ar: "يعود هذا التصنيف إلى علم اللغة العربي الكلاسيكي وهو أساسي للقراءة الصحيحة للقرآن."
  },
  tips: {
    fr: "Astuce : imaginez le soleil si éclatant qu'il efface le 'ل' — la lettre suivante double alors (shadda) pour compenser. La lune, elle, est discrète : le 'ل' reste bien audible. Pour retenir les 14 lettres solaires sans les apprendre une par une, groupez-les par paires qui se prononcent presque pareil et répétez ce rythme à voix haute : 'Ta-Tha, Da-Dha, Ra-Za, Sa-Sha, Sa-Da, Ta-Za, La-Na'.",
    ar: "حيلة: تخيّل الشمس ساطعة لدرجة أنها تُخفي 'اللام' — فتتضاعف الحرف التالي (شدة) تعويضاً. أما القمر فهادئ، يبقى 'اللام' واضحاً. لحفظ الحروف الشمسية الـ14 بسهولة، اجمعها في أزواج متقاربة النطق وكرّر هذا الإيقاع: 'تث دذ رز سش صض طظ لن'."
  }
};

// Detailed explanations for solar and lunar letters
export const SOLAR_LUNAR_EXPLANATIONS = {
  'solar': {
    whyLearn: {
      fr: "Les lettres solaires changent la prononciation de l'article défini. C'est un phénomène d'assimilation.",
      ar: "الحروف الشمسية تغير نطق أداة التعريف. إنها ظاهرة من ظواهر المماثلة."
    },
    details: {
      fr: "Quand 'al-' précède une lettre solaire, le 'lam' ne se prononce pas et la lettre solaire obtient une shadda (ّ).",
      ar: "عندما تسبق 'ال' حرفاً شمسياً، لا تُنطق 'لام' ويحصل الحرف الشمسي على شدة."
    },
    tips: {
      fr: "Regroupez les 14 lettres solaires par paires proches à l'oreille — ت/ث، د/ذ، ر/ز، س/ش، ص/ض، ط/ظ، ل/ن — et répétez le rythme 'Ta-Tha, Da-Dha, Ra-Za, Sa-Sha, Sa-Da, Ta-Za, La-Na' à voix haute jusqu'à ce qu'il devienne automatique. Testez-le sur الشَّمْسُ (ash-shamsu) : le 'ل' disparaît, le ش double.",
      ar: "اجمع الحروف الشمسية الـ14 في أزواج متقاربة النطق — ت/ث، د/ذ، ر/ز، س/ش، ص/ض، ط/ظ، ل/ن — وكرّر الإيقاع بصوت عالٍ حتى يصبح تلقائياً. جرّبه مع الشَّمْسُ: يختفي اللام ويتضاعف الشين."
    }
  },
  'lunar': {
    whyLearn: {
      fr: "Les lettres lunaires conservent la prononciation de l'article 'al-'. C'est plus simple que les lettres solaires.",
      ar: "الحروف القمرية تحافظ على نطق أداة التعريف 'ال'. إنها أبسط من الحروف الشمسية."
    },
    details: {
      fr: "Quand 'al-' précède une lettre lunaire, le 'lam' se prononce clairement: 'al-'.",
      ar: "عندما تسبق 'ال' حرفاً قمرياً، تُنطق 'لام' بوضوح: 'ال'."
    },
    tips: {
      fr: "Pas besoin de les mémoriser par cœur : les lettres lunaires sont simplement toutes celles qui NE sont PAS dans la liste solaire. À l'oreille, le réflexe est simple — si vous entendez clairement 'al-' devant le mot, c'est lunaire. Testez sur القَمَرُ (al-qamaru) : le 'ل' s'entend nettement.",
      ar: "لا داعي لحفظها غيباً: الحروف القمرية هي ببساطة كل ما ليس في قائمة الحروف الشمسية. بالأذن، الاختبار سهل — إذا سمعت 'ال' بوضوح قبل الكلمة فهو حرف قمري. جرّبه مع القَمَرُ: يُسمع اللام بوضوح."
    }
  }
};
