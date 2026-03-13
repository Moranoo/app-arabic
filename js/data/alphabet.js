// Complete Arabic alphabet - 28 letters
export const LETTERS = [
  {
    id: 1, letter: "\u0627", name: "Alif", nameAr: "\u0623\u064E\u0644\u0650\u0641",
    phonetic: "a / \u00E2", audio: null,
    forms: { isolated: "\u0627", initial: "\u0627", medial: "\u0640\u0627", final: "\u0640\u0627" },
    connectable: false, solarLunar: "lunar", group: 1
  },
  {
    id: 2, letter: "\u0628", name: "Ba", nameAr: "\u0628\u064E\u0627\u0621",
    phonetic: "b", audio: null,
    forms: { isolated: "\u0628", initial: "\u0628\u0640", medial: "\u0640\u0628\u0640", final: "\u0640\u0628" },
    connectable: true, solarLunar: "lunar", group: 1
  },
  {
    id: 3, letter: "\u062A", name: "Ta", nameAr: "\u062A\u064E\u0627\u0621",
    phonetic: "t", audio: null,
    forms: { isolated: "\u062A", initial: "\u062A\u0640", medial: "\u0640\u062A\u0640", final: "\u0640\u062A" },
    connectable: true, solarLunar: "solar", group: 1
  },
  {
    id: 4, letter: "\u062B", name: "Tha", nameAr: "\u062B\u064E\u0627\u0621",
    phonetic: "th (comme think en anglais)", audio: null,
    forms: { isolated: "\u062B", initial: "\u062B\u0640", medial: "\u0640\u062B\u0640", final: "\u0640\u062B" },
    connectable: true, solarLunar: "solar", group: 1
  },
  {
    id: 5, letter: "\u062C", name: "Jim", nameAr: "\u062C\u0650\u064A\u0645",
    phonetic: "j", audio: null,
    forms: { isolated: "\u062C", initial: "\u062C\u0640", medial: "\u0640\u062C\u0640", final: "\u0640\u062C" },
    connectable: true, solarLunar: "lunar", group: 2
  },
  {
    id: 6, letter: "\u062D", name: "Ha", nameAr: "\u062D\u064E\u0627\u0621",
    phonetic: "h (aspire)", audio: null,
    forms: { isolated: "\u062D", initial: "\u062D\u0640", medial: "\u0640\u062D\u0640", final: "\u0640\u062D" },
    connectable: true, solarLunar: "lunar", group: 2
  },
  {
    id: 7, letter: "\u062E", name: "Kha", nameAr: "\u062E\u064E\u0627\u0621",
    phonetic: "kh (comme jota en espagnol)", audio: null,
    forms: { isolated: "\u062E", initial: "\u062E\u0640", medial: "\u0640\u062E\u0640", final: "\u0640\u062E" },
    connectable: true, solarLunar: "lunar", group: 2
  },
  {
    id: 8, letter: "\u062F", name: "Dal", nameAr: "\u062F\u064E\u0627\u0644",
    phonetic: "d", audio: null,
    forms: { isolated: "\u062F", initial: "\u062F", medial: "\u0640\u062F", final: "\u0640\u062F" },
    connectable: false, solarLunar: "solar", group: 3
  },
  {
    id: 9, letter: "\u0630", name: "Dhal", nameAr: "\u0630\u064E\u0627\u0644",
    phonetic: "dh (comme the en anglais)", audio: null,
    forms: { isolated: "\u0630", initial: "\u0630", medial: "\u0640\u0630", final: "\u0640\u0630" },
    connectable: false, solarLunar: "solar", group: 3
  },
  {
    id: 10, letter: "\u0631", name: "Ra", nameAr: "\u0631\u064E\u0627\u0621",
    phonetic: "r (roule)", audio: null,
    forms: { isolated: "\u0631", initial: "\u0631", medial: "\u0640\u0631", final: "\u0640\u0631" },
    connectable: false, solarLunar: "solar", group: 3
  },
  {
    id: 11, letter: "\u0632", name: "Zay", nameAr: "\u0632\u064E\u0627\u064A",
    phonetic: "z", audio: null,
    forms: { isolated: "\u0632", initial: "\u0632", medial: "\u0640\u0632", final: "\u0640\u0632" },
    connectable: false, solarLunar: "solar", group: 3
  },
  {
    id: 12, letter: "\u0633", name: "Sin", nameAr: "\u0633\u0650\u064A\u0646",
    phonetic: "s", audio: null,
    forms: { isolated: "\u0633", initial: "\u0633\u0640", medial: "\u0640\u0633\u0640", final: "\u0640\u0633" },
    connectable: true, solarLunar: "solar", group: 4
  },
  {
    id: 13, letter: "\u0634", name: "Shin", nameAr: "\u0634\u0650\u064A\u0646",
    phonetic: "sh (comme ch en francais)", audio: null,
    forms: { isolated: "\u0634", initial: "\u0634\u0640", medial: "\u0640\u0634\u0640", final: "\u0640\u0634" },
    connectable: true, solarLunar: "solar", group: 4
  },
  {
    id: 14, letter: "\u0635", name: "Sad", nameAr: "\u0635\u064E\u0627\u062F",
    phonetic: "s emphatique", audio: null,
    forms: { isolated: "\u0635", initial: "\u0635\u0640", medial: "\u0640\u0635\u0640", final: "\u0640\u0635" },
    connectable: true, solarLunar: "solar", group: 5
  },
  {
    id: 15, letter: "\u0636", name: "Dad", nameAr: "\u0636\u064E\u0627\u062F",
    phonetic: "d emphatique", audio: null,
    forms: { isolated: "\u0636", initial: "\u0636\u0640", medial: "\u0640\u0636\u0640", final: "\u0640\u0636" },
    connectable: true, solarLunar: "solar", group: 5
  },
  {
    id: 16, letter: "\u0637", name: "Ta emphatique", nameAr: "\u0637\u064E\u0627\u0621",
    phonetic: "t emphatique", audio: null,
    forms: { isolated: "\u0637", initial: "\u0637\u0640", medial: "\u0640\u0637\u0640", final: "\u0640\u0637" },
    connectable: true, solarLunar: "solar", group: 5
  },
  {
    id: 17, letter: "\u0638", name: "Dha", nameAr: "\u0638\u064E\u0627\u0621",
    phonetic: "dh emphatique", audio: null,
    forms: { isolated: "\u0638", initial: "\u0638\u0640", medial: "\u0640\u0638\u0640", final: "\u0640\u0638" },
    connectable: true, solarLunar: "solar", group: 5
  },
  {
    id: 18, letter: "\u0639", name: "Ayn", nameAr: "\u0639\u064E\u064A\u0652\u0646",
    phonetic: "son guttural (pas d'equivalent en francais)", audio: null,
    forms: { isolated: "\u0639", initial: "\u0639\u0640", medial: "\u0640\u0639\u0640", final: "\u0640\u0639" },
    connectable: true, solarLunar: "lunar", group: 6
  },
  {
    id: 19, letter: "\u063A", name: "Ghayn", nameAr: "\u063A\u064E\u064A\u0652\u0646",
    phonetic: "gh (r grasseye parisien)", audio: null,
    forms: { isolated: "\u063A", initial: "\u063A\u0640", medial: "\u0640\u063A\u0640", final: "\u0640\u063A" },
    connectable: true, solarLunar: "lunar", group: 6
  },
  {
    id: 20, letter: "\u0641", name: "Fa", nameAr: "\u0641\u064E\u0627\u0621",
    phonetic: "f", audio: null,
    forms: { isolated: "\u0641", initial: "\u0641\u0640", medial: "\u0640\u0641\u0640", final: "\u0640\u0641" },
    connectable: true, solarLunar: "lunar", group: 7
  },
  {
    id: 21, letter: "\u0642", name: "Qaf", nameAr: "\u0642\u064E\u0627\u0641",
    phonetic: "q (guttural)", audio: null,
    forms: { isolated: "\u0642", initial: "\u0642\u0640", medial: "\u0640\u0642\u0640", final: "\u0640\u0642" },
    connectable: true, solarLunar: "lunar", group: 7
  },
  {
    id: 22, letter: "\u0643", name: "Kaf", nameAr: "\u0643\u064E\u0627\u0641",
    phonetic: "k", audio: null,
    forms: { isolated: "\u0643", initial: "\u0643\u0640", medial: "\u0640\u0643\u0640", final: "\u0640\u0643" },
    connectable: true, solarLunar: "lunar", group: 8
  },
  {
    id: 23, letter: "\u0644", name: "Lam", nameAr: "\u0644\u064E\u0627\u0645",
    phonetic: "l", audio: null,
    forms: { isolated: "\u0644", initial: "\u0644\u0640", medial: "\u0640\u0644\u0640", final: "\u0640\u0644" },
    connectable: true, solarLunar: "solar", group: 8
  },
  {
    id: 24, letter: "\u0645", name: "Mim", nameAr: "\u0645\u0650\u064A\u0645",
    phonetic: "m", audio: null,
    forms: { isolated: "\u0645", initial: "\u0645\u0640", medial: "\u0640\u0645\u0640", final: "\u0640\u0645" },
    connectable: true, solarLunar: "lunar", group: 8
  },
  {
    id: 25, letter: "\u0646", name: "Nun", nameAr: "\u0646\u064F\u0648\u0646",
    phonetic: "n", audio: null,
    forms: { isolated: "\u0646", initial: "\u0646\u0640", medial: "\u0640\u0646\u0640", final: "\u0640\u0646" },
    connectable: true, solarLunar: "solar", group: 9
  },
  {
    id: 26, letter: "\u0647", name: "Ha (leger)", nameAr: "\u0647\u064E\u0627\u0621",
    phonetic: "h (leger, expire)", audio: null,
    forms: { isolated: "\u0647", initial: "\u0647\u0640", medial: "\u0640\u0647\u0640", final: "\u0640\u0647" },
    connectable: true, solarLunar: "lunar", group: 9
  },
  {
    id: 27, letter: "\u0648", name: "Waw", nameAr: "\u0648\u064E\u0627\u0648",
    phonetic: "w / ou", audio: null,
    forms: { isolated: "\u0648", initial: "\u0648", medial: "\u0640\u0648", final: "\u0640\u0648" },
    connectable: false, solarLunar: "lunar", group: 10
  },
  {
    id: 28, letter: "\u064A", name: "Ya", nameAr: "\u064A\u064E\u0627\u0621",
    phonetic: "y / i", audio: null,
    forms: { isolated: "\u064A", initial: "\u064A\u0640", medial: "\u0640\u064A\u0640", final: "\u0640\u064A" },
    connectable: true, solarLunar: "lunar", group: 10
  }
];

