/**
 * Arabic translations of *content* strings, keyed by their French source text.
 *
 * Why keyed by prose rather than by an identifier: the content lives in
 * `data/`, seventeen files of it, and the French text is its source of truth.
 * Giving every kicker a key would mean editing all seventeen files, then
 * editing them again for the next language. A phrase table applied at render
 * time translates them without touching a single data file.
 *
 * The trade-off is that changing a French string silently drops its
 * translation — but the fallback is to show the French, which is exactly the
 * untranslated state. Nothing breaks; a phrase just reverts. That is what makes
 * this table safe to grow one screen at a time instead of all at once.
 *
 * Only *static* strings belong here. Explanations are built by interpolating
 * words ("« azúcar » = sucre"), so they can never match exactly; they need the
 * data files themselves, which is the next stage.
 */

export const content = {
  /* --- consignes des questions ------------------------------------------ */

  'Que veut dire ce mot ?': 'ماذا تعني هذه الكلمة؟',
  'Que veut dire ce mot en espagnol ?': 'ماذا تعني هذه الكلمة بالإسبانية؟',
  'Que veut dire ce mot en anglais ?': 'ماذا تعني هذه الكلمة بالإنجليزية؟',
  'Comment dit-on en espagnol ?': 'كيف نقولها بالإسبانية؟',
  'Comment dit-on en anglais ?': 'كيف نقولها بالإنجليزية؟',

  'Complétez': 'أكمل',
  'Complétez la phrase': 'أكمل الجملة',
  'Quel mot va dans cette phrase ?': 'أي كلمة تناسب هذه الجملة؟',
  'Remettez la phrase dans l’ordre': 'أعد ترتيب الجملة',

  'Quel mot entendez-vous ?': 'أي كلمة تسمع؟',
  'Lequel entendez-vous ?': 'أيّهما تسمع؟',
  'Qu’est-ce qui vient d’être dit ?': 'ما الذي قيل للتوّ؟',
  'Écrivez le mot que vous entendez': 'اكتب الكلمة التي تسمعها',
  'Écoute, puis touche la bonne image': 'استمع، ثم المس الصورة الصحيحة',
  'Relie chaque image à son mot': 'صِل كل صورة بكلمتها',

  'Reliez chaque mot à sa traduction': 'صِل كل كلمة بترجمتها',
  'Reliez chaque mot à son vrai sens': 'صِل كل كلمة بمعناها الحقيقي',
  'Reliez chaque mot espagnol à son origine arabe': 'صِل كل كلمة إسبانية بأصلها العربي',

  'À quel thème appartient ce mot ?': 'إلى أي موضوع تنتمي هذه الكلمة؟',
  'À quel domaine appartient ce mot ?': 'إلى أي مجال تنتمي هذه الكلمة؟',
  'Dans quelle situation entend-on cette phrase ?': 'في أي موقف نسمع هذه الجملة؟',
  'Quel verbe de base ?': 'أي فعل أساسي؟',

  /* --- espagnol ---------------------------------------------------------- */

  'Prononciation': 'النطق',
  'Quelle syllabe est accentuée ?': 'أي مقطع يحمل النبر؟',
  'Masculin ou féminin ?': 'مذكّر أم مؤنّث؟',
  'Au pluriel, cela donne…': 'في الجمع تصبح…',
  'Ser ou estar ?': 'Ser أم estar؟',
  'Quel temps ?': 'أي زمن؟',
  'Ce complément de temps appelle quel passé ?': 'أي ماضٍ يستدعيه ظرف الزمن هذا؟',
  'Quelle forme ?': 'أي صيغة؟',
  'Cette tournure appelle quel mode ?': 'أي صيغة تستدعيها هذه العبارة؟',
  'Ce mot veut-il dire ce qu’il semble dire ?': 'هل تعني هذه الكلمة ما توحي به؟',
  'Ce mot vient-il de l’arabe ?': 'هل هذه الكلمة من أصل عربي؟',

  /* --- anglais ----------------------------------------------------------- */

  'Ce th vibre-t-il ?': 'هل يهتزّ هذا الـ th؟',
  'Comment se prononce ce -ed ?': 'كيف تُنطق هذه الـ ed-؟',
  'Quel article ?': 'أي أداة تعريف؟',
  'Quel article dans cette phrase ?': 'أي أداة تعريف في هذه الجملة؟',
  'Ce marqueur appelle quel temps ?': 'أي زمن يستدعيه هذا المؤشّر؟',
  'Présent simple ou présent en -ing ?': 'حاضر بسيط أم حاضر مستمرّ؟',
  'Que veut dire ce phrasal verb ?': 'ماذا يعني هذا الفعل المركّب؟',
  'Quel phrasal verb ?': 'أي فعل مركّب؟',
  'Quel modal ?': 'أي فعل ناقص؟',
  'À quoi sert ce modal ?': 'ما وظيفة هذا الفعل الناقص؟',
  'Cette formule est-elle polie ?': 'هل هذه الصيغة مهذّبة؟',
  'Poli, ou trop direct ?': 'مهذّب، أم مباشر أكثر من اللازم؟',
};
