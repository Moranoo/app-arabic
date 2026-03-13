// Tashkeel (diacritics/vowel marks)
export const TASHKEEL = [
  {
    id: 'fatha',
    symbol: '\u064E',
    name: 'Fatha',
    nameAr: '\u0641\u064E\u062A\u0652\u062D\u064E\u0629',
    description: "Voyelle courte 'a' placee au-dessus de la lettre",
    sound: 'a',
    position: 'above',
    examples: [
      { text: '\u0628\u064E', phonetic: 'ba', letterName: 'Ba' },
      { text: '\u0643\u064E', phonetic: 'ka', letterName: 'Kaf' },
      { text: '\u0645\u064E', phonetic: 'ma', letterName: 'Mim' }
    ],
    wordExample: { word: '\u0628\u064E\u0627\u0628', phonetic: 'baab', meaning: 'porte' }
  },
  {
    id: 'damma',
    symbol: '\u064F',
    name: 'Damma',
    nameAr: '\u0636\u064E\u0645\u0651\u064E\u0629',
    description: "Voyelle courte 'ou' placee au-dessus de la lettre",
    sound: 'ou',
    position: 'above',
    examples: [
      { text: '\u0628\u064F', phonetic: 'bou', letterName: 'Ba' },
      { text: '\u0643\u064F', phonetic: 'kou', letterName: 'Kaf' },
      { text: '\u0645\u064F', phonetic: 'mou', letterName: 'Mim' }
    ],
    wordExample: { word: '\u0643\u064F\u062A\u064F\u0628', phonetic: 'koutub', meaning: 'livres' }
  },
  {
    id: 'kasra',
    symbol: '\u0650',
    name: 'Kasra',
    nameAr: '\u0643\u064E\u0633\u0652\u0631\u064E\u0629',
    description: "Voyelle courte 'i' placee en-dessous de la lettre",
    sound: 'i',
    position: 'below',
    examples: [
      { text: '\u0628\u0650', phonetic: 'bi', letterName: 'Ba' },
      { text: '\u0643\u0650', phonetic: 'ki', letterName: 'Kaf' },
      { text: '\u0645\u0650', phonetic: 'mi', letterName: 'Mim' }
    ],
    wordExample: { word: '\u0628\u0650\u0646\u0652\u062A', phonetic: 'bint', meaning: 'fille' }
  },
  {
    id: 'sukun',
    symbol: '\u0652',
    name: 'Sukun',
    nameAr: '\u0633\u064F\u0643\u064F\u0648\u0646',
    description: "Absence de voyelle - la lettre est muette (consonne seule)",
    sound: '(silence)',
    position: 'above',
    examples: [
      { text: '\u0628\u0652', phonetic: 'b', letterName: 'Ba' },
      { text: '\u0643\u0652', phonetic: 'k', letterName: 'Kaf' },
      { text: '\u0645\u0652', phonetic: 'm', letterName: 'Mim' }
    ],
    wordExample: { word: '\u0628\u064E\u0643\u0652\u0631', phonetic: 'bakr', meaning: 'aurore' }
  },
  {
    id: 'shadda',
    symbol: '\u0651',
    name: 'Shadda',
    nameAr: '\u0634\u064E\u062F\u0651\u064E\u0629',
    description: "Doublement de la consonne (la lettre est prononcee deux fois)",
    sound: '(double)',
    position: 'above',
    examples: [
      { text: '\u0628\u0651\u064E', phonetic: 'bba', letterName: 'Ba' },
      { text: '\u0643\u0651\u064E', phonetic: 'kka', letterName: 'Kaf' },
      { text: '\u0645\u0651\u064E', phonetic: 'mma', letterName: 'Mim' }
    ],
    wordExample: { word: '\u0645\u064F\u062F\u064E\u0631\u0651\u0650\u0633', phonetic: 'moudarris', meaning: 'enseignant' }
  },
  {
    id: 'tanwin-fatha',
    symbol: '\u064B',
    name: 'Tanwin Fatha',
    nameAr: '\u062A\u064E\u0646\u0652\u0648\u0650\u064A\u0646 \u0641\u064E\u062A\u0652\u062D',
    description: "Double fatha - son 'an' en fin de mot",
    sound: 'an',
    position: 'above',
    examples: [
      { text: '\u0628\u064B\u0627', phonetic: 'ban', letterName: 'Ba' },
      { text: '\u0643\u064B\u0627', phonetic: 'kan', letterName: 'Kaf' }
    ],
    wordExample: { word: '\u0643\u0650\u062A\u064E\u0627\u0628\u064B\u0627', phonetic: 'kitaaban', meaning: 'un livre (accusatif)' }
  },
  {
    id: 'tanwin-damma',
    symbol: '\u064C',
    name: 'Tanwin Damma',
    nameAr: '\u062A\u064E\u0646\u0652\u0648\u0650\u064A\u0646 \u0636\u064E\u0645',
    description: "Double damma - son 'oun' en fin de mot",
    sound: 'oun',
    position: 'above',
    examples: [
      { text: '\u0628\u064C', phonetic: 'boun', letterName: 'Ba' },
      { text: '\u0643\u064C', phonetic: 'koun', letterName: 'Kaf' }
    ],
    wordExample: { word: '\u0643\u0650\u062A\u064E\u0627\u0628\u064C', phonetic: 'kitaaboun', meaning: 'un livre (nominatif)' }
  },
  {
    id: 'tanwin-kasra',
    symbol: '\u064D',
    name: 'Tanwin Kasra',
    nameAr: '\u062A\u064E\u0646\u0652\u0648\u0650\u064A\u0646 \u0643\u064E\u0633\u0652\u0631',
    description: "Double kasra - son 'in' en fin de mot",
    sound: 'in',
    position: 'below',
    examples: [
      { text: '\u0628\u064D', phonetic: 'bin', letterName: 'Ba' },
      { text: '\u0643\u064D', phonetic: 'kin', letterName: 'Kaf' }
    ],
    wordExample: { word: '\u0643\u0650\u062A\u064E\u0627\u0628\u064D', phonetic: 'kitaabin', meaning: 'un livre (genitif)' }
  }
];

