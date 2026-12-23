/** Contact form: opens WhatsApp with the details already typed in. */
export function contactForm(ctx) {
  ctx.on(document, 'submit', (e) => {
    if (e.target.matches('.v .nx-f')) e.preventDefault();
  });
  ctx.on(document, 'click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    const nx = t.closest('.v [data-nxsend]');
    if (nx) {
      const f = nx.closest('form'),
        g = (n) => ((f.querySelector('[name=' + n + ']') || {}).value || '').trim();
      const m =
        'Hello Vrundavan Studio.\nName: ' +
        g('n') +
        '\nEmail: ' +
        g('e') +
        '\nWedding date: ' +
        g('d') +
        '\nDetails: ' +
        g('m');
      window.open('https://wa.me/918200778149?text=' + encodeURIComponent(m), '_blank', 'noopener');
      return;
    }
  });
}
