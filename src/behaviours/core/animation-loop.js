/** Runs once per frame: page size variables, scroll reveals and the page's own scenes. */
export function animationLoop(ctx) {
  const { mq, glide } = ctx;
  const tick = () => {
    ctx.raf = requestAnimationFrame(tick);
    glide();
    const { root } = ctx;
    const tall = window.innerHeight > 1600,
      still = tall || mq.matches;
    const vh = tall ? 760 : window.innerHeight,
      vw = root.clientWidth;
    root.classList.toggle('still', still);
    root.classList.toggle('play', !still);
    root.style.setProperty('--vh', vh + 'px');
    root.style.setProperty('--vw', vw + 'px');
    ctx.frames.forEach((frame) => frame({ root, still, vh, vw }));
    if (!still)
      root.querySelectorAll('[data-r]:not(.in)').forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('in');
      });
  };
  tick();
  ctx.defer(() => cancelAnimationFrame(ctx.raf));
}