// Letter groups for pedagogical ordering
export const LETTER_GROUPS = [
  { id: 1, name: 'Groupe 1', letters: [1, 2, 3, 4], description: 'Alif, Ba, Ta, Tha' },
  { id: 2, name: 'Groupe 2', letters: [5, 6, 7], description: 'Jim, Ha, Kha' },
  { id: 3, name: 'Groupe 3', letters: [8, 9, 10, 11], description: 'Dal, Dhal, Ra, Zay' },
  { id: 4, name: 'Groupe 4', letters: [12, 13], description: 'Sin, Shin' },
  { id: 5, name: 'Groupe 5', letters: [14, 15, 16, 17], description: 'Sad, Dad, Ta emp., Dha' },
  { id: 6, name: 'Groupe 6', letters: [18, 19], description: 'Ayn, Ghayn' },
  { id: 7, name: 'Groupe 7', letters: [20, 21], description: 'Fa, Qaf' },
  { id: 8, name: 'Groupe 8', letters: [22, 23, 24], description: 'Kaf, Lam, Mim' },
  { id: 9, name: 'Groupe 9', letters: [25, 26], description: 'Nun, Ha' },
  { id: 10, name: 'Groupe 10', letters: [27, 28], description: 'Waw, Ya' },
];

// Non-connecting letters (only connect from the right, not to the left)
export const NON_CONNECTING = [1, 8, 9, 10, 11, 27]; // Alif, Dal, Dhal, Ra, Zay, Waw

