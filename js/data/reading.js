// Reading practice data - syllables, words, and sentences

export const SYLLABLES = [
  // Ba + vowels
  { text: '\u0628\u064E', phonetic: 'ba' }, { text: '\u0628\u064F', phonetic: 'bou' }, { text: '\u0628\u0650', phonetic: 'bi' },
  // Ta + vowels
  { text: '\u062A\u064E', phonetic: 'ta' }, { text: '\u062A\u064F', phonetic: 'tou' }, { text: '\u062A\u0650', phonetic: 'ti' },
  // Tha + vowels
  { text: '\u062B\u064E', phonetic: 'tha' }, { text: '\u062B\u064F', phonetic: 'thou' }, { text: '\u062B\u0650', phonetic: 'thi' },
  // Jim + vowels
  { text: '\u062C\u064E', phonetic: 'ja' }, { text: '\u062C\u064F', phonetic: 'jou' }, { text: '\u062C\u0650', phonetic: 'ji' },
  // Ha + vowels
  { text: '\u062D\u064E', phonetic: 'ha' }, { text: '\u062D\u064F', phonetic: 'hou' }, { text: '\u062D\u0650', phonetic: 'hi' },
  // Kha + vowels
  { text: '\u062E\u064E', phonetic: 'kha' }, { text: '\u062E\u064F', phonetic: 'khou' }, { text: '\u062E\u0650', phonetic: 'khi' },
  // Dal + vowels
  { text: '\u062F\u064E', phonetic: 'da' }, { text: '\u062F\u064F', phonetic: 'dou' }, { text: '\u062F\u0650', phonetic: 'di' },
  // Ra + vowels
  { text: '\u0631\u064E', phonetic: 'ra' }, { text: '\u0631\u064F', phonetic: 'rou' }, { text: '\u0631\u0650', phonetic: 'ri' },
  // Sin + vowels
  { text: '\u0633\u064E', phonetic: 'sa' }, { text: '\u0633\u064F', phonetic: 'sou' }, { text: '\u0633\u0650', phonetic: 'si' },
  // Shin + vowels
  { text: '\u0634\u064E', phonetic: 'sha' }, { text: '\u0634\u064F', phonetic: 'shou' }, { text: '\u0634\u0650', phonetic: 'shi' },
  // Sad + vowels
  { text: '\u0635\u064E', phonetic: 'sa' }, { text: '\u0635\u064F', phonetic: 'sou' }, { text: '\u0635\u0650', phonetic: 'si' },
  // Ayn + vowels
  { text: '\u0639\u064E', phonetic: "'a" }, { text: '\u0639\u064F', phonetic: "'ou" }, { text: '\u0639\u0650', phonetic: "'i" },
  // Fa + vowels
  { text: '\u0641\u064E', phonetic: 'fa' }, { text: '\u0641\u064F', phonetic: 'fou' }, { text: '\u0641\u0650', phonetic: 'fi' },
  // Qaf + vowels
  { text: '\u0642\u064E', phonetic: 'qa' }, { text: '\u0642\u064F', phonetic: 'qou' }, { text: '\u0642\u0650', phonetic: 'qi' },
  // Kaf + vowels
  { text: '\u0643\u064E', phonetic: 'ka' }, { text: '\u0643\u064F', phonetic: 'kou' }, { text: '\u0643\u0650', phonetic: 'ki' },
  // Lam + vowels
  { text: '\u0644\u064E', phonetic: 'la' }, { text: '\u0644\u064F', phonetic: 'lou' }, { text: '\u0644\u0650', phonetic: 'li' },
  // Mim + vowels
  { text: '\u0645\u064E', phonetic: 'ma' }, { text: '\u0645\u064F', phonetic: 'mou' }, { text: '\u0645\u0650', phonetic: 'mi' },
  // Nun + vowels
  { text: '\u0646\u064E', phonetic: 'na' }, { text: '\u0646\u064F', phonetic: 'nou' }, { text: '\u0646\u0650', phonetic: 'ni' },
  // Ha + vowels
  { text: '\u0647\u064E', phonetic: 'ha' }, { text: '\u0647\u064F', phonetic: 'hou' }, { text: '\u0647\u0650', phonetic: 'hi' },
  // Waw + vowels
  { text: '\u0648\u064E', phonetic: 'wa' }, { text: '\u0648\u064F', phonetic: 'wou' }, { text: '\u0648\u0650', phonetic: 'wi' },
  // Ya + vowels
  { text: '\u064A\u064E', phonetic: 'ya' }, { text: '\u064A\u064F', phonetic: 'you' }, { text: '\u064A\u0650', phonetic: 'yi' },
];

export const WORDS = [
  // Level 1 - Simple 3-letter words
  { text: '\u0628\u064E\u0627\u0628', phonetic: 'baab', meaning: 'porte', level: 1 },
  { text: '\u0643\u064E\u062A\u064E\u0628\u064E', phonetic: 'kataba', meaning: 'il a ecrit', level: 1 },
  { text: '\u062C\u064E\u0644\u064E\u0633\u064E', phonetic: 'jalasa', meaning: 'il s\'est assis', level: 1 },
  { text: '\u0642\u064E\u0644\u064E\u0645', phonetic: 'qalam', meaning: 'stylo', level: 1 },
  { text: '\u0648\u064E\u0644\u064E\u062F', phonetic: 'walad', meaning: 'garcon', level: 1 },
  { text: '\u0628\u064E\u064A\u0652\u062A', phonetic: 'bayt', meaning: 'maison', level: 1 },
  { text: '\u0639\u064E\u064A\u0652\u0646', phonetic: 'ayn', meaning: 'oeil', level: 1 },
  { text: '\u064A\u064E\u062F', phonetic: 'yad', meaning: 'main', level: 1 },
  { text: '\u0641\u064E\u0645', phonetic: 'fam', meaning: 'bouche', level: 1 },
  { text: '\u0646\u064E\u0627\u0631', phonetic: 'naar', meaning: 'feu', level: 1 },

  // Level 2 - 4-5 letter words
  { text: '\u0643\u0650\u062A\u064E\u0627\u0628', phonetic: 'kitaab', meaning: 'livre', level: 2 },
  { text: '\u0645\u064E\u062F\u0652\u0631\u064E\u0633\u064E\u0629', phonetic: 'madrasa', meaning: 'ecole', level: 2 },
  { text: '\u0645\u064E\u0643\u0652\u062A\u064E\u0628', phonetic: 'maktab', meaning: 'bureau', level: 2 },
  { text: '\u062C\u064E\u0645\u0650\u064A\u0644', phonetic: 'jamiil', meaning: 'beau', level: 2 },
  { text: '\u0633\u064E\u0645\u064E\u0643\u064E\u0629', phonetic: 'samaka', meaning: 'poisson', level: 2 },
  { text: '\u062D\u064E\u062F\u0650\u064A\u0642\u064E\u0629', phonetic: 'hadiiqa', meaning: 'jardin', level: 2 },
  { text: '\u0633\u064E\u0639\u0650\u064A\u062F', phonetic: 'sa\'iid', meaning: 'heureux', level: 2 },
  { text: '\u0635\u064E\u062F\u0650\u064A\u0642', phonetic: 'sadiiq', meaning: 'ami', level: 2 },
  { text: '\u0637\u064E\u0628\u0650\u064A\u0628', phonetic: 'tabiib', meaning: 'medecin', level: 2 },
  { text: '\u0645\u064E\u0627\u0621', phonetic: 'maa\'', meaning: 'eau', level: 2 },

  // Level 3 - Longer / more complex words
  { text: '\u0645\u064F\u062F\u064E\u0631\u0651\u0650\u0633', phonetic: 'moudarris', meaning: 'enseignant', level: 3 },
  { text: '\u0645\u064F\u0633\u0652\u062A\u064E\u0634\u0652\u0641\u064E\u0649', phonetic: 'moustashfa', meaning: 'hopital', level: 3 },
  { text: '\u062C\u064E\u0627\u0645\u0650\u0639\u064E\u0629', phonetic: 'jaami\'a', meaning: 'universite', level: 3 },
  { text: '\u0633\u064E\u064A\u0651\u064E\u0627\u0631\u064E\u0629', phonetic: 'sayyaara', meaning: 'voiture', level: 3 },
  { text: '\u0645\u064E\u0637\u0652\u0639\u064E\u0645', phonetic: 'mat\'am', meaning: 'restaurant', level: 3 },
  { text: '\u0628\u064F\u0631\u0652\u062A\u064F\u0642\u064E\u0627\u0644', phonetic: 'bourtuqaal', meaning: 'orange', level: 3 },
];

