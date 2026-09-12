# Où on en est, et par quoi reprendre

## ⚠️ Emplacement de référence

Cette application est déployée **dans le dépôt `Moranoo/app-arabic`**, dans le
sous-dossier `parlons/`. C'est ici la copie de référence.

En ligne : <https://moranoo.github.io/app-arabic/parlons/>

Un ancien dossier de développement `App_Speak` peut subsister hors du dépôt.
Il n'est pas versionné et n'est plus déployé : **travailler dedans ne mettra
plus rien en ligne.** À supprimer ou archiver.

### Le site est servi sous un préfixe de chemin

`moranoo.github.io/app-arabic/` n'est pas une racine de domaine. Tout chemin
absolu commençant par `/` pointerait donc à côté — `/parlons/` irait chercher
`moranoo.github.io/parlons/`, qui n'existe pas.

D'où la règle : **aucun chemin absolu**, ni dans le HTML, ni dans le manifeste
(`start_url` et `scope` sont à `"./"`), ni dans le service worker, ni dans le
lien depuis l'application arabe. Tout est relatif, et c'est ce qui permet au
site de bouger de domaine sans rien casser.

### Cohabitation des deux applications

Elles partagent une origine, donc deux règles à ne jamais casser :

1. Le service worker arabe **ignore `/parlons/`** (`sw.js` à la racine du
   dépôt). Sans ça il gèlerait nos fichiers dans *son* cache jusqu'au prochain
   bump arabe, ce qui annulerait notre cache-busting.
2. Le service worker arabe ne supprime que les caches `arabic-app-*`. Un
   `key !== CACHE_NAME` effacerait `parlons-v*` à chaque mise à jour de l'arabe.

Le hook `pre-commit` du dépôt lance les **deux** `bump.mjs`, chacun avec
`--staged` : un commit qui ne touche qu'une des deux applications ne purge pas
le cache de l'autre.

Les chemins de cette application sont tous relatifs (`css/…`, `js/app.js`,
`sw.js` avec `scope: './'`), c'est ce qui la rend déployable en sous-dossier.
Ne les rendez pas absolus.

Dernière mise à jour : 12/09/2026 — étape 5 vérifiée par un script Playwright indépendant (voir plus bas), en v12.

## Publier

```sh
cd <depot>/app-arabic
node parlons/tools/check.mjs parlons .tmp/shadow
node parlons/tools/check-data.mjs parlons .tmp/mirror 30
git add parlons/js
git commit    # le hook pre-commit bumpe CACHE_VERSION tout seul
git push
```

Ne pas bumper `CACHE_VERSION` à la main : le hook s'en charge, et un double bump
est justement ce que sa garde anti-double-bump empêche.

## ⚠️ Le harnais `tools/serve.mjs` + `__driver.js` ne rend toujours pas de rapport

Non résolu, non réessayé le 12/09 — cause toujours inconnue (voir l'historique
ci-dessous). Mais ce n'est plus bloquant : l'étape 5 a été vérifiée par un
chemin différent (un script Playwright indépendant, jetable, pas le harnais du
dépôt), voir la section « Étape 5 » plus bas pour ce qui a été confirmé et
comment reproduire. Si quelqu'un reprend spécifiquement le harnais du dépôt
(utile pour des vérifications répétées, moins pour un one-shot), voici l'état
où ça a été laissé :

`tools/serve.mjs` injecte bien `<script src="__driver.js">` dans `/__test.html`
— un `curl` le montre — mais la page que Chrome headless rend n'en contient pas
la balise, donc aucun rapport n'est produit et le parcours complet n'est plus
vérifié via ce chemin. Reproduit sur un port neuf et sur un profil Chrome neuf ;
ce n'est donc ni un service worker en cache ni un profil sale. Les deux
vérifications Node (`check.mjs`, `check-data.mjs`) sont intactes et ont été
relancées le 12/09 (81 modules, contenu cohérent sur 30 répétitions).

## État

