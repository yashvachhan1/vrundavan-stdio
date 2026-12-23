/** Eased wheel scrolling and in-page links. */
export function smoothScroll(ctx) {
  const { mq } = ctx;
  const scroller = () => {
    let n = document.querySelector('.v');
    while ((n = n && n.parentElement) && n !== document.body && n !== document.documentElement) {
      if (/auto|scroll/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight)
        return n;
    }
    return document.scrollingElement;
  };
  const off = () => window.innerHeight > 1600 || mq.matches;
  const aim = (s, y) => {
    if (ctx.to === undefined) {
      ctx.at = s.scrollTop;
      ctx.to = s.scrollTop;
      ctx.wrote = undefined;
      ctx.tm = performance.now();
    }
    ctx.to = Math.max(0, Math.min(s.scrollHeight - s.clientHeight, y(ctx.to)));
  };
  ctx.onWheel = (e) => {
    if (document.querySelector('.vmn.on')) {
      e.preventDefault();
      return;
    }
    if (ctx.wheelGuard && ctx.wheelGuard(e)) return;
    if (off() || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const s = scroller();
    if (s.scrollHeight <= s.clientHeight) return;
    e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? s.clientHeight : 1);
    aim(s, (t) => t + d);
  };
  ctx.onClick = (e) => {
    const a = e.target.closest && e.target.closest('.v a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const t = a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
    if (!t) return;
    const s = scroller(),
      y = s.scrollTop + t.getBoundingClientRect().top;
    if (off()) s.scrollTop = y;
    else aim(s, () => y);
  };

  ctx.stop = () => {
    ctx.to = undefined;
  };
  const glide = () => {
    if (ctx.to === undefined) return;
    const s = scroller(),
      now = performance.now(),
      dt = Math.min(0.05, (now - ctx.tm) / 1000);
    ctx.tm = now;
    if (ctx.wrote !== undefined && Math.abs(s.scrollTop - ctx.wrote) > 2) {
      ctx.to = undefined;
      return;
    }
    ctx.at += (ctx.to - ctx.at) * (1 - Math.exp(-6 * dt));
    if (Math.abs(ctx.to - ctx.at) < 0.5) ctx.at = ctx.to;
    s.scrollTop = ctx.at;
    ctx.wrote = s.scrollTop;
    if (ctx.at === ctx.to) ctx.to = undefined;
  };

  Object.assign(ctx, { scroller, off, aim, glide });
}

/** Attached last, after the page's own click handlers. */
export function listenToScroll(ctx) {
  ctx.on(window, 'wheel', ctx.onWheel, { passive: false });
  ctx.on(window, 'pointerdown', ctx.stop);
  ctx.on(window, 'keydown', ctx.stop);
  ctx.on(document, 'click', ctx.onClick);
}
