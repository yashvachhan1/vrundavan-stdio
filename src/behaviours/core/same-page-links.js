/** Header, menu and footer links that point at the page you are on scroll smoothly. */
export function samePageLinks(ctx) {
  ctx.on(document, 'click', (e) => {
    const a = e.target.closest && e.target.closest('.snav a, .vhd a, .vmn a, .vft a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (a.origin !== location.origin || a.pathname !== location.pathname) return;
    e.preventDefault();
    const t = a.hash ? document.querySelector(a.hash) : document.documentElement;
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
