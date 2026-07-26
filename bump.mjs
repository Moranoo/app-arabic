// Incrémente CACHE_VERSION dans sw.js — l'unique bouton de cache-busting de l'app.
//
// Le service worker sert tout en cache-first, et supprime à l'activation tout
// cache dont le nom ne correspond plus. Changer ce seul numéro suffit donc à
// purger le JS, le CSS et les polices chez tous les utilisateurs. C'est pour ça
// qu'il n'y a plus de `?v=` sur les imports : un seul numéro, un seul endroit.
//
// Usage : node bump.mjs            -> v17 vers v18
//         node bump.mjs --check    -> affiche la version, ne modifie rien
//         node bump.mjs --staged   -> mode hook : bump seulement si un fichier
//                                     mis en cache est indexé, puis `git add sw.js`

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SW_URL = new URL('./sw.js', import.meta.url);
const SW_PATH = fileURLToPath(SW_URL);
const REPO = fileURLToPath(new URL('.', import.meta.url));
const PATTERN = /(const CACHE_VERSION = 'v)(\d+)(';)/;

// Chemins dont une modification doit invalider le cache des utilisateurs.
// (audio/ et les .md en sont volontairement exclus : jamais dans APP_SHELL,
// et le fetch handler les recache tout seuls sous leur propre URL.)
const CACHED_PATHS = [/^js\//, /^css\//, /^fonts\//, /^icons\//, /^index\.html$/, /^manifest\.json$/];

const git = (...args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8' });

function readVersion(source) {
  const match = source.match(PATTERN);
  if (!match) {
    console.error("Erreur : CACHE_VERSION introuvable dans sw.js (format attendu : `const CACHE_VERSION = 'v17';`).");
    process.exit(1);
  }
  return Number(match[2]);
}

const source = readFileSync(SW_PATH, 'utf8');
const current = readVersion(source);

if (process.argv.includes('--check')) {
  console.log(`CACHE_VERSION actuelle : v${current}`);
  process.exit(0);
}

if (process.argv.includes('--staged')) {
  const staged = git('diff', '--cached', '--name-only').split('\n').filter(Boolean);
  if (!staged.some((file) => CACHED_PATHS.some((re) => re.test(file)))) {
    process.exit(0); // rien de mis en cache n'a bougé, pas besoin de purger
  }

  // Déjà bumpé (à la main, ou par une exécution précédente) ? On ne touche à rien.
  let committed;
  try {
    committed = readVersion(git('show', 'HEAD:sw.js'));
  } catch {
    process.exit(0); // pas encore de HEAD (dépôt vierge) : rien à comparer
  }
  if (current !== committed) {
    console.log(`bump.mjs : CACHE_VERSION deja a v${current} (HEAD est a v${committed}), rien a faire.`);
    process.exit(0);
  }

  const next = current + 1;
  writeFileSync(SW_PATH, source.replace(PATTERN, `$1${next}$3`));
  git('add', '--', 'sw.js');
  console.log(`bump.mjs : CACHE_VERSION v${current} -> v${next}, sw.js ajoute au commit.`);
  process.exit(0);
}

const next = current + 1;
writeFileSync(SW_PATH, source.replace(PATTERN, `$1${next}$3`));
console.log(`CACHE_VERSION : v${current} -> v${next}`);
console.log('Pensez a commiter sw.js avec le reste de vos changements.');
