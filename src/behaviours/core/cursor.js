/** The round pointer that shows what a click will do. Mouse devices only. */
export function cursor(ctx) {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.vcur').forEach((n) => n.remove());
    const cur = (ctx.cur = document.createElement('div'));
    cur.className = 'vcur';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<i><svg viewBox="0 0 24 24"></svg></i>';
    document.body.appendChild(cur);
    const svg = cur.querySelector('svg');
    const ICON = {
      play: '<path fill="currentColor" d="M8 5v14l11-7z"/>',
      x: '<path d="M18 6 6 18M6 6l12 12"/>',
      go: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
      more: '<path d="M12 5v14M5 12h14"/>',
      wa: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
      ig: '<rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4"/>',
      full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
      up: '<path d="M6 15l6-6 6 6"/>',
      down: '<path d="M6 9l6 6 6-6"/>',
      zoom: '<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4M11 8v6M8 11h6"/>',
    };
    const hide = () => {
      cur.classList.remove('on');
      document.documentElement.classList.remove('vcur-on');
    };
    ctx.curMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return hide();
      const t = e.target;
      if (!t.closest || t.closest('input,textarea,select,.snav,.rpc video')) return hide();
      if (ctx.lit && ctx.lit !== t.closest('.btn,.pkb,.all a,.rpx,.cn,.qa summary,.hc'))
        ctx.lit.style.removeProperty('--gh');
      ctx.lit = t.closest('.btn,.pkb,.all a,.rpx,.cn,.qa summary,.hc');
      if (ctx.lit) {
        const b = ctx.lit.getBoundingClientRect();
        ctx.lit.style.setProperty('--gx', ((e.clientX - b.left) / b.width) * 100 + '%');
        ctx.lit.style.setProperty('--gy', ((e.clientY - b.top) / b.height) * 100 + '%');
        ctx.lit.style.setProperty('--gh', 1);
      }
      ctx.cx = e.clientX;
      ctx.cy = e.clientY;
      if (!cur.classList.contains('on')) {
        ctx.px = ctx.cx;
        ctx.py = ctx.cy;
      }
      if (!ctx.curRaf) {
        let last = performance.now();
        const step = (now) => {
          const k = 1 - Math.exp(-Math.min(now - last, 50) / 70);
          last = now;
          ctx.px += (ctx.cx - ctx.px) * k;
          ctx.py += (ctx.cy - ctx.py) * k;
          cur.style.translate = ctx.px + 'px ' + ctx.py + 'px';
          ctx.curRaf =
            Math.abs(ctx.cx - ctx.px) + Math.abs(ctx.cy - ctx.py) > 0.2
              ? requestAnimationFrame(step)
              : 0;
        };
        step(last);
      }
      cur.classList.add('on');
      document.documentElement.classList.add('vcur-on');
      let ico = '',
        big = false;
      const el = t.closest('.cd')
        ? null
        : t.closest('a,button,[role=button]:not(figure),summary,label');
      if (el && el.matches('[data-gallery] a')) {
        ico = 'zoom';
        big = true;
      } else if (el) {
        const h = el.getAttribute('href') || '',
          inText = /Instagram|@/.test(el.textContent) || /instagram/.test(h);
        ico = el.dataset.ico
          ? el.dataset.ico
          : el.matches('.fsb')
            ? 'full'
            : el.matches('.rpx') || el.closest('.fsov')
              ? 'x'
              : el.matches('.rc,.tv,.screen,.orbs button')
                ? 'play'
                : el.matches('.tmore,summary')
                  ? 'more'
                  : /wa\.me|whatsapp/i.test(h)
                    ? 'wa'
                    : inText
                      ? 'ig'
                      : el.matches('button[type=submit],form button')
                        ? 'send'
                        : 'go';
      } else if (t.tagName === 'IMG' && t.offsetWidth > 140 && !t.closest('.pks,.cta')) {
        ico = 'zoom';
        big = true;
      }
      cur.classList.toggle('ico', !!ico && !big);
      cur.classList.toggle('big', big);
      if (ico && cur.dataset.i !== ico) {
        cur.dataset.i = ico;
        svg.innerHTML = ICON[ico] || '';
      }
    };
    ctx.curDown = () => {
      cur.classList.add('press');
      cur.classList.remove('rip');
      void cur.offsetWidth;
      cur.classList.add('rip');
    };
    ctx.curUp = () => cur.classList.remove('press');
    ctx.curOut = (e) => {
      if (!e.relatedTarget) hide();
    };
    ctx.on(document, 'pointermove', ctx.curMove);
    ctx.on(document, 'pointerdown', ctx.curDown);
    ctx.on(document, 'pointerup', ctx.curUp);
    ctx.on(document, 'pointerout', ctx.curOut);
  }

  ctx.defer(() => {
    if (ctx.curRaf) cancelAnimationFrame(ctx.curRaf);
    if (ctx.cur) ctx.cur.remove();
    document.documentElement.classList.remove('vcur-on');
  });
}