export const SENTENCES = [
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0643\u0650\u062A\u064E\u0627\u0628', phonetic: 'hadha kitaab', meaning: 'Ceci est un livre', level: 1 },
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0628\u064E\u064A\u0652\u062A', phonetic: 'hadha bayt', meaning: 'Ceci est une maison', level: 1 },
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0642\u064E\u0644\u064E\u0645', phonetic: 'hadha qalam', meaning: 'Ceci est un stylo', level: 1 },
  { text: '\u0647\u064E\u0630\u0650\u0647\u0650 \u0633\u064E\u0645\u064E\u0643\u064E\u0629', phonetic: 'hadhihi samaka', meaning: 'Ceci est un poisson', level: 1 },
  { text: '\u0627\u0644\u0652\u0648\u064E\u0644\u064E\u062F \u0633\u064E\u0639\u0650\u064A\u062F', phonetic: 'al-walad sa\'iid', meaning: 'Le garcon est heureux', level: 2 },
  { text: '\u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628 \u062C\u064E\u0645\u0650\u064A\u0644', phonetic: 'al-kitaab jamiil', meaning: 'Le livre est beau', level: 2 },
  { text: '\u0627\u0644\u0652\u0645\u064E\u0627\u0621 \u0628\u064E\u0627\u0631\u0650\u062F', phonetic: 'al-maa\' baarid', meaning: "L'eau est froide", level: 2 },
  { text: '\u0630\u064E\u0647\u064E\u0628\u064E \u0627\u0644\u0652\u0648\u064E\u0644\u064E\u062F\u064F \u0625\u0650\u0644\u064E\u0649 \u0627\u0644\u0652\u0645\u064E\u062F\u0652\u0631\u064E\u0633\u064E\u0629\u0650', phonetic: 'dhahaba al-waladu ila al-madrasa', meaning: "Le garcon est alle a l'ecole", level: 3 },
  { text: '\u0641\u064E\u062A\u064E\u062D\u064E \u0627\u0644\u0652\u0628\u064E\u0627\u0628\u064E', phonetic: 'fataha al-baab', meaning: 'Il a ouvert la porte', level: 2 },
  { text: '\u0623\u064E\u0643\u064E\u0644\u064E \u0627\u0644\u0652\u0648\u064E\u0644\u064E\u062F\u064F \u062A\u064F\u0641\u0651\u064E\u0627\u062D\u064E\u0629\u064B', phonetic: 'akala al-waladu tuffahatan', meaning: "Le garcon a mange une pomme", level: 3 },
  { text: '\u0627\u0644\u0652\u0628\u064E\u064A\u0652\u062A\u064F \u0643\u064E\u0628\u0650\u064A\u0631\u064C', phonetic: 'al-baytu kabiir', meaning: 'La maison est grande', level: 2 },
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0631\u064E\u062C\u064F\u0644\u064C \u0637\u064E\u064A\u0651\u0650\u0628\u064C', phonetic: 'hadha rajulun tayyib', meaning: "C'est un homme bon", level: 2 },
  { text: '\u062C\u064E\u0644\u064E\u0633\u064E \u0639\u064E\u0644\u064E\u0649 \u0627\u0644\u0652\u0643\u064F\u0631\u0652\u0633\u0650\u064A\u0651\u0650', phonetic: 'jalasa ala al-kursiyy', meaning: 'Il s\'est assis sur la chaise', level: 3 },
  { text: '\u0642\u064E\u0631\u064E\u0623\u064E \u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628\u064E', phonetic: "qara'a al-kitaab", meaning: 'Il a lu le livre', level: 2 },
  { text: '\u0643\u064E\u062A\u064E\u0628\u064E \u0628\u0650\u0627\u0644\u0652\u0642\u064E\u0644\u064E\u0645\u0650', phonetic: 'kataba bil-qalam', meaning: 'Il a ecrit avec le stylo', level: 3 },
  { text: '\u0627\u0644\u0652\u0628\u064E\u064A\u0652\u062A\u064F \u062C\u064E\u0645\u0650\u064A\u0644\u064C', phonetic: 'al-baytu jamiil', meaning: 'La maison est belle', level: 2 },
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0635\u064E\u062F\u0650\u064A\u0642\u064C', phonetic: 'hadha sadiiq', meaning: 'Ceci est un ami', level: 1 },
  { text: '\u0647\u064E\u0630\u0650\u0647\u0650 \u0639\u064E\u064A\u0652\u0646\u064C', phonetic: "hadhihi 'ayn", meaning: 'Ceci est un oeil', level: 1 },
  { text: '\u0627\u0644\u0637\u064E\u0651\u0628\u0650\u064A\u0628\u064F \u0641\u0650\u064A \u0627\u0644\u0652\u0645\u064F\u0633\u0652\u062A\u064E\u0634\u0652\u0641\u064E\u0649', phonetic: 'at-tabiibu fi al-moustashfa', meaning: "Le medecin est a l'hopital", level: 3 },
  { text: '\u0630\u064E\u0647\u064E\u0628\u064E\u062A\u0650 \u0627\u0644\u0652\u0628\u0650\u0646\u0652\u062A\u064F \u0625\u0650\u0644\u064E\u0649 \u0627\u0644\u0652\u062D\u064E\u062F\u0650\u064A\u0642\u064E\u0629\u0650', phonetic: 'dhahabati al-bintu ila al-hadiiqa', meaning: 'La fille est allee au jardin', level: 3 },
  { text: '\u0627\u0644\u0633\u064E\u0651\u064A\u064E\u0651\u0627\u0631\u064E\u0629\u064F \u0633\u064E\u0631\u0650\u064A\u0639\u064E\u0629\u064C', phonetic: 'as-sayyaratou sari\'a', meaning: 'La voiture est rapide', level: 2 },
  { text: '\u0623\u064E\u0643\u064E\u0644\u0652\u062A\u064F \u0628\u064F\u0631\u0652\u062A\u064F\u0642\u064E\u0627\u0644\u064B\u0627', phonetic: 'akaltou bourtuqaalan', meaning: "J'ai mange une orange", level: 3 },
  { text: '\u0641\u064E\u062A\u064E\u062D\u064E\u062A\u0650 \u0627\u0644\u0652\u0645\u064F\u062F\u064E\u0631\u0650\u0651\u0633\u064E\u0629\u064F \u0627\u0644\u0652\u0643\u0650\u062A\u064E\u0627\u0628\u064E', phonetic: 'fatahat al-moudarrisatou al-kitaab', meaning: "L'enseignante a ouvert le livre", level: 3 },
  { text: '\u0627\u0644\u0652\u0645\u064E\u0627\u0621\u064F \u0641\u0650\u064A \u0627\u0644\u0652\u0628\u064E\u064A\u0652\u062A\u0650', phonetic: "al-maa'ou fi al-bayt", meaning: "L'eau est dans la maison", level: 2 },
  { text: '\u062C\u064E\u0644\u064E\u0633\u064E \u0627\u0644\u0637\u064E\u0651\u0627\u0644\u0650\u0628\u064F \u0641\u0650\u064A \u0627\u0644\u0652\u062C\u064E\u0627\u0645\u0650\u0639\u064E\u0629\u0650', phonetic: 'jalasa at-talibou fi al-jaami\'a', meaning: "L'etudiant s'est assis a l'universite", level: 3 },
  { text: '\u0647\u064E\u0630\u064E\u0627 \u0645\u064E\u0643\u0652\u062A\u064E\u0628\u064C \u0635\u064E\u063A\u0650\u064A\u0631\u064C', phonetic: 'hadha maktaboun saghiir', meaning: 'Ceci est un petit bureau', level: 2 },
  { text: '\u0623\u064E\u0643\u064E\u0644\u064E \u0627\u0644\u0652\u0648\u064E\u0644\u064E\u062F\u064F \u0641\u0650\u064A \u0627\u0644\u0652\u0645\u064E\u0637\u0652\u0639\u064E\u0645\u0650', phonetic: 'akala al-waladou fi al-mat\'am', meaning: 'Le garcon a mange au restaurant', level: 3 },
];
