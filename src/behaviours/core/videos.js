/**
 * Videos are muted in script as well as in markup, because browsers only allow
 * muted autoplay. Opening films show their poster first and load after the page has.
 */
export function videos(ctx) {
  ctx.root.querySelectorAll('video[data-muted]').forEach((v) => {
    v.muted = true;
  });
  const start = () =>
    ctx.root.querySelectorAll('video[data-autosrc]').forEach((v) => {
      if (v.getAttribute('src')) return;
      v.src = v.dataset.autosrc;
      v.play().catch(() => {});
    });
  if (document.readyState === 'complete') start();
  else ctx.on(window, 'load', start, { once: true });
}
