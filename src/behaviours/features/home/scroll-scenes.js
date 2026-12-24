const cl = (v) => Math.max(0, Math.min(1, v));

/** Scenes tied to the scroll position: the opening, the sideways photo strip and the curved reel wall. */
export function scrollScenes(ctx) {
  const { mq } = ctx;
  const touch = window.matchMedia('(pointer: coarse)');
  let last = '',
    trackFor = '',
    track = 0;
  ctx.frames.push(({ root, still, vh, vw }) => {
    root.querySelectorAll('[data-scrub]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const tg = still
        ? +(el.dataset.still || 0.5)
        : el.dataset.scrub === 'pin'
          ? cl(-r.top / Math.max(1, r.height - vh))
          : cl((vh - r.top) / (vh + r.height));
      const p = tg;
      const s = p.toFixed(4);
      if (el.dataset.p !== s) {
        el.dataset.p = s;
        el.style.setProperty('--p', s);
      }
    });
    const st = root.querySelector('[data-track=strip]'),
      strip = root.querySelector('[data-strip]');
    if (st && strip) {
      const dist = Math.max(0, strip.scrollWidth - vw);
      // The photos are as tall as the screen, so the strip gets wider when a phone hides
      // its address bar. The section keeps the length it had, or the page would jump.
      const size = vh + '|' + vw;
      if (!still && (!touch.matches || size !== trackFor)) {
        trackFor = size;
        track = Math.max(0, Math.round((strip.scrollWidth * vh) / strip.clientHeight) - vw);
      }
      st.style.height = still ? '' : vh + track + 'px';
      const qt = still ? 0 : cl(-st.getBoundingClientRect().top / Math.max(1, track));
      const q = qt;
      const k = q + '|' + dist;
      if (k !== last) {
        last = k;
        strip.style.transform = 'translate3d(' + -q * dist + 'px,0,0)';
      }
    }

    const reel = root.querySelector('.reelt');
    if (reel) {
      const box = reel.parentNode,
        W = box.clientWidth,
        now = performance.now(),
        k = (Math.max(820, W) / 1285) * (W < 700 ? 1.35 : 1);
      const n = reel.children.length,
        w = 280 * k,
        h = 400 * k,
        gap = 12 * k;
      if (!mq.matches)
        ctx.reelAt = (ctx.reelAt || 0) + Math.min(0.05, (now - (ctx.reelT || now)) / 1000) * 0.22;
      ctx.reelT = now;
      if (ctx.reelK !== k) {
        ctx.reelK = k;
        box.style.height =
          Math.round(262 * k * (1 + 0.53 * Math.pow((W / 2 + 90 * k) / (643 * k), 2)) + 44) + 'px';
        for (const c of reel.children) {
          c.style.width = w + 'px';
          c.style.height = h + 'px';
          c.style.margin = -h / 2 + 'px 0 0 ' + -w / 2 + 'px';
          c.style.borderRadius = 22 * k + 'px';
        }
      }
      const X = (u) => k * (205 * u + 4 * u * u * u),
        H = (x) => 262 * k * (1 + 0.53 * Math.pow(x / (643 * k), 2));
      for (let i = 0; i < n; i++) {
        const c = reel.children[i],
          u = ((((i - (ctx.reelAt || 0) + n / 2) % n) + n) % n) - n / 2;
        const x0 = X(u - 0.5) + gap / 2,
          x1 = X(u + 0.5) - gap / 2;
        const show = Math.abs(u) < 6 && x0 < W / 2 && x1 > -W / 2;
        c.style.visibility = show ? 'visible' : 'hidden';
        if (!show) {
          c.style.transform = 'translateX(-200vw)';
          continue;
        }
        const l = H(x0),
          r = H(x1),
          g = ((2 / w) * (l - r)) / (l + r),
          p = 1 - (g * w) / 2,
          q = 1 + (g * w) / 2;
        const a = (x1 * q - x0 * p) / w,
          e = (l * p) / h,
          m = (x0 * p + x1 * q) / 2;
        c.style.transform =
          'matrix3d(' +
          [a, 0, 0, g, 0, e, 0, 0, 0, 0, 1, 0, m, 0, 0, 1].map((v) => v.toFixed(7)).join(',') +
          ')';
      }
    }

    root.querySelectorAll('video[data-src],video[data-film]').forEach((v) => {
      const b = v.getBoundingClientRect(),
        roll = !mq.matches && !!v.closest('.reelt'),
        on =
          (roll || !still) &&
          b.bottom > 0 &&
          b.top < (roll ? window.innerHeight : vh) &&
          b.right > 0 &&
          b.left < vw;
      if (on && v.dataset.src && !v.getAttribute('src')) {
        v.src = v.dataset.src;
        v.currentTime = +v.dataset.t || 0;
      }
      if (on && v.paused && v.getAttribute('src')) v.play().catch(() => {});
      if (!on && !v.paused && (mq.matches || !v.hasAttribute('data-film'))) v.pause();
      const a = +v.dataset.t || 0;
      if (v.dataset.src && !v.hasAttribute('data-big') && v.currentTime > a + 1.8)
        v.currentTime = a;
    });
  });
}
