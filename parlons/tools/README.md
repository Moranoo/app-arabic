# tools/ — vérification, hors application

Rien ici n'est servi ni mis en cache : ces scripts ne tournent qu'en local, en
Node pur, sans dépendance. Supprimer ce dossier n'a aucun effet sur l'app.

Le serveur de test expose deux surfaces supplémentaires (`/__test.html` et
`/__driver.js`) qui n'existent que dans `serve.mjs` — le projet lui-même reste
propre.

## Les trois vérifications

```sh
# 1. syntaxe des modules, résolution des imports, cohérence de PRECACHE
node tools/check.mjs . .tmp/shadow

# 2. cohérence du contenu pédagogique (toutes les banques de questions)
#    Le 3ᵉ argument est le nombre de tirages : les banques sont générées
#    aléatoirement, un seul tirage ne prouve presque rien. 20 par défaut.
node tools/check-data.mjs . .tmp/mirror 30

# 3. parcours complet dans un vrai navigateur
node tools/serve.mjs . 8765 &
chrome --headless --disable-gpu --virtual-time-budget=120000 \
       --dump-dom http://localhost:8765/__test.html | grep -A99 test-report
```

Sous Windows, Chrome se trouve en général à
`C:\Program Files\Google\Chrome\Application\chrome.exe`.

## Ce que chacun attrape

**check.mjs** — un `import` cassé, un fichier `js/` oublié dans `PRECACHE`, une
entrée `PRECACHE` qui pointe dans le vide.

**check-data.mjs** — une question sans explication, un distracteur en double,
une bonne réponse absente de ses propres options, une catégorie de classement
qui ne reçoit aucun item, une syllabation qui ne reconstruit pas le mot, une
règle d'accent qui contredit la terminaison, deux mots d'un même thème avec le
même emoji (l'association image↔mot deviendrait indécidable), un niveau marqué
`ready` sans vue déclarée dans `app.js`.

Il rejoue chaque banque plusieurs fois, et c'est essentiel : les deux derniers
bugs trouvés n'apparaissaient qu'environ une fois sur dix. Un contrôle qui
passe une fois ne veut rien dire sur du contenu tiré au sort.

**driver.js** — joue plusieurs sessions entières, force une erreur volontaire
par session, et vérifie que chaque moteur est atteint, que « Réessayer » est
proposé, que l'erreur est expliquée, et qu'en profil enfant aucun score
n'apparaît nulle part.

## Icônes

`gen-icons.mjs` régénère les PNG du manifeste à partir de formes décrites dans
le script (PNG écrit à la main avec `zlib`, aucune dépendance). À relancer
uniquement si `icons/icon.svg` change.

```sh
node tools/gen-icons.mjs icons
```
