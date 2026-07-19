// Association lettre -> image pour la section enfants (méthode Montessori).
// Réutilise LETTERS de js/data/alphabet.js par id — ne duplique pas les formes.
// isMadd: true pour les 3 lettres de prolongation (ا و ي), qui jouent en arabe
// le rôle des voyelles longues — traçage en bleu, comme les voyelles Montessori
// françaises ; le reste (consonnes) en rose.

export const KIDS_LETTER_ASSOCIATIONS = [
  { letterId: 1, emoji: '🦁', word: 'أَسَد', meaningFr: 'lion', isMadd: true },
  { letterId: 2, emoji: '🦆', word: 'بَطَّة', meaningFr: 'canard', isMadd: false },
  { letterId: 3, emoji: '🍎', word: 'تُفَّاحَة', meaningFr: 'pomme', isMadd: false },
  { letterId: 4, emoji: '🦊', word: 'ثَعْلَب', meaningFr: 'renard', isMadd: false },
  { letterId: 5, emoji: '🐫', word: 'جَمَل', meaningFr: 'chameau', isMadd: false },
  { letterId: 6, emoji: '🐴', word: 'حِصَان', meaningFr: 'cheval', isMadd: false },
  { letterId: 7, emoji: '🐑', word: 'خَرُوف', meaningFr: 'mouton', isMadd: false },
  { letterId: 8, emoji: '🐻', word: 'دُبّ', meaningFr: 'ours', isMadd: false },
  { letterId: 9, emoji: '🐺', word: 'ذِئْب', meaningFr: 'loup', isMadd: false },
  { letterId: 10, emoji: '🦵', word: 'رِجْل', meaningFr: 'jambe', isMadd: false },
  { letterId: 11, emoji: '🦒', word: 'زَرَافَة', meaningFr: 'girafe', isMadd: false },
  { letterId: 12, emoji: '🐟', word: 'سَمَكَة', meaningFr: 'poisson', isMadd: false },
  { letterId: 13, emoji: '☀️', word: 'شَمْس', meaningFr: 'soleil', isMadd: false },
  { letterId: 14, emoji: '🦅', word: 'صَقْر', meaningFr: 'faucon', isMadd: false },
  { letterId: 15, emoji: '🐸', word: 'ضِفْدَع', meaningFr: 'grenouille', isMadd: false },
  { letterId: 16, emoji: '✈️', word: 'طَائِرَة', meaningFr: 'avion', isMadd: false },
  { letterId: 17, emoji: '🦌', word: 'ظَبْي', meaningFr: 'gazelle', isMadd: false },
  { letterId: 18, emoji: '🐦', word: 'عُصْفُور', meaningFr: 'oiseau', isMadd: false },
  { letterId: 19, emoji: '🚪', word: 'غُرْفَة', meaningFr: 'chambre', isMadd: false },
  { letterId: 20, emoji: '🐘', word: 'فِيل', meaningFr: 'éléphant', isMadd: false },
  { letterId: 21, emoji: '🐱', word: 'قِطَّة', meaningFr: 'chat', isMadd: false },
  { letterId: 22, emoji: '📖', word: 'كِتَاب', meaningFr: 'livre', isMadd: false },
  { letterId: 23, emoji: '🍋', word: 'لَيْمُون', meaningFr: 'citron', isMadd: false },
  { letterId: 24, emoji: '🍌', word: 'مَوْز', meaningFr: 'banane', isMadd: false },
  { letterId: 25, emoji: '🐝', word: 'نَحْلَة', meaningFr: 'abeille', isMadd: false },
  { letterId: 26, emoji: '🌙', word: 'هِلَال', meaningFr: 'croissant de lune', isMadd: false },
  { letterId: 27, emoji: '🌹', word: 'وَرْدَة', meaningFr: 'rose', isMadd: true },
  { letterId: 28, emoji: '✋', word: 'يَد', meaningFr: 'main', isMadd: true }
];
