/**
 * French interface strings — the reference table.
 *
 * Every other locale falls back to this one key by key, so a missing Arabic
 * string shows French rather than a raw identifier. That makes a partial
 * translation shippable instead of broken.
 *
 * Keys are grouped by screen. `{n}`, `{lang}`… are substituted by `t()`.
 */

export const strings = {
  'app.name': 'Parlons',
  'app.tagline': 'Anglais et espagnol',

  'nav.skip': 'Aller au contenu',
  'nav.home': 'Accueil',
  'nav.settings': 'Réglages',
  'nav.news': 'Nouveautés',
  'nav.back': 'Retour',
  'nav.allLevels': 'Tous les niveaux',
  'nav.arabic': 'Apprendre l’arabe',
  'nav.arabicAria': 'Apprendre l’arabe — retour à l’autre application',
  'nav.loading': 'Chargement…',

  'welcome.title': 'Bienvenue',
  'welcome.lede':
    'Trois choix, modifiables à tout moment depuis les réglages. Tout le reste ' +
    'fonctionne ensuite hors connexion.',
  'welcome.askTarget': 'Quelle langue voulez-vous apprendre ?',
  'welcome.askLocale': 'Dans quelle langue vous expliquer ?',
  'welcome.askProfile': 'Qui va apprendre ?',
  'welcome.start': 'Commencer',

  'lang.es': 'Espagnol',
  'lang.en': 'Anglais',

  'profile.adult': 'Adulte',
  'profile.adultHint': 'Explications, grammaire, score',
  'profile.kid': 'Enfant',
  'profile.kidHint': 'Images, sons, jeux — sans note',

  'home.title': '{lang} — votre parcours',
  'home.kidTitle': 'On joue ?',
  'home.progress': 'Progression globale',
  'home.level': 'Niveau {n}',
  'home.soon': 'Bientôt',
  'home.lessonDone': 'Leçon lue',
  'home.best': 'Meilleur score : {percent} %',
  'home.runs.one': '{n} passage',
  'home.runs.other': '{n} passages',
  'home.start': 'Commencez par le niveau 1 : prononciation, puis vocabulaire.',
  'home.keepGoing': '{percent} % du parcours. Vous tenez le rythme.',
  'home.almost': '{percent} % du parcours. Il ne reste plus grand-chose.',
  'home.began': '{percent} % du parcours. Le plus dur est de commencer, c’est fait.',
  'home.kidEmpty':
    'Les jeux en {lang} arrivent bientôt. En attendant, essaie l’autre langue depuis les réglages.',

  'level.lesson': 'Leçon',
  'level.exercise': 'Exercice',
  'level.mode': 'Mode',
  'level.yourTurn': 'À vous',
  'level.seriesIntro':
    'Une série de {n} questions tirées de cette leçon. En cas d’erreur, vous ' +
    'pourrez réessayer avant de passer à la suite.',
  'level.startExercise': 'Commencer l’exercice',
  'level.play': 'On joue ! 🎈',
  'level.missing': 'Activité introuvable.',
  'level.loadFailed': 'Ce niveau n’a pas pu se charger',
  'level.loadFailedHint': 'Vérifiez votre connexion, puis réessayez.',

  'exercise.label': 'Exercice',
  'exercise.quit': 'Quitter l’exercice',
  'exercise.progress': 'Avancement de l’exercice',
  'exercise.count': '{current} / {total}',
  'exercise.retry': 'Réessayer',
  'exercise.next': 'Suivant',
  'exercise.continue': 'Continuer',
  'exercise.check': 'Vérifier',
  'exercise.listen': 'Écouter',
  'exercise.listenSlow': 'Écouter au ralenti',
  'exercise.flip': 'Retourner la carte',
  'exercise.knew': 'Je savais',
  'exercise.review': 'À revoir',
  'exercise.correct': 'C’est ça !',
  'exercise.wrong': 'Pas tout à fait.',
  'exercise.kidBravo': 'Bravo !',
  'exercise.summaryTitle': 'Bilan',
  'exercise.summaryReview': 'À revoir',
  'exercise.again': 'Recommencer',
  /* Listes séparées par « | » : le moteur en tire une au hasard, pour que la
     même phrase de félicitation ne revienne pas dix fois de suite. */
  'exercise.praise': 'Exact.|Bien vu.|C’est ça.|Parfait.|Oui, c’est bien ça.',
  'exercise.kidPraise': 'Bravo ! 🎉|Super ! ⭐|Génial ! 🌟|Trop bien ! 🎈',
  'exercise.kidTryAgain': 'Essaie encore !',
  'exercise.reveal': 'Montrer la réponse',
  'exercise.replayRetry': 'Réécouter et réessayer',
  'exercise.flipHint': 'Traduisez, puis vérifiez',
  'exercise.kidFlipHint': 'Regarde, puis retourne la carte',
  'exercise.answersLabel': 'Réponses possibles',
  'exercise.optionsLabel': 'Mots proposés',
  'exercise.chooseLabel': 'Choisissez la bonne réponse',
  'exercise.categoriesLabel': 'Catégories',
  'exercise.listenSentence': 'Écouter la phrase',
  'exercise.answerIs': 'Réponse : ',
  'exercise.reviewFallback': 'Reprenez cette question dans la leçon.',
  'exercise.excellent': 'Excellent, ce point est acquis.',
  'exercise.score': 'Score',
  'exercise.goodBase': 'Bonne base. Un deuxième passage et ce sera solide.',
  'exercise.comingAlong': 'Ça vient. Relisez la leçon, puis refaites l’exercice.',

  /* --- gabarits d'explication ---------------------------------------------
   * Assembles a l'execution, donc intraduisibles par la table de phrases :
   * la chaine finale n'existe jamais telle quelle dans le code. */
  'explain.equals': '« {a} » = {b}.',
  'explain.isSaid': '« {a} » se dit « {b} ».',
  'explain.meansNot': '« {a} » veut dire « {b} », pas « {c} ».',
  'explain.meansForSay': '« {a} » veut dire « {b} ». Pour « {c} », c’est « {d} ».',
  'explain.saidThenMeans': '« {a} » se dit « {b} ». « {c} » veut dire « {d} ».',
  'explain.notPronounced': '« {a} » veut dire « {b} ». Ce n’est pas ce qui est prononcé.',
  'explain.trueFriend': '« {a} » veut bien dire « {b} » : celui-ci ne trompe pas.',
  'explain.formOf': '« {a} » est la forme de « {b} ».',
  'explain.situation': '« {a} » — on dit ça dans la situation « {b} ».',
  'explain.keyPhrases': 'Les phrases clés de la situation « {a} ».',
  'explain.reply': '« {a} » → « {b} »',
  'explain.thatIs': '« {a} », c’est {b}.',
  'explain.kidWrong': 'Ça, c’est {a} — « {b} ». Réécoute !',
  'explain.theme': 'Thème : {a}.',
  'explain.lookAlike': 'Attention : ce mot ressemble à « {a} ».',
  'explain.dash': '« {a} » — {b}',
  'explain.gap': '{sentence} — {why}',
  'explain.serEstar': 'ser {adj} = {ser} · estar {adj} = {estar}.',
  'explain.tenseShift': '{verb} : imperfecto = {imp} · indefinido = {ind}.',
  'explain.genderIs': '{article} {word} — {meaning}.',
  'explain.frenchGender': 'C’est le genre français qui parle ici. {note}',
  'explain.withNote': '{a} {b}. {note}',
  'explain.pluralInEs': 'Après une consonne, le pluriel est en -es : {plural}.',
  'explain.articleStays': 'L’article doit rester {gender} au pluriel.',
  'explain.becomes': '{a} → {b}.',
  'explain.masc': 'masculin',
  'explain.fem': 'féminin',
  'explain.reasonSay': '{reason} On dit : « {phrase} »',
  'explain.hereItIs': 'Ici c’est {verb}. {reason}',
  'explain.notSameThing': '« {a} {adj} » veut dire « {meaning} ». Ce n’est pas la même chose.',
  'explain.conjugated': '{pronoun} {form}.',
  'explain.sameStem': '{pronoun} {form}. Même radical que le futur.',
  'explain.thatPronoun': 'que {pronoun} {form}.',
  'explain.existsButNot': '« {form} » existe, mais ce n’est pas {label}.',
  'explain.preteriteOf': '« {form} » est le passé simple de {verb} ({meaning}).',
  'explain.imperfectOf': '« {form} » est l’imparfait de {verb}.',
  'explain.onlyThree': 'Seuls ser, ir et ver sont irréguliers à l’imperfecto. {verb} → {form}.',
  'explain.atIndefinido': 'À l’indefinido, {verb} veut dire « {meaning} ».',
  'explain.atImperfecto': 'À l’imperfecto, {verb} veut dire « {meaning} ».',
  'explain.shortStem': '{verb} a un radical raccourci au futur : {stem}-.',
  'explain.preteritOf': '« {form} » est le prétérit de {verb}.',
  'explain.threeForms': '{base} → {past} (prétérit) → {participle} (participe passé).',
  'explain.needParticiple': '« {past} » est le prétérit. Après have, il faut le participe passé : {participle}.',
  'explain.haveNot': 'have + {participle}, jamais have + {past}.',
  'explain.exampleIs': '« {example} » — {meaning}. C’est {use}.',
  'explain.phraseWhy': '« {phrase} » — {translation}. {why}',
  'explain.preferPolite': '« {phrase} » — {translation}. {why} Préférez « I would like » ou « Could I have ».',
  'explain.otherConditional': 'Cette construction est le conditionnel {type} : {when}.',
  'explain.conditionalIs': 'Conditionnel {type} : {form}. Il exprime {when}.',
  'explain.thatIsModal': 'Ça, c’est « {modal} ».',
  'explain.modalFull': '{modal} — {translation}. « {example} » = {meaning}',
  'explain.heardIs': '{heard} = {meaning}. {why}',
  'explain.otherMeansWhy': '« {other} » veut dire « {meaning} ». {why}',
  'explain.pairIs': '{a} = {glossA} · {b} = {glossB}. {why}',
  'explain.edSound': '{why} ({verb} → {past})',
  'explain.edIs': '{past} : {why}',
  'explain.stressSecond': 'Accentué sur la seconde, « {word} » devient le verbe : {meaning}.',
  'explain.stressFirst': 'Accentué sur la première, « {word} » devient le nom : {meaning}.',
  'explain.nounFirstVerbSecond': 'Le nom accentue la première syllabe ; le verbe ({meaning}) accentue la seconde.',
  'explain.verbSecondNounFirst': 'Le verbe accentue la seconde syllabe ; le nom ({meaning}) accentue la première.',
  'explain.letterHeard': 'Le « {letter} » s’entend bien. C’est le « {silent} » qui est muet.',
  'explain.silentLetter': '{word} : le « {silent} » ne se prononce pas.',
  'explain.rhymes': '« {word} » {rhyme}.',
  'explain.oughLearn': '{word} {rhyme}. Même orthographe, sons différents : il faut les apprendre un par un.',
  'explain.noHear': 'Non : {why} Ici on entend « {word} », qui veut dire « {meaning} ».',
  'explain.soundExample': '{answer}. Exemple : « {word} » ({meaning}).',
  'explain.wordIs': '« {word} » = {meaning}. {why}',
  'explain.thVoiced': 'Dans « {word} », la gorge vibre — comme dans this, that, mother.',
  'explain.thVoiceless': 'Dans « {word} », c’est un simple souffle — comme dans think, three, month.',
  'explain.stressVowel': '« {word} » se termine par {ending} : sans accent écrit, l’accent tombe sur l’avant-dernière syllabe — {syllables}.',
  'explain.stressConsonant': '« {word} » se termine par « -{last} », une consonne autre que n ou s : l’accent tombe sur la dernière syllabe — {syllables}.',
  'explain.stressWritten': '« {word} » porte un accent écrit : il désigne lui-même la syllabe forte et l’emporte sur toute règle — {syllables}.',
  'explain.frenchReflex': 'C’est le réflexe français, qui appuie sur la fin du mot.',
  'explain.aVowel': 'une voyelle',
  'explain.falseFriend': '{word} = {meaning}. « {looksLike} » se dit « {actually} ».',
  'explain.falseFriendBack': '« {looksLike} » = {actually}. « {word} » veut dire « {meaning} ».',
  'explain.particleChanges': '« {meaning} », c’est {phrasal}. Seule la particule change le sens.',
  'explain.phrasalIs': '{phrasal} = {meaning}. « {example} »',
  'explain.fromArabic': '{word} ← {arabic} ({translit}) — {meaning}.',
  'explain.equalsFrom': '{word} = {meaning}, de {arabic} ({translit}).',
  'explain.gaveWord': '{arabic} a donné « {word} » — {meaning}.',
  'explain.fieldConcentration': '{field} : un domaine où les emprunts se concentrent.',
  'explain.comesFrom': '« {word} » vient de {arabic} ({translit}).',
  'explain.alTrap': 'Piège : « {word} » ressemble à un mot en al-, mais il vient {origin}.',
  'explain.belongsTo': '« {word} » ({meaning}) relève de « {field} ».',
  'gap.kicker': 'Complétez la phrase',
  'gap.missingWord': 'mot manquant',
  'gap.rereadRetry': 'Relisez la phrase et réessayez.',
  'gap.notExpected': 'Ce n’est pas le mot attendu. Relisez la phrase entière.',
  'gap.accentOnly':
    'Les lettres sont bonnes, l’accent écrit non. En espagnol il change le mot : ',

  'listen.kicker': 'Écoutez, puis répondez',
  'listen.writeLabel': 'Écrivez ce que vous entendez',
  'listen.notHeard': 'Ce n’est pas ce qui est prononcé. Réécoutez au ralenti.',
  'listen.accentOnly':
    'Les lettres sont bonnes, mais l’accent écrit ne l’est pas. Réponse attendue : ',

  'match.hint': 'Touchez un élément à gauche, puis son correspondant à droite.',
  'match.notTogether': 'Ces deux-là ne vont pas ensemble. ',
  'match.translatesOtherwise': ' se traduit autrement. Réessayez.',

  'build.kicker': 'Remettez la phrase dans l’ordre',
  'build.hint': 'Touchez les mots ci-dessous, ou faites-les glisser ici.',
  'build.firstWord': 'Le premier mot n’est pas le bon. Par quoi commence la phrase ?',
  'build.missingWords': 'Il manque {n} mot(s).',
  'build.orderChanges': 'Les {n} premiers mots sont bons ; c’est ensuite que l’ordre change.',
  'sort.notIn': ' ne va pas dans « {category} ».',
  'exercise.kidDone': 'Tu as tout fait. On recommence ?',

  'match.pairUp': 'Reliez chaque paire',
  'build.yourSentence': 'Votre phrase',
  'build.wordBank': 'Mots disponibles',
  'build.removeWord': '{word}. Retirer de la phrase.',
  'build.addWord': '{word}. Ajouter à la phrase.',
  'build.sentenceIs': 'La phrase est : ',
  'sort.kicker': 'Dans quelle catégorie ?',

  'build.tooMany': 'Il y a un mot en trop : tous les mots proposés ne servent pas.',

  'settings.title': 'Réglages',
  'settings.target': 'Langue étudiée',
  'settings.locale': 'Langue des explications',
  'settings.profile': 'Profil',
  'settings.theme': 'Thème',
  'settings.voice': 'Voix',
  'settings.voiceFound': 'Voix détectée : {name}',
  'settings.voiceMissing':
    'Aucune voix installée pour cette langue sur cet appareil. Les exercices ' +
    'restent jouables : le texte remplace le son.',
  'settings.rate': 'Vitesse de la voix',
  'settings.testVoice': 'Tester la voix',
  'settings.app': 'Application',
  'settings.version': 'Version installée : {version}.',
  'settings.checkUpdate': 'Chercher une mise à jour',
  'settings.upToDate': 'Vous êtes à jour.',
  'settings.updateFound': 'Mise à jour disponible.',
  'settings.progress': 'Progression',
  'settings.progressNote':
    'La progression est enregistrée sur cet appareil uniquement, et n’est jamais ' +
    'envoyée nulle part.',
  'settings.reset': 'Effacer ma progression en {lang}',
  'settings.resetAll': 'Tout réinitialiser',
  'settings.confirm': '{action} — confirmer ?',
  'settings.resetDone': 'Progression effacée.',

  'theme.auto': 'Automatique',
  'theme.light': 'Clair',
  'theme.dark': 'Sombre',
  'theme.changed': 'Thème : {name}',
  'theme.change': 'Thème : {name}. Changer de thème.',

  'update.available': 'Une nouvelle version est disponible.',
  'update.action': 'Mettre à jour',
  'update.later': 'Plus tard',

  'news.title': 'Nouveautés',
  'news.installed': 'Version installée : {version}.',

  /* --- Nouveautés ---------------------------------------------------------
     Les items d'une entrée sont une seule chaîne séparée par « | ». */
  'news.en.title': 'L’anglais au complet',
  'news.en.items':
    'Niveau 1 : prononciation — /p/ et /v/, les deux sons absents de l’arabe, plus les voyelles longues et courtes.|' +
    'Niveau 1 : vocabulaire essentiel, environ 160 mots.|' +
    'Niveau 2 : articles a / an / the — et surtout les cas où l’anglais ne met rien.|' +
    'Niveau 2 : present perfect ou prétérit.|' +
    'Niveau 3 : phrasal verbs, groupés par verbe de base.|' +
    'Niveau 3 : faux-amis français / anglais.|' +
    'Niveau 4 : modaux, politesse et conditionnels.|' +
    'Niveau 4 : conversation dans six situations.|' +
    'Section enfants en anglais : les six mêmes activités en images.',
  'news.es.title': 'L’espagnol au complet',
  'news.es.items':
    'Niveau 2 : genre, articles et accords.|' +
    'Niveau 2 : ser ou estar — et le réflexe de ne pas supprimer le verbe.|' +
    'Niveau 3 : présent, indefinido et imperfecto.|' +
    'Niveau 3 : faux-amis français / espagnol.|' +
    'Niveau 3 : mots espagnols venus de l’arabe.|' +
    'Niveau 4 : futur, conditionnel et subjonctif.|' +
    'Niveau 4 : conversation dans six situations.',
  'news.kids.title': 'Vocabulaire et section enfants',
  'news.kids.items':
    'Espagnol niveau 1 : vocabulaire essentiel.|' +
    'Section enfants : six activités en images.|' +
    'Quatre nouveaux types d’exercices : paires, texte à trous, classement, construction de phrase.',
  'news.first.title': 'Premiers pas',
  'news.first.items':
    'Choix de la langue, de la langue d’explication et du profil.|' +
    'Interface en français ou en arabe, de droite à gauche.|' +
    'Prononciation audio sur chaque mot, avec lecture au ralenti.|' +
    'Thème clair et sombre, application installable et utilisable hors connexion.',
  'notFound.title': 'Page introuvable',
  'notFound.lede': 'Ce lien ne mène nulle part.',
  'notFound.action': 'Revenir à l’accueil',

  'unknown': 'inconnue',
};
