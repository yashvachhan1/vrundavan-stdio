/**
 * Shared state for one mounted page. Every listener, timer and element a behaviour
 * adds is registered here, so `dispose()` puts the page back as it was.
 */
export function createContext(page) {
  const disposers = [];
  const ctx = {
    page,
    root: document.querySelector('.v'),
    mq: window.matchMedia('(prefers-reduced-motion: reduce)'),
    /** Extra work to run on every animation frame: (state) => void */
    frames: [],
    on(target, type, fn, options) {
      target.addEventListener(type, fn, options);
      disposers.push(() => target.removeEventListener(type, fn, options));
    },
    defer(fn) {
      disposers.push(fn);
    },
    dispose() {
      while (disposers.length) disposers.pop()();
    },
  };
  return ctx;
}