// Confusion sets - letters frequently confused by learners
export const CONFUSION_SETS = [
  { ids: [2, 3, 4], description: 'Ba / Ta / Tha — differenciees par les points' },
  { ids: [5, 6, 7], description: 'Jim / Ha / Kha — differenciees par le point' },
  { ids: [8, 9], description: 'Dal / Dhal — avec ou sans point' },
  { ids: [10, 11], description: 'Ra / Zay — avec ou sans point' },
  { ids: [12, 13], description: 'Sin / Shin — avec ou sans points' },
  { ids: [14, 15], description: 'Sad / Dad — avec ou sans point' },
  { ids: [16, 17], description: 'Ta emp. / Dha — avec ou sans point' },
  { ids: [18, 19], description: 'Ayn / Ghayn — avec ou sans point' },
  { ids: [20, 21], description: 'Fa / Qaf — position du point' },
];

// Alphabet level explanation
export const ALPHABET_LEVEL_EXPLANATION = {
  whyLearn: {
    fr: "L'alphabet arabe est le fondement de toute la langue. Ces 28 lettres forment la base pour lire, écrire et comprendre l'arabe.",
    ar: "الحروف العربية الثمانية والعشرون هي أساس اللغة العربية. تشكل هذه الحروف القاعدة الأساسية لقراءة وكتابة وفهم العربية."
  },
  details: {
    fr: "Chaque lettre arabe peut prendre jusqu'à 4 formes différentes selon sa position dans le mot (isolée, initiale, médiale, finale). Certaines lettres ne se connectent pas aux lettres suivantes.",
    ar: "كل حرف عربي يمكن أن يأخذ حتى 4 أشكال مختلفة حسب موضعه في الكلمة (منفصل، أول، وسط، آخر). بعض الحروف لا تتصل بالحروف التالية."
  },
  context: {
    fr: "L'alphabet arabe dérive de l'alphabet phénicien, comme l'hébreu et d'autres alphabets sémitiques. Il s'est développé au cours des siècles en prenant sa forme actuelle.",
    ar: "الحروف العربية مشتقة من الأبجدية الفينيقية، مثل العبرية والأبجديات السامية الأخرى. تطورت عبر القرون لتأخذ شكلها الحالي."
  },
  tips: {
    fr: "Commencez par le Groupe 1 pour maîtriser les bases. Apprenez les lettres qui ne se connectent pas d'abord (Alif, Dal, Ra, Waw) car elles sont plus faciles.",
    ar: "ابدأ بالمجموعة الأولى لإتقان الأساسيات. تعلم الحروف التي لا تتصل أولاً (ألف، دال، راء، واو) لأنها أسهل."
  }
};

