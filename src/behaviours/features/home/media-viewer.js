/** Full-screen viewer for films, reels and photos. */
export function mediaViewer(ctx) {
  const svgI = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const collect = (kind) => {
    const found = new Map();
    if (kind === 'photos') {
      ctx.photoSet.querySelectorAll('img').forEach((m) => {
        if (m.closest('a,button,.bar,.foot,.ttop') && !m.closest('[data-gallery] a')) return;
        const src = m.currentSrc || m.src,
          fig = m.closest('figure'),
          cap = fig && fig.querySelector('figcaption');
        if (!found.has(src))
          found.set(src, {
            at: src,
            src,
            alt: m.alt,
            cap: cap ? cap.textContent : '',
            r:
              (m.naturalWidth || +m.getAttribute('width')) /
                (m.naturalHeight || +m.getAttribute('height')) || 0.75,
          });
      });
      return [...found.values()];
    }
    const add = (at, poster, src) => {
      if (!found.has(at)) found.set(at, { at, poster, src });
    };
    if (kind === 'reels')
      document
        .querySelectorAll('.v .rc video')
        .forEach((v) => add(+v.dataset.t || 0, v.poster, v.dataset.src || v.src));
    else {
      const big = document.querySelector('video[data-big]'),
        src = big.dataset.src || big.src;
      add(+big.dataset.t || 0, big.poster, src);
      document
        .querySelectorAll('.v .orbs button')
        .forEach((b) => add(+b.dataset.t || 0, b.querySelector('img').src, src));
    }
    return [...found.values()];
  };
  const closeView = () => {
    const o = ctx.vv;
    if (!o) return;
    ctx.vv = null;
    o.remove();
    if (ctx.vvFrom && ctx.vvFrom.focus) ctx.vvFrom.focus({ preventScroll: true });
  };
  ctx.openViewer = (kind, from, at) => {
    closeView();
    ctx.shut();
    const list = collect(kind);
    if (!list.length) return;
    let i = Math.max(
        0,
        list.findIndex((x) => x.at === at),
      ),
      lock = 0,
      y0 = null;
    const o = (ctx.vv = document.createElement('div'));
    ctx.vvFrom = from;
    o.className = 'vv ' + kind;
    o.setAttribute('role', 'dialog');
    o.setAttribute('aria-modal', 'true');
    o.setAttribute(
      'aria-label',
      kind === 'reels' ? 'Reels' : kind === 'photos' ? 'Photos' : 'Films',
    );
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
        photo = kind === 'photos',
        v = document.createElement(photo ? 'img' : 'video');
      if (dir) v.className = dir;
      if (photo) {
        v.src = item.src;
        v.alt = item.alt;
        v.draggable = false;
        box.style.setProperty('--r', item.r);
        o.style.setProperty('--r', item.r);
      } else {
        v.loop = true;
        v.playsInline = true;
        v.poster = item.poster;
        v.src = item.src;
        v.onloadedmetadata = () => {
          v.currentTime = item.at;
        };
      }
      const old = [...box.children];
      box.appendChild(v);
      old.forEach((n) => n.pause && n.pause());
      setTimeout(() => old.forEach((n) => n.remove()), dir ? 560 : 0);
      if (!photo)
        v.play().catch(() => {
          v.muted = true;
          v.play().catch(() => {});
        });
      note.textContent =
        (photo
          ? item.cap
            ? item.cap + '  ·  '
            : 'Photo '
          : kind === 'reels'
            ? 'Reel '
            : 'Film ') +
        (i + 1) +
        ' / ' +
        list.length;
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
        const v = e.target.closest('video');
        if (v) {
          if (v.paused) v.play().catch(() => {});
          else v.pause();
        } else if (e.target === o) closeView();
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
        const c = document.querySelector('.v .cta');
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
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowUp') {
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
    const big = document.querySelector('video[data-big]');
    if (big) big.muted = true;
    o.querySelector('[data-a=close]').focus({ preventScroll: true });
  };
  ctx.onFs = (e) => {
    const b = e.target.closest && e.target.closest('.v .fsb');
    if (!b) return;
    const big = document.querySelector('video[data-big]'),
      times = collect('films').map((x) => x.at);
    const near = times.filter((t) => t <= big.currentTime + 0.1).pop();
    ctx.openViewer('films', b, near || 0);
  };
  ctx.closeFs = closeView;
  ctx.on(document, 'click', ctx.onFs);

  // a photo with the zoom pointer opens the viewer
  const openPhoto = (m) => {
    ctx.photoSet = m.closest('section') || document.querySelector('.v');
    ctx.openViewer('photos', m.closest('figure') || m, m.currentSrc || m.src);
  };
  ctx.onPhoto = (e) => {
    const t = e.target;
    if (!t.closest || !t.closest('.v')) return;
    const link = t.closest('.v [data-gallery] a');
    if (link) {
      e.preventDefault();
      const pic = link.querySelector('img');
      if (pic) openPhoto(pic);
      return;
    }
    // no photo viewer in packages or the date section
    if (t.closest('a,button,.rc,.tv,.bar,.foot,.ttop,.pks,.cta')) return;
    const m =
      t.tagName === 'IMG'
        ? t
        : t.closest('.v .fan figure') && t.closest('figure').querySelector('img');
    if (m && m.offsetWidth > 90) openPhoto(m);
  };
  ctx.onPhotoKey = (e) => {
    if (
      (e.key === 'Enter' || e.key === ' ') &&
      e.target.matches &&
      e.target.matches('.v .fan figure')
    ) {
      e.preventDefault();
      openPhoto(e.target.querySelector('img'));
    }
  };
  ctx.on(document, 'click', ctx.onPhoto);
  // the faded opening video must not block the photos behind it
  ctx.inkT = setInterval(() => {
    const k = document.querySelector('.v .stage .ink');
    if (k) k.style.pointerEvents = getComputedStyle(k).opacity < 0.15 ? 'none' : '';
  }, 200);
  ctx.on(document, 'keydown', ctx.onPhotoKey);
  ctx.figT = setTimeout(
    () =>
      document.querySelectorAll('.v .fan figure').forEach((f) => {
        f.tabIndex = 0;
        f.setAttribute('role', 'button');
        f.setAttribute('aria-label', 'Open photo: ' + f.textContent);
      }),
    100,
  );

  ctx.defer(() => {
    closeView();
    clearInterval(ctx.inkT);
    clearTimeout(ctx.figT);
  });
}
