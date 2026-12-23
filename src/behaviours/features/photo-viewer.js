/** Full-screen photo viewer: scroll, arrows or swipe to change, close, share, contact. */
export function photoViewer(ctx) {
  const { captionFrom, altSuffix = ' photo, Junagadh' } = ctx.page.gallery || {};
  const svgI = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const closeView = () => {
    const o = ctx.vv;
    if (!o) return;
    ctx.vv = null;
    o.remove();
    if (ctx.vvFrom && ctx.vvFrom.focus) ctx.vvFrom.focus({ preventScroll: true });
  };
  ctx.openGal = (list, from, start) => {
    closeView();
    if (!list.length) return;
    let i = start || 0,
      lock = 0,
      y0 = null;
    const o = (ctx.vv = document.createElement('div'));
    ctx.vvFrom = from;
    o.className = 'vv photos';
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute('aria-label', 'Photos');
    o.innerHTML =
      '<p class="vvnote" aria-live="polite"></p><div class="vvbox"></div><div class="vvbar">' +
      '<button type="button" data-a="prev" data-ico="up" aria-label="Previous">' +
      svgI('M6 15l6-6 6 6') +
      '</button>' +
      '<button type="button" data-a="close" data-ico="x" aria-label="Close">' +
      svgI('M17 7 7 17M7 7l10 10') +
      '</button>' +
      '<button type="button" data-a="next" data-ico="down" aria-label="Next">' +
      svgI('M6 9l6 6 6-6') +
      '</button></div>' +
      '<div class="vvmore"><div class="vvmenu" hidden>' +
      '<button type="button" data-a="share" data-ico="send">' +
      svgI('M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 15V3M7 8l5-5 5 5') +
      'Share</button>' +
      '<button type="button" data-a="contact" data-ico="wa">' +
      svgI(
        'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
      ) +
      'Contact us</button></div>' +
      '<button type="button" data-a="more" data-ico="more" aria-label="Share and contact" aria-expanded="false">' +
      svgI('M12 5h.01M12 12h.01M12 19h.01') +
      '</button></div>';
    const box = o.querySelector('.vvbox'),
      note = o.querySelector('.vvnote'),
      menu = o.querySelector('.vvmenu');
    const load = (dir) => {
      const item = list[i],
        v = document.createElement('img');
      if (dir) v.className = dir;
      v.src = item.src;
      v.alt = item.alt || '';
      v.draggable = false;
      v.onload = () => {
        const r = v.naturalWidth / v.naturalHeight || 0.75;
        box.style.setProperty('--r', r);
        o.style.setProperty('--r', r);
      };
      const old = [...box.children];
      box.appendChild(v);
      setTimeout(() => old.forEach((n) => n.remove()), dir ? 560 : 0);
      note.textContent =
        (item.cap ? item.cap + '  \u00b7  ' : 'Photo ') + (i + 1) + ' / ' + list.length;
    };
    const step = (d) => {
      const now = Date.now();
      if (now < lock) return;
      lock = now + 650;
      i = (i + d + list.length) % list.length;
      load(d > 0 ? 'up' : 'down');
    };
    o.addEventListener('click', (e) => {
      e.stopPropagation();
      const b = e.target.closest('button');
      if (!b) {
        if (e.target === o) closeView();
        return;
      }
      const a = b.dataset.a;
      if (a === 'close') closeView();
      else if (a === 'prev') step(-1);
      else if (a === 'next') step(1);
      else if (a === 'more') {
        menu.hidden = !menu.hidden;
        b.setAttribute('aria-expanded', !menu.hidden);
      } else if (a === 'contact') {
        closeView();
        const c = document.querySelector('.v .px-lastw');
        if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (a === 'share') {
        const title = 'Vrundavan Studio, Junagadh';
        const wa = () =>
          window.open(
            'https://wa.me/?text=' + encodeURIComponent(title + ' ' + location.href),
            '_blank',
          );
        if (navigator.share)
          navigator.share({ title, url: location.href }).catch((err) => {
            if (err.name !== 'AbortError') wa();
          });
        else wa();
      }
    });
    o.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (Math.abs(e.deltaY) > 12) {
          if (Date.now() < lock) lock = Math.max(lock, Date.now() + 160);
          else step(e.deltaY > 0 ? 1 : -1);
        }
      },
      { passive: false },
    );
    o.addEventListener('pointerdown', (e) => {
      y0 = e.target.closest('button') ? null : e.clientY;
    });
    o.addEventListener('pointerup', (e) => {
      if (y0 !== null && Math.abs(e.clientY - y0) > 50) step(e.clientY < y0 ? 1 : -1);
      y0 = null;
    });
    o.addEventListener('keydown', (e) => {
      e.stopPropagation();
      if (e.key === 'Escape') closeView();
      else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        step(-1);
      } else if (e.key === 'Tab') {
        const f = [...o.querySelectorAll('button')].filter(
          (n) => n.offsetParent || n.getClientRects().length,
        );
        const k = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    if (list.length < 2)
      o.querySelectorAll('[data-a=prev],[data-a=next]').forEach((n) => {
        n.style.display = 'none';
      });
    document.body.appendChild(o);
    load();
    o.querySelector('[data-a=close]').focus({ preventScroll: true });
  };

  const captionOf = (g) => {
    if (captionFrom) {
      const fig = g.closest('figure');
      return fig ? fig.querySelector(captionFrom).textContent : '';
    }
    return g.dataset.cap || '';
  };
  ctx.on(document, 'click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    const g = t.closest('.v [data-gal]');
    if (g) {
      const cap = captionOf(g);
      return ctx.openGal(
        g.dataset.gal.split(',').map((src) => ({ src, cap, alt: cap + altSuffix })),
        g,
        0,
      );
    }
    const al = t.closest('.v .al-p');
    if (al) {
      const all = [...document.querySelectorAll('.v .al-p')];
      return ctx.openGal(
        all.map((n) => ({
          src: n.querySelector('img').src,
          cap: n.dataset.rit,
          alt: n.querySelector('img').alt,
        })),
        al,
        all.indexOf(al),
      );
    }
    const m = t.closest('.v [data-lb]');
    if (m) return ctx.openGal([{ src: m.dataset.lb, cap: '', alt: '' }], m, 0);
  });
  ctx.on(document, 'keydown', (e) => {
    if (e.key === 'Escape') closeView();
  });
  ctx.defer(() => {
    if (ctx.vv) ctx.vv.remove();
  });
}
