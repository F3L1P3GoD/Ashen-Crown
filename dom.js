// dom.js — Utilidades para crear y componer nodos del DOM con JS puro

/**
 * Crea un elemento HTML con atributos, clases y texto opcionales.
 * @param {string} tag
 * @param {Object} opts
 * @returns {HTMLElement}
 */
export function el(tag, opts = {}) {
  const node = document.createElement(tag);
  if (opts.cls)  node.className = (Array.isArray(opts.cls) ? opts.cls.join(' ') : opts.cls);
  if (opts.text) node.textContent = opts.text;
  if (opts.html) node.innerHTML = opts.html;
  if (opts.id)   node.id = opts.id;
  if (opts.style) Object.assign(node.style, opts.style);
  if (opts.attrs) Object.entries(opts.attrs).forEach(([k, v]) => node.setAttribute(k, v));
  if (opts.on)   Object.entries(opts.on).forEach(([k, v]) => node.addEventListener(k, v));
  return node;
}

/**
 * Añade múltiples hijos a un padre.
 * @param {HTMLElement} parent
 * @param {...HTMLElement} children
 * @returns {HTMLElement} parent
 */
export function append(parent, ...children) {
  children.flat(Infinity).forEach(c => { if (c) parent.appendChild(c); });
  return parent;
}

/**
 * Shorthand para crear un div con clase(s).
 */
export function div(cls, ...children) {
  const d = document.createElement('div');
  d.className = cls;
  children.flat(Infinity).forEach(c => {
    if (typeof c === 'string') d.insertAdjacentHTML('beforeend', c);
    else if (c) d.appendChild(c);
  });
  return d;
}

/**
 * Crea un nodo de texto SVG-safe.
 */
export function svgEl(tag, attrs = {}) {
  const ns = 'http://www.w3.org/2000/svg';
  const node = document.createElementNS(ns, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  return node;
}
