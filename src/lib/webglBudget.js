// Caps the number of live WebGL contexts. Pages mount several canvas effects;
// on weak mobile GPUs too many simultaneous contexts crash the GPU process
// (white screen) or get evicted (dead animations). Excess getContext() calls
// return null — every component already handles a missing context gracefully.

let active = 0;

const cap = () => (window.innerWidth < 768 ? 8 : 16);

const release = canvas => {
  if (canvas.__glActive) {
    canvas.__glActive = false;
    active = Math.max(0, active - 1);
  }
};

const scanRemoved = node => {
  if (node.nodeType !== 1) return;
  if (node.tagName === 'CANVAS') release(node);
  node.querySelectorAll?.('canvas').forEach(release);
};

const original = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (type, ...args) {
  if (type !== 'webgl2' && type !== 'webgl' && type !== 'experimental-webgl') {
    return original.call(this, type, ...args);
  }
  if (this.__glActive) return original.call(this, type, ...args);
  if (active >= cap()) return null;
  const ctx = original.call(this, type, ...args);
  if (ctx) {
    this.__glActive = true;
    active++;
  }
  return ctx;
};

// Hide any image that fails to load — a broken-image placeholder can render
// as a large white box on some mobile browsers.
document.addEventListener(
  'error',
  e => {
    if (e.target instanceof HTMLImageElement) e.target.style.display = 'none';
  },
  true
);

// When the GPU kills a WebGL context, affected canvases can render as solid
// white blocks on some mobile Chrome builds. Fade the dead canvas out so the
// dark page background shows instead; restore it if the context comes back.
document.addEventListener(
  'webglcontextlost',
  e => {
    if (e.target instanceof HTMLCanvasElement) e.target.style.opacity = '0';
  },
  true
);
document.addEventListener(
  'webglcontextrestored',
  e => {
    if (e.target instanceof HTMLCanvasElement) e.target.style.opacity = '';
  },
  true
);

// Free slots as soon as a canvas leaves the DOM (route change, modal close,
// menu close) so later effects can acquire a context again.
new MutationObserver(mutations => {
  for (const m of mutations) {
    for (const node of m.removedNodes) scanRemoved(node);
  }
}).observe(document.documentElement, { childList: true, subtree: true });
