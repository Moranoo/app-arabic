// User-facing changelog — most recent version first.
// Keep entries short and in plain French for learners, not commit messages.

export const CHANGELOG = [
  {
    version: '1.7',
    date: '2026-09-12',
    changes: [
      'Nouveau : les horaires de prière (Fajr, Dhuhr, Asr, Maghrib, Isha) selon votre position, accessibles depuis « Prière & Invocations ». Calculés directement sur votre appareil, sans connexion, méthode Ligue Islamique Mondiale.',
      'Sur mobile, l\'application propose maintenant de s\'installer sur l\'écran d\'accueil dès la page d\'accueil, avec les instructions adaptées à votre téléphone.'
    ]
  },
  {
    version: '1.6',
    date: '2026-09-12',
    changes: [
      'Correction : dans « Les formes des lettres » et « Prière & Invocations », certains textes devenaient invisibles selon le thème clair/sombre choisi.',
      'Le tableau de conjugaison des verbes est maintenant correctement mis en forme (police arabe, espacement des cellules).',
      'Accessibilité : toute l\'application peut désormais se parcourir au clavier (cartes de niveaux, dictionnaire, exercices d\'association, retournement des cartes-mémoire...).',
      'Coin des enfants : le tracé des lettres ne se déforme plus si l\'écran tourne pendant le dessin.',
      'L\'application démarre normalement même quand le navigateur restreint le stockage local (navigation privée stricte).'
    ]
  },
  {
    version: '1.5',
    date: '2026-07-19',
    changes: [
      'Correction : dans « Mon prénom en arabe », les prénoms musulmans courants (Hakima, Mourad, Karim...) s\'écrivent et se prononcent maintenant correctement, au lieu d\'une approximation parfois fausse.'
    ]
  },
  {
    version: '1.4',
    date: '2026-07-19',
    changes: [
      'Nouveau : une section pour les enfants façon Montessori (choix de profil « Toi ou ton enfant ? » au lancement) — jardin de lettres à tracer du doigt, vocabulaire illustré (couleurs, chiffres, famille, corps), jeu « Début ou fin ? » pour reconnaître les lettres dans un mot, et « Mon prénom en arabe » pour écrire son prénom et l\'entendre prononcer.',
      'Le message sur la voix arabe manquante n\'apparaît plus sur mobile, où la lecture audio fonctionne déjà très bien.',
      'Sur ordinateur, la lecture audio ne met plus plusieurs minutes à démarrer quand aucune voix arabe n\'est installée.'
    ]
  },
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
