/**
 * Micro DOM helper. Everything the app draws goes through `el()`.
 *
 * Why not templates or innerHTML: the app injects learner-facing strings in
 * three languages plus generated distractors. Building real nodes means user
 * content can never be parsed as markup, and it keeps event wiring next to the
 * element it belongs to instead of in a separate delegation table.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const SVG_TAGS = new Set(['svg', 'path', 'circle', 'g', 'rect', 'line', 'polyline']);

/**
 * @param {string} tag  Tag name, optionally with classes: 'button.btn.btn--primary'
 * @param {object} [props]  Attributes, `on*` listeners, `dataset`, `style`.
 * @param {...any} children  Nodes, strings, numbers, arrays, or null/false.
 */
export function el(tag, props, ...children) {
  const [name, ...classes] = String(tag).split('.');
  const node = SVG_TAGS.has(name)
    ? document.createElementNS(SVG_NS, name)
    : document.createElement(name || 'div');

  if (classes.length) node.classList.add(...classes);

  // A bare string / node in the props slot is treated as a child, so
  // `el('p', 'texte')` works without an empty object.
  if (props && (typeof props !== 'object' || props instanceof Node || Array.isArray(props))) {
    children.unshift(props);
    props = null;
  }

  if (props) applyProps(node, props);
  append(node, children);
  return node;
}

function applyProps(node, props) {
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined || value === false) continue;

    if (key === 'class' || key === 'className') {
      node.classList.add(...String(value).split(/\s+/).filter(Boolean));
    } else if (key === 'text') {
      node.textContent = String(value);
    } else if (key === 'dataset') {
      for (const [k, v] of Object.entries(value)) {
        if (v !== null && v !== undefined) node.dataset[k] = String(v);
      }
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(node.style, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'ref' && typeof value === 'function') {
      value(node);
    } else if (value === true) {
      node.setAttribute(key, '');
    } else {
      node.setAttribute(key, String(value));
    }
  }
}

function append(node, children) {
  for (const child of children) {
    if (child === null || child === undefined || child === false || child === '') continue;
    if (Array.isArray(child)) append(node, child);
    else if (child instanceof Node) node.appendChild(child);
    else node.appendChild(document.createTextNode(String(child)));
  }
}

/** Empties a container and fills it with the given children. */
export function render(container, ...children) {
  container.replaceChildren();
  append(container, children);
  return container;
}

export function frag(...children) {
  const f = document.createDocumentFragment();
  append(f, children);
  return f;
}

/**
 * Foreign-language text. `lang` drives both screen-reader pronunciation and
 * the browser's own hyphenation, so it is never optional on target-language
 * strings — hence a dedicated helper rather than a convention to remember.
 */
export function foreign(lang, text, extra) {
  return el('span', { lang, ...extra }, text);
}

let toastTimer = null;

/** Transient status message. Polite: it must not interrupt an answer readout. */
export function toast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;
  clearTimeout(toastTimer);
  render(root, el('p.toast', { role: 'status' }, message));
  toastTimer = setTimeout(() => root.replaceChildren(), 2600);
}