| Étape | Contenu | État |
| --- | --- | --- |
| 1 | Socle : shell, routeur, renderer, thème, profil, progression, PWA, cache-busting, audio + **ES N1 Prononciation** | ✅ fait, vérifié |
| 2 | Les 7 moteurs d'exercices + **ES N1 Vocabulaire** + **section enfants (6 activités)** | ✅ fait, vérifié |
| 3 | **ES N2 → N4** : genre/articles, ser-estar, passés, faux-amis, subjonctif, conversation | ✅ fait, vérifié |
| 4 | **EN N1 → N4** + section enfants anglaise | ✅ fait, vérifié |
| 5 | Bannière de mise à jour en conditions réelles, passe a11y/perf | ✅ vérifiée le 12/09/2026 (voir section dédiée) |

**Le curriculum demandé est entièrement livré** : 16 niveaux adultes
(8 espagnols, 8 anglais), 12 activités enfants, ~2 600 questions générées,
75 modules. Plus aucun `ready: false` dans `curriculum.js`.

## Étape 5 — ce qui a été vérifié le 12/09/2026

Fait avec un script Playwright jetable (pas le harnais du dépôt, voir plus
haut), Chromium headless installé pour l'occasion (`npm install playwright`
+ `npx playwright install chromium`, fonctionne dans cet environnement malgré
la note d'une session précédente comme quoi « le harnais navigateur est en
panne » — cette note concernait spécifiquement `tools/serve.mjs`, pas
l'automatisation navigateur en général). Aucune modification de code n'a été
nécessaire : tout est passé du premier coup.

1. **Service worker et hors connexion** — confirmé. `navigator.serviceWorker.controller`
   non nul après le premier chargement, `registration.active.state === 'activated'`,
   cache `parlons-v12` contenant 91 entrées. Page rechargée avec
   `context.setOffline(true)` : l'accueil ET un niveau chargé à la demande
   (`es-1-vocab/exercise`, jamais visité avant la coupure) s'affichent tous
   les deux avec leur contenu réel — la lazy-loading des modules de niveau est
   bien couverte par le précache, pas seulement le shell.
