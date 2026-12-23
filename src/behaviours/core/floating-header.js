/** Header that hides while scrolling down and comes back when scrolling up. */
export function floatingHeader(ctx) {
  const { scroller, mb, mn } = ctx;
  const { hero, afterHero = false } = ctx.page.header || {};
  const every = afterHero ? 60 : 30;
  const hd = document.querySelector('.vhd');
  const bar = document.querySelector('.v .bar');
  const isPast = (y) => {
    const h = afterHero && document.querySelector(hero);
    const past = h ? h.getBoundingClientRect().bottom < 40 : y > 8;
    bar.classList.toggle('away', past);
    bar.inert = past;
    return past;
  };
  let lastY = null;
  ctx.hdT = setInterval(() => {
    const s = scroller(),
      y = s ? s.scrollTop : 0;
    if (mn.classList.contains('on'))
      mn.style.setProperty('--ot', mb.getBoundingClientRect().bottom + 10 + 'px');
    if (lastY === null) lastY = y;
    const d = y - lastY;
    lastY = y;
    const past = isPast(y);
    const open = mn.classList.contains('on');
    if (!past) {
      hd.classList.remove('on');
      hd.inert = true;
      mb.classList.remove('away');
      mb.style.removeProperty('--mbt');
      return;
    }
    if (d < -4) hd.classList.add('on');
    else if (d > 4 && !open) hd.classList.remove('on');
    const shown = hd.classList.contains('on');
    mb.classList.toggle('away', !shown && !open);
    mb.style.setProperty('--mbt', shown ? '13px' : '30px');
    hd.inert = !shown;
  }, every);

  ctx.defer(() => {
    clearInterval(ctx.hdT);
    hd.classList.remove('on');
    bar.classList.remove('away');
    bar.inert = false;
    mb.classList.remove('away');
  });
}
