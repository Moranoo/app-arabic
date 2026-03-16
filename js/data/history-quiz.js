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
      },
      {
        question: 'Combien de prières obligatoires un musulman doit-il accomplir chaque jour ?',
        explanation: 'Les 5 prières quotidiennes sont : Fajr (aube), Dhuhr (midi), Asr (après-midi), Maghrib (coucher du soleil) et Isha (nuit).',
        choices: [
          { label: '5 prières', correct: true, feedback: 'Exact ! Fajr, Dhuhr, Asr, Maghrib et Isha rythment la journée du musulman.' },
          { label: '3 prières', correct: false, feedback: 'C\'est le nombre dans certaines autres religions, mais en Islam c\'est bien 5.' },
          { label: '7 prières', correct: false, feedback: 'Il y a des prières surérogatoires (sunnah) mais les obligatoires sont 5.' },
          { label: '1 seule, le vendredi', correct: false, feedback: 'La prière du vendredi (Jumu\'ah) remplace celle de Dhuhr ce jour-là, mais les 5 prières quotidiennes restent obligatoires.' }
        ]
      },
      {
        question: 'Que signifie le mot "Zakat" ?',
        explanation: 'La Zakat est le 3ème pilier de l\'Islam. Le mot vient de "zakâ" qui signifie purifier et croître.',
        choices: [
          { label: 'Purification (aumône obligatoire)', correct: true, feedback: 'Correct ! La Zakat purifie la richesse et purifie l\'âme de l\'avarice.' },
          { label: 'Prière', correct: false, feedback: 'La prière c\'est "Salat", pas "Zakat".' },
          { label: 'Pèlerinage', correct: false, feedback: 'Le pèlerinage c\'est le "Hajj".' },
          { label: 'Don libre sans montant fixe', correct: false, feedback: 'Ça c\'est la Sadaqa (aumône volontaire). La Zakat a un montant calculé (2.5% de l\'épargne annuelle).' }
        ]
      },
      {
        question: 'Où se rendent les musulmans pour accomplir le pèlerinage (Hajj) ?',
        explanation: 'Le Hajj est le 5ème pilier de l\'Islam. Il a lieu une fois par an à un endroit précis.',
        choices: [
          { label: 'À La Mecque, en Arabie Saoudite', correct: true, feedback: 'Exact ! Les pèlerins tournent autour de la Kaaba et accomplissent les rites sur plusieurs jours.' },
          { label: 'À Médine', correct: false, feedback: 'Médine abrite la mosquée du Prophète (ﷺ) et c\'est recommandé de la visiter, mais le Hajj se fait à La Mecque.' },
          { label: 'À Jérusalem', correct: false, feedback: 'Al-Quds (Jérusalem) est la 3ème ville sainte de l\'Islam, mais le Hajj a lieu exclusivement à La Mecque.' },
          { label: 'Dans n\'importe quelle grande mosquée', correct: false, feedback: 'Non, le Hajj ne peut se faire qu\'à La Mecque autour de la Kaaba. C\'est un lieu unique au monde.' }
        ]
      },
      {
        question: 'Que dit-on exactement dans la Chahada (l\'Attestation de foi) ?',
        explanation: 'La Chahada est la formule fondamentale qui fait entrer une personne dans l\'Islam.',
        choices: [
          { label: '"Il n\'y a de divinité digne d\'adoration qu\'Allah et Muhammad est Son messager"', correct: true, feedback: 'Exact ! C\'est la double attestation : l\'Unicité de Dieu et la prophétie de Muhammad (ﷺ).' },
          { label: '"Allah est Grand et Puissant"', correct: false, feedback: 'Ça ressemble à "Allahou Akbar" (Allah est le plus Grand), mais ce n\'est pas la Chahada.' },
          { label: '"Je crois en Dieu, aux anges et aux livres"', correct: false, feedback: 'Ce sont des piliers de la foi (Iman), mais la Chahada est une formule précise et différente.' },
          { label: '"Gloire à Dieu et paix sur terre"', correct: false, feedback: 'C\'est une belle invocation mais ce n\'est pas la Chahada islamique.' }
        ]
      },
      {
        question: 'À partir de quel âge le jeûne du Ramadan devient-il obligatoire ?',
        explanation: 'Le jeûne devient obligatoire à la puberté, comme toutes les obligations religieuses en Islam.',
        choices: [
          { label: 'À la puberté', correct: true, feedback: 'Correct ! Avant la puberté, les enfants peuvent s\'entraîner progressivement mais ce n\'est pas obligatoire.' },
          { label: 'Dès la naissance', correct: false, feedback: 'Non ! L\'Islam ne charge personne au-delà de sa capacité. Les bébés et enfants ne jeûnent pas.' },
          { label: 'À partir de 18 ans', correct: false, feedback: 'C\'est l\'âge de la majorité légale dans certains pays, mais en Islam c\'est la puberté qui compte.' },
          { label: 'À partir de 40 ans comme le Prophète (ﷺ)', correct: false, feedback: '40 ans est l\'âge auquel le Prophète a reçu la Révélation, pas l\'âge du jeûne obligatoire.' }
        ]
      },
      {
        question: 'Quel pourcentage de l\'épargne doit-on donner pour la Zakat ?',
        explanation: 'La Zakat a un taux précis calculé sur la richesse épargnée pendant un an lunaire (si elle atteint le Nissab).',
        choices: [
          { label: '2.5% de l\'épargne annuelle', correct: true, feedback: 'Exact ! Ce taux s\'applique sur l\'or, l\'argent et l\'épargne qui dépasse le seuil minimum (Nissab) pendant un an.' },
          { label: '10% des revenus mensuels', correct: false, feedback: 'La dîme de 10% existe dans d\'autres religions. En Islam, la Zakat est de 2.5% sur l\'épargne, pas les revenus.' },
          { label: 'Ce qu\'on veut, il n\'y a pas de montant fixe', correct: false, feedback: 'Ça c\'est la Sadaqa (aumône volontaire). La Zakat a un taux précis de 2.5%.' },
          { label: '50% de ses biens', correct: false, feedback: 'L\'Islam est une religion de facilité. 2.5% est un montant accessible qui purifie la richesse sans appauvrir.' }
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
      },
      {
        question: 'Quelle invocation dit-on quand on éternue ?',
        explanation: 'L\'éternuement est un bienfait d\'Allah car il soulage le corps. Le Prophète (ﷺ) a enseigné un échange précis après un éternuement.',
        choices: [
          { label: '"Alhamdulillah" (celui qui éternue)', correct: true, feedback: 'Exact ! Celui qui éternue dit "Alhamdulillah", puis l\'autre répond "Yarhamuk Allah" (qu\'Allah te fasse miséricorde).' },
          { label: '"À tes souhaits"', correct: false, feedback: 'C\'est la tradition française, mais en Islam on a une formule prophétique spécifique.' },
          { label: '"Astaghfirullah"', correct: false, feedback: 'Astaghfirullah signifie "je demande pardon à Allah" — c\'est pour le repentir, pas pour l\'éternuement.' },
          { label: 'Rien du tout', correct: false, feedback: 'Non ! Le Prophète a encouragé à dire Alhamdulillah et a enseigné la réponse à donner.' }
        ]
      },
      {
        question: 'Que dit-on en entrant aux toilettes selon la Sunnah ?',
        explanation: 'Le Prophète (ﷺ) invoquait la protection d\'Allah avant d\'entrer dans un lieu impur.',
        choices: [
          { label: '"Allahoumma inni a\'oudhou bika minal khoubthi wal khaba\'ith"', correct: true, feedback: 'Correct ! On demande la protection d\'Allah contre les démons mâles et femelles.' },
          { label: '"Bismillah"', correct: false, feedback: 'On dit Bismillah avant de manger, avant les ablutions, etc., mais pour les toilettes il y a une invocation spécifique.' },
          { label: 'On ne dit rien car c\'est un lieu impur', correct: false, feedback: 'Au contraire, c\'est justement parce que c\'est un lieu impur qu\'on demande la protection d\'Allah !' },
          { label: '"Alhamdulillah"', correct: false, feedback: 'On dit Alhamdulillah en sortant des toilettes (pour remercier de la bonne santé), pas en y entrant.' }
        ]
      },
      {
        question: 'Combien d\'étapes comporte le Woudou (les ablutions) ?',
        explanation: 'Le Woudou est la purification rituelle obligatoire avant la prière. Il suit un ordre précis enseigné par le Prophète (ﷺ).',
        choices: [
          { label: '6 étapes principales (mains, bouche/nez, visage, bras, tête, pieds)', correct: true, feedback: 'Exact ! On commence par l\'intention (niyyah), puis on lave les mains, on rince bouche et nez, le visage, les bras, on essuie la tête et les oreilles, puis les pieds.' },
          { label: '3 étapes : mains, visage, pieds', correct: false, feedback: 'C\'est incomplet ! Le Woudou comporte plus d\'étapes que cela.' },
          { label: '1 seule étape : se doucher entièrement', correct: false, feedback: 'La douche complète (Ghousl) est un autre type de purification. Le Woudou lave des parties spécifiques du corps.' },
          { label: '10 étapes avec le dos et les genoux', correct: false, feedback: 'Le dos et les genoux ne font pas partie du Woudou. Les parties lavées sont précises et limitées.' }
        ]
      },
      {
        question: 'Avec quel pied entre-t-on dans la mosquée selon la Sunnah ?',
        explanation: 'Le Prophète (ﷺ) a enseigné un comportement spécifique pour entrer et sortir des lieux.',
        choices: [
          { label: 'Le pied droit', correct: true, feedback: 'Correct ! On entre dans la mosquée du pied droit et on en sort du pied gauche. C\'est l\'inverse pour les toilettes.' },
          { label: 'Le pied gauche', correct: false, feedback: 'Le pied gauche est utilisé pour entrer aux toilettes. Pour la mosquée, c\'est le pied droit.' },
          { label: 'Les deux pieds en même temps', correct: false, feedback: 'Il n\'y a pas cette exigence ! La Sunnah distingue clairement le pied droit pour les lieux nobles.' },
          { label: 'Ça n\'a aucune importance', correct: false, feedback: 'En Islam, même les petits détails du quotidien ont une sagesse. Le Prophète (ﷺ) privilégiait la droite pour tout ce qui est noble.' }
        ]
      },
      {
        question: 'Quelle est la Sunnah recommandée avant de dormir ?',
        explanation: 'Le Prophète (ﷺ) avait des habitudes précises avant le coucher, rapportées dans les hadiths authentiques.',
        choices: [
          { label: 'Réciter Ayat Al-Kursi et les 3 dernières sourates, dormir sur le côté droit', correct: true, feedback: 'Exact ! Le Prophète récitait ces sourates dans ses mains, soufflait dedans et passait ses mains sur son corps, puis dormait sur le côté droit.' },
          { label: 'Faire 20 pompes', correct: false, feedback: 'Le sport c\'est bien, mais la Sunnah avant le sommeil est spirituelle : invocations et position sur le côté droit !' },
          { label: 'Manger un repas copieux', correct: false, feedback: 'Au contraire, le Prophète (ﷺ) recommandait de ne pas trop manger : "un tiers pour la nourriture, un tiers pour la boisson, un tiers pour l\'air".' },
          { label: 'Rien de particulier', correct: false, feedback: 'Le Prophète avait des invocations et des gestes précis avant de dormir, rapportés dans les hadiths.' }
        ]
      },
      {
        question: 'Que dit-on en sortant de chez soi selon la Sunnah ?',
        explanation: 'Le Prophète (ﷺ) avait une invocation pour se protéger en quittant son domicile.',
        choices: [
          { label: '"Bismillah, tawakkaltu \'ala Allah" (Au nom d\'Allah, je place ma confiance en Allah)', correct: true, feedback: 'Exact ! Et la suite : "wa la hawla wa la quwwata illa billah" — on remet sa journée entre les mains d\'Allah.' },
          { label: '"Assalam alaykoum" à ses voisins', correct: false, feedback: 'Saluer ses voisins c\'est bien, mais l\'invocation prophétique en sortant de chez soi est une formule spécifique.' },
          { label: '"Allahou Akbar" trois fois', correct: false, feedback: 'On dit Allahou Akbar dans d\'autres contextes (prière, appel à la prière), mais pas spécifiquement en sortant de chez soi.' },
          { label: 'On ne dit rien tant qu\'on n\'est pas arrivé à destination', correct: false, feedback: 'Non ! L\'invocation se fait au moment de quitter la maison pour invoquer la protection divine sur le trajet.' }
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
      },
      {
        question: 'Quel Prophète a reçu les Psaumes (Zabour) ?',
        explanation: 'Quatre livres sacrés sont mentionnés dans le Coran : les Feuillets d\'Ibrahim, la Torah de Moussa, le Zabour de Daoud, l\'Injil de Issa, et le Coran de Muhammad.',
        choices: [
          { label: 'Le Prophète Daoud (David)', correct: true, feedback: 'Correct ! Allah lui a accordé le Zabour (Psaumes) et une voix magnifique pour louer Dieu.' },
          { label: 'Le Prophète Moussa (Moïse)', correct: false, feedback: 'Moussa a reçu la Torah (Tawrat), pas les Psaumes.' },
          { label: 'Le Prophète Issa (Jésus)', correct: false, feedback: 'Issa a reçu l\'Injil (Évangile), pas les Psaumes.' },
          { label: 'Le Prophète Ibrahim (Abraham)', correct: false, feedback: 'Ibrahim a reçu les Feuillets (Suhuf), pas les Psaumes.' }
        ]
      },
      {
        question: 'Quel miracle le Prophète Moussa (Moïse) a-t-il accompli face à Pharaon ?',
        explanation: 'Moussa a reçu de nombreux miracles pour convaincre Pharaon, le plus célèbre étant lié à son bâton.',
        choices: [
          { label: 'Son bâton se transformait en serpent', correct: true, feedback: 'Exact ! Et il a aussi fendu la mer Rouge pour sauver son peuple.' },
          { label: 'Il pouvait voler', correct: false, feedback: 'Aucun prophète n\'a eu le miracle du vol dans le Coran.' },
          { label: 'Il transformait le plomb en or', correct: false, feedback: 'C\'est l\'alchimie, pas un miracle prophétique !' },
          { label: 'Il parlait aux djinns', correct: false, feedback: 'C\'est le Prophète Souleyman qui avait le pouvoir sur les djinns, pas Moussa.' }
        ]
      },
      {
        question: 'Quel Prophète a été jeté dans un puits par ses propres frères ?',
        explanation: 'Cette histoire est racontée en détail dans la sourate 12 du Coran, considérée comme "la plus belle des histoires" (Ahsan al-Qasas).',
        choices: [
          { label: 'Le Prophète Youssouf (Joseph)', correct: true, feedback: 'Exact ! Ses frères étaient jaloux car leur père Ya\'qoub (Jacob) l\'aimait beaucoup. Il devint ensuite un haut dirigeant en Égypte.' },
          { label: 'Le Prophète Ismail (Ismaël)', correct: false, feedback: 'Ismail a été éprouvé par le sacrifice demandé à son père Ibrahim, mais il n\'a pas été jeté dans un puits.' },
          { label: 'Le Prophète Moussa (Moïse)', correct: false, feedback: 'Moussa a été déposé dans un coffre sur le Nil étant bébé, pas dans un puits.' },
          { label: 'Le Prophète Yunus (Jonas)', correct: false, feedback: 'Yunus a été avalé par un poisson, pas jeté dans un puits.' }
        ]
      },
      {
        question: 'Quel Prophète a construit l\'Arche pour sauver les croyants du Déluge ?',
        explanation: 'Le Déluge est un événement majeur mentionné dans le Coran. Un prophète a reçu l\'ordre de construire un immense bateau.',
        choices: [
          { label: 'Le Prophète Nouh (Noé)', correct: true, feedback: 'Correct ! Nouh a prêché pendant 950 ans mais peu de gens l\'ont cru. Allah lui ordonna de construire l\'Arche pour sauver les croyants et les animaux.' },
          { label: 'Le Prophète Ibrahim (Abraham)', correct: false, feedback: 'Ibrahim a construit la Kaaba, pas l\'Arche.' },
          { label: 'Le Prophète Adam', correct: false, feedback: 'Adam est le premier homme et premier prophète, mais le Déluge est venu bien après lui.' },
          { label: 'Le Prophète Houd', correct: false, feedback: 'Houd a été envoyé au peuple de \'Ad, mais c\'est Nouh qui a construit l\'Arche.' }
        ]
      },
      {
        question: 'Quel miracle unique est attribué au Prophète Issa (Jésus) dans le Coran ?',
        explanation: 'Le Coran reconnaît Issa comme un grand prophète avec des miracles exceptionnels, par la permission d\'Allah.',
        choices: [
          { label: 'Il guérissait les malades et ressuscitait les morts par la permission d\'Allah', correct: true, feedback: 'Exact ! Le Coran mentionne aussi qu\'il parlait au berceau et façonnait des oiseaux en argile qui prenaient vie.' },
          { label: 'Il pouvait contrôler la météo', correct: false, feedback: 'Ce miracle n\'est attribué à aucun prophète dans le Coran.' },
          { label: 'Il pouvait lire dans les pensées', correct: false, feedback: 'Seul Allah connaît l\'invisible (Al-Ghayb). Issa avait d\'autres miracles bien précis.' },
          { label: 'Il n\'avait aucun miracle selon le Coran', correct: false, feedback: 'Faux ! Le Coran lui attribue de nombreux miracles : guérir les aveugles, les lépreux, ressusciter les morts, etc.' }
        ]
      },
      {
        question: 'Qui est le premier homme et le premier prophète selon l\'Islam ?',
        explanation: 'L\'Islam enseigne que le premier être humain était aussi un prophète guidé par Allah.',
        choices: [
          { label: 'Adam (عليه السلام)', correct: true, feedback: 'Exact ! Allah a créé Adam de terre, lui a enseigné les noms de toutes choses, et les anges se sont prosternés devant lui.' },
          { label: 'Ibrahim (Abraham)', correct: false, feedback: 'Ibrahim est un prophète majeur mais il est venu bien après Adam.' },
          { label: 'Nouh (Noé)', correct: false, feedback: 'Nouh est le premier des prophètes "de grande résolution" (Oulou-l-\'Azm), mais Adam le précède.' },
          { label: 'Muhammad (ﷺ)', correct: false, feedback: 'Muhammad est le dernier des prophètes (le Sceau), pas le premier.' }
        ]
      },
      {
        question: 'Quel prophète Allah a-t-il pris comme "ami intime" (Khalil) ?',
        explanation: 'Un seul prophète dans le Coran porte le titre honorifique de "Khalilullah" — l\'ami intime d\'Allah.',
        choices: [
          { label: 'Ibrahim (Abraham)', correct: true, feedback: 'Correct ! Ibrahim est appelé "Khalilullah" (l\'ami d\'Allah) pour sa foi absolue, lui qui était prêt à sacrifier son fils par obéissance.' },
          { label: 'Moussa (Moïse)', correct: false, feedback: 'Moussa est "Kalimullah" (celui à qui Allah a parlé directement), mais le titre de Khalil est pour Ibrahim.' },
          { label: 'Daoud (David)', correct: false, feedback: 'Daoud a reçu les Psaumes et un beau chant, mais le titre de Khalil est réservé à Ibrahim.' },
          { label: 'Issa (Jésus)', correct: false, feedback: 'Issa est "Rouhullah" (l\'esprit d\'Allah) dans la tradition, mais Khalilullah est Ibrahim.' }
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
      },
      {
        question: 'Combien de sourates contient le Coran ?',
        explanation: 'Le Coran est divisé en sourates (chapitres) de longueurs très variables.',
        choices: [
          { label: '114 sourates', correct: true, feedback: 'Exact ! De la plus longue (Al-Baqara, 286 versets) à la plus courte (Al-Kawthar, 3 versets).' },
          { label: '99 sourates', correct: false, feedback: '99 c\'est le nombre des noms d\'Allah (Asma\' Al-Husna), pas le nombre de sourates.' },
          { label: '30 sourates', correct: false, feedback: '30 c\'est le nombre de Juz\' (parties) dans lesquelles le Coran est divisé pour faciliter la lecture, pas le nombre de sourates.' },
          { label: '200 sourates', correct: false, feedback: 'Non, le Coran contient exactement 114 sourates, ni plus ni moins.' }
        ]
      },
      {
        question: 'Quelle est la sourate la plus longue du Coran ?',
        explanation: 'Cette sourate contient de nombreuses règles juridiques, des récits et des enseignements fondamentaux.',
        choices: [
          { label: 'Al-Baqara (La Vache) — 286 versets', correct: true, feedback: 'Correct ! Elle contient Ayat Al-Kursi (le Verset du Trône), un des versets les plus mémorisés.' },
          { label: 'Al-Fatiha (L\'Ouverture)', correct: false, feedback: 'Al-Fatiha ne fait que 7 versets ! C\'est la première sourate mais aussi l\'une des plus courtes.' },
          { label: 'Yasin', correct: false, feedback: 'Yasin est appelée "le cœur du Coran" mais elle ne fait que 83 versets.' },
          { label: 'An-Nisa (Les Femmes)', correct: false, feedback: 'An-Nisa est longue (176 versets) mais Al-Baqara la dépasse avec 286 versets.' }
        ]
      },
      {
        question: 'Quel ange a transmis le Coran au Prophète Muhammad (ﷺ) ?',
        explanation: 'Un ange précis a été chargé par Allah de transmettre la Révélation aux prophètes.',
        choices: [
          { label: 'L\'ange Jibril (Gabriel)', correct: true, feedback: 'Exact ! Jibril est l\'ange de la Révélation. Il est aussi appelé "Rouh Al-Qudus" (l\'Esprit Saint) dans le Coran.' },
          { label: 'L\'ange Mikail (Michel)', correct: false, feedback: 'Mikail est l\'ange chargé de la subsistance et de la pluie, pas de la Révélation.' },
          { label: 'L\'ange Israfil', correct: false, feedback: 'Israfil est l\'ange qui soufflera dans la Trompe le Jour du Jugement.' },
          { label: 'L\'ange Azrail', correct: false, feedback: 'Azrail (Malak Al-Mawt) est l\'ange de la mort, pas de la Révélation.' }
        ]
      },
      {
        question: 'Quelle sourate est récitée dans chaque unité de prière (rak\'a) ?',
        explanation: 'Une sourate est tellement essentielle que la prière n\'est pas valide sans elle.',
        choices: [
          { label: 'Al-Fatiha (L\'Ouverture)', correct: true, feedback: 'Exact ! Le Prophète (ﷺ) a dit : "Pas de prière pour celui qui ne récite pas la Fatiha du Livre." Elle est aussi appelée "Oumm Al-Kitab" (la Mère du Livre).' },
          { label: 'Al-Ikhlas (Le Monothéisme Pur)', correct: false, feedback: 'Al-Ikhlas équivaut à un tiers du Coran en récompense, mais c\'est Al-Fatiha qui est obligatoire à chaque rak\'a.' },
          { label: 'Al-Baqara', correct: false, feedback: 'Al-Baqara fait 286 versets ! Impossible de la réciter à chaque rak\'a. C\'est Al-Fatiha (7 versets) qui est requise.' },
          { label: 'Ayat Al-Kursi', correct: false, feedback: 'Ayat Al-Kursi est un verset magnifique recommandé après la prière, mais ce n\'est pas une sourate obligatoire dans la prière.' }
        ]
      },
      {
        question: 'Quelle est la nuit la plus bénie mentionnée dans le Coran ?',
        explanation: 'Le Coran mentionne une nuit exceptionnelle qui vaut mieux que 1000 mois.',
        choices: [
          { label: 'Laylat Al-Qadr (la Nuit du Destin)', correct: true, feedback: 'Correct ! "La Nuit du Destin est meilleure que mille mois" (Coran 97:3). Elle se trouve dans les 10 dernières nuits de Ramadan.' },
          { label: 'La nuit du 1er Muharram (Nouvel An islamique)', correct: false, feedback: 'Le 1er Muharram marque le début de l\'année, mais ce n\'est pas la nuit mentionnée dans le Coran comme la plus bénie.' },
          { label: 'La nuit du vendredi', correct: false, feedback: 'Le vendredi est un jour béni, mais la nuit la plus méritoire est Laylat Al-Qadr pendant Ramadan.' },
          { label: 'La nuit du 15 Sha\'ban', correct: false, feedback: 'Certains savants mentionnent des mérites pour cette nuit, mais Laylat Al-Qadr est explicitement citée dans le Coran (sourate 97).' }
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
      },
      {
        question: 'Que signifie le mot "Islam" ?',
        explanation: 'Le mot Islam vient de la racine arabe "س-ل-م" (s-l-m) qui véhicule l\'idée de paix et de soumission.',
        choices: [
          { label: 'Soumission (volontaire à Dieu) et paix', correct: true, feedback: 'Exact ! "Islam" signifie se soumettre volontairement à la volonté de Dieu, ce qui mène à la paix intérieure.' },
          { label: 'Loi stricte', correct: false, feedback: 'L\'Islam a des lois (Charia) mais le mot lui-même ne signifie pas "loi stricte".' },
          { label: 'Communauté arabe', correct: false, feedback: 'L\'Islam est universel et n\'est pas réservé aux Arabes. Le mot désigne la soumission à Dieu, pas une ethnie.' },
          { label: 'Religion du désert', correct: false, feedback: 'L\'Islam est né en Arabie mais le mot "Islam" n\'a aucun rapport avec le désert.' }
        ]
      },
      {
        question: 'Le "Tawhid" est le concept le plus fondamental de l\'Islam. Que signifie-t-il ?',
        explanation: 'Le Tawhid est le monothéisme pur, la croyance en l\'Unicité absolue d\'Allah, sans aucun associé.',
        choices: [
          { label: 'L\'Unicité d\'Allah (monothéisme pur)', correct: true, feedback: 'Correct ! C\'est LE message central de tous les prophètes depuis Adam jusqu\'à Muhammad.' },
          { label: 'La prière', correct: false, feedback: 'La prière (Salat) est un pilier de l\'Islam mais le Tawhid est le concept d\'Unicité de Dieu.' },
          { label: 'L\'unité de la communauté musulmane', correct: false, feedback: 'L\'unité de la Oumma est importante mais le Tawhid concerne l\'Unicité de Dieu, pas de la communauté.' },
          { label: 'Le pardon des péchés', correct: false, feedback: 'Le pardon est un attribut d\'Allah (Al-Ghafour) mais le Tawhid est le concept de Son Unicité absolue.' }
        ]
      },
      {
        question: 'Qu\'est-ce que la "Sunnah" ?',
        explanation: 'La Sunnah est la deuxième source de législation en Islam après le Coran.',
        choices: [
          { label: 'L\'ensemble des paroles, actes et approbations du Prophète (ﷺ)', correct: true, feedback: 'Exact ! La Sunnah complète et explique le Coran. Elle est transmise par les hadiths.' },
          { label: 'Un autre nom pour le Coran', correct: false, feedback: 'Le Coran est la Parole d\'Allah. La Sunnah est distincte : ce sont les enseignements du Prophète (ﷺ).' },
          { label: 'Les 5 prières quotidiennes', correct: false, feedback: 'Les 5 prières font partie de la Sunnah dans le sens où le Prophète les a enseignées, mais la Sunnah englobe bien plus.' },
          { label: 'Un livre de lois écrit par les savants', correct: false, feedback: 'La Sunnah vient directement du Prophète (ﷺ), pas des savants. Les savants l\'ont compilée et authentifiée.' }
        ]
      },
      {
        question: 'Qu\'est-ce qu\'un "Hadith" ?',
        explanation: 'Les hadiths sont les récits qui rapportent les paroles et actes du Prophète (ﷺ), transmis par chaîne de narrateurs.',
        choices: [
          { label: 'Un récit rapportant une parole ou un acte du Prophète (ﷺ)', correct: true, feedback: 'Correct ! Chaque hadith a une chaîne de transmission (isnad) et un texte (matn). Les plus fiables sont "Sahih" (authentiques).' },
          { label: 'Un verset du Coran', correct: false, feedback: 'Les versets du Coran sont la Parole d\'Allah. Le hadith rapporte les paroles du Prophète (ﷺ), c\'est différent.' },
          { label: 'Une prière spéciale', correct: false, feedback: 'Le hadith n\'est pas une prière mais un récit. Certains hadiths contiennent des invocations, mais le hadith en soi est un témoignage.' },
          { label: 'Un commentaire du Coran écrit par les compagnons', correct: false, feedback: 'Les commentaires du Coran s\'appellent "Tafsir". Le hadith rapporte spécifiquement les paroles et actes du Prophète.' }
        ]
      },
      {
        question: 'Les 6 piliers de la foi (Iman) incluent la croyance en... ?',
        explanation: 'En Islam, il y a 5 piliers de la pratique (Islam) ET 6 piliers de la foi (Iman). Les deux sont différents.',
        choices: [
          { label: 'Allah, les anges, les livres, les prophètes, le Jour Dernier, le destin', correct: true, feedback: 'Exact ! Ce hadith célèbre (hadith de Jibril) distingue Islam (pratique), Iman (foi) et Ihsan (excellence).' },
          { label: 'La prière, le jeûne, la Zakat, le Hajj, la Chahada', correct: false, feedback: 'Ce sont les 5 piliers de l\'Islam (la pratique), pas les 6 piliers de la foi (Iman).' },
          { label: 'La bonté, la justice, la patience, le courage, la sagesse, la générosité', correct: false, feedback: 'Ce sont de belles qualités morales, mais les piliers de la foi (Iman) sont des croyances théologiques précises.' },
          { label: 'Les 6 jours de la création', correct: false, feedback: 'Le Coran mentionne que le monde a été créé en 6 jours, mais ce n\'est pas ce que désignent les piliers de la foi.' }
        ]
      },
      {
        question: 'Que signifient "Halal" et "Haram" ?',
        explanation: 'Ces deux termes arabes sont devenus universellement connus, notamment via l\'alimentation.',
        choices: [
          { label: 'Halal = permis/licite, Haram = interdit/illicite', correct: true, feedback: 'Exact ! Ces termes s\'appliquent à tout : la nourriture, les transactions, les comportements, etc.' },
          { label: 'Halal = viande, Haram = porc', correct: false, feedback: 'C\'est réducteur ! Halal/Haram couvrent TOUS les aspects de la vie, pas seulement la nourriture.' },
          { label: 'Halal = obligatoire, Haram = facultatif', correct: false, feedback: 'Non ! "Obligatoire" se dit "Wajib" en arabe. Halal signifie permis (pas obligatoirement requis).' },
          { label: 'Ce sont des noms de prières', correct: false, feedback: 'Halal et Haram ne sont pas des prières mais des qualifications juridiques (licite vs illicite).' }
        ]
      }
    ]
  },
  {
    id: 'islamic-values',
    title: 'Valeurs et Comportement',
    description: 'L\'éthique et le bon caractère dans l\'Islam.',
    lesson: [
      'Le Prophète Muhammad (ﷺ) a dit : "J\'ai été envoyé pour parfaire les nobles caractères." L\'Islam accorde une importance capitale au comportement (Akhlaq).',
      'La véracité (Sidq) est l\'une des qualités les plus valorisées. Le Prophète était surnommé "Al-Amin" (le digne de confiance) avant même la Révélation.',
      'Le respect des parents est une obligation juste après l\'adoration d\'Allah. Le Coran dit : "Ton Seigneur a décrété que vous n\'adoriez que Lui et que vous soyez bienfaisants envers vos parents."',
      'La générosité, la patience (Sabr), la gratitude (Shukr) et la douceur sont des vertus constamment encouragées dans le Coran et la Sunnah.'
    ],
    questions: [
      {
        question: 'Quel surnom portait le Prophète Muhammad (ﷺ) avant même de recevoir la Révélation ?',
        explanation: 'Dès sa jeunesse, Muhammad était connu pour son honnêteté exceptionnelle parmi les Mecquois.',
        choices: [
          { label: 'Al-Amin (le digne de confiance)', correct: true, feedback: 'Exact ! Même ses ennemis lui confiaient leurs biens en dépôt car ils savaient qu\'il était honnête.' },
          { label: 'Al-Fatih (le conquérant)', correct: false, feedback: 'Ce surnom est associé au sultan ottoman Mehmet II qui a conquis Constantinople.' },
          { label: 'Al-Hakim (le sage)', correct: false, feedback: 'Al-Hakim est un attribut d\'Allah. Le Prophète était surnommé Al-Amin et As-Sadiq (le véridique).' },
          { label: 'Al-Malik (le roi)', correct: false, feedback: 'Le Prophète (ﷺ) vivait dans une grande simplicité et n\'a jamais été roi.' }
        ]
      },
      {
        question: 'Selon le Coran, quel devoir vient juste après l\'adoration d\'Allah ?',
        explanation: 'Le verset (Al-Isra 17:23) place le bon comportement envers les parents immédiatement après l\'ordre d\'adorer Allah Seul.',
        choices: [
          { label: 'Le bon comportement envers les parents', correct: true, feedback: 'Correct ! "Et ton Seigneur a décrété que vous n\'adoriez que Lui et que vous soyez bienfaisants envers vos parents."' },
          { label: 'Le Jihad', correct: false, feedback: 'Le Prophète a dit qu\'une personne ayant ses parents en vie devrait d\'abord s\'occuper d\'eux.' },
          { label: 'Le commerce honnête', correct: false, feedback: 'L\'honnêteté commerciale est très importante, mais le respect des parents passe avant dans la hiérarchie.' },
          { label: 'La prière du vendredi', correct: false, feedback: 'La prière est fondamentale mais le verset en question cite spécifiquement les parents après l\'Unicité.' }
        ]
      },
      {
        question: 'Que signifie "Sabr" ?',
        explanation: 'Le Sabr est une vertu centrale mentionnée plus de 90 fois dans le Coran.',
        choices: [
          { label: 'La patience et l\'endurance', correct: true, feedback: 'Exact ! "En vérité, Allah est avec les patients" (Coran 2:153).' },
          { label: 'La charité', correct: false, feedback: 'La charité c\'est "Sadaqa". Le Sabr est la capacité de supporter les épreuves avec foi.' },
          { label: 'Le jeûne', correct: false, feedback: 'Le jeûne c\'est "Siyam". Le Sabr peut s\'exercer pendant le jeûne, mais les deux mots sont différents.' },
          { label: 'La sagesse', correct: false, feedback: 'La sagesse c\'est "Hikma". Le Sabr est spécifiquement la patience face aux épreuves.' }
        ]
      },
      {
        question: 'Le Prophète (ﷺ) a dit : "Le meilleur d\'entre vous est..."',
        explanation: 'Ce hadith célèbre rapporté par Al-Bukhari montre l\'importance du caractère dans l\'Islam.',
        choices: [
          { label: '"...celui qui a le meilleur caractère"', correct: true, feedback: 'Exact ! Le bon comportement (Akhlaq) est le critère de supériorité en Islam.' },
          { label: '"...celui qui prie le plus"', correct: false, feedback: 'La prière est essentielle mais ce hadith met l\'accent sur le caractère (Akhlaq).' },
          { label: '"...celui qui est le plus riche"', correct: false, feedback: 'L\'Islam ne mesure pas la valeur d\'une personne par sa richesse mais par sa piété et son caractère.' },
          { label: '"...celui qui parle le mieux l\'arabe"', correct: false, feedback: 'La langue n\'est pas un critère de supériorité. "Le plus noble d\'entre vous est le plus pieux."' }
        ]
      },
      {
        question: 'Le Prophète (ﷺ) a dit : "Aucun de vous ne sera véritablement croyant tant qu\'il n\'aimera pas pour son frère..."',
        explanation: 'Ce hadith fondamental (rapporté par Bukhari et Muslim) résume la fraternité en Islam.',
        choices: [
          { label: '"...ce qu\'il aime pour lui-même"', correct: true, feedback: 'Exact ! L\'Islam place l\'amour du prochain et l\'empathie au cœur de la foi.' },
          { label: '"...la richesse et le pouvoir"', correct: false, feedback: 'L\'Islam n\'encourage pas l\'amour du pouvoir mais l\'amour désintéressé pour autrui.' },
          { label: '"...la victoire sur les ennemis"', correct: false, feedback: 'Ce hadith parle de bienveillance fraternelle, pas de victoire.' },
          { label: '"...un bon repas"', correct: false, feedback: 'Un bon repas c\'est sympathique, mais le hadith parle d\'aimer pour son frère TOUT ce qu\'on aime pour soi.' }
        ]
      },
      {
        question: 'Quel est le péché le plus grave en Islam ?',
        explanation: 'Le Coran est très clair sur le péché qui ne sera jamais pardonné si on meurt dessus sans repentir.',
        choices: [
          { label: 'Le Shirk (associer des divinités à Allah)', correct: true, feedback: 'Correct ! "Allah ne pardonne pas qu\'on Lui donne des associés, mais Il pardonne ce qui est en-deçà de cela à qui Il veut" (Coran 4:48).' },
          { label: 'Le mensonge', correct: false, feedback: 'Le mensonge est un péché grave mais il peut être pardonné par le repentir. Le Shirk est au-dessus de tout.' },
          { label: 'Manquer une prière', correct: false, feedback: 'Manquer la prière est très grave mais pardonnable. Le Shirk est le seul péché impardonnable sans repentir.' },
          { label: 'Manger du porc', correct: false, feedback: 'C\'est un interdit alimentaire mais c\'est un péché mineur comparé au Shirk (associer des divinités à Allah).' }
        ]
      },
      {
        question: 'Le sourire est considéré comme quoi en Islam ?',
        explanation: 'Le Prophète (ﷺ) souriait fréquemment et a enseigné la valeur spirituelle du sourire.',
        choices: [
          { label: 'Une aumône (Sadaqa)', correct: true, feedback: 'Exact ! "Ton sourire à ton frère est une aumône" (hadith rapporté par Tirmidhi). Même un geste simple a une grande valeur.' },
          { label: 'Un signe de faiblesse', correct: false, feedback: 'Au contraire ! Le Prophète (ﷺ) souriait souvent et c\'est une Sunnah. La bonne humeur est encouragée.' },
          { label: 'Quelque chose d\'interdit pendant la prière uniquement', correct: false, feedback: 'Rire aux éclats pendant la prière annule la prière, mais sourire en général est une Sadaqa !' },
          { label: 'Sans importance particulière', correct: false, feedback: 'En Islam, même les plus petits gestes de bonté comptent. Le sourire est explicitement qualifié de Sadaqa.' }
        ]
      },
      {
        question: 'Que dit l\'Islam sur le respect des voisins ?',
        explanation: 'Le Prophète (ﷺ) a insisté énormément sur les droits des voisins.',
        choices: [
          { label: 'Le Prophète a dit que Jibril lui a tellement recommandé le voisin qu\'il a cru qu\'il allait en hériter', correct: true, feedback: 'Exact ! Ce hadith (Bukhari/Muslim) montre l\'importance immense du droit du voisin, qu\'il soit musulman ou non.' },
          { label: 'On ne doit respecter que les voisins musulmans', correct: false, feedback: 'Faux ! Le hadith parle du voisin en général, sans distinction de religion. Le bon comportement est universel.' },
          { label: 'Les voisins n\'ont aucun droit particulier', correct: false, feedback: 'Au contraire ! Le Prophète (ﷺ) : "Celui qui croit en Allah et au Jour Dernier, qu\'il soit bon envers son voisin."' },
          { label: 'Il faut les inviter tous les vendredis', correct: false, feedback: 'C\'est une belle initiative mais le hadith parle d\'un devoir de respect et de bienveillance plus global.' }
        ]
      }
    ]
  },
  {
    id: 'science-islam',
    title: 'Sciences et Civilisation',
    description: 'La contribution de la civilisation islamique aux sciences.',
    lesson: [
      'L\'âge d\'or islamique (VIIIe-XIVe siècle) a vu d\'immenses avancées en mathématiques, astronomie, médecine, chimie et philosophie.',
      'Le mot "algèbre" vient de l\'arabe "Al-Jabr", titre du livre du mathématicien Al-Khwarizmi. Le mot "algorithme" vient aussi de son nom !',
      'Ibn Sina (Avicenne) a écrit "Le Canon de la médecine", référence médicale en Europe pendant 600 ans.',
      'Le Coran lui-même encourage la recherche du savoir : "Lis, au nom de ton Seigneur qui a créé" fut la toute première révélation.'
    ],
    questions: [
      {
        question: 'D\'où vient le mot "algèbre" ?',
        explanation: 'Al-Khwarizmi (780-850) a écrit "Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabala" qui fonda cette branche des mathématiques.',
        choices: [
          { label: 'De l\'arabe "Al-Jabr", du livre d\'Al-Khwarizmi', correct: true, feedback: 'Exact ! Et le mot "algorithme" dérive aussi du nom de ce même savant musulman.' },
          { label: 'Du grec ancien "algebros"', correct: false, feedback: 'Ce mot n\'existe pas en grec. L\'algèbre est une invention arabo-musulmane.' },
          { label: 'Du latin "algebra" inventé par les Romains', correct: false, feedback: 'Les Romains avaient un système numérique limité. L\'algèbre vient bien du monde musulman.' },
          { label: 'Du chinois ancien', correct: false, feedback: 'Les Chinois ont fait des avancées en mathématiques, mais le mot "algèbre" est arabe.' }
        ]
      },
      {
        question: 'Qui est Ibn Sina (Avicenne) ?',
        explanation: 'Ibn Sina (980-1037) est l\'un des plus grands médecins et philosophes de l\'histoire.',
        choices: [
          { label: 'Un médecin musulman dont le livre fut une référence en Europe pendant 600 ans', correct: true, feedback: 'Correct ! Son "Canon de la médecine" était étudié dans les universités européennes jusqu\'au XVIIe siècle.' },
          { label: 'Un conquérant arabe', correct: false, feedback: 'Ibn Sina était un homme de science, pas un militaire.' },
          { label: 'Le fondateur de l\'Islam', correct: false, feedback: 'Le fondateur de l\'Islam est le Prophète Muhammad (ﷺ). Ibn Sina est un savant qui a vécu 350 ans plus tard.' },
          { label: 'Un poète espagnol', correct: false, feedback: 'Ibn Sina était persan, pas espagnol. C\'est Ibn Rushd (Averroès) qui vivait en Andalousie.' }
        ]
      },
      {
        question: 'Quelle est la première parole révélée du Coran ?',
        explanation: 'Le premier mot révélé au Prophète (ﷺ) dans la grotte de Hira est un commandement lié au savoir.',
        choices: [
          { label: '"Iqra" (Lis !)', correct: true, feedback: 'Exact ! Le tout premier mot révélé est un ordre de lire/apprendre, montrant l\'importance du savoir en Islam.' },
          { label: '"Qul" (Dis !)', correct: false, feedback: '"Qul" commence plusieurs sourates mais "Iqra" est le tout premier mot de la Révélation.' },
          { label: '"Salli" (Prie !)', correct: false, feedback: 'La prière a été prescrite plus tard. La première injonction était de lire/apprendre.' },
          { label: '"Jihad" (Combats !)', correct: false, feedback: 'Absolument pas ! La première parole révélée encourage la lecture et le savoir, pas le combat.' }
        ]
      },
      {
        question: 'Le système de numération que nous utilisons aujourd\'hui (1, 2, 3...) est appelé :',
        explanation: 'Les chiffres que le monde entier utilise sont appelés "chiffres arabes" car ils ont été transmis à l\'Europe par les savants arabes.',
        choices: [
          { label: 'Chiffres arabes (transmis par les savants musulmans)', correct: true, feedback: 'Correct ! Les savants arabes ont transmis et perfectionné ce système (originaire d\'Inde) puis l\'ont diffusé en Europe.' },
          { label: 'Chiffres romains améliorés', correct: false, feedback: 'Les chiffres romains (I, V, X, L, C) sont un système complètement différent et moins pratique pour le calcul.' },
          { label: 'Chiffres grecs', correct: false, feedback: 'Les Grecs utilisaient des lettres pour les nombres. Notre système vient du monde arabo-musulman.' },
          { label: 'Chiffres européens inventés au Moyen-Âge', correct: false, feedback: 'L\'Europe a emprunté ce système aux Arabes via l\'Andalousie et les Croisades.' }
        ]
      },
      {
        question: 'Qui est considéré comme le père de l\'optique moderne ?',
        explanation: 'Un savant musulman a révolutionné la compréhension de la lumière et de la vision au XIe siècle.',
        choices: [
          { label: 'Ibn Al-Haytham (Alhazen)', correct: true, feedback: 'Exact ! Son "Livre de l\'Optique" (Kitab Al-Manazir) a prouvé que la lumière entre dans l\'œil (et non l\'inverse), et il a inventé la chambre noire (camera obscura).' },
          { label: 'Galilée', correct: false, feedback: 'Galilée a amélioré le télescope 600 ans plus tard, mais les fondements de l\'optique viennent d\'Ibn Al-Haytham.' },
          { label: 'Isaac Newton', correct: false, feedback: 'Newton a étudié la décomposition de la lumière au XVIIe siècle, mais Ibn Al-Haytham l\'a précédé de 600 ans.' },
          { label: 'Aristote', correct: false, feedback: 'Aristote croyait que l\'œil émettait des rayons pour voir. Ibn Al-Haytham a prouvé le contraire !' }
        ]
      },
      {
        question: 'Quel savant musulman est considéré comme un pionnier de la chirurgie ?',
        explanation: 'Un médecin d\'Al-Andalus (Espagne musulmane) a écrit une encyclopédie médicale de référence au Xe siècle.',
        choices: [
          { label: 'Al-Zahrawi (Abulcasis)', correct: true, feedback: 'Correct ! Son encyclopédie "Al-Tasrif" décrit plus de 200 instruments chirurgicaux qu\'il a inventés. Il est le père de la chirurgie moderne.' },
          { label: 'Ibn Rushd (Averroès)', correct: false, feedback: 'Ibn Rushd était philosophe et médecin, mais Al-Zahrawi est le pionnier de la chirurgie.' },
          { label: 'Al-Razi (Rhazès)', correct: false, feedback: 'Al-Razi était un grand médecin (il a distingué variole et rougeole) mais la chirurgie est la spécialité d\'Al-Zahrawi.' },
          { label: 'Hippocrate', correct: false, feedback: 'Hippocrate est le père de la médecine grecque, mais la chirurgie moderne doit beaucoup à Al-Zahrawi.' }
        ]
      },
      {
        question: 'Quel était le rôle des "Bayt Al-Hikma" (Maisons de la Sagesse) ?',
        explanation: 'Ces institutions fondées à Bagdad et ailleurs pendant l\'âge d\'or islamique ont joué un rôle majeur dans la transmission du savoir.',
        choices: [
          { label: 'Des centres de traduction, recherche et bibliothèques', correct: true, feedback: 'Exact ! On y traduisait les œuvres grecques, persanes et indiennes en arabe, et on y menait des recherches en sciences et philosophie.' },
          { label: 'Des mosquées pour la prière', correct: false, feedback: 'Les mosquées avaient parfois un rôle éducatif, mais les Bayt Al-Hikma étaient des institutions académiques dédiées au savoir.' },
          { label: 'Des palais pour les califes', correct: false, feedback: 'Les califes finançaient ces institutions mais elles étaient des centres de savoir, pas des palais résidentiels.' },
          { label: 'Des marchés de livres', correct: false, feedback: 'Des marchés de livres existaient (les Souq al-Warraqin), mais les Maisons de la Sagesse étaient des centres de recherche.' }
        ]
      },
      {
        question: 'L\'Université d\'Al-Qarawiyyin, fondée par Fatima Al-Fihri en 859, est reconnue comme :',
        explanation: 'Cette institution fondée à Fès (Maroc) a un record mondial validé par l\'UNESCO et le Guinness.',
        choices: [
          { label: 'La plus ancienne université au monde encore en activité', correct: true, feedback: 'Exact ! Fondée par Fatima Al-Fihri, une femme musulmane, elle délivre des diplômes depuis plus de 1100 ans.' },
          { label: 'La plus grande mosquée d\'Afrique', correct: false, feedback: 'Al-Qarawiyyin a une mosquée, mais elle est reconnue comme université, pas comme la plus grande mosquée.' },
          { label: 'Un musée d\'art islamique', correct: false, feedback: 'C\'est une université active, pas un musée ! Elle a formé des générations de savants.' },
          { label: 'La bibliothèque personnelle d\'un roi', correct: false, feedback: 'C\'est une fondation pieuse (Waqf) créée par Fatima Al-Fihri, pas une collection royale.' }
        ]
      }
    ]
  }
];