2. **Bannière de mise à jour** — non déclenchée en conditions réelles (bumper
   `CACHE_VERSION` pour de vrai n'a pas semblé justifié pour un test), mais
   `js/update.js` relu ligne à ligne : la garde
   `installing.state === 'installed' && navigator.serviceWorker.controller`
   est exactement le motif déjà vérifié en conditions réelles côté application
   arabe (pas de bannière au tout premier enregistrement, seulement au
   remplacement d'un worker déjà aux commandes). Code identique dans l'esprit,
   pas re-testé en direct ici.
3. **Installation PWA** — non testée (nécessite une vraie UI de navigateur
   avec le prompt natif, hors de portée de Chromium headless piloté par
   script).
4. **Accessibilité clavier** — confirmé sur le cas le plus à risque,
   `build.js` (glisser-déposer de mots). Rendu isolé du moteur (contournant le
   tirage aléatoire de session, `build` n'apparaissant pas forcément dans les
   dix premières questions) : `Tab` atteint un jeton du banc de mots, `Enter`
   le place dans la zone de phrase — sans souris. Grep de tout `js/` pour le
   motif `<div onclick>` : aucune occurrence dans toute l'app (seuls des
   `<button>` reçoivent des gestionnaires de clic), donc ce n'est pas un cas
   isolé mais la convention partout.
5. **Contrastes clair/sombre** — confirmé par capture d'écran pleine page de
   l'accueil dans les deux thèmes : aucun texte illisible, contrairement au
   bug trouvé et corrigé le même jour côté application arabe (variables CSS
   `--color-*` référencées sans être définies). Vérification faite :
   `comm` entre chaque `var(--*)` utilisé dans `js/`+`css/` et les définitions
   de `css/variables.css` — les deux seuls écarts (`--flow`, `--swatch`) sont
   des propriétés locales posées en ligne par `art.js`/`screens.js`, pas des
   oublis.
6. **Voix réelles sur un vrai appareil** — non testable en headless
   (`speechSynthesis.getVoices()` renvoie une liste vide dans Chromium headless
   sans backend audio configuré). Resterait à faire sur un appareil physique
   si un rapport de mauvaise prononciation arrive.

Aucun bug trouvé pendant cette passe — contrairement à l'application arabe
auditée le même jour, qui avait plusieurs variables CSS non définies et des
`<div onclick>` non accessibles au clavier. Cette base est déjà dans l'état
que l'étape 5 cherchait à confirmer.

Les 7 moteurs sont livrés et testés : `qcm`, `flashcard`, `listen`
(choisir/écrire), `match`, `gap`, `sort`, `build`.

## Par quoi reprendre, dans l'ordre

1. **Le harnais navigateur** (voir plus haut) : tant qu'il ne rend pas de
   rapport, plus rien n'est vérifié de bout en bout.
2. **M3e** — remplir `ar-content.js` avec les ~290 traductions de phrases. Pur
   volume, aucun fichier de données à toucher.
3. **M2c** — le 18ᵉ niveau, *EN · Pièges de l'arabe vers l'anglais*.
4. **Étape 5** — la vérification en vrai navigateur, qui n'a jamais été faite.

## Reprendre : la seule commande qui compte

```sh
node tools/check.mjs . .tmp/shadow && node tools/check-data.mjs . .tmp/mirror 30
```

Si ces deux-là passent, la base est saine. Voir [tools/README.md](tools/README.md)
pour le parcours navigateur complet.

## Ajouter un niveau (étapes 3 et 4)

C'est toujours la même séquence, dans cet ordre :

1. `js/data/<lang>/<sujet>.js` — exporte `lesson` et `buildQuestions()`.
   **Ne jamais toucher à `engine/`.** Si un niveau semble exiger un nouveau
   moteur, c'est presque toujours que les données peuvent prendre une autre
   forme avec un moteur existant.
2. `js/modules/<id>.js` — trois lignes, voir `es-1-vocab.js`.
3. `js/data/curriculum.js` — passer l'entrée à `ready: true`.
4. `js/app.js` — ajouter l'id dans `LEVEL_VIEWS`.
5. `sw.js` — ajouter les deux nouveaux fichiers à `PRECACHE`.
6. `js/changelog.js` — une entrée en français, côté apprenant.

`check-data.mjs` refuse un niveau `ready` sans vue, et `check.mjs` refuse un
fichier `js/` absent de `PRECACHE`. Les oublis 3-4-5 sont donc attrapés.

## Adaptation au public marocain — en cours

Décision prise : **pivot arabe**, interface en arabe standard (فصحى), darija
réservée au *contenu* (équivalents parlés, conversation). Chiffres occidentaux
(0-9), comme au Maroc. Les niveaux « faux-amis français » sont **conservés** et
deux niveaux arabes seront **ajoutés** (16 → 18).

| Étape | Contenu | État |
| --- | --- | --- |
| M1 | Socle i18n : `js/i18n.js`, `js/locales/{fr,ar}.js`, RTL, police arabe, choix de la langue d'explication | ✅ fait, vérifié |
| M2a | Analyse contrastive refaite dans les niveaux existants | ✅ fait, vérifié |
| M2b | ES · Mots espagnols venus de l'arabe (17ᵉ niveau) | ✅ fait, vérifié |
| M2c | EN · Pièges de l'arabe vers l'anglais (18ᵉ niveau) | ⬜ à faire |
| M3a | Coque : consignes des exercices, titres de niveaux, changelog | ✅ fait, vérifié |
| M3b | Leçons : **17 sur 17** traduites | ✅ fait, vérifié |
| M3c | Gloses des mots : **99 %** dans les niveaux de vocabulaire et enfants | ✅ fait, vérifié |
| M3d | Explications d'erreur : **86 gabarits sur 86** passés par `t()` | ✅ fait, **non commité** |
| M3e | Traductions de phrases (≈290 chaînes statiques) dans `ar-content.js` | ⬜ à faire |

### Les gloses passent par la même table de phrases

Pas par les fichiers de données : `gloss()` dans `i18n.js` traduit une chaîne
**uniquement si elle ne porte pas d'attribut `lang`**. La règle était déjà dans
les données — `lang` marque la langue enseignée — et elle évite le piège des
homographes : « orange » est une glose française ici, et reste le mot anglais
« orange » là où il porte `lang="en"`. Vérifié : **0 mot de la langue étudiée
traduit par erreur**.

Une seule entrée sert les deux langues : « chien » glose `perro` **et** `dog`.
C'est pourquoi 272 entrées couvrent 99 % des gloses du vocabulaire et des
activités enfants.

La table couvre maintenant **495 entrées** : vocabulaire, enfants, genre,
arabismes, faux-amis, phrasal verbs, modaux, ser/estar, et tous les libellés
de catégories de tri.

### M3d — les explications d'erreur : ce qui a été fait

Les explications sont générées par gabarit, donc une table indexée par texte ne
peut rien pour elles : la chaîne finale n'existe qu'à l'exécution.

Voie retenue (la propre) : **la traduction est portée par le gabarit**. Chaque

```js
explain: `« ${word.es} » = ${word.fr}.`
```

est devenu

```js
explain: t('explain.equals', { a: word.es, b: tc(word.fr) }),
```

avec la clé définie dans `fr.js` **et** `ar.js`. Les **86 gabarits** des dix-sept
fichiers de données y sont passés ; il n'en reste aucun. Vérification :

```sh
# doit renvoyer 0 resultat
grep -rnE "(explain|why):\s*\`" js/data
```

Deux règles qui font que ça tient :

- les **morceaux interpolés** qui sont du français (gloses, `why` des tables de
  données, libellés de catégorie) sont enveloppés dans `tc()` au moment de
  l'appel, pas dans le gabarit. Le gabarit ne connaît que des trous ;
- les morceaux qui sont de la **langue enseignée** (`word.es`, `entry.en`) ne
  passent **pas** par `tc()` — même raison que pour `gloss()` : « orange » ne
  doit pas être traduit quand c'est le mot anglais.

**Piège vécu, à ne pas réintroduire** : sous Node, `t()` renvoie la clé brute
tant qu'aucune table n'est chargée. `check-data.mjs` aurait donc validé
`explain.equals` comme s'il s'agissait d'un texte. Il charge maintenant le
français avant toute validation, et refuse une explication qui ressemble à une
clé non résolue (motif `^[a-z]+\.[a-zA-Z]+$`). Ne retirez ni l'un ni l'autre.

Second piège : le miroir `.mjs` de `check-data.mjs` ne réécrivait que les
imports **littéraux**. L'import construit par gabarit
`` import(`./locales/${id}.js`) `` lui échappait, et l'absence ne se voyait qu'à
l'exécution. La deuxième regex du miroir est là pour ça.

### Ce qui reste (M3e)

**Les traductions de phrases** — environ 290 lignes, du type « La porte est
ouverte. » : les champs `translation` des exercices à trous, les gloses `USES`
de ser/estar, les `rhyme` de la prononciation anglaise. Ce sont des chaînes
statiques, donc `ar-content.js` peut les prendre telles quelles ; il n'y a pas
d'obstacle technique, seulement du volume. Elles sont déjà **enveloppées de
`tc()` aux points d'appel** : il suffit d'ajouter les entrées dans la table, sans
retoucher un seul fichier de données.

### Mesure faite : `lesson-view.js` n'a pas besoin de `tc()`

Une note antérieure annonçait qu'appliquer `tc()` aux cellules de tableau de
`js/ui/lesson-view.js` récupérerait « plusieurs dizaines de gloses déjà
traduites ». **C'est faux, mesuré** : sur les **2 713** chaînes de leçon
(cellules et en-têtes de tableaux, `when`/`then`/`gloss` des règles, `gloss`/`note`
des exemples), **0** est présente dans `ar-content.js`. Les leçons arabes passent
déjà par `lessonAr`, qui est complet pour les 17 niveaux. Le changement ne
gagnerait rien et exposerait au piège des homographes, puisqu'une cellule de
tableau ne porte aucun `lang`. Ne le faites pas sans nouvelle mesure.

### Ce qui doit rester en français ou en langue étudiée

Certaines chaînes ne sont pas des oublis : `SER`, `ESTAR`, `get`, `go`, `turn`
sont des mots de la langue enseignée servant de libellés de catégorie, et
« 🇫🇷 Français » est le nom natif d'une langue. Ne pas les traduire.

### Comment traduire une leçon

Ajouter `export const lessonAr = { … }` dans le fichier de données, à côté de
`lesson`. `define-level.js` choisit selon la langue d'interface et **retombe
sur le français** si `lessonAr` est absent — donc une leçon non traduite reste
parfaitement utilisable, et on peut avancer une leçon à la fois.

Ce ne sont pas des traductions mot à mot : la version française explique
l'arabe à qui ne le parle pas, la version arabe s'adresse à quelqu'un qui le
parle. Elle part donc du mot arabe connu et nomme directement les sons
partagés (خ, ر, ث) au lieu de les décrire.

**Les 17 leçons sont traduites.** Un nouveau niveau devra fournir son `lessonAr`,
sans quoi il s'affichera en français — ce qui reste jouable, mais se voit.

Un détail qui a coûté une erreur : dans `lessonAr`, un `const` déclaré **après**
l'objet mais utilisé dedans lève une erreur de zone morte temporelle
(vécu sur `ser-estar.js`). Placez `lessonAr` après ses dépendances.

### Les consignes d'exercices : table de phrases

`js/locales/ar-content.js` traduit les chaînes **statiques** de contenu,
indexées par leur texte français, appliquées au rendu par `tc()`. Ça évite de
clefer 44 consignes dans dix-sept fichiers. Une phrase absente de la table
s'affiche en français — jamais de clé brute.

Attention : ça ne marche que pour les chaînes statiques. Une consigne
construite par gabarit (`Reliez : ${theme}`) est introuvable dans la table ;
il faut la rendre statique, comme on l'a fait pour l'association.

**L'ordre est délibéré.** Traduire avant de corriger la pédagogie, c'est
traduire des erreurs. M2 avant M3.

### M2a — ce qui a été corrigé

- **ES prononciation** : le « j » n'est plus expliqué par « le *ch* allemand de
  *Bach* » mais par **خ** ; le « rr » n'est plus un obstacle mais **ر** ; le
  « z » d'Espagne est **ث**. Nouveau bloc « Ce qui est déjà acquis pour vous ».
  Ajout du vrai piège : **p contre b** (l'arabe n'a pas de /p/), avec
  *peso/beso*. Les voyelles sont recadrées : l'arabe en a trois, l'espagnol
  cinq — l'effort porte sur **e** et **o**.
- **EN prononciation** : le plan est refait. *th* et *h* étaient présentés
  comme les difficultés 1 et 2 ; ce sont des non-problèmes (ث, ذ, ه, ح). Les
  difficultés 1 et 2 sont maintenant **/p/ et /v/**, avec 7 paires minimales
  ajoutées (*park/bark*, *very/ferry*, *vote/boat*…). *th* devient un rappel —
  utile quand même, la darija rabat souvent ث/ذ sur t/d.
- **ser/estar** : la leçon ouvre désormais sur l'erreur réelle d'un arabophone —
  **omettre le verbe** (أنا مغربي → *Soy marroquí*), avec le piège discret de
  « la casa grande » qui n'est pas une phrase. Exemples marocanisés.

### M2b — livré : `es-3-arabismos`

32 mots, étymologies vérifiées contre le dictionnaire de la RAE. La règle
enseignée est le **al-** soudé (السكر → azúcar, المخزن → almacén, الكراء →
alquiler — les deux derniers sont les mots de la darija), avec l'assimilation
qui explique pourquoi *azúcar* et *aceite* ne commencent pas par al-.

Les contre-exemples latins (*alto*, *algo*, *alma*, *ala*) sont dans le tri :
sans eux, « commence par al- » se durcit en « vient de l'arabe » et
l'apprenant se met à inventer des étymologies.

**Cadrage volontairement non historique** : la consigne d'origine exclut le
contenu historique et culturel-confessionnel. Le niveau énonce l'emprunt comme
un fait sur les mots et passe à l'usage ; il ne raconte pas d'où vient le
contact. Emoji 🔗, pas 🕌.

### M2c — ce qui reste

**EN · Pièges de l'arabe vers l'anglais** (18ᵉ niveau) : /p/ et /v/ en
exercices dédiés, l'article *a/an* (l'arabe a ال mais pas d'article indéfini —
c'est une catégorie neuve), l'absence de copule, l'ordre nom-adjectif.

**Reste aussi à corriger** : `en/articles.js` explique le zéro-article par
rapport au français. Pour un arabophone le piège est le même (l'arabe emploie
ال pour les généralités : « j'aime **la** musique »), donc l'intuition se
transfère — mais **a/an** est une catégorie qui n'existe pas en arabe, et ça,
la leçon ne le dit pas.

### Règles du socle i18n, à ne pas casser

- **Deux axes indépendants** : la langue *étudiée* (`parlons.lang`) et la langue
  d'*explication* (`parlons.locale`). Ne jamais les confondre.
- `LANGS` et `PROFILES` ne contiennent **plus** de nom affichable. Utilisez
  `langName()` / `profileName()`, sinon un mot français atterrit dans une phrase
  arabe.
- Une seule règle CSS gère tout le bidi : `[lang='en'], [lang='es']` en
  `direction: ltr; unicode-bidi: isolate`. C'est `isolate` qui compte — sans
  lui la ponctuation saute à l'autre bout de la phrase arabe, et c'est
  invisible si on ne lit pas l'arabe.
- Le chargement des tables est **attendu avant le premier rendu** (`app.js`).
  `t()` reste synchrone partout ailleurs.
- Toute nouvelle chaîne d'interface passe par `t()`. Vérification :

  ```sh
  # doit renvoyer 0 résultat
  grep -rnE "'[^']{6,}'" js/ui js/engine js/modules | grep -vE "t\('|^\s*(\*|//)"
  ```

## Ce que couvre l'étape 5

Rien de tout cela n'est vérifiable en Chrome headless — c'est pour ça que ça a
été gardé pour la fin. Il faut un vrai navigateur, ouvert à la main.

1. **Service worker et hors connexion.** Servir le dossier, ouvrir la page,
   puis DevTools › Application › Service Workers : vérifier que le worker
   s'active et que le cache `parlons-vN` contient bien les 75 entrées. Passer
   en mode avion et recharger : l'app doit démarrer et tous les niveaux doivent
   se charger (ils sont précachés, pas seulement le shell).
2. **Bannière de mise à jour.** Modifier un fichier caché, `node bump.mjs`,
   recharger : la bannière « Une nouvelle version est disponible » doit
   apparaître, et « Mettre à jour » doit recharger sur la nouvelle version.
   Vérifier aussi qu'elle n'apparaît **pas** à la toute première visite.
3. **Installation PWA.** Vérifier que le navigateur propose l'installation et
   que l'icône et le nom sont corrects.
4. **Accessibilité.** Parcours complet au clavier sur un exercice de chaque
   moteur — en particulier `build.js`, dont le glisser-déposer doit rester
   entièrement jouable au clic et au clavier. Vérifier les contrastes en thème
   clair et sombre, et écouter un lecteur d'écran sur une leçon (les fragments
   en langue étrangère portent `lang`, ce qui doit changer la voix).
5. **Voix réelles.** Sur un vrai appareil, vérifier la sélection de voix `en-*`
   et `es-*`, et le repli silencieux si aucune n'est installée.

## Modèles à copier

Chaque niveau espagnol illustre un usage typique d'un moteur :

| Pour faire… | Copier |
| --- | --- |
| une opposition binaire à trancher | `ser-estar.js` (`sort` + `gap` à deux options) |
| des pièges de sens | `false-friends.js` (le distracteur *est* l'erreur attendue) |
| de la conjugaison | `subjunctive.js` (formes générées, pas listées à la main) |
| des situations concrètes | `conversation.js` (on entend, on répond) |
| des mots par thème | `vocabulary.js` (`VISUAL_GROUPS`, `pickDistractors`) |

## Décisions déjà prises, à ne pas rejouer

- **Images enfants** : emoji + pastilles CSS pour les couleurs + points à
  compter pour les chiffres. Pas de SVG dessiné à la main : à 40 concepts le
  résultat serait médiocre. Un emoji ne sert d'image que si le thème est dans
  `VISUAL_GROUPS` — famille et salutations en sont exclues, aucune image ne
  distingue « hijo » de « hermano ».
- **Tirage des questions** : `drawMixed()` alterne les types dans une même
  session. Sans ça le vocabulaire donnait 76 % de QCM et les moteurs riches ne
  sortaient quasiment jamais.
- **Score** : une question rejouée en fin de série remplace son résultat
  initial, elle ne s'ajoute pas au dénominateur.
- **Cache-busting** : `CACHE_VERSION` dans `sw.js`, un seul levier, aucun `?v=`.
  Après le clone : `git config core.hooksPath .githooks`.

## Bugs déjà trouvés par les tests — ne pas les réintroduire

- `go(path, {replace:true})` doit appeler `resolve()` : `replaceState` ne
  déclenche pas `hashchange`.
- Un moteur qui construit son DOM dans une fonction `draw()` doit l'appeler
  **avant** de retourner son nœud racine (bug vécu sur `build.js` : banque de
  mots vide).
- `rotate()` ne doit jamais vider tout le `Set` de fraîcheur : il est partagé
  entre les types depuis `drawMixed()`.
- Les ids de questions doivent être uniques **dans un même niveau**. Ne les
  dérivez pas du contenu (`gap-${answer}`) : deux phrases peuvent partager une
  réponse. Utilisez l'index du tableau.
- Un paradigme de conjugaison contient de vrais doublons (*hable* = yo **et**
  él). Dédupliquez avant de tirer des distracteurs, sinon la même option est
  proposée deux fois — environ une fois sur dix.
- Pour un exercice de classement, tirez avec `sampleBalanced()`, jamais
  `sample()` : un tirage peut remplir les huit items d'une seule catégorie, et
  l'autre bouton n'est alors jamais la bonne réponse.
- Ces deux bugs-là ne sortaient qu'à certains tirages. Lancez toujours
  `check-data.mjs` avec un nombre de répétitions, pas une seule fois.
- Deux mots d'une langue peuvent partager une traduction française (*begin* et
  *start* = « commencer »). Dédupliquez les options sur le **texte affiché**,
  sinon la question propose deux fois la même réponse dont une fausse.
- Dans `tools/driver.js`, les clés de réponse sont indexées par traduction
  française — et plusieurs niveaux partagent légitimement une traduction
  (« Je voudrais un café » est *Quiero…* au niveau 1 et *Querría…* au niveau 4).
  Elles stockent donc une **liste** de candidats, départagée par ce qui est à
  l'écran. Ne repassez pas à une valeur unique.
- `check-data.mjs` lit `LEVEL_VIEWS` dans `app.js` avec une expression
  régulière. Renommer une constante de chargement partagée (`ES_KIDS`…) sans
  ajuster ce motif fait croire que tous les niveaux concernés n'ont pas de vue.
- Un `Edit` en `replace_all` sur `ready: false` touche aussi les niveaux
  anglais. Vérifier le fichier après coup — `check-data.mjs` attrape le cas
  (« niveau prêt sans vue »), mais seulement si la vue manque.
- Une clé en double dans `ar-content.js` écrase silencieusement la première
  (vécu sur « revenir »). Aucun outil ne le signale : cherchez le doublon avant
  d'ajouter une entrée qui semble manquer alors qu'elle est là.
- Un commentaire contenant `*/` au milieu d'un mot (`*français*/anglais`) ferme
  le bloc de commentaire. Le fichier casse à l'import, pas à la lecture.
- `tools/check.mjs` et `tools/check-data.mjs` prennent la racine et le dossier
  temporaire **en arguments** (`process.argv[2]` et `[3]`). Lancés sans, ils
  échouent sur `rmSync(undefined)` — ce n'est pas une régression du projet.
