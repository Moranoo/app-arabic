// Structure globale du curriculum d'arabe coranique
// Ce fichier centralise la description des niveaux, en cohérence avec texte.txt

export const CURRICULUM = {
  vision: {
    fr: "Permettre à un francophone de lire, comprendre et goûter le Coran en arabe, pas à pas, sans le perdre dans la complexité grammaticale dès le début.",
    ar: "رؤية لتعلّم العربية القرآنية خطوة بخطوة مع التركيز على القراءة والفهم والتدبّر."
  },
  tracks: [
    {
      id: 'reading',
      label: 'Lecture / Décodage',
    },
    {
      id: 'tajwid',
      label: 'Tajwid / Prononciation',
    },
    {
      id: 'vocabulary',
      label: 'Vocabulaire coranique',
    },
    {
      id: 'grammar',
      label: 'Structure des phrases',
    },
    {
      id: 'analysis',
      label: 'Analyse coranique appliquée',
    }
  ],
  // Niveaux actuellement implémentés dans l'app.
  // D'autres niveaux (morphologie avancée, analyse, etc.) pourront être ajoutés ici
  // puis rendus visibles dans l'UI une fois les modules codés.
  levels: [
    {
      id: 'alphabet',
      title: "L'alphabet arabe",
      subtitle: 'Les 28 lettres de base',
      icon: 'alif-ba',
      color: 'var(--color-level-1)',
      emoji: '\u0623',
      stage: 0,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'letter-forms',
      title: 'Les formes des lettres',
      subtitle: 'Début, milieu et fin de mot',
      icon: 'forms',
      color: 'var(--color-level-2)',
      emoji: '\u0628\u0640',
      stage: 0,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'vowels',
      title: 'Les voyelles (tashkīl)',
      subtitle: 'Fatha, ḍamma, kasra...',
      icon: 'vowels',
      color: 'var(--color-level-3)',
      emoji: '\u0628\u064E',
      stage: 1,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'solar-lunar',
      title: 'Solaires et lunaires',
      subtitle: "Les règles de \u0627\u0644 (al-)",
      icon: 'sun-moon',
      color: 'var(--color-level-4)',
      emoji: '\u2600\u263D',
      stage: 1,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'reading',
      title: 'Lecture',
      subtitle: 'Mots et phrases',
      icon: 'reading',
      color: 'var(--color-level-5)',
      emoji: '\uD83D\uDCD6',
      stage: 2,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'tajwid',
      title: 'Tajwid essentiel',
      subtitle: 'Règles de récitation',
      icon: 'tajwid',
      color: 'var(--color-level-6)',
      emoji: '\uD83C\uDFA4',
      stage: 2,
      track: 'tajwid',
      enabled: true,
    },
    {
      id: 'vocabulary',
      title: 'Vocabulaire coranique',
      subtitle: 'Mots fréquents et racines',
      icon: 'vocabulary',
      color: 'var(--color-level-7)',
      emoji: '\uD83D\uDCDD',
      stage: 2,
      track: 'vocabulary',
      enabled: true,
    },
    {
      id: 'grammar',
      title: 'Grammaire fondamentale',
      subtitle: 'Nom, verbe, particule et phrases',
      icon: 'grammar',
      color: 'var(--color-level-8)',
      emoji: '\uD83D\uDCD0',
      stage: 3,
      track: 'grammar',
      enabled: true,
    },
  ],
};
