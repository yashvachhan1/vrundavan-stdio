/** Gallery filters by event and city, and loading more albums. */
export function galleryFilters(ctx) {
  const ga = { t: 'All', c: '', n: 12 };
  const gaRender = () => {
    const cs = [...document.querySelectorAll('.v .ga-c')];
    let shown = 0,
      total = 0;
    cs.forEach((c) => {
      const ok = (ga.t === 'All' || c.dataset.t === ga.t) && (!ga.c || c.dataset.c === ga.c);
      if (ok) total++;
      const show = ok && shown < ga.n;
      if (show) shown++;
      c.hidden = !show;
    });
    document
      .querySelectorAll('.v [data-ft]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.ft === ga.t));
    document
      .querySelectorAll('.v [data-fc]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.fc === ga.c));
    const e = document.querySelector('.v .ga-empty');
    if (e) e.hidden = total > 0;
    const m = document.querySelector('.v .ga-lm');
    if (m) m.parentNode.hidden = shown >= total;
  };
  ctx.onGa = (e) => {
    const t = e.target;
    if (!t.closest) return;
    const ft = t.closest('.v [data-ft]');
    if (ft) {
      ga.t = ft.dataset.ft;
      ga.n = 12;
      return gaRender();
    }
    const fc = t.closest('.v [data-fc]');
    if (fc) {
      ga.c = ga.c === fc.dataset.fc ? '' : fc.dataset.fc;
      ga.n = 12;
      return gaRender();
    }
    if (t.closest('.v .ga-lm')) {
      ga.n += 12;
      gaRender();
    }
  };
  ctx.on(document, 'click', ctx.onGa);
  gaRender();
  if ('IntersectionObserver' in window) {
    const sent = document.querySelector('.v .ga-lm');
    if (sent) {
      ctx.gaIO = new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting) {
            ga.n += 12;
            gaRender();
          }
        },
        { rootMargin: '300px' },
      );
      ctx.gaIO.observe(sent);
    }
  }

  ctx.defer(() => {
    if (ctx.gaIO) ctx.gaIO.disconnect();
  });
}
