/** A soft light that passes over photos and films while they are on screen. */
export function photoShine(ctx) {
  const { root } = ctx;
  const io = new IntersectionObserver(
    (es) => es.forEach((x) => x.target.classList.toggle('go', x.isIntersecting)),
    { rootMargin: '80px' },
  );
  let n = 0;
  const added = [];
  const fit = (m) => {
    if (!m.offsetWidth || m.closest('.ink,.rpop,.foot,.bar,.ttop') || m.offsetWidth < 90) return;
    const p = m.parentElement;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    let g = m.sh;
    if (!g) {
      g = m.sh = document.createElement('i');
      g.className = 'sh';
      g.setAttribute('aria-hidden', 'true');
      g.style.setProperty('--d', ((n++ * 0.73) % 5).toFixed(2) + 's');
      m.after(g);
      added.push(m);
      io.observe(g);
    }
    g.style.left = m.offsetLeft + 'px';
    g.style.top = m.offsetTop + 'px';
    g.style.width = m.offsetWidth + 'px';
    g.style.height = m.offsetHeight + 'px';
    g.style.borderRadius = getComputedStyle(m).borderRadius;
  };
  ctx.shineFit = () => root.querySelectorAll('img,video').forEach(fit);
  ctx.shineLoad = (e) => {
    if (e.target.matches && e.target.matches('img,video') && root.contains(e.target)) fit(e.target);
  };
  ctx.on(root, 'load', ctx.shineLoad, true);
  ctx.on(root, 'loadedmetadata', ctx.shineLoad, true);
  ctx.on(window, 'resize', ctx.shineFit);
  ctx.shineT = [50, 900, 2500].map((t) => setTimeout(ctx.shineFit, t));

  ctx.defer(() => {
    ctx.shineT.forEach(clearTimeout);
    io.disconnect();
    added.forEach((m) => {
      m.sh.remove();
      delete m.sh;
    });
  });
}