// Base letters for creating tashkeel exercise combinations
export const BASE_LETTERS_FOR_TASHKEEL = [
  '\u0628', '\u062A', '\u062C', '\u062F', '\u0631', '\u0633', '\u0639', '\u0641', '\u0642', '\u0643', '\u0644', '\u0645', '\u0646', '\u0647'
];

// Vowels level explanation
export const TASHKEEL_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "Les diacritiques ( tashkeel) sont essentiels pour lire l'arabe correctement. Elles indiquent les voyelles et modificateurs de prononciation.",
    ar: "الحركات (التشكيل) ضرورية لقراءة اللغة العربية بشكل صحيح. تشير إلى النطق الصحيح للحرف."
  },
  details: {
    fr: "Il y a 9 principales marques de tashkeel: Fatha (a), Damma (ou), Kasra (i), Sukun (silence), Shadda (double), et les Tanwins (3 variantes).",
    ar: "هناك 9 علامات رئيسية للتشكيل: الفتحة، الضمة، الكسرة، السكون، الشدة، والتنوينات الثلاثة."
  },
  context: {
    fr: "Les diacritiques n'étaient pas utilisées dans les premiers manuscrits arabes. Elles ont été ajoutées plus tard pour aider les non-arabophones à lire correctly.",
    ar: "لم تُستخدم الحركات في المخطوطات العربية الأولى. تمت إضافتها لاحقاً لمساعدة المتعلمين على قراءة العربية بشكل صحيح."
  },
  tips: {
    fr: "Dans les textes modernes, les diacritiques sont souvent omises. En commençant, vous les verrez partout. Vous apprendrez graduellement à lire sans elles.",
    ar: "في النصوص الحديثة، غالباً ما يتم حذف الحركات. عندما تبدأ، ستراها في كل مكان. سوف تتعلم الاستغناء عنها تدريجياً."
  }
};

