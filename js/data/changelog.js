// User-facing changelog — most recent version first.
// Keep entries short and in plain French for learners, not commit messages.

export const CHANGELOG = [
  {
    version: '1.3',
    date: '2026-07-19',
    changes: [
      'Nouveau : un dictionnaire de recherche regroupant tous les mots enseignés dans l\'app (icône loupe en haut de l\'accueil).',
      'La prononciation audio choisit maintenant automatiquement la meilleure voix arabe disponible sur votre appareil.'
    ]
  },
  {
    version: '1.2',
    date: '2026-07-12',
    changes: [
      'Nouveau niveau : Conjugaison (verbes, temps, phrases utiles).',
      'Les quiz ne répètent plus les mêmes questions à chaque partie.',
      'Après une mauvaise réponse, vous pouvez maintenant réessayer au lieu de passer directement à la question suivante.',
      'Contenu enrichi : prière, lecture et quiz d\'histoire de l\'Islam.',
      'L\'app est maintenant installable et fonctionne hors connexion.',
      'Une notification vous prévient quand une nouvelle version est disponible.'
    ]
  },
  {
    version: '1.1',
    date: '2026-04-04',
    changes: [
      'Mode sombre / clair.',
      'Votre progression dans les niveaux est désormais sauvegardée.'
    ]
  }
];

export const CURRENT_VERSION = CHANGELOG[0].version;
export const CURRENT_VERSION_DATE = CHANGELOG[0].date;
