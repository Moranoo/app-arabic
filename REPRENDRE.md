# Où on en est, et par quoi reprendre

Ce fichier suit le chantier en pause — rendre l'application disponible sur
Android/iPhone avec un widget d'écran d'accueil — précédé de ce qu'il faut
savoir sur le dépôt et la mise en ligne. Pour l'historique de l'audit
accessibilité/robustesse (commits `ad7fa1e`, `830b5c5`), voir `git log` :
c'est terminé, rien à reprendre là-dessus.

Dernière mise à jour : 01/01/2027. Rien en attente, `main` est synchronisé
avec `origin/main`. Étage 1 publié en v1.7 (`3cacfec`).

## ⚠️ Si le site renvoie 404 : vérifier la visibilité du dépôt AVANT tout

C'est arrivé le 01/01/2027 : **le dépôt avait été passé en privé**, et sur un
compte GitHub gratuit, Pages ne publie que depuis un dépôt public. Tout le
site tombe d'un coup, l'app arabe comme `/parlons/`.

Le test qui tranche en une commande, sans être connecté :

```sh
curl -s -o /dev/null -w "%{http_code}\n" \
  "https://github.com/Moranoo/app-arabic.git/info/refs?service=git-upload-pack"
# 200 = public  ·  401 = PRIVÉ  ·  404 = supprimé ou renommé
```

Un `404` sur la page du dépôt en anonyme alors que `git ls-remote` passe avec
vos identifiants dit la même chose. Ne commencez pas par fouiller les réglages
Pages : un réglage Pages ne fait jamais disparaître la page du dépôt.

Remise en ligne : Settings → General → Zone dangereuse → **Modifier la
visibilité** → Rendre public, puis vérifier dans Settings → Pages que la source
est restée sur `main` / `/ (root)`. Passer en privé désactive la publication et
elle ne se réarme pas toujours seule.

Si le dépôt doit rester privé un jour : Pages depuis un privé demande GitHub
Pro. Sinon Netlify ou Cloudflare Pages acceptent un dépôt privé en gratuit, et
comme tout est statique sans build, ça marcherait tel quel.

## Ménage du 01/01/2027, et ce qui a été délibérément laissé

Supprimés (`d4dbc7d`) : `texte.txt`, une note de chantier contenant le brief de
départ, et `docs/CNAME`, qui pointait vers `learnarabe.fr` — un domaine qui ne
répond plus. `docs/` ne contenait que ce fichier et Pages ne sert pas de là,
mais il aurait redirigé le site vers un domaine mort le jour où Pages
repasserait sur `docs/`.

**Pas de réécriture d'historique**, et c'est un choix : aucun secret n'a fuité,
le dépôt a été public pendant des mois (ce qui a été vu a pu être cloné ou
indexé), et réécrire change l'identifiant de tous les commits suivants, casse
les clones et impose un `push --force`. La réécriture sert quand un **secret**
a fuité — et là, la vraie réponse est de révoquer le secret, pas de nettoyer.

Laissé exprès : **`texte2.txt`** (38 Ko, le cours sur les piliers) est du
contenu de l'app, pas une note de chantier. Ne pas le supprimer en croyant
finir le ménage sans vérifier d'abord qu'aucun niveau ne s'en sert.

Adresse d'auteur : les nouveaux commits partent sous
`92519044+Moranoo@users.noreply.github.com`. Les 48 commits plus anciens gardent
une adresse `noreply` GitLab qui laisse deviner la partie locale de l'e-mail —
les changer, c'est la même réécriture d'historique, disproportionné pour ça.

## Audio : provenance consignée

Voir [audio/SOURCES.md](audio/SOURCES.md). En résumé : les trois MP3 viennent
de Bismirabbika.com, dont les mentions légales annoncent des enregistrements
« diffusés à des fins éducatives, spirituelles et non commerciales d'accès
libre » — ce qui couvre cette app. Un signalement éventuel arriverait par mail
avec environ un jour ouvré pour retirer le contenu soi-même : pas de coupure
sans préavis.

Détail utile : les fichiers n'ont **aucune métadonnée ID3** (seul reste
`Lavf60.16.100`, un ré-encodage ffmpeg, attendu puisque les extraits
« versets 1-5 » ont été découpés dans une sourate complète). C'est pourquoi
l'app affiche « Récitateur 1 » et « Récitateur 2 » : le nom s'est perdu au
découpage. À corriger si les fichiers sont un jour retéléchargés.

## Le projet en un coup d'œil

Objectif final : un widget d'écran d'accueil (Android + iPhone) qui affiche
en alternance la prochaine heure de prière ou un rappel de reprendre la
leçon en cours. Trois étages, dans cet ordre obligé (chacun dépend du
précédent) :

