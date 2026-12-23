import { inr } from '../core/format';

/** The bar at the bottom that adds up the packages picked on this page. */
export function planTray(ctx) {
  const { prices: PRICE = {}, names: NAME = {} } = ctx.page.plan || {};
  const plan = (ctx.plan = new Set());
  document.querySelectorAll('.pxt').forEach((n) => n.remove());
  const tr = (ctx.tr = document.createElement('div'));
  tr.className = 'pxt';
  tr.setAttribute('role', 'status');
  tr.innerHTML =
    '<span class="pxl"></span><b></b><a class="go" href="/custom-plan/">Build your plan</a><button type="button" class="pxclr">Clear</button>';
  document.body.appendChild(tr);
  const sync = () => {
    const ids = Object.keys(PRICE).filter((k) => plan.has(k));
    document.querySelectorAll('.v [data-wadd]').forEach((b) => {
      const on = b.dataset.wadd.split(',').every((x) => plan.has(x));
      b.setAttribute('aria-pressed', on);
      b.firstChild.textContent = on
        ? b.dataset.wadd === 'bri'
          ? 'Bride side added'
          : 'Added'
        : b.dataset.wadd === 'bri'
          ? 'Add bride side'
          : 'Add to my plan';
    });
    tr.classList.toggle('on', ids.length > 0);
    tr.querySelector('.pxl').textContent = ids.map((k) => NAME[k]).join(' + ');
    tr.querySelector('b').textContent = inr(ids.reduce((s, k) => s + PRICE[k], 0));
  };

  ctx.on(document, 'click', (e) => {
    const t = e.target;
    if (!t.closest) return;
    const a = t.closest('.v [data-wadd]');
    if (a) {
      const ks = a.dataset.wadd.split(','),
        all = ks.every((x) => plan.has(x));
      ks.forEach((x) => {
        if (all) plan.delete(x);
        else plan.add(x);
      });
      sync();
    }
    if (t.closest('.pxclr')) {
      plan.clear();
      sync();
    }
  });
  ctx.defer(() => tr.remove());
}
