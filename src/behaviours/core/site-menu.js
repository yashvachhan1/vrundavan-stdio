/** Opens and closes the menu that components/layout/SiteHeader.tsx renders. */
export function siteMenu(ctx) {
  const mb = (ctx.mb = document.querySelector('.vmb'));
  const mn = (ctx.mn = document.querySelector('.vmn'));
  const setMenu = (on) => {
    if (on) {
      const r = mb.getBoundingClientRect();
      mn.style.setProperty('--ot', r.bottom + 10 + 'px');
      mn.style.setProperty('--ox', r.left + r.width / 2 + 'px');
      mn.style.setProperty('--oy', r.top + r.height / 2 + 'px');
    }
    mn.classList.toggle('on', on);
    mb.setAttribute('aria-expanded', on);
    mn.querySelectorAll('a').forEach((a) => {
      a.tabIndex = on ? 0 : -1;
    });
  };
  ctx.setMenu = setMenu;
  ctx.on(mb, 'click', () => setMenu(!mn.classList.contains('on')));
  ctx.on(
    mn,
    'wheel',
    (e) => {
      e.stopPropagation();
      if (mn.scrollHeight <= mn.clientHeight) e.preventDefault();
    },
    { passive: false },
  );
  ctx.onMenuTouch = (e) => {
    if (mn.classList.contains('on') && !mn.contains(e.target)) e.preventDefault();
  };
  ctx.on(document, 'touchmove', ctx.onMenuTouch, { passive: false });
  ctx.onMenuScrollKey = (e) => {
    if (
      mn.classList.contains('on') &&
      [' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key) &&
      !mn.contains(document.activeElement)
    )
      e.preventDefault();
  };
  ctx.on(document, 'keydown', ctx.onMenuScrollKey);
  ctx.on(mn, 'click', (e) => {
    if (e.target.closest('a') && !e.ctrlKey && !e.metaKey && !e.shiftKey) setMenu(false);
  });
  ctx.onMenuKey = (e) => {
    if (e.key === 'Escape' && mn.classList.contains('on')) {
      setMenu(false);
      mb.focus();
    }
  };
  ctx.on(document, 'keydown', ctx.onMenuKey);
  ctx.onMenuOut = (e) => {
    if (mn.classList.contains('on') && !mn.contains(e.target) && !mb.contains(e.target))
      setMenu(false);
  };
  ctx.on(document, 'click', ctx.onMenuOut);

  // large screens show the links in the header instead (styles/layers/main-menu.css)
  ctx.on(window.matchMedia('(min-width: 1100px)'), 'change', () => setMenu(false));
  ctx.on(document, 'keydown', (e) => {
    const open = e.key === 'Escape' && document.activeElement.closest('.snav .has');
    if (open) document.activeElement.blur();
  });

  ctx.defer(() => setMenu(false));
}
