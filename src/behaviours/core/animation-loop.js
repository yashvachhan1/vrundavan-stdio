/**
 * Runs once per frame: page size variables, scroll reveals and the page's own scenes.
 *
 * --vh sets how long the pinned sections are. On phones the address bar hides and
 * shows while scrolling, which changes innerHeight. If --vh followed it, those
 * sections would change length and the page would jump, so on touch screens it only
 * changes with the width (when the phone is turned). --vh-live is the height right
 * now, for the pinned picture that fills the screen.
 */
export function animationLoop(ctx) {
  const { mq, glide } = ctx;
  const touch = window.matchMedia('(pointer: coarse)');
  let steady = 0,
    steadyWidth = 0;
  const tick = () => {
    ctx.raf = requestAnimationFrame(tick);
    glide();
    const { root } = ctx;
    const vw = root.clientWidth;
    if (!touch.matches || vw !== steadyWidth) {
      steady = window.innerHeight;
      steadyWidth = vw;
    }
    const tall = steady > 1600,
      still = tall || mq.matches;
    const vh = tall ? 760 : steady;
    root.classList.toggle('still', still);
    root.classList.toggle('play', !still);
    root.style.setProperty('--vh', vh + 'px');
    root.style.setProperty('--vh-live', (tall ? 760 : window.innerHeight) + 'px');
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