// Per-group explanations
export const LETTER_GROUP_EXPLANATIONS = {
  1: {
    whyLearn: {
      fr: "Le Groupe 1 contient les lettres les plus essentielles et les plus fréquemment utilisées en arabe.",
      ar: "تحتوي المجموعة الأولى على الحروف الأساسية والمستخدمة بكثرة في اللغة العربية."
    },
    tips: {
      fr: "Attention: Ba (ب) et Ta (ت) se ressemblent beaucoup - la différence est le nombre de points.",
      ar: "انتبه: الباء (ب) والتاء (ت) متشابهة جداً - الفرق في عدد النقاط."
    }
  },
  2: {
    whyLearn: {
      fr: "Ces trois lettres ont des sons gutturaux caractéristiques de l'arabe.",
      ar: "هذه الثلاثة أحرف لها أصوات حلقية مميزة للغة العربية."
    },
    tips: {
      fr: "Kha (خ) a un son similaire au 'j' espagnol. Ha (ح) est plus faible que Kha (خ).",
      ar: "الخاء (خ) لها صوت مشابه للـ 'خ' الإسبانية. الحاء (ح) أضعف من الخاء (خ)."
    }
  },
  3: {
    whyLearn: {
      fr: "Ce groupe contient les lettres dentales et alvéolaires non-connectées.",
      ar: "تحتوي هذه المجموعة على الحروف السنية والسنخية غير المتصلة."
    },
    tips: {
      fr: "Dal et Dhal ne se connectent pas aux lettres suivantes. Ra est la seule lettre l'alphabet qui n'a pas de forme initiale spéciale.",
      ar: "الدال والذال لا يتصلان بالحروف التالية. الراء هي الحرف الوحيد في الأبجدية التي ليس لها شكل أولي خاص."
    }
  },
  4: {
    whyLearn: {
      fr: "Sin et Shin sont des sons sifflants importants. Shin (ش) est comme 'ch' en français.",
      ar: "السين والشين أصوات صفيرية مهمة. الشين (ش) مثل 'تش' في الفرنسية."
    }
  },
  5: {
    whyLearn: {
      fr: "Ce groupe contient les lettres emphatiques (pharyngales). Ces sons n'ont pas d'équivalent en français.",
      ar: "تحتوي هذه المجموعة على الحروف المفخمة (الحلقية). هذه الأصوات ليس لها معادل في الفرنسية."
    },
    tips: {
      fr: "Les lettres emphatiques (Sad, Dad, Ta emp., Dha) sont prononcées plus profondément dans la gorge.",
      ar: "تُنطق الحروف المفخمة (صاد، ضاد، طاء، ظاء) بعمق أكثر في الحلق."
    }
  },
  6: {
    whyLearn: {
      fr: "Ayn et Ghayn ont des sons gutturaux forts sans équivalent exact en français.",
      ar: "العين والغين لهما أصوات حلقية قوية بدون معادل دقيق في الفرنسية."
    },
    tips: {
      fr: "Ayn (ع) est un son plus dur. Ghayn (غ) est comme 'r' grasseyé français.",
      ar: "العين (ع) صوت أقوى. الغين (غ) مثل الراء الفرنسية المرققة."
    }
  },
  7: {
    whyLearn: {
      fr: "Fa est une lettre labiale courante, Qaf est un son guttural important.",
      ar: "الفاء حرف شفوي شائع، والقاف صوت حلقي مهم."
    }
  },
  8: {
    whyLearn: {
      fr: "Ce groupe contient deux des lettres les plus fréquentes de l'alphabet arabe (Lam et Mim).",
      ar: "تحتوي هذه المجموعة على حرفين من أكثر الحروف تكراراً في الأبجدية العربية (لام وميم)."
    },
    tips: {
      fr: "Lam (ل) s'utilise même dans l'article défini 'ال' (al-).",
      ar: "اللام (ل) تستخدم حتى في أداة التعريف 'ال' (ال)."
    }
  },
  9: {
    whyLearn: {
      fr: "Nun est indispensable pour former le féminin et le pluriel. Ha est la lettre la plus légère.",
      ar: "النون ضروري لتشكيل المؤنث والجمع. الهاء هي أخف حرف."
    }
  },
  10: {
    whyLearn: {
      fr: "Waw et Ya sont les lettres semi-voyelles essentielles. Elles jouent un rôle double de consonne et voyelle.",
      ar: "الواو والياء حروف نصف علة أساسية. تلعب دوراً مزدوجاً للحرف الساكن والحرف العلة."
    },
    tips: {
      fr: "Waw (و) peut signifier 'et' comme conjonction ou peut être une lettre régulière.",
      ar: "الواو (و) يمكن أن تعني 'و' كأداة عطف أو قد تكون حرفاً عادياً."
    }
  }
};
