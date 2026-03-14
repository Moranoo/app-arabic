// Structure globale du curriculum d'arabe coranique
// Ce fichier centralise la description des niveaux, en cohérence avec le curriculum complet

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
  stages: [
    { id: 1, name: "Niveau 1 : L'Éveil", description: "Débutant absolu - Maîtriser l'alphabet et les voyelles courtes." },
    { id: 2, name: "Niveau 2 : La Fondation", description: "Faux-débutant - Lecture fluide et liaisons." },
    { id: 3, name: "Niveau 3 : L'Édifice", description: "Initiation au sens - Reconnaître les mots et leur nature." },
    { id: 4, name: "Niveau 4 : L'Élévation", description: "Intermédiaire - Grammaire de base et analyse." }
  ],
  levels: [
    // --- Niveau 1 : L'Éveil ---
    {
      id: 'alphabet',
      title: 'L\'alphabet arabe',
      subtitle: 'Les 28 lettres de base',
      icon: 'alif-ba',
      color: 'var(--color-level-1)',
      emoji: 'أ',
      stage: 1,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'letter-forms',
      title: 'Les formes des lettres',
      subtitle: 'Début, milieu et fin de mot',
      icon: 'forms',
      color: 'var(--color-level-1)',
      emoji: 'بـ',
      stage: 1,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'vowels',
      title: 'Les voyelles courtes (Harakat)',
      subtitle: 'Fatha, Damma, Kasra',
      icon: 'vowels',
      color: 'var(--color-level-2)',
      emoji: 'بَ',
      stage: 1,
      track: 'reading',
      enabled: true,
    },
    // --- Niveau 2 : La Fondation ---
    {
      id: 'reading',
      title: 'Rythme et Arrêt',
      subtitle: 'Soukoun et Chadda',
      icon: 'reading',
      color: 'var(--color-level-3)',
      emoji: 'مَنْ',
      stage: 2,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'solar-lunar',
      title: 'Solaires et lunaires',
      subtitle: 'Les règles de ال (al-)',
      icon: 'sun-moon',
      color: 'var(--color-level-3)',
      emoji: '☀️🌙',
      stage: 2,
      track: 'reading',
      enabled: true,
    },
    {
      id: 'tajwid',
      title: 'Tajwid essentiel',
      subtitle: 'Règles de récitation de base',
      icon: 'tajwid',
      color: 'var(--color-level-4)',
      emoji: '🎤',
      stage: 2,
      track: 'tajwid',
      enabled: true,
    },
    // --- Niveau 3 : L'Édifice ---
    {
      id: 'vocabulary',
      title: 'Vocabulaire coranique',
      subtitle: 'Mots très fréquents',
      icon: 'vocabulary',
      color: 'var(--color-level-5)',
      emoji: '📝',
      stage: 3,
      track: 'vocabulary',
      enabled: true,
    },
    {
      id: 'prayer',
      title: 'Prière & Invocations',
      subtitle: 'Salat et Du\'a',
      icon: 'prayer',
      color: 'var(--color-level-6)',
      emoji: '🤲',
      stage: 3,
      track: 'vocabulary',
      enabled: true,
    },
    // --- Niveau 4 : L'Élévation ---
    {
      id: 'grammar',
      title: 'Grammaire et Phrases',
      subtitle: 'Ism, Fi\'l, Harf',
      icon: 'grammar',
      color: 'var(--color-level-8)',
      emoji: '🏗️',
      stage: 4,
      track: 'grammar',
      enabled: true,
    },
    // --- Niveau Bonus : Culture ---
    {
      id: 'history-quiz',
      title: 'Histoire de l\'Islam',
      subtitle: 'Quiz Culturel & Valeurs',
      icon: 'star',
      color: 'var(--color-level-7)',
      emoji: '📜',
      stage: 4,
      track: 'analysis',
      enabled: true,
    },
  ],
};
