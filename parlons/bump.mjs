#!/usr/bin/env node
/**
 * Bumps CACHE_VERSION in sw.js. Node built-ins only — this project has no
 * dependency tree and is not about to grow one for a regex.
 *
 *   node bump.mjs           bump v12 -> v13, print the new version
 *   node bump.mjs --show    print the current version, change nothing
 *   node bump.mjs --list    print the precached paths, one per line
 *   node bump.mjs --staged  hook mode: bump only if a precached file is staged
 *
 * `--list` exists so a pre-commit hook can tell whether a staged file is
 * actually cached, instead of guessing from file extensions.
 *
 * `--staged` exists because this app is deployed inside another repository, in
 * a subfolder. Only one `core.hooksPath` can be active, so the parent repo's
 * hook drives both apps and this flag is how it drives ours.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, sep } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const SW_PATH = join(HERE, 'sw.js');

const VERSION_RE = /(const\s+CACHE_VERSION\s*=\s*')v(\d+)(';)/;

function read() {
  return readFileSync(SW_PATH, 'utf8');
}

export function currentVersion(source = read()) {
  const match = VERSION_RE.exec(source);
  if (!match) throw new Error('CACHE_VERSION introuvable dans sw.js');
  return Number(match[2]);
}

export function precachedPaths(source = read()) {
  const block = /const\s+PRECACHE\s*=\s*\[([\s\S]*?)\]\s*;/.exec(source);
  if (!block) throw new Error('PRECACHE introuvable dans sw.js');
  return [...block[1].matchAll(/'([^']+)'/g)]
    .map((m) => m[1])
    .filter((path) => path !== './');
}

export function bump() {
  const source = read();
  const next = currentVersion(source) + 1;
  writeFileSync(SW_PATH, source.replace(VERSION_RE, `$1v${next}$3`), 'utf8');
  return next;
}

/**
 * Hook mode. Bumps only when a file this app precaches is actually staged, and
 * only once — a second run in the same commit (an amend, a re-run) would throw
 * away a working cache for nothing.
 */
function bumpIfStaged() {
  const git = (...args) => execFileSync('git', args, { cwd: HERE, encoding: 'utf8' });

  // Staged paths are repo-relative; ours are app-relative. `prefix` bridges the
  // two, and is '' when this app *is* the repository root.
  const root = git('rev-parse', '--show-toplevel').trim();
  const prefix = relative(root, HERE).split(sep).filter(Boolean).join('/');
  // `HEAD:` revisions are always repo-relative; pathspecs are relative to the
  // cwd we run git in, which is this folder. Mixing the two silently makes git
  // look for parlons/parlons/sw.js.
  const swRevPath = prefix ? `${prefix}/sw.js` : 'sw.js';

  const staged = git('diff', '--cached', '--name-only').split('\n').filter(Boolean);
  const cached = new Set(precachedPaths().map((path) => (prefix ? `${prefix}/${path}` : path)));
  if (!staged.some((file) => cached.has(file))) return null;

  let committed;
  try {
    committed = currentVersion(git('show', `HEAD:${swRevPath}`));
  } catch {
    return null; // sw.js not in HEAD yet: nothing stale to invalidate anywhere
  }
  if (currentVersion() !== committed) return null; // already bumped by hand

  const next = bump();
  git('add', '--', 'sw.js');
  return next;
}

const invokedDirectly = process.argv[1] && process.argv[1].endsWith('bump.mjs');
if (invokedDirectly) {
  const flag = process.argv[2];
  if (flag === '--show') {
    process.stdout.write(`v${currentVersion()}\n`);
  } else if (flag === '--list') {
    process.stdout.write(`${precachedPaths().join('\n')}\n`);
  } else if (flag === '--staged') {
    const next = bumpIfStaged();
    if (next) process.stdout.write(`parlons : CACHE_VERSION -> v${next}, sw.js ajoute au commit.\n`);
  } else {
    process.stdout.write(`v${bump()}\n`);
  }
}