// Detailed explanations for each vowel/tashkeel mark
export const TASHKEEL_EXPLANATIONS = {
  'fatha': {
    whyLearn: {
      fr: "Fatha est la voyelle la plus courante en arabe. Elle exprime le son 'a'.",
      ar: "الفتحة هي الحركة الأكثر شيوعاً في اللغة العربية. تعبر عن صوت 'ا'."
    },
    tips: {
      fr: "C'est la première diacritique à apprendre car elle est très fréquente.",
      ar: "إنها أول علامة تشكيل يجب تعلمها لأنها الأكثر تكراراً."
    }
  },
  'damma': {
    whyLearn: {
      fr: "Damma est le son 'ou' bref. Elle est placée au-dessus de la lettre.",
      ar: "الضمة هي صوت 'و' القصير. توضع فوق الحرف."
    },
    tips: {
      fr: "Damma ressemble à Fatha en forme mais elle est positionnée au-dessus et prononcée 'ou'.",
      ar: "الضمة تشبه الفتحة في الشكل لكن توضع فوق وتُنطق 'و'."
    }
  },
  'kasra': {
    whyLearn: {
      fr: "Kasra est le son 'i' bref. Elle est placée en-dessous de la lettre.",
      ar: "الكسرة هي صوت 'ي' القصير. توضع تحت الحرف."
    },
    tips: {
      fr: "Kasra est la seule marque principale en-dessous de la lettre par défaut.",
      ar: "الكسرة هي العلامة الرئيسية الوحيدة التي توضع تحت الحرف افتراضياً."
    }
  },
  'sukun': {
    whyLearn: {
      fr: "Sukun signifie 'repos'. La lettre n'a pas de voyelle - elle est une consonne seule.",
      ar: "السكون يعني 'الهدوء'. الحرف ليس له حركة - إنه حرف ساكن فقط."
    },
    tips: {
      fr: "Quand vous voyez Sukun, prononcez juste la consonne sans voyelle.",
      ar: "عندما ترى السكون، انطق فقط الحرف الساكن بدون حركة."
    }
  },
  'shadda': {
    whyLearn: {
      fr: "Shadda signifie 'renforcement'. La consonne est doublée - prononcée deux fois.",
      ar: "الشدة تعني 'التضعيف'. تُنطق الحرف الساكن مرتين."
    },
    details: {
      fr: "Shadda peut être combinée avec d'autres diacritiques (ex: Shadda + Fatha = bba).",
      ar: "يمكن دمج الشدة مع علامات أخرى (مثل: الشدة + الفتحة = بّا)."
    },
    tips: {
      fr: "La Shadda change complètement la prononciation d'une word.",
      ar: "تغير الشدة نطق الكلمة بالكامل."
    }
  },
  'tanwin-fatha': {
    whyLearn: {
      fr: "Tanwin Fatha ajoute le son 'an' à la fin du mot (cas accusatif).",
      ar: "تنوين الفتح يضيف صوت 'ان' إلى نهاية الكلمة (حالة النصب)."
    },
    tips: {
      fr: "Les Tanwins modifient le cas grammatical du mot en arabe.",
      ar: "التنوينات تعدل الحالة النحوية للكلمة في اللغة العربية."
    }
  },
  'tanwin-damma': {
    whyLearn: {
      fr: "Tanwin Damma ajoute le son 'oun' à la fin du mot (cas nominatif).",
      ar: "تنوين الضم يضيف صوت 'ون' إلى نهاية الكلمة (حالة الرفع)."
    }
  },
  'tanwin-kasra': {
    whyLearn: {
      fr: "Tanwin Kasra ajoute le son 'in' à la fin du mot (cas génétif/possessif).",
      ar: "تنوين الكسر يضيف صوت 'ين' إلى نهاية الكلمة (حالة الجر)."
    }
  }
};
