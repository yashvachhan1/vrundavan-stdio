/** Play buttons, sound buttons and reels that start when they come on screen. */
export function filmPlayers(ctx) {
  const { reels = '.v .eng-vid video' } = ctx.page;
  ctx.on(document, 'click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    const pl = t.closest('.v [data-play]');
    if (pl) {
      const box = pl.closest('.fr-v'),
        v = box.querySelector('video');
      document.querySelectorAll('.v .fr-v video').forEach((o) => {
        if (o !== v) o.pause();
      });
      v.muted = false;
      v.controls = true;
      if (+v.dataset.t && !v.dataset.s) {
        try {
          v.currentTime = +v.dataset.t;
        } catch (x) {}
        v.dataset.s = 1;
      }
      v.play().catch(() => {});
      box.classList.add('on');
      return;
    }
    const s = t.closest('.v [data-snd]');
    if (s) {
      const v =
        s.parentNode.querySelector('video') || s.closest('.wp-hero,.wp-v').querySelector('video');
      v.muted = !v.muted;
      s.setAttribute('aria-pressed', !v.muted);
      s.textContent = v.muted ? s.dataset.off || 'Tap for sound' : 'Sound on';
      if (v.paused) v.play().catch(() => {});
    }
  });
  document.querySelectorAll('.v video[data-t]').forEach((v) => {
    const go = () => {
      try {
        v.currentTime = +v.dataset.t;
      } catch (x) {}
    };
    if (v.readyState > 0) go();
    else v.addEventListener('loadedmetadata', go, { once: true });
  });
  if (reels && 'IntersectionObserver' in window) {
    const io = (ctx.rlIO = new IntersectionObserver(
      (es) =>
        es.forEach((en) => {
          const v = en.target;
          if (en.isIntersecting) {
            const go = () => {
              try {
                if (!v.dataset.s) {
                  v.currentTime = +v.dataset.t;
                  v.dataset.s = 1;
                }
              } catch (x) {}
              v.play().catch(() => {});
            };
            if (v.readyState > 0) go();
            else v.addEventListener('loadedmetadata', go, { once: true });
          } else v.pause();
        }),
      { threshold: 0.4 },
    ));
    document.querySelectorAll(reels).forEach((v) => io.observe(v));
  }
  ctx.defer(() => {
    if (ctx.rlIO) ctx.rlIO.disconnect();
  });
}
