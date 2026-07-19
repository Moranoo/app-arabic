// Curated, verified Arabic spellings (with full tashkeel) for common French
// first names of Arabic/Muslim origin. Many come directly from the 99 Names
// of Allah (Hakim, Karim, Aziz, Latif...), so getting them right matters
// more than for an arbitrary word — the generic phonetic engine in
// transliteration.js has no notion of short vs. long vowels and produces
// wrong, sometimes garbled pronunciations for exactly these names (e.g.
// "Hakima" -> mispronounced, "Mourad" -> mispronounced).
//
// Looked up (accent/case-insensitive) before falling back to the phonetic
// engine, the same "real content over guessed content" approach used for
// the app's vocabulary lists.

export const NAME_DICTIONARY = {
  // Garcons
  mohamed: 'مُحَمَّد', mohammed: 'مُحَمَّد', mohammad: 'مُحَمَّد', muhammad: 'مُحَمَّد',
  ahmed: 'أَحْمَد', ahmad: 'أَحْمَد',
  mourad: 'مُرَاد', mrad: 'مُرَاد',
  karim: 'كَرِيم',
  hakim: 'حَكِيم',
  rachid: 'رَشِيد',
  yassine: 'يَاسِين', yacine: 'يَاسِين', yassin: 'يَاسِين',
  ibrahim: 'إِبْرَاهِيم',
  youssef: 'يُوسُف', yousef: 'يُوسُف', yusuf: 'يُوسُف',
  bilal: 'بِلَال', bilel: 'بِلَال',
  amine: 'أَمِين', amin: 'أَمِين',
  nabil: 'نَبِيل',
  sami: 'سَامِي',
  adam: 'آدَم',
  malik: 'مَالِك',
  aziz: 'عَزِيز',
  nour: 'نُور', noor: 'نُور',
  zakaria: 'زَكَرِيَّا', zakariya: 'زَكَرِيَّا',
  idris: 'إِدْرِيس',
  ismail: 'إِسْمَاعِيل', ismael: 'إِسْمَاعِيل',
  ayoub: 'أَيُّوب', ayyoub: 'أَيُّوب',
  hamza: 'حَمْزَة',
  anas: 'أَنَس',
  sofiane: 'سُفْيَان', soufiane: 'سُفْيَان', sufyan: 'سُفْيَان',
  tarek: 'طَارِق', tariq: 'طَارِق',
  reda: 'رِضَا', ridha: 'رِضَا',
  walid: 'وَلِيد',
  khalid: 'خَالِد', khaled: 'خَالِد',
  omar: 'عُمَر',
  ali: 'عَلِي',
  farid: 'فَرِيد',
  jalil: 'جَلِيل', djalil: 'جَلِيل',
  latif: 'لَطِيف',
  wahid: 'وَاحِد',
  hadi: 'هَادِي',
  qadir: 'قَادِر', kadir: 'قَادِر',
  salim: 'سَالِم', salem: 'سَالِم',
  sabri: 'صَبْرِي',
  younes: 'يُونُس', younis: 'يُونُس',
  moussa: 'مُوسَى',
  souleymane: 'سُلَيْمَان', suleiman: 'سُلَيْمَان', slimane: 'سُلَيْمَان',
  imran: 'عِمْرَان',
  haroun: 'هَارُون', harun: 'هَارُون',
  yahia: 'يَحْيَى', yahya: 'يَحْيَى',
  zayd: 'زَيْد', zaid: 'زَيْد', zayed: 'زَيْد',
  nizar: 'نِزَار',
  riyad: 'رِيَاض', riad: 'رِيَاض',
  djamel: 'جَمَال', jamal: 'جَمَال', jamel: 'جَمَال',
  kamel: 'كَمَال', kamal: 'كَمَال',
  raouf: 'رَؤُوف',
  alim: 'عَلِيم',
  basir: 'بَصِير', bassir: 'بَصِير',
  khabir: 'خَبِير',
  ghani: 'غَنِي',
  wadoud: 'وَدُود',

  // Filles
  fatima: 'فَاطِمَة', fatiha: 'فَاطِمَة',
  hakima: 'حَكِيمَة',
  karima: 'كَرِيمَة',
  aziza: 'عَزِيزَة',
  yasmine: 'يَاسْمِين', yasmina: 'يَاسْمِين',
  sarah: 'سَارَة', sara: 'سَارَة',
  nadia: 'نَادِيَة',
  amina: 'أَمِينَة',
  leila: 'لَيْلَى', laila: 'لَيْلَى', leyla: 'لَيْلَى',
  samira: 'سَمِيرَة',
  malika: 'مَالِكَة',
  rachida: 'رَشِيدَة',
  nabila: 'نَبِيلَة',
  latifa: 'لَطِيفَة',
  wahida: 'وَاحِدَة',
  salma: 'سَلْمَى',
  meriem: 'مَرْيَم', maryam: 'مَرْيَم', myriam: 'مَرْيَم',
  khadija: 'خَدِيجَة', khadidja: 'خَدِيجَة',
  aicha: 'عَائِشَة', aisha: 'عَائِشَة',
  zeineb: 'زَيْنَب', zaynab: 'زَيْنَب', zineb: 'زَيْنَب',
  imane: 'إِيمَان', iman: 'إِيمَان',
  hiba: 'هِبَة',
  rania: 'رَانِيَة',
  manel: 'مَنَال', manal: 'مَنَال',
  chaima: 'شَيْمَاء', chayma: 'شَيْمَاء',
  basma: 'بَسْمَة',
  wafa: 'وَفَاء', wafaa: 'وَفَاء',
  amira: 'أَمِيرَة',
  soraya: 'ثُرَيَّا', souraya: 'ثُرَيَّا',
  dounia: 'دُنْيَا', dunya: 'دُنْيَا',
  ikram: 'إِكْرَام',
  rim: 'رِيم', reem: 'رِيم'
};

const COMBINING_MARKS = new RegExp('[̀-ͯ]', 'g');

export function normalizeNameKey(str) {
  return str
    .normalize('NFD')
    .replace(COMBINING_MARKS, '')
    .toLowerCase()
    .trim();
}
