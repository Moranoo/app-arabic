// Syntax-checks every module and verifies that each relative import resolves.
import { readdirSync, statSync, readFileSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.argv[2];
const TMP = process.argv[3];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules' || name === '.claude') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(m?js)$/.test(name)) out.push(full);
  }
  return out;
}

rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

const files = walk(ROOT);
let errors = 0;

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const source = readFileSync(file, 'utf8');

  // --- syntax ---
  const shadow = join(TMP, rel.replace(/[\\/]/g, '__').replace(/\.m?js$/, '.mjs'));
  writeFileSync(shadow, source);
  try {
    execFileSync(process.execPath, ['--check', shadow], { stdio: 'pipe' });
  } catch (e) {
    errors++;
    console.log(`SYNTAX  ${rel}\n${e.stderr?.toString().split('\n').slice(0, 6).join('\n')}`);
    continue;
  }

  // --- imports resolve ---
  const specs = [...source.matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]+)['"]/g)].map((m) => m[1]);
  for (const spec of specs) {
    const target = resolve(dirname(file), spec);
    try {
      statSync(target);
    } catch {
      errors++;
      console.log(`MISSING ${rel}  ->  ${spec}`);
    }
  }
}

// --- precache list matches reality ---
const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
const listed = [...(/const\s+PRECACHE\s*=\s*\[([\s\S]*?)\];/.exec(sw)[1]).matchAll(/'([^']+)'/g)]
  .map((m) => m[1])
  .filter((p) => p !== './');

for (const path of listed) {
  try {
    statSync(join(ROOT, path));
  } catch {
    errors++;
    console.log(`PRECACHE listed but absent: ${path}`);
  }
}

const shipped = walk(ROOT)
  .map((f) => relative(ROOT, f).replace(/\\/g, '/'))
  .filter((f) => f.startsWith('js/'));
for (const path of shipped) {
  if (!listed.includes(path)) {
    errors++;
    console.log(`PRECACHE missing entry: ${path}`);
  }
}

console.log(errors ? `\n${errors} problème(s)` : `\nOK — ${files.length} modules`);
process.exit(errors ? 1 : 0);
