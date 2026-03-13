# Curriculum complet — Application d'apprentissage de l'arabe coranique

## 0. Métadonnées du document

- **Nom du fichier** : `curriculum-complet.md`
- **Version** : 1.0
- **Cible** : application mobile/web d'apprentissage de l'arabe coranique
- **Public visé** : débutants absolus, faux-débutants, lecteurs capables de déchiffrer sans comprendre, apprenants intermédiaires voulant structurer leur progression
- **Finalité** : permettre à l'utilisateur de **lire**, **prononcer**, **analyser** et **comprendre** progressivement l'arabe coranique
- **Portée** : parcours complet de niveau zéro jusqu'à autonomie de lecture guidée et compréhension structurée

---

## 1. Positionnement exact du produit

Cette application n'est **pas** un simple cours d'arabe général.

Elle doit se positionner clairement comme une plateforme de formation en **arabe coranique / arabe classique d'accès au Coran**, avec quatre finalités simultanées :

1. **Lire correctement** un texte arabe vocalisé.
2. **Réciter correctement** avec les règles essentielles de tajwīd.
3. **Comprendre la structure linguistique** (grammaire et morphologie).
4. **Comprendre le sens** de manière progressive, du mot isolé au verset court puis au passage suivi.

### 1.1 Ce que l'app doit éviter

- Un cours trop universitaire dès le départ.
- Une app limitée à l'alphabet sans montée vers la compréhension.
- Une app limitée au tajwīd sans structure linguistique.
- Une app qui surcharge l'élève de translittération.
- Une app qui saute des étapes critiques : diacritiques, segmentation, lettres proches, particules, racines, schèmes.
- Une app qui confond **arabe parlé**, **arabe standard moderne** et **arabe coranique**.
- Une app qui enseigne des règles sans validation opérationnelle.

### 1.2 Promesse produit réaliste

À la fin du parcours, l'utilisateur doit être capable de :

- reconnaître et lire l'écriture arabe vocalisée ;
- prononcer les lettres de manière nettement meilleure qu'au départ ;
- appliquer les règles fondamentales de récitation ;
- reconnaître un noyau solide de vocabulaire coranique fréquent ;
- identifier les grandes catégories grammaticales et morphologiques ;
- analyser un verset court avec guidage ;
- comprendre progressivement un passage simple avec support lexical et syntaxique ;
- poursuivre ensuite avec exégèse, mémorisation ou étude avancée.

---

## 2. Fondements pédagogiques à respecter

### 2.1 Réalité linguistique du produit

Le produit doit partir de l'idée suivante : le Coran relève d'une forme ancienne de l'arabe classique, et l'accès sérieux à son texte passe par une combinaison de **lecture vocalisée**, **phonétique**, **morphologie**, **syntaxe** et **lexique fréquent**.

### 2.2 Contraintes spécifiques de l'arabe

L'arabe impose plusieurs difficultés structurelles que le design pédagogique doit traiter explicitement :

- lettres qui changent de forme selon la position ;
- script consonantique avec diacritiques ;
- lettres visuellement proches ;
- lettres pharyngales, emphatiques ou non présentes en français ;
- rôle central des racines et des schèmes ;
- importance des particules dans la compréhension ;
- écart entre déchiffrage, récitation correcte et compréhension.

### 2.3 Principes de progression

Le curriculum doit suivre cette logique :

1. **Reconnaître**
2. **Décoder**
3. **Prononcer**
4. **Lire avec fluidité**
5. **Comprendre les briques**
6. **Comprendre les structures**
7. **Analyser**
8. **Lire avec autonomie guidée**

### 2.4 Règle de design majeure

Une notion n'entre dans le parcours que si elle a :

- un objectif précis,
- un prérequis identifié,
- un exercice associé,
- un critère de validation,
- une place claire dans la progression.

---

## 3. Profils d'apprenants cibles

### 3.1 Profil A — Débutant absolu

- Ne lit pas l'arabe.
- Ne connaît pas les lettres ou les confond.
- Peut être motivé religieusement mais sans base linguistique.
- A besoin d'un parcours très séquencé, rassurant et répétitif.

### 3.2 Profil B — Lecteur mécanique

- Sait lire partiellement ou laborieusement.
- Ne comprend pas le sens.
- Connaît parfois quelques règles de tajwīd sans cadre global.
- A besoin d'un pont vers le lexique et la structure.

### 3.3 Profil C — Faux-débutant structuré

- A déjà appris un peu d'alphabet, quelques sourates, quelques mots.
- A une progression désordonnée.
- A besoin d'un système cohérent avec évaluations et lacunes détectées.

### 3.4 Profil D — Intermédiaire religieux non linguistique

- Récite un peu mais n'a pas de grammaire structurée.
- A besoin d'un parcours d'analyse du texte sans jargon inutile.

---

## 4. Compétences de sortie

À l'issue du curriculum complet, l'apprenant doit maîtriser les compétences suivantes.

### 4.1 Lecture

