/** Film buttons and the date form. */
export function actions(ctx) {
  const big = () => {
    const v = document.querySelector('video[data-big]');
    if (!v.getAttribute('src')) v.src = v.dataset.src;
    return v;
  };
  ctx.on(document, 'click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t.closest('.v .grow .screen')) {
      const v = big();
      v.muted = !v.muted;
      v.play().catch(() => {});
      return;
    }
    const film = t.closest('.v .orbs button');
    if (film) {
      const v = big();
      v.currentTime = +film.dataset.t;
      v.play().catch(() => {});
    }
  });
  ctx.on(document, 'submit', (e) => {
    if (!e.target.matches('.v .ctaf')) return;
    e.preventDefault();
    const f = new FormData(e.target);
    window.open(
      'https://wa.me/918200778149?text=' +
        encodeURIComponent(
          'Name: ' +
            f.get('name') +
            '\nWedding date: ' +
            f.get('date') +
            '\nCity: ' +
            f.get('city'),
        ),
      '_blank',
    );
  });
}