| Étage | Contenu | État |
| --- | --- | --- |
| 1 | Horaires de prière calculés dans l'app (PWA, gratuit, sans store) | ✅ fait, publié (v1.7, `3cacfec`) |
| 2 | Publication sur Google Play + App Store (fondation native obligatoire avant tout widget) | ⬜ à faire — bloqué sur des comptes développeur à créer par l'utilisateur |
| 3 | Widget natif Android (Kotlin) + iPhone (Swift), branché sur l'étage 1 et sur la progression synchronisée | ⬜ à faire — ne peut pas commencer avant l'étage 2 |

## Étage 1 — fait

`js/engine/prayer-calc.js` (calcul astronomique pur, méthode Ligue Islamique
Mondiale : Fajr 18°, Isha 17°, Asr facteur 1) + `js/modules/prayer-times.js`
(écran `#/prayer-times`, géolocalisation avec les trois états gérés, position
mise en cache). Entrée depuis "Prière & Invocations" → bouton "🕌 Voir les
horaires de prière".

Vérifié contre l'API Aladhan (mêmes coordonnées, même méthode, même date) :
correspondance à la minute près avant même d'écrire l'interface — ne pas
recoder ce moteur de calcul sans revalider de la même façon, une erreur ici
n'est pas juste un bug d'affichage.

## Étage 2 — décisions prises, rien de codé

| Plateforme | Coût | Ce qu'il faut |
| --- | --- | --- |
| Android (Google Play) | 25 € une fois | Compte développeur Google, Bubblewrap ou PWABuilder pour générer le package (TWA), fichier `assetlinks.json` à déposer sur le domaine |
| iPhone (App Store) | 99 €/an, renouvelable | Compte Apple Developer, un Mac (l'utilisateur a dit pouvoir en avoir un), Capacitor + Xcode pour empaqueter et signer |

Risque à connaître côté Apple : la règle 4.2 (fonctionnalité minimale) peut
faire rejeter une app qui ressemble à "juste un site web emballé" — celle-ci
a de vraies interactions (exercices, dessin au doigt, mode hors ligne), donc
ça devrait passer, mais jamais garanti au premier essai.

**Bloqué sur l'utilisateur** : la création des comptes développeur (carte
bancaire, identité) ne peut pas être faite par Claude — ce sont des comptes
personnels. Le travail technique (génération des packages, `assetlinks.json`,
config Xcode, icônes/captures d'écran) peut être fait ici une fois les
comptes créés.

## Étage 3 — décisions prises, rien de codé

Ne peut pas commencer avant l'étage 2 (un widget natif n'existe pas sans que
l'app soit d'abord empaquetée en app native).

Décisions déjà validées avec l'utilisateur, à ne pas rejouer :
- **Un seul widget adaptatif**, pas plusieurs widgets séparés ni un gros
  widget avec tout empilé. Il affiche l'info la plus urgente du moment :
  la prochaine prière si elle approche, sinon un rappel "reprendre la leçon".
- Techno obligatoire : Kotlin (Android App Widgets) + Swift/SwiftUI (iOS
  WidgetKit) — une PWA ou un simple wrapper (TWA/Capacitor) ne peut PAS
  fournir un vrai widget, il faut du code natif en plus de l'app empaquetée.
- Le widget devra lire les mêmes données que la PWA (progression, position)
  depuis un stockage natif partagé (Android SharedPreferences / iOS
  UserDefaults + App Groups) — l'app empaquetée devra donc synchroniser ces
  données du côté web vers ce stockage natif à chaque changement, ce que
  l'étage 2 ne fait pas tout seul. À concevoir au moment de l'étage 3, pas
  avant.

## Par quoi reprendre

0. Rien n'est en attente côté dépôt : le site tourne, `main` est synchronisé,
   le ménage est fait. Le chantier ci-dessous est le seul en pause.
1. Demander à l'utilisateur s'il a créé les comptes développeur (Google
   25 €, Apple 99 €/an) et s'il a accès à un Mac configuré.
2. Si oui : commencer l'étage 2 côté Android d'abord (plus simple, moins
   cher, pas besoin du Mac) — packaging TWA via Bubblewrap ou PWABuilder,
   `assetlinks.json` sur le domaine GitHub Pages.
3. Puis étage 2 côté iPhone (Capacitor + Xcode sur le Mac).
4. Seulement une fois les deux apps publiées : concevoir et coder l'étage 3
   (widgets natifs + synchronisation des données).

Ne pas commencer l'étage 3 en pensant "juste le widget d'abord, le store
plus tard" — l'ordre est obligatoire, pas une préférence.
