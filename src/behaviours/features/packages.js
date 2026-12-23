import { inr } from '../core/format';
import { PACKAGES as PK } from '../content/packages';

/** Packages page: the detail window and the plan bar. */
export function packages(ctx) {
  ctx.wheelGuard = (e) => {
    if (!document.querySelector('.pxd.on')) return false;
    const sc = e.target.closest && e.target.closest('.pxc,.pxb');
    const can =
      sc &&
      [document.querySelector('.pxd .pxc'), document.querySelector('.pxd .pxb')].some(
        (n) => n.scrollHeight > n.clientHeight + 1,
      );
    if (!can) e.preventDefault();
    return true;
  };
  const plan = (ctx.plan = new Set());
  document.querySelectorAll('.pxd,.pxt').forEach((n) => n.remove());
  const dl = (ctx.dl = document.createElement('div'));
  dl.className = 'pxd';
  dl.setAttribute('role', 'dialog');
  dl.setAttribute('aria-modal', 'true');
  dl.setAttribute('aria-label', 'Package details');
  dl.innerHTML =
    '<div class="pxb"><button type="button" class="pxx" aria-label="Close">\u00d7</button><div class="pxp"><img alt=""></div><div class="pxc"><h3></h3><b class="pxpr"></b><ul></ul><p class="pxn"></p><div class="pxa"><button type="button" class="pxadd" aria-pressed="false"><span>Add to my plan</span></button><a href="https://wa.me/918200778149" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></div>';
  const tr = (ctx.tr = document.createElement('div'));
  tr.className = 'pxt';
  tr.setAttribute('role', 'status');
  tr.innerHTML =
    '<span class="pxl"></span><b></b><a class="go" href="https://wa.me/918200778149" target="_blank" rel="noopener" data-ico="wa">Build your plan</a><button type="button" class="pxclr">Clear</button>';
  document.body.appendChild(dl);
  document.body.appendChild(tr);
  let cur = null;
  const sync = () => {
    document.querySelectorAll('.v .px-add').forEach((b) => {
      const on = plan.has(b.dataset.add);
      b.setAttribute('aria-pressed', on);
      b.firstChild.textContent = on ? 'Added' : 'Add to my plan';
    });
    document.querySelectorAll('.v [data-combo]').forEach((b) => {
      const ids = b.dataset.combo.split(','),
        on = ids.length === plan.size && ids.every((x) => plan.has(x));
      b.setAttribute('aria-pressed', on);
      b.firstChild.textContent = on ? 'Plan chosen' : 'Use this plan';
    });
    const a = dl.querySelector('.pxadd');
    if (cur) {
      const on = plan.has(cur);
      a.setAttribute('aria-pressed', on);
      a.firstChild.textContent = on ? 'Added' : 'Add to my plan';
    }
    const ids = PK.filter((p) => plan.has(p.id)),
      total = ids.reduce((s, p) => s + p.p, 0);
    tr.classList.toggle('on', ids.length > 0);
    tr.querySelector('.pxl').textContent =
      ids.length + (ids.length === 1 ? ' package' : ' packages');
    tr.querySelector('b').textContent = inr(total);
    tr.querySelector('a.go').href =
      'https://wa.me/918200778149?text=' +
      encodeURIComponent(
        'Hello Vrundavan Studio, I would like this plan:\n' +
          ids.map((p) => '- ' + p.n.replace(/&amp;/g, '&') + ' ' + inr(p.p)).join('\n') +
          '\nTotal ' +
          inr(total),
      );
  };
  const toggle = (id) => {
    if (plan.has(id)) plan.delete(id);
    else plan.add(id);
    sync();
  };
  const openDlg = (id) => {
    const p = PK.find((x) => x.id === id);
    if (!p) return;
    cur = id;
    ctx.dlFrom = document.activeElement;
    dl.querySelector('img').src = p.img;
    dl.querySelector('img').style.objectPosition = p.pos;
    dl.querySelector('h3').innerHTML = p.n;
    dl.querySelector('.pxpr').textContent = inr(p.p);
    dl.querySelector('ul').innerHTML =
      p.items.map((i) => '<li>' + i + '</li>').join('') +
      (p.half ? '<li>Photos only or video only: ' + inr(p.half) + '</li>' : '');
    dl.querySelector('.pxn').innerHTML = p.note.replace(
      /\[(.*?)\]/g,
      '<span class="ph">[$1]</span>',
    );
    dl.querySelector('a').href =
      'https://wa.me/918200778149?text=' +
      encodeURIComponent(
        'Hello Vrundavan Studio, I have a question about the ' +
          p.n.replace(/&amp;/g, '&') +
          ' package.',
      );
    sync();
    dl.classList.add('on');
    dl.querySelector('.pxx').focus({ preventScroll: true });
  };
  const closeDlg = () => {
    if (!dl.classList.contains('on')) return;
    dl.classList.remove('on');
    cur = null;
    if (ctx.dlFrom && ctx.dlFrom.focus) ctx.dlFrom.focus({ preventScroll: true });
  };
  ctx.onPx = (e) => {
    const t = e.target;
    if (!t.closest) return;
    if (t === dl) return closeDlg();
    if (t.closest('.pxx')) return closeDlg();
    if (t.closest('.pxadd')) {
      if (cur) toggle(cur);
      return;
    }
    if (t.closest('.pxclr')) {
      plan.clear();
      sync();
      return;
    }
    const o = t.closest('.v [data-open]');
    if (o) return openDlg(o.dataset.open);
    const a = t.closest('.v .px-add');
    if (a) return toggle(a.dataset.add);
    const c = t.closest('.v [data-combo]');
    if (c) {
      const ids = c.dataset.combo.split(','),
        same = ids.length === plan.size && ids.every((x) => plan.has(x));
      plan.clear();
      if (!same) ids.forEach((x) => plan.add(x));
      sync();
    }
  };
  ctx.on(document, 'click', ctx.onPx);
  ctx.onPxKey = (e) => {
    if (e.key === 'Escape') closeDlg();
  };
  ctx.on(document, 'keydown', ctx.onPxKey);

  ctx.frames.push(() =>
    document.documentElement.classList.toggle('px-lock', !!document.querySelector('.pxd.on')),
  );
  ctx.defer(() => {
    dl.remove();
    tr.remove();
    document.documentElement.classList.remove('px-lock');
  });
}
