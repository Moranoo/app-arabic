# Parlons

Application web d'apprentissage de l'**anglais** et de l'**espagnol** pour un
francophone débutant à intermédiaire. Interface entièrement en français.

100 % statique : aucun build, aucune dépendance, aucun CDN. Modules ES natifs
chargés directement par le navigateur. Déployable tel quel sur GitHub Pages.

## Lancer en local

Un serveur statique quelconque suffit — mais **pas** `file://` : les modules ES
et le service worker exigent une origine HTTP.

```sh
python -m http.server 8000
# puis http://localhost:8000/
```

## Après le clone : activer le hook

```sh
git config core.hooksPath .githooks
```

Le hook `pre-commit` incrémente `CACHE_VERSION` dès qu'un fichier mis en cache
entre dans un commit, et ne le fait qu'une fois (garde anti-double-bump).

## Cache-busting

`CACHE_VERSION`, dans `sw.js`, est le **seul** levier. Le service worker sert en
cache-first avec l'URL complète comme clé : aucun `?v=` n'est ajouté aux imports,
ce qui dupliquerait les entrées au lieu de les invalider. Incrémenter la
constante renomme le cache, ce qui purge l'ancienne génération à l'activation.

```sh
node bump.mjs          # v3 -> v4
node bump.mjs --show   # affiche la version courante
node bump.mjs --list   # liste les fichiers précachés
```

Les requêtes d'installation passent `cache: 'reload'` pour que le cache HTTP du
navigateur ne puisse pas remplir une nouvelle génération avec des fichiers
périmés.

## Vérifier

```sh
node tools/check.mjs . .tmp/shadow        # syntaxe, imports, PRECACHE
node tools/check-data.mjs . .tmp/mirror   # cohérence du contenu pédagogique
```

Voir [tools/README.md](tools/README.md) pour le parcours navigateur complet.
L'état d'avancement et la marche à suivre pour la suite sont dans
[REPRENDRE.md](REPRENDRE.md).

## Architecture

```text
index.html            shell + thème appliqué avant le premier rendu
sw.js                 service worker, CACHE_VERSION + liste de précache
bump.mjs              incrémente CACHE_VERSION (Node pur)
.githooks/pre-commit  bump automatique au commit
css/                  reset, variables, layout, composants, exercices, animations
fonts/                Atkinson Hyperlegible (SIL OFL 1.1), woff2 auto-hébergé
js/
  app.js              routeur + table « id de niveau -> vue »
  router.js           routeur par hash
  progress.js         progression en localStorage
  theme.js            thème sombre / clair
  profile.js          langue choisie + profil adulte / enfant
  ui/renderer.js      micro-lib el() / render(), zéro framework
  engine/             moteurs d'exercices réutilisables entre les deux langues
  modules/            une vue par niveau
  data/               contenu pédagogique, séparé par langue
```

**Règle structurante :** les moteurs d'exercices ne connaissent aucune langue.
Ils consomment des données. Ajouter une langue = ajouter des fichiers dans
`data/`, jamais toucher à `engine/`.

## Ajouter un niveau

1. Écrire `js/data/<lang>/<sujet>.js`, qui exporte `lesson` et `buildQuestions()`
   (et éventuellement `buildKidQuestions()`).
2. Créer `js/modules/<id>.js` :

   ```js
   import { defineLevel } from './define-level.js';
   import * as data from '../data/es/sujet.js';
   export default defineLevel('es', data);
   ```

3. Passer `ready: true` sur l'entrée correspondante de `js/data/curriculum.js`.
4. Ajouter l'id dans `LEVEL_VIEWS` (`js/app.js`).
5. Ajouter les deux nouveaux fichiers à `PRECACHE` dans `sw.js`.
6. Ajouter une entrée dans `js/changelog.js`.
