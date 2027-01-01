# Provenance des fichiers audio

Vérifié le 01/01/2027.

## D'où viennent les trois fichiers

| Fichier | Usage dans l'app |
| --- | --- |
| `Al-Fatiha.mp3` | récitation d'Al-Fatiha (`js/data/prayer.js`) |
| `Bakara Ayat 1-5.mp3` | « Récitateur 1 », Al-Baqara versets 1 à 5 |
| `Surat Baqarah 1-5 .mp3` | « Récitateur 2 », mêmes versets — la comparaison des deux récitations est l'intérêt de l'exercice |

Source : <https://www.bismirabbika.com/coran-francais/sourate-2-al-baqara/>, qui
relaie les téléchargements de `audio.coran-islam.com` (récitateurs nommés, MP3
complets par sourate).

## Les conditions affichées par la source

Extrait des mentions légales de Bismirabbika.com, relevé le 01/01/2027 :

> Le texte sacré du Saint Coran appartient au patrimoine universel ; les polices
> calligraphiques QCF, les traductions, les tafsirs classiques et les
> enregistrements audio des récitateurs sont diffusés à des fins éducatives,
> spirituelles et non commerciales d'accès libre. Pour toute demande d'ayant
> droit ou de retrait, utilisez notre formulaire de contact.

Ce que le site interdit par ailleurs, c'est « toute reproduction massive ou
aspiration automatisée (scraping) des pages **éditoriales** » — les pages, pas
les enregistrements.

Cette app est gratuite, éducative et non commerciale : l'usage entre dans ce
que la source annonce. À noter tout de même, pour ne pas se raconter d'histoire :
c'est la position d'un rediffuseur, pas une licence accordée par les ayants
droit eux-mêmes, et le site fonctionne lui-même sur la base du retrait à la
demande. Si une réclamation arrive un jour, la réponse est de retirer les
fichiers, pas de discuter.

## Ce qu'on ne sait pas : le nom des récitateurs

Les fichiers ne portent aucune métadonnée ID3 : seul subsiste le tag d'encodeur
`Lavf60.16.100`, c'est-à-dire un ré-encodage par ffmpeg. C'est attendu — les
extraits « versets 1 à 5 » ont forcément été découpés dans un MP3 de sourate
complète, et le découpage efface les tags.

Conséquence : l'app affiche « Récitateur 1 » et « Récitateur 2 » faute de mieux.
Nommer les récitateurs serait plus juste envers eux et plus utile à l'apprenant,
qui pourrait retrouver la même voix ailleurs. À faire si les fichiers sont un
jour retéléchargés — garder alors les tags, ou noter le nom ici.

## Si ces fichiers doivent être remplacés

Ils ne sont **pas** dans `APP_SHELL` (`bump.mjs` exclut volontairement `audio/`
du précache) : ils sont chargés à la demande. Les remplacer ne casse donc rien
du mode hors connexion, et ne justifie pas de bump de `CACHE_VERSION` — mais
pensez aux noms de fichiers, qui contiennent des espaces, dont un avant
l'extension de `Surat Baqarah 1-5 .mp3`. Fragile dans une URL.
