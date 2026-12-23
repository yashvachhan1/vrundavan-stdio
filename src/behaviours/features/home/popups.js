/** Testimonial videos, "read more" and opening a reel. */
export function popups(ctx) {
  ctx.shut = () => {
    const pop = document.querySelector('.v .rpop:not([hidden])');
    if (!pop) return;
    pop.hidden = true;
    const v = pop.querySelector('video');
    v.pause();
    v.removeAttribute('src');
    v.load();
    if (ctx.from) ctx.from.focus({ preventScroll: true });
  };
  const show = (card) => {
    const sec = card.closest('section'),
      pop = sec.querySelector('.rpop'),
      src = card.querySelector('video');
    if (!pop || !src) return;
    const v = pop.querySelector('video'),
      at = +src.dataset.t || 0;
    ctx.shut();
    ctx.from = card;
    pop.hidden = false;
    if (pop.classList.contains('tpop')) {
      const c = card.getBoundingClientRect(),
        o = pop.getBoundingClientRect(),
        h = pop.firstElementChild.offsetHeight;
      pop.firstElementChild.style.marginTop =
        Math.max(12, Math.min(pop.offsetHeight - h - 12, c.top + c.height / 2 - o.top - h / 2)) +
        'px';
    }
    v.poster = src.poster;
    v.src = src.dataset.src || src.src;
    v.muted = false;
    v.onloadedmetadata = () => {
      v.currentTime = at;
    };
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {});
    });
    pop.querySelector('.rpx').focus({ preventScroll: true });
  };
  ctx.onReel = (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t.closest('.v .rpx') || t.matches('.v .rpop')) return ctx.shut();
    const more = t.closest('.v .tmore');
    if (more) {
      const open = more.closest('.tcard').classList.toggle('open');
      more.textContent = open ? 'Show less' : 'Read more';
      more.setAttribute('aria-expanded', open);
      return;
    }
    const reel = t.closest('.v .rc');
    if (reel) return ctx.openViewer('reels', reel, +reel.querySelector('video').dataset.t || 0);
    const card = t.closest('.v .tv');
    if (card) show(card);
  };
  ctx.onReelKey = (e) => {
    if (e.key === 'Escape') return ctx.shut();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.v .rc')) {
      e.preventDefault();
      ctx.openViewer('reels', e.target, +e.target.querySelector('video').dataset.t || 0);
    }
  };
  ctx.on(document, 'click', ctx.onReel);
  ctx.on(document, 'keydown', ctx.onReelKey);

  ctx.frames.push(({ root }) => {
    const open = root.querySelector('.rpop:not([hidden])');
    if (open) {
      const o = open.getBoundingClientRect();
      if (o.bottom < 0 || o.top > window.innerHeight) ctx.shut();
    }
  });
}
