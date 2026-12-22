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

// Free slots as soon as a canvas leaves the DOM (route change, modal close,
// menu close) so later effects can acquire a context again.
new MutationObserver(mutations => {
  for (const m of mutations) {
    for (const node of m.removedNodes) scanRemoved(node);
  }
}).observe(document.documentElement, { childList: true, subtree: true });
