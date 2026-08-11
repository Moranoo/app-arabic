/**
 * Hash router. Hash rather than History API because the target is GitHub
 * Pages: a deep link like /level/es-1-pron would 404 there, and no rewrite
 * rule is available on a static host.
 */

const routes = [];
let notFound = null;
let onNavigate = null;
let current = null;

/**
 * @param {string} pattern  e.g. '/level/:id/:mode'
 * @param {(params: object, query: URLSearchParams) => void} handler
 */
export function route(pattern, handler) {
  const keys = [];
  const source = pattern
    .replace(/\/$/, '')
    .split('/')
    .map((segment) => {
      if (segment.startsWith(':')) {
        keys.push(segment.slice(1));
        return '([^/]+)';
      }
      return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    })
    .join('/');
  routes.push({ regex: new RegExp(`^${source}/?$`), keys, handler });
}

export function setNotFound(handler) {
  notFound = handler;
}

export function onEachNavigation(fn) {
  onNavigate = fn;
}

/** Current path without the leading '#', query stripped. */
export function currentPath() {
  return current;
}

export function go(path, { replace = false } = {}) {
  const target = `#${path}`;
  if (location.hash === target) {
    resolve();
    return;
  }
  if (replace) {
    // replaceState does not fire `hashchange`, so a redirect done this way
    // would silently render nothing. Resolve by hand.
    history.replaceState(null, '', target);
    resolve();
  } else {
    location.hash = target;
  }
}

/** Programmatic back that never escapes the app into the previous site. */
export function back(fallback = '/') {
  if (history.length > 1 && document.referrer !== '') history.back();
  else go(fallback, { replace: true });
}

function parse() {
  const raw = location.hash.slice(1) || '/';
  const [path, search = ''] = raw.split('?');
  return { path: path.replace(/\/$/, '') || '/', query: new URLSearchParams(search) };
}

function resolve() {
  const { path, query } = parse();
  current = path;
  for (const { regex, keys, handler } of routes) {
    const match = regex.exec(path);
    if (!match) continue;
    const params = {};
    keys.forEach((key, i) => {
      params[key] = decodeURIComponent(match[i + 1]);
    });
    if (onNavigate) onNavigate(path);
    handler(params, query);
    return;
  }
  if (onNavigate) onNavigate(path);
  if (notFound) notFound(path);
}

let started = false;

export function start() {
  // Idempotent: a second call would attach a second `hashchange` listener and
  // every navigation would then render twice.
  if (!started) {
    started = true;
    addEventListener('hashchange', resolve);
  }
  resolve();
}

/**
 * Re-runs the current route without touching history. Used when something
 * outside the URL changes what the screen should say — switching the interface
 * language rebuilds every string on the page.
 */
export function refresh() {
  resolve();
}
