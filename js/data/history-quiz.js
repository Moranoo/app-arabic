export const HISTORY_THEMES = [
  {
    id: 'pillars',
    title: 'Les Piliers de l\'Islam',
    description: 'Les fondements de la religion et les pratiques essentielles.',
    lesson: [
      'L\'Islam repose sur 5 piliers fondamentaux qui structurent la vie du croyant.',
      '1. L\'Attestation de foi (Chahada) : Croire en un Dieu unique (Allah) et en Son messager (Muhammad). C\'est le socle de tout le reste.',
      '2. La Prière (Salat) : Les 5 prières quotidiennes, lien direct entre le créateur et sa créature.',
      '3. L\'Aumône (Zakat) : L\'impôt purificateur donné aux pauvres.',
      '4. Le Jeûne du Ramadan (Siyam) : Un mois de jeûne, de spiritualité et de maîtrise de soi.',
      '5. Le Pèlerinage (Hajj) : À faire une fois dans sa vie pour ceux qui en ont les moyens physiques et financiers.'
    ],
    questions: [
      {
        question: 'Quel est le premier et le plus important pilier de l\'Islam ?',
        explanation: 'L\'Attestation de foi (Chahada) est la porte d\'entrée de l\'Islam et le fondement sur lequel repose toute autre action.',
        choices: [
          { label: 'L\'Attestation de foi (Chahada)', correct: true, feedback: 'Exactement ! Témoigner qu\'il n\'y a de divinité digne d\'adoration qu\'Allah, et que Muhammad est Son Messager.' },
          { label: 'La Prière (Salat)', correct: false, feedback: 'C\'est le deuxième pilier, extrêmement important, mais l\'Attestation passe en premier.' },
          { label: 'Le Pèlerinage (Hajj)', correct: false, feedback: 'Le Hajj n\'est obligatoire qu\'une fois dans sa vie pour ceux qui en ont les moyens, ce n\'est pas le socle numéro un.' },
          { label: 'Ne pas manger de porc', correct: false, feedback: 'C\'est une interdiction alimentaire (haram), mais ça ne constitue pas un pilier de la religion !' }
        ]
      },
      {
        question: 'Quand a lieu le jeûne obligatoire pour les musulmans ?',
        explanation: 'Le jeûne de Ramadan est le 4ème pilier de l\'Islam. C\'est le 9ème mois du calendrier lunaire islamique.',
        choices: [
          { label: 'Pendant le mois de Ramadan', correct: true, feedback: 'C\'est la bonne réponse ! Un mois de purification spirituelle et de maîtrise de soi.' },
          { label: 'Uniquement les vendredis', correct: false, feedback: 'Le vendredi (Jumu\'ah) est le jour sacré de rassemblement, mais pas un jour de jeûne obligatoire.' },
          { label: 'Pendant le mois de Muharram', correct: false, feedback: 'Muharram est le premier mois du calendrier, on y jeûne le jour de Achoura (sunnah), mais le mois complet n\'est pas obligatoire.' },
          { label: 'Avant l\'été pour préparer le beach body', correct: false, feedback: 'Haha, certains l\'utilisent peut-être pour maigrir, mais le jeûne a d\'abord un but d\'élévation spirituelle !' }
        ]
      }
    ]
  },
  {
    id: 'figh-basics',
    title: 'Pratiques et Quotidien',
    description: 'Les règles et actes recommandés de la vie de tous les jours.',
    lesson: [
      'Le quotidien du musulman est rythmé par de petites actions (Sunnah) qui le lient au divin.',
      'Manger de la main droite est une obligation de politesse spirituelle, car le Prophète a enseigné que Satan mangeait de la gauche.',
      'Avant toute chose importante (quitter sa maison, manger, lire), prononcer "Bismillah" (Au nom d\'Allah) permet d\'appeler la bénédiction (Baraka).'
    ],
    questions: [
      {
        question: 'Pourquoi est-il recommandé (Sunnah) de manger et boire avec la main droite ?',
        explanation: 'Dans l\'Islam, la main droite est réservée aux choses nobles et dignes (manger, boire, saluer), tandis que la main gauche est utilisée pour l\'hygiène personnelle.',
        choices: [
          { label: 'Parce que le Diable mange et boit avec la main gauche.', correct: true, feedback: 'C\'est exact. Le Prophète (ﷺ) a enseigné que Satan mange avec sa main gauche, c\'est le hadith rapporté par Muslim.' },
          { label: 'Parce que c\'est plus poli en société seulement.', correct: false, feedback: 'Ce n\'est pas qu\'une simple règle de politesse humaine, c\'est un enseignement spirituel direct (Sunnah).' },
          { label: 'Car la main gauche porte malheur.', correct: false, feedback: 'L\'Islam rejette toute forme de superstition. La gauche ne porte pas malheur, elle a simplement une fonction différente (hygiène intime).' },
          { label: 'Parce qu\'il n\'y a pas de gauchers chez les musulmans.', correct: false, feedback: 'C\'est bien sûr faux ! Il y a beaucoup de gauchers, mais même un gaucher doit s\'efforcer d\'utiliser sa droite pour manger et boire.' }
        ]
      },
      {
        question: 'Que doit-on dire avant de commencer à manger ou boire ?',
        explanation: 'Dire "Bismillah" apporte la bénédiction (Baraka) dans la nourriture et empêche le diable de manger avec nous.',
        choices: [
          { label: '"Bismillah" (Au nom d\'Allah)', correct: true, feedback: 'C\'est parfait. C\'est la clé pour bénir sa nourriture.' },
          { label: '"Alhamdulillah" (Louange à Allah)', correct: false, feedback: 'On dit Alhamdulillah *après* avoir terminé de manger pour remercier, pas avant.' },
          { label: '"Bon appétit et Allahou Akbar"', correct: false, feedback: 'C\'est un mélange affectueux mais la recommandation prophétique est simplement de mentionner le nom de Dieu.' },
          { label: '"À table tout le monde, j\'ai trop faim !"', correct: false, feedback: 'Très enthousiaste, mais n\'oublie pas le Bismillah avant de te jeter sur ton plat !' }
        ]
      }
    ]
  },
  {
    id: 'prophets-history',
    title: 'Histoires des Prophètes',
    description: 'Connaître la vie des envoyés d\'Allah.',
    lesson: [
      'Les Prophètes sont des hommes choisis par Dieu pour transmettre Son message. Ils sont tous venus avec le même fondement : l\'Unicité (Tawhid).',
      'Ibrahim (Abraham) et son fils Ismail ont bâti la Kaaba à la Mecque bien avant le Prophète Muhammad.',
      'Yunus (Jonas) fut sauvé du ventre d\'un poisson grâce à son invocation sincère.',
      'Souleyman (Salomon) a reçu un don unique : comprendre le langage des animaux et diriger à la fois les hommes et les djinns pacifiques.'
    ],
    questions: [
      {
        question: 'Quel Prophète est resté dans le ventre d\'un grand poisson / baleine ?',
        explanation: 'Le Prophète est resté dans les ténèbres du ventre du poisson jusqu\'à ce qu\'il invoque Allah avec repentance.',
        choices: [
          { label: 'Le Prophète Yunus (Jonas)', correct: true, feedback: 'C\'est exact. Son peuple ne l\'écoutait pas, il est parti prématurément, puis invoqua Dieu depuis le ventre de la baleine.' },
          { label: 'Le Prophète Youssouf (Joseph)', correct: false, feedback: 'Youssouf a été jeté dans un puits par ses frères puis mis en prison, pas dans un poisson !' },
          { label: 'Le Prophète Nouh (Noé)', correct: false, feedback: 'Nouh a construit l\'arche pour être sauvé de l\'inondation géante, mais n\'a pas été avalé par un poisson.' },
          { label: 'Aquaman', correct: false, feedback: 'Haha, non ! Aquaman est un personnage de fiction de DC Comics.' }
        ]
      },
      {
        question: 'Qui est le constructeur de la Kaaba à La Mecque ?',
        explanation: 'La Kaaba ("la maison sacrée") a été érigée comme le premier lieu de culte monothéiste par ces deux Prophètes.',
        choices: [
          { label: 'Ibrahim (Abraham) et son fils Ismail (Ismaël)', correct: true, feedback: 'Correct ! Ibrahim et Ismail ont élevé les fondations de la maison sacrée sur ordre d\'Allah.' },
          { label: 'Le Prophète Muhammad (ﷺ) lui-même', correct: false, feedback: 'Le Prophète (ﷺ) y a replacé la Pierre Noire étant jeune, et l\'a purifiée des idoles plus tard, mais l\'édifice existait bien avant lui.' },
          { label: 'Les anges', correct: false, feedback: 'Certaines traditions disent que les anges ou Adam en ont posé l\'origine, mais coraniquement on cite explicitement Ibrahim et Ismail.' },
          { label: 'Les rois d\'Égypte', correct: false, feedback: 'Non, les Pharaons construisaient des pyramides là-bas, pas la Kaaba en Arabie !' }
        ]
      },
      {
        question: 'Quel Prophète pouvait parler aux animaux et contrôler les djinns ?',
        explanation: 'Le Prophète Souleyman (Salomon) a reçu un royaume immense et des capacités qu\'aucun autre prophète n\'a eu avant ou après lui, par la permission d\'Allah.',
        choices: [
          { label: 'Le Prophète Souleyman (Salomon)', correct: true, feedback: 'Exactement ! Le Coran raconte sa discussion avec la fourmi et la huppe, ainsi que son armée de Djinns.' },
          { label: 'Le Prophète Daoud (David)', correct: false, feedback: 'Daoud est son père. Il comprenait le chant des oiseaux et le fer se ramollissait entre ses mains, mais le contrôle du vent et des djinns fut donné à Souleyman.' },
          { label: 'Le Prophète Moussa (Moïse)', correct: false, feedback: 'Moussa avait le miracle du bâton qui se change en serpent et de la Mer Rouge fendue, pas le contrôle des animaux et djinns.' },
          { label: 'Le docteur Dolittle', correct: false, feedback: 'Il parle bien aux animaux dans les films, mais ce n\'est pas un Prophète de l\'Islam !' }
        ]
      }
    ]
  },
  {
    id: 'quran-revelation',
    title: 'Le Coran et la Révélation',
    description: 'Faits et Mythes sur le Livre Sacré.',
    lesson: [
      'Le Coran est la Parole littérale de Dieu, considérée comme l\'ultime révélation pour l\'humanité.',
      'La révélation a débuté dans la grotte de Hira. L\'Ange Jibril descendit dire "Iqra" (Lis), qui devint la toute première injonction divine.',
      'Contrairement à d\'autres livres, le Coran n\'est pas descendu en une seule fois, mais s\'est étalé sur environ 23 années de la vie du Prophète Muhammad (ﷺ).'
    ],
    questions: [
      {
        question: 'Quelle a été la toute première phrase de révélation (Coran) donnée au Prophète Muhammad (ﷺ) ?',
        explanation: 'La première révélation eut lieu dans la grotte de Hira par l\'intermédiaire de l\'Ange Jibril. Le premier mot fut "Iqra" (Lis).',
        choices: [
          { label: '"Lis, au nom de ton Seigneur qui a créé"', correct: true, feedback: 'Bonne réponse ! C\'est le début de la Sourate Al-Alaq (L\'Adhérence).' },
          { label: '"Dis : Il est Allah, Unique"', correct: false, feedback: 'Il s\'agit de la Sourate Al-Ikhlas, révélée plus tard pour définir l\'Unicité de Dieu, ce n\'est pas la toute première révélation.' },
          { label: '"Louange à Dieu, le Seigneur de l\'univers"', correct: false, feedback: 'C\'est l\'ouverture (Al-Fatiha), la toute première sourate dans l\'ordre du Livre, mais pas la première descendue chronologiquement.' },
          { label: '"Ô toi l\'enveloppé dans ton manteau ! Lève-toi..."', correct: false, feedback: 'C\'est la Sourate Al-Muddathir, qui est venue juste après les toutes premières révélations (après "Iqra").' }
        ]
      },
      {
        question: 'En combien de temps le Coran a-t-il été entièrement révélé ?',
        explanation: 'Contrairement à la Torah ou l\'Évangile qui auraient été donnés en une fois, le Coran est descendu progressivement selon les événements de la vie du Prophète (ﷺ).',
        choices: [
          { label: 'En environ 23 ans', correct: true, feedback: 'Oui, de l\'âge de 40 ans à la mort du Prophète (ﷺ) à 63 ans (13 ans à la Mecque et 10 à Médine).' },
          { label: 'En une seule nuit (la Nuit du Destin)', correct: false, feedback: 'Grosse confusion ! Le Coran est descendu "en bloc" au ciel le plus bas lors de Laylat al-Qadr, mais il a été révélé à Mahomet sur 23 ans.' },
          { label: 'En 30 jours', correct: false, feedback: 'C\'est la durée du mois de Ramadan pendant lequel on lit souvent le Coran en entier, mais la révélation a pris des années.' },
          { label: 'Il l\'a écrit dans la grotte de Hira lors d\'une retraite', correct: false, feedback: 'Faux. L\'Islam enseigne que le Prophète était illétré et que ce sont les Paroles d\'Allah transmises petit à petit.' }
        ]
      }
    ]
  },
  {
    id: 'islamic-concepts',
    title: 'Concepts et Idées Reçues',
    description: 'Vrai ou faux sur ce qu\'on entend souvent.',
    lesson: [
      'Beaucoup de termes islamiques sont souvent mal compris ou détournés de leur sens originel.',
      'Le mot "Jihad" signifie d\'abord et avant tout "L\'effort". Le plus grand Jihad est l\'effort sur soi-même pour devenir meilleur et résister à ses passions.',
      'De nombreuses traditions (comme la pudeur ou l\'aumône) ont existé dans les messages précédents (Christianisme, Judaïsme) avant même la Révélation du Coran.'
    ],
    questions: [
      {
        question: 'Que signifie vraiment le mot "Jihad" à la base ?',
        explanation: 'Le terme "Jihad" en arabe vient de "Jahada" qui signifie fournir un effort intense ou lutter.',
        choices: [
          { label: 'L\'effort sur soi-même pour s\'améliorer et lutter contre ses mauvais penchants', correct: true, feedback: 'C\'est le "grand Jihad". C\'est un travail quotidien spirituel, moral et éthique.' },
          { label: 'La Guerre Sainte armée uniquement', correct: false, feedback: 'C\'est la définition réductrice souvent véhiculée par les médias, appelée "Qital" (combat) en arabe, qui a des règles strictes de défense.' },
          { label: 'La haine des non-croyants', correct: false, feedback: 'Faux et dangereux. L\'Islam enjoint le bon comportement envers toute personne qui ne combat pas les musulmans.' },
          { label: 'Un sport de combat arabe', correct: false, feedback: 'Ce serait peut-être stylé pour une compétition, mais le Jihad n\'est absolument pas un sport martial !' }
        ]
      },
      {
        question: 'Le port du Hijab (voile) est une tradition exclusivement née avec l\'Islam. Vrai ou faux ?',
        explanation: 'Le voile pour les femmes par pudeur existait dans les traditions judéo-chrétiennes bien avant l\'Islam (ex: la vierge Marie est toujours représentée voilée).',
        choices: [
          { label: 'Faux', correct: true, feedback: 'Correct. Les femmes chrétiennes, juives et même romaines nobles le portaient par pudeur (comme les nonnes aujourd\'hui).' },
          { label: 'Vrai', correct: false, feedback: 'C\'est une confusion fréquente. L\'Islam est venu confirmer cette tradition de pudeur, mais elle existait dans les législations précédentes.' }
        ]
      }
    ]
  }
];