- reconnaître l'ensemble des lettres dans leurs formes isolée, initiale, médiane et finale ;
- distinguer les lettres proches ;
- lire les voyelles courtes et longues ;
- traiter tanwīn, sukūn, shadda, hamza, madd ;
- lire des mots et groupes de mots vocalisés ;
- lire des versets courts puis des passages simples avec fluidité raisonnable.

### 4.2 Prononciation / récitation

- distinguer les sons absents du français ;
- appliquer les règles essentielles de makhārij et sifāt utiles au début ;
- appliquer les règles prioritaires de tajwīd ;
- marquer les pauses de manière cohérente ;
- éviter les erreurs qui changent le mot ou le sens.

### 4.3 Lexique

- reconnaître les mots-outils fréquents ;
- connaître un noyau prioritaire de vocabulaire coranique ;
- exploiter les racines pour regrouper le lexique ;
- identifier les familles lexicales récurrentes.

### 4.4 Grammaire / morphologie

- distinguer **ism / fiʿl / ḥarf** ;
- reconnaître pronoms, démonstratifs, relatives, prépositions, particules de coordination et de négation ;
- identifier phrase nominale et phrase verbale ;
- reconnaître les marques de genre, nombre, personne ;
- comprendre les bases des formes verbales essentielles ;
- lire une analyse morphologique simple ;
- réaliser une analyse guidée d'un verset court.

### 4.5 Compréhension

- comprendre mot à mot des passages simples ;
- extraire la structure d'une phrase ;
- repérer sujet, prédicat, verbe, agent, complément, particules charnières ;
- construire une compréhension progressive sans se noyer dans les détails.

---

## 5. Architecture globale du curriculum

Le curriculum est organisé en **11 niveaux**.

- **Niveau 0** : onboarding, diagnostic, remise à niveau
- **Niveau 1** : alphabet et repérage visuel
- **Niveau 2** : diacritiques et décodage syllabique
- **Niveau 3** : lecture de mots et fluidité initiale
- **Niveau 4** : prononciation et tajwīd essentiel
- **Niveau 5** : vocabulaire coranique fondamental
- **Niveau 6** : grammaire fondation
- **Niveau 7** : morphologie et verbes
- **Niveau 8** : analyse appliquée des versets courts
- **Niveau 9** : compréhension guidée de passages
- **Niveau 10** : autonomie structurée et consolidation avancée

Chaque niveau contient :

- objectifs,
- modules,
- leçons,
- exercices,
- critères de validation,
- logique de remédiation.

---

## 6. Niveau 0 — Onboarding, diagnostic et préparation

### 6.1 Objectif

Éviter un parcours unique absurde. L'application doit positionner l'apprenant dès l'entrée.

### 6.2 Résultats attendus

L'app identifie si l'utilisateur :

- ne connaît aucune lettre ;
- connaît l'alphabet mais pas les diacritiques ;
- lit lentement sans comprendre ;
- a besoin surtout de grammaire ;
- a déjà un peu de tajwīd.

### 6.3 Modules

#### Module 0.1 — Diagnostic initial

- reconnaissance de lettres ;
- lecture de syllabes ;
- lecture de mots courts ;
- écoute / discrimination de sons ;
- mini test lexique ;
- mini test grammaire.

#### Module 0.2 — Cadrage pédagogique

- différence entre arabe coranique, arabe classique, MSA, dialectes ;
- fonctionnement du parcours ;
- importance de la régularité ;
- disparition progressive de la translittération.

### 6.4 Critères de sortie

- profil pédagogique attribué ;
- niveau d'entrée recommandé ;
- plan de travail quotidien proposé.

---

## 7. Niveau 1 — Alphabet arabe et repérage visuel

### 7.1 Objectif général

Installer une reconnaissance visuelle solide des lettres, sans quoi tout le reste s'effondre.

### 7.2 Modules

#### Module 1.1 — Lettres isolées

**Objectif** : reconnaître chaque lettre indépendamment.

**Sous-leçons** :
- groupes de lettres simples ;
- ordre non seulement alphabétique mais aussi visuel ;
- distinction des points ;
- lettres sans équivalent simple en français.

**Erreurs fréquentes** :
- confusion ب / ت / ث ;
- confusion ج / ح / خ ;
- confusion د / ذ ;
- confusion ر / ز ;
- confusion ص / ض ;
- confusion ط / ظ ;
- confusion ع / غ ;
- confusion ف / ق ;
- confusion س / ش.

**Remédiation** :
- exercices de discrimination visuelle ;
- flashcards comparatives ;
- reconnaissance chronométrée.

#### Module 1.2 — Formes selon la position

**Objectif** : comprendre que la même lettre change de forme selon sa place.

**Sous-leçons** :
- forme isolée ;
- forme initiale ;
- forme médiane ;
- forme finale ;
- lettres qui ne se lient pas à gauche.

#### Module 1.3 — Lettres connectantes et non connectantes

**Objectif** : comprendre la logique de liaison dans l'écriture.

**Notions** :
- coupure de mot visuelle ;
- alif, dāl, dhāl, rāʾ, zāy, wāw ;
- impact sur la lecture.

#### Module 1.4 — Discrimination phonético-visuelle

**Objectif** : associer lettre, nom, son approximatif initial et image articulatoire.

### 7.3 Exercices recommandés

- QCM lettre → son ;
- son → lettre ;
- lettre isolée → forme liée ;
- appariement lettres proches ;
- challenge “trouve l'intrus”.

### 7.4 Validation niveau 1

L'utilisateur doit :

- reconnaître au moins 90 % des lettres isolées ;
- reconnaître au moins 85 % des formes liées ;
- distinguer les paires visuellement proches.

---

## 8. Niveau 2 — Voyelles, diacritiques et décodage syllabique

### 8.1 Objectif général

Faire passer l'élève de la simple reconnaissance visuelle au **déchiffrage réel**.

### 8.2 Modules

#### Module 2.1 — Ḥarakāt de base

- fatḥa
- kasra
- ḍamma

**Objectif** : lire consonne + voyelle courte.

#### Module 2.2 — Tanwīn

- fatḥatayn
- kasratayn
- ḍammatayn

**Objectif** : reconnaître la terminaison indéfinie sonore sans entrer trop tôt dans toute la théorie grammaticale.

#### Module 2.3 — Sukūn

**Objectif** : savoir fermer la syllabe.

#### Module 2.4 — Shadda

**Objectif** : comprendre le redoublement consonantique.

**Point critique** : beaucoup d'apprenants lisent la shadda trop faiblement.

#### Module 2.5 — Voyelles longues

- alif de prolongation
- wāw de prolongation
- yāʾ de prolongation

#### Module 2.6 — Hamza

- hamza indépendante ;
- hamza sur support ;
- hamzat al-waṣl : introduction simple ;
- hamzat al-qaṭʿ : introduction simple.

#### Module 2.7 — Syllabation contrôlée

**Objectif** : passer de lettres isolées à blocs prononçables.

### 8.3 Progression des micro-leçons

1. Lettre + fatḥa
2. Lettre + kasra
3. Lettre + ḍamma
4. alternance des trois
5. syllabes ouvertes
6. syllabes fermées avec sukūn
7. syllabes avec shadda
8. syllabes longues
9. mots courts vocalisés
10. mots à plusieurs obstacles combinés

### 8.4 Exercices recommandés

- lecture syllabe par syllabe ;
- reconstitution audio ;
- segmentation visuelle ;
- clic sur la bonne vocalisation ;
- correction d'erreur sur shadda / sukūn / voyelle longue.

### 8.5 Validation niveau 2

- lecture correcte de syllabes variées ;
- lecture de mots courts entièrement vocalisés ;
- faible taux d'erreur sur shadda et voyelles longues.

---

## 9. Niveau 3 — Lecture de mots, groupes de mots et fluidité initiale

### 9.1 Objectif général

Sortir du mode “déchiffrage lettre par lettre” pour entrer dans la lecture de mots et d'unités de sens.

### 9.2 Modules

#### Module 3.1 — Mots très courts vocalisés

- structures CV
- CVC
- CVV
- mots fréquents simples

#### Module 3.2 — Mots plus complexes

- présence de shadda ;
- présence de tanwīn ;
- présence de hamza ;
- alternance de voyelles courtes et longues.

#### Module 3.3 — Groupes de mots

**Objectif** : lire sans s'arrêter après chaque mot.

#### Module 3.4 — Premiers fragments coraniques adaptés

- expressions très courtes ;
- séquences hautement vocalisées ;
- fragments choisis pour charge cognitive contrôlée.

#### Module 3.5 — Lecture rythmée et fluidité

**Objectif** : diminuer l'effort visuel.

### 9.3 Indicateurs de maîtrise

- nombre de secondes par mot ;
- qualité de segmentation ;
- stabilité de la prononciation ;
- réduction des auto-corrections.

### 9.4 Validation niveau 3

- lecture de mots fréquents sans épeler ;
- lecture d'un groupe de 3 à 5 mots vocalisés avec régularité ;
- capacité à relire un verset court très simple avec appui audio.

---

## 10. Niveau 4 — Prononciation et tajwīd essentiel

### 10.1 Objectif général

Installer un niveau de récitation correct sur les points prioritaires. Pas de surcharge théorique inutile au début.

### 10.2 Principe de hiérarchisation

Le parcours tajwīd doit distinguer :

- **fondamental immédiat** : erreurs qui déforment le mot ou rendent la récitation très faible ;
- **intermédiaire** : règles fréquentes à automatiser ;
- **avancé** : finesse et embellissement ;
- **expert** : détails savants, variantes, approfondissements.

### 10.3 Modules

#### Module 4.1 — Makhārij indispensables

Priorité sur les lettres les plus difficiles pour francophone :

- ح / ه
- ع / أ / ء
- غ / خ
- ص / س
- ض / د
- ط / ت
- ظ / ز / ذ
- ق / ك

**Exercices** :
- paires minimales ;
- écoute et discrimination ;
- visualisation articulatoire ;
- répétition audio ;
- lecture enregistrée.

#### Module 4.2 — Sifāt utiles au début

- emphase vs non emphase ;
- souffle / friction ;
- différence entre son “plat” et son emphatique.

#### Module 4.3 — Madd de base

- allongements évidents ;
- longueur courte vs prolongée ;
- ne pas entrer trop tôt dans tous les cas spéciaux.

#### Module 4.4 — Nūn sākinah et tanwīn (intro progressive)

- iẓhār
- idghām
- iqlāb
- ikhfāʾ

#### Module 4.5 — Mīm sākinah

- iẓhār shafawī
- ikhfāʾ shafawī
- idghām mithlayn

#### Module 4.6 — Qalqalah

#### Module 4.7 — Règles du lām

- lām de Allah ;
- lām claire vs assimilée selon contexte pédagogique choisi.

#### Module 4.8 — Waqf et reprise

- pause en fin ;
- impact sur la lecture ;
- début d'analyse des signes de pause.

### 10.4 Ordre pédagogique recommandé

1. sons critiques ;
2. voyelles longues et shadda ;
3. madd de base ;
4. qalqalah ;
5. nūn sākinah / tanwīn ;
6. mīm sākinah ;
7. pauses ;
8. raffinements.

### 10.5 Validation niveau 4

- discrimination correcte des sons critiques ;
- application des règles les plus fréquentes sur extraits ciblés ;
- réduction des erreurs de makhraj ;
- lecture audio acceptable de passages courts.

---

## 11. Niveau 5 — Vocabulaire coranique fondamental

### 11.1 Objectif général

Construire rapidement un noyau lexical utile. Le vocabulaire doit être enseigné **par fréquence + fonction + racine + récurrence coranique**, pas comme une simple liste aléatoire.

### 11.2 Axes de classement du vocabulaire

1. **Mots-outils très fréquents**
2. **Pronoms et démonstratifs**
3. **Prépositions**
4. **Particules de coordination et de négation**
5. **Verbes fréquents**
6. **Noms coraniques à très haute récurrence**
7. **Racines structurantes**
8. **Familles sémantiques**

### 11.3 Modules

#### Module 5.1 — Mots-outils indispensables

Exemples de types à traiter :
- et
- dans
- sur
- vers
- de / depuis
- avec
- puis
- non / ne pas
- qui
- ceci / cela

#### Module 5.2 — Pronoms et indexation

- je, nous, tu, vous, il, ils ;
- suffixes pronominaux les plus fréquents ;
- pronoms indépendants puis attachés.

#### Module 5.3 — Noms fréquents du texte coranique

Regrouper par thèmes :
- Dieu et attributs courants ;
- révélation ;
- foi / négation ;
- guidance ;
- création ;
- temps ;
- jugement ;
- action humaine.

#### Module 5.4 — Verbes fréquents

- dire ;
- faire ;
- croire ;
- savoir ;
- venir ;
- adorer ;
- créer ;
- guider ;
- descendre / révéler ;
- pardonner.

#### Module 5.5 — Racines et familles lexicales

**Objectif** : faire comprendre qu'un mot n'est pas isolé.

### 11.4 Fiche mot idéale pour l'app

Chaque fiche doit contenir :

- mot arabe ;
- vocalisation ;
- translittération uniquement si niveau débutant ;
- sens principal ;
- sens en contexte ;
- catégorie grammaticale ;
- racine ;
- schème si pertinent ;
- exemple coranique court ;
- audio ;
- mots dérivés liés ;
- pièges de confusion ;
- exercice de rappel.

### 11.5 Méthode de mémorisation

- répétition espacée ;
- rappel actif ;
- tri par maîtrise ;
- révision par racine ;
- révision par contexte ;
- quiz audio → sens ;
- quiz sens → mot ;
- reconnaissance dans verset.

### 11.6 Validation niveau 5

- maîtrise d'un noyau prioritaire ;
- reconnaissance rapide des mots-outils ;
- début d'exploitation des racines ;
- amélioration visible de la compréhension mot à mot.

---

## 12. Niveau 6 — Grammaire fondation

### 12.1 Objectif général

Donner une grammaire **utile à la lecture** et non une masse scolaire stérile.

### 12.2 Principe

La grammaire doit être introduite dans cet ordre :

1. catégories fondamentales ;
2. fonctions les plus visibles ;
3. structures de phrase ;
4. marqueurs fréquents ;
5. formes un peu plus abstraites.

### 12.3 Modules

#### Module 6.1 — Ism, fiʿl, ḥarf

**Objectif** : savoir classer grossièrement un mot.

#### Module 6.2 — Genre et nombre

- masculin / féminin ;
- singulier / duel / pluriel ;
- formes fréquentes ;
- pluriels réguliers en premier.

#### Module 6.3 — Définition / indéfinition

- article défini ;
- tanwīn comme indice partiel ;
- fonction pédagogique sans surcharger tout de suite.

#### Module 6.4 — Pronoms et suffixes

- pronoms indépendants ;
- suffixes possessifs ;
- suffixes objets les plus utiles.

#### Module 6.5 — Prépositions fréquentes

- sens central ;
- effet sur la construction ;
- lecture contextuelle.

#### Module 6.6 — Phrase nominale

- mubtadaʾ / khabar expliqués simplement ;
- repérage sujet nominal + information donnée sur lui.

#### Module 6.7 — Phrase verbale

- verbe puis sujet ;
- repérage d'une action et de son agent.

#### Module 6.8 — Particules hautement fréquentes

- coordination ;
- négation ;
- condition ;
- serment ou emphase à niveau introductif si retenu.

### 12.4 Ce qu'il faut retarder

- iʿrāb détaillé exhaustif ;
- disputes terminologiques ;
- analyses savantes trop tôt ;
- exceptions nombreuses avant les patrons généraux.

### 12.5 Validation niveau 6

- distinguer nom / verbe / particule ;
- repérer phrase nominale / verbale ;
- reconnaître prépositions et pronoms essentiels ;
- comprendre la fonction globale d'un segment simple.

---

## 13. Niveau 7 — Morphologie et système verbal

### 13.1 Objectif général

Faire entrer l'apprenant dans la logique interne de la langue : racines, schèmes, dérivation, conjugaison essentielle.

### 13.2 Modules

#### Module 7.1 — Racine trilittère

- principe ;
- consonnes radicales ;
- famille de sens ;
- intérêt pour le lexique et la lecture.

#### Module 7.2 — Schèmes nominaux et verbaux

- idée générale de moule ;
- relation entre forme et sens ;
- ne pas transformer cela en cours ésotérique.

#### Module 7.3 — Verbe passé / inaccompli / impératif

- repérage ;
- sens de base ;
- indices de personne.

#### Module 7.4 — Personnes, genre, nombre

- je / nous ;
- tu masc / fém ;
- il / elle ;
- ils / elles ;
- priorité sur formes les plus fréquentes.

#### Module 7.5 — Formes verbales prioritaires

Présenter de manière graduée les formes les plus utiles à reconnaître, sans noyer l'élève dans l'exhaustivité initiale.

#### Module 7.6 — Participes et dérivés fréquents

- actif / passif si pédagogiquement pertinent ;
- noms d'action ;
- dérivés récurrents dans le Coran.

### 13.3 Validation niveau 7

- reconnaître racine et mot dérivé ;
- identifier type verbal simple ;
- repérer personne et nombre sur formes ciblées ;
- utiliser les schèmes comme aide de compréhension.

---

## 14. Niveau 8 — Analyse appliquée de versets courts

### 14.1 Objectif général

Passer d'une connaissance fragmentée à une lecture analytique guidée.

### 14.2 Progression impérative

1. mot par mot ;
2. groupe de mots ;
3. structure simple ;
4. fonction des particules ;
5. articulation du sens ;
6. synthèse guidée.

### 14.3 Modules

#### Module 8.1 — Analyse mot à mot guidée

Chaque mot affiché avec :
- catégorie ;
- racine si utile ;
- sens de base ;
- sens en contexte.

#### Module 8.2 — Analyse de structure

- où est le verbe ;
- où est le sujet ;
- où est la préposition ;
- où est le complément ;
- quelle particule gouverne le sens.

#### Module 8.3 — Versets courts types

Sélectionner des versets :
- courts ;
- fréquents ;
- vocalisés ;
- lisibles ;
- pédagogiquement rentables.

#### Module 8.4 — Lecture + tajwīd + structure + sens

**Objectif** : ne plus séparer artificiellement les dimensions.

### 14.4 Validation niveau 8

- l'apprenant peut commenter la structure globale d'un verset court ;
- il peut reconnaître plusieurs mots connus ;
- il peut justifier grossièrement la construction.

---

## 15. Niveau 9 — Compréhension guidée de passages

### 15.1 Objectif général

Construire une compréhension suivie de passages courts, sans prétendre encore à l'autonomie totale.

### 15.2 Modules

#### Module 9.1 — Cohérence textuelle locale

- connecteurs ;
- reprises pronominales ;
- enchaînement des propositions.

#### Module 9.2 — Passage court annoté

- lecture du passage ;
- vocabulaire clé ;
- structures clés ;
- points de tajwīd ;
- synthèse du sens.

#### Module 9.3 — Passage court semi-guidé

L'utilisateur doit compléter une partie de l'analyse.

#### Module 9.4 — Reformulation du sens

- sens littéral ;
- sens naturel en français ;
- vigilance sur les faux raccourcis.

### 15.3 Validation niveau 9

- compréhension guidée d'un passage court ;
- repérage autonome d'éléments grammaticaux ;
- meilleure endurance de lecture.

---

## 16. Niveau 10 — Autonomie structurée et consolidation avancée

### 16.1 Objectif général

Faire de l'utilisateur un lecteur sérieusement outillé, pas un pseudo-expert.

### 16.2 Modules

#### Module 10.1 — Analyse semi-autonome

- texte court ;
- peu d'aides ;
- correction détaillée après tentative.

#### Module 10.2 — Consolidation des règles sensibles

- makhārij difficiles ;
- particules confondues ;
- conjugaisons fragiles ;
- racines proches.

#### Module 10.3 — Lecture suivie par objectifs

- objectif récitation ;
- objectif vocabulaire ;
- objectif syntaxe ;
- objectif compréhension.

#### Module 10.4 — Préparation à l'après-parcours

- mémorisation ;
- étude approfondie ;
- tafsīr guidé ;
- approfondissement linguistique.

### 16.3 Critères de sortie finaux

- lecture vocalisée stable ;
- compréhension structurée de passages accessibles ;
- capacité de progression autonome avec outils adaptés.

---

## 17. Modèle standard d'une leçon dans l'application

Chaque leçon doit suivre une structure rigoureuse.

### 17.1 Gabarit de leçon

- **Titre**
- **Niveau**
- **Durée cible**
- **Prérequis**
- **Objectif pédagogique**
- **Notion expliquée simplement**
- **Exemple 1**
- **Exemple 2**
- **Audio**
- **Point de prononciation**
- **Point grammatical**
- **Erreur fréquente**
- **Exercice guidé**
- **Exercice autonome**
- **Correction expliquée**
- **Mini test de validation**
- **Critère de réussite**
- **Remédiation si échec**

### 17.2 Exemple de structure micro-pédagogique

1. Voir
2. Écouter
3. Répéter
4. Lire
5. Reconnaître
6. Choisir
7. Produire
8. Valider
9. Réviser plus tard

---

## 18. Types d'exercices à intégrer dans l'app

### 18.1 Exercices de lecture

- reconnaissance de lettre ;
- formes selon position ;
- lecture syllabique ;
- lecture mot à mot ;
- lecture chronométrée ;
- lecture enregistrée.

### 18.2 Exercices de prononciation

- discrimination auditive ;
- paires minimales ;
- répétition après modèle ;
- comparaison audio ;
- correction de son cible.

### 18.3 Exercices de tajwīd

- détection de règle ;
- surlignage du point d'application ;
- choix entre deux lectures ;
- lecture avec pause correcte.

### 18.4 Exercices de vocabulaire

- arabe → sens ;
- sens → arabe ;
- mot → racine ;
- famille de mots ;
- mot dans verset ;
- cartes mémoire.

### 18.5 Exercices de grammaire

- classer nom / verbe / particule ;
- repérer sujet / verbe ;
- repérer phrase nominale ;
- relier préposition à sa valeur ;
- identifier suffixe pronominal.

### 18.6 Exercices d'analyse

- glisser-déposer fonctions ;
- segmentation d'un verset ;
- annoter mot à mot ;
- compléter une analyse partielle ;
- reformulation du sens.

### 18.7 Exercices de révision intelligente

- rappel actif ;
- répétition espacée ;
- révision ciblée des erreurs ;
- parcours de consolidation personnalisé.

---

## 19. Système d'évaluation et de progression

### 19.1 Logique d'évaluation

Ne pas se contenter d'un score global. Évaluer par compétence.

### 19.2 Compétences suivies

- reconnaissance visuelle ;
- décodage ;
- fluidité ;
- prononciation ;
- tajwīd ;
- vocabulaire ;
- grammaire ;
- analyse ;
- compréhension.

### 19.3 Types de statuts

- non vu ;
- en découverte ;
- fragile ;
- acquis ;
- automatisé.

### 19.4 Conditions de passage de niveau

Un niveau n'est validé que si les compétences critiques sont validées. Exemple :

- impossible de passer au niveau grammaire avancée si la lecture reste défaillante ;
- impossible de traiter analyse de verset si les particules fréquentes sont inconnues ;
- impossible de viser autonomie sans consolidation des sons critiques.

---

## 20. Logique de remédiation

### 20.1 Quand déclencher une remédiation

- erreurs répétées sur mêmes lettres ;
- confusion récurrente de voyelles ;
- lecture trop lente ;
- règles de tajwīd mal appliquées ;
- oubli massif du lexique ;
- incapacité à classer les mots.

### 20.2 Types de remédiation

- retour à micro-leçon ;
- drill ciblé ;
- audio lent ;
- segmentation renforcée ;
- rappel de règle ;
- répétition espacée plus dense ;
- comparaison avant/après.

---

## 21. UX learning recommandée

### 21.1 Durée idéale des unités

- micro-leçon : 3 à 7 minutes
- leçon standard : 8 à 15 minutes
- session complète : 15 à 25 minutes

### 21.2 Boucle de session type

1. rappel de 3 notions anciennes ;
2. introduction d'une notion ;
3. pratique guidée ;
4. validation ;
5. révision planifiée.

### 21.3 Affichages produit indispensables

- mode lettre ;
- mode mot ;
- mode verset ;
- audio lent / normal ;
- affichage avec ou sans translittération ;
- affichage avec ou sans aide grammaticale ;
- mode révision ;
- mode défi ;
- tableau de progression.

### 21.4 Disparition progressive de la translittération

- Niveau 1 : autorisée ponctuellement ;
- Niveau 2 : présente en aide secondaire ;
- Niveau 3 : masquée par défaut ;
- Niveau 4 et au-delà : quasi absente, réactivable exceptionnellement.

---

## 22. Architecture fonctionnelle de l'application

### 22.1 Modules produit principaux

- onboarding
- test de positionnement
- parcours guidé
- bibliothèque de leçons
- mode lecture
- mode récitation
- mode vocabulaire
- mode grammaire
- mode analyse
- mode révision intelligente
- dashboard utilisateur
- objectifs quotidiens
- certificat / jalons

### 22.2 Dashboard utilisateur

Doit afficher :

- série quotidienne ;
- temps d'étude ;
- niveau actuel ;
- compétences fortes / fragiles ;
- prochains items à réviser ;
- derniers versets analysés ;
- progression par axe.

### 22.3 Personnalisation

L'app doit adapter :

- difficulté ;
- volume de révision ;
- priorité lecture vs vocabulaire vs grammaire ;
- réapparition des erreurs.

---

## 23. Parcours quotidiens recommandés

### 23.1 Formule 10 minutes

- 3 min révision
- 4 min nouvelle notion
- 3 min validation rapide

### 23.2 Formule 20 minutes

- 5 min révision
- 8 min nouvelle notion
- 4 min exercice appliqué
- 3 min rappel audio / lecture

### 23.3 Formule 45 minutes

- 10 min révision espacée
- 15 min nouvelle leçon
- 10 min exercices ciblés
- 10 min passage coranique appliqué

---

## 24. Backlog pédagogique structuré

### 24.1 Epic A — Lecture fondamentale

**Features** :
- alphabet
- formes des lettres
- diacritiques
- syllabation
- lecture de mots
- fluidité

**User stories** :
- En tant que débutant absolu, je veux reconnaître les lettres pour ne plus voir l'arabe comme un bloc illisible.
- En tant qu'apprenant, je veux lire des syllabes puis des mots pour entrer dans une vraie lecture.
- En tant qu'utilisateur, je veux m'entraîner sur mes confusions fréquentes pour corriger mes faiblesses.

### 24.2 Epic B — Prononciation et tajwīd

**Features** :
- discrimination auditive
- makhārij
- madd
- règles de nūn et mīm sākinah
- pauses

**User stories** :
- En tant qu'utilisateur, je veux entendre puis reproduire les sons difficiles pour éviter les erreurs grossières.
- En tant que lecteur, je veux appliquer les règles de base du tajwīd sur des extraits courts.

### 24.3 Epic C — Vocabulaire coranique

**Features** :
- mots-outils fréquents
- racines
- cartes mémoire
- quiz contextuels
- familles lexicales

### 24.4 Epic D — Grammaire utile

**Features** :
- catégories grammaticales
- prépositions
- pronoms
- phrases nominales / verbales
- verbes essentiels

### 24.5 Epic E — Analyse coranique

**Features** :
- mot à mot
- structure de verset
- guidage syntaxique
- compréhension contextuelle
- passages annotés

---

## 25. Priorisation MVP / V2 / V3

### 25.1 MVP — Ce qu'il faut absolument livrer en premier

Objectif : avoir une app crédible, utile, cohérente.

**Contenu prioritaire** :
- onboarding et test de niveau ;
- alphabet complet ;
- diacritiques ;
- lecture de syllabes et mots ;
- premiers exercices audio ;
- vocabulaire très fréquent de base ;
- catégories grammaticales fondamentales ;
- premiers versets courts avec lecture guidée ;
- dashboard simple ;
- répétition espacée.

**Pourquoi** : sans ça, l'app n'a pas de colonne vertébrale.

### 25.2 V2 — Renforcement sérieux

- tajwīd plus structuré ;
- racines et schèmes ;
- phrases nominales / verbales ;
- analyse guidée plus fine ;
- parcours de remédiation plus intelligent ;
- enregistrements audio utilisateur.

### 25.3 V3 — Différenciation premium

- analyse semi-automatique avancée ;
- comparaison de lectures ;
- annotations riches ;
- parcours avancé vers autonomie ;
- bibliothèques de passages thématiques ;
- coach d'étude adaptatif.

---

## 26. Contenus à produire en priorité absolue

### Lot 1 — Lancement pédagogique

1. alphabet complet
2. formes des lettres
3. diacritiques de base
4. shadda / sukūn / voyelles longues
5. lecture de syllabes
6. lecture de mots courts
7. discrimination des lettres proches
8. premiers sons difficiles

### Lot 2 — Noyau coranique exploitable

1. mots-outils fréquents
2. pronoms essentiels
3. prépositions essentielles
4. premières particules
5. premiers versets courts guidés
6. structure nom / verbe / particule

### Lot 3 — Montée en gamme

1. tajwīd prioritaire
2. phrases nominales / verbales
3. racines
4. verbes fréquents
5. analyse mot à mot

---

## 27. Catalogue des erreurs fréquentes à intégrer dans le moteur de correction

### 27.1 Lecture

- oubli des points ;
- confusion de forme liée ;
- oubli de voyelle ;
- allongement mal géré ;
- shadda ignorée ;
- sukūn transformé en voyelle.

### 27.2 Prononciation

- ح prononcé comme ه ;
- ع effacé ;
- ق aplati vers ك ;
- ص prononcé comme س ;
- ط prononcé comme ت ;
- ض réduite à د.

### 27.3 Grammaire

- préposition ignorée ;
- pronom suffixe non reconnu ;
- confusion nom / verbe ;
- sujet et prédicat confondus.

### 27.4 Compréhension

- traduction mot à mot absurde ;
- perte de la structure ;
- oubli des particules ;
- confusion sens principal / sens contextuel.

---

## 28. Exemple de roadmap de production de contenu

### Sprint contenu 1

- Niveaux 0 à 2 complets
- 150 à 250 exercices
- 200 audios courts
- 1 dashboard initial

### Sprint contenu 2

- Niveau 3 complet
- début niveau 4
- 100 mots fréquents priorisés
- premiers mini-passages

### Sprint contenu 3

- Niveau 4 structuré
- Niveau 5 partiel
- premiers modules grammaire
- première boucle d'analyse guidée

### Sprint contenu 4

- Niveaux 6 et 7
- système racines / schèmes
- progression vers versets annotés

### Sprint contenu 5

- Niveaux 8 à 10
- compréhension guidée
- consolidation et adaptation fine

---

## 29. Recommandations produit franches

### 29.1 Ce qu'il faut faire

- partir du déchiffrage réel, pas d'une vitrine esthétique ;
- traiter très tôt les confusions visuelles et phonétiques ;
- faire monter ensemble lecture, audio, vocabulaire et structure ;
- garder le Coran présent très tôt, mais sur extraits pédagogiquement sélectionnés ;
- utiliser la répétition espacée partout où elle a du sens ;
- rendre visible la progression par compétence.

### 29.2 Ce qu'il ne faut pas faire

- promettre “comprendre le Coran rapidement” par marketing vide ;
- noyer le débutant sous le jargon grammatical ;
- garder la translittération comme béquille permanente ;
- empiler des listes de mots sans contexte ;
- enseigner le tajwīd comme un cours isolé du texte.

### 29.3 Positionnement premium crédible

Ton avantage concurrentiel peut venir de ce triptyque :

- **lecture réellement structurée**,
- **tajwīd utile et progressif**,
- **analyse linguistique accessible mais sérieuse**.

C'est là que l'app devient plus forte qu'une simple appli alphabet et plus claire qu'un cursus traditionnel mal séquencé.

---

## 30. Structure finale recommandée pour la base de contenu

### 30.1 Hiérarchie recommandée

- Niveau
  - Module
    - Leçon
      - Exemples
      - Exercices
      - Quiz
      - Audio
      - Remédiation
      - Révision

### 30.2 Métadonnées minimales par leçon

- id
- titre
- niveau
- module
- durée
- type (lecture / audio / vocabulaire / grammaire / analyse)
- prérequis
- objectifs
- compétences ciblées
- difficulté
- contenu principal
- assets audio
- exercices associés
- seuil de validation
- liens de remédiation
- tags lexicaux / grammaticaux / tajwīd

---

## 31. Conclusion opérationnelle

Le curriculum d'une app d'arabe coranique solide doit être pensé comme un **système d'acquisition progressive**, pas comme une collection de cours.

La bonne séquence est nette :

1. **voir les lettres**
2. **les lire**
3. **les prononcer correctement**
4. **lire des mots puis des versets**
5. **reconnaître le vocabulaire fréquent**
6. **comprendre les structures**
7. **analyser les versets**
8. **devenir progressivement autonome**

C'est ce squelette qui couvre les attentes sérieuses et les points clés pour ton besoin.

---

## 32. Références de cadrage

Ce curriculum est aligné avec plusieurs constats solides utiles au design du produit :

- le Coran relève d'une forme ancienne de l'arabe classique ;
- l'écriture arabe repose sur un système consonantique avec diacritiques essentiels pour l'apprentissage et les textes vocalisés ;
- l'analyse morphologique et syntaxique mot à mot est un levier majeur pour l'apprentissage de l'arabe coranique ;
- un cursus de classique/arabe d'accès aux textes fonctionne mieux quand il articule lecture, grammaire, compréhension et analyse.

Références à consulter pour cadrage :

- Britannica — *Qur'an* : https://www.britannica.com/topic/Quran
- Britannica — *Arabic language* : https://www.britannica.com/topic/Arabic-language
- Cambridge — *Learning to Read Arabic* : https://www.cambridge.org/core/books/learning-to-read-across-languages-and-writing-systems/learning-to-read-arabic/7F78A41198F37A7F3FF34E3122663715
- Quranic Arabic Corpus : https://corpus.quran.com/
- Cambridge Muslim College — *Classical Arabic* : https://www.cambridgemuslimcollege.ac.uk/programmes/classicalarabic/

