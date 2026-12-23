import { MONTHS } from '../../core/format';

/** Date field and month calendar in "Is your date free?". */
export function datePicker(ctx) {
  const pad = (n) => String(n).padStart(2, '0');
  // designed date picker
  const dIn = document.querySelector('.v .ctaf input[name=date]');
  if (dIn) {
    const wrap = dIn.parentElement,
      pad2 = (n) => String(n).padStart(2, '0');
    const WD = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
    document.querySelectorAll('.v .dpk').forEach((n) => n.remove());
    const pop = (ctx.dpk = document.createElement('div'));
    pop.className = 'dpk';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Choose your wedding date');
    wrap.appendChild(pop);
    let off = 0;
    const today = () => {
      const n = new Date();
      return new Date(n.getFullYear(), n.getMonth(), n.getDate());
    };
    const fmt = (iso) =>
      new Date(iso + 'T00:00').toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    const draw = () => {
      const t = today(),
        first = new Date(t.getFullYear(), t.getMonth() + off, 1),
        y = first.getFullYear(),
        m = first.getMonth(),
        sel = dIn.dataset.iso || '';
      let h =
        '<div class="dph"><b>' +
        MONTHS[m] +
        ' ' +
        y +
        '</b><div><button type="button" class="dpn" data-m="-1" aria-label="Previous month"' +
        (off <= 0 ? ' disabled' : '') +
        '>\u2039</button><button type="button" class="dpn" data-m="1" aria-label="Next month">\u203a</button></div></div><div class="dpw">' +
        WD.map((d) => '<span>' + d + '</span>').join('') +
        '</div><div class="dpg">' +
        '<span></span>'.repeat((first.getDay() + 6) % 7);
      for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
        const iso = y + '-' + pad2(m + 1) + '-' + pad2(d),
          dt = new Date(y, m, d);
        h +=
          '<button type="button" class="dpd' +
          (+dt === +t ? ' td' : '') +
          '" data-iso="' +
          iso +
          '" aria-pressed="' +
          (iso === sel) +
          '"' +
          (dt < t ? ' disabled' : '') +
          ' aria-label="' +
          d +
          ' ' +
          MONTHS[m] +
          ' ' +
          y +
          '">' +
          d +
          '</button>';
      }
      pop.innerHTML =
        h +
        '</div><div class="dpf"><button type="button" data-a="clear">Clear</button><button type="button" data-a="today">Today</button></div>';
    };
    const open = (on) => {
      if (on) {
        const sel = dIn.dataset.iso;
        if (sel) {
          const p = sel.split('-').map(Number),
            n = new Date();
          off = Math.max(0, (p[0] - n.getFullYear()) * 12 + p[1] - 1 - n.getMonth());
        } else off = 0;
        draw();
      }
      pop.hidden = !on;
      dIn.setAttribute('aria-expanded', on);
    };
    ctx.setDate = (iso) => {
      dIn.dataset.iso = iso || '';
      dIn.value = iso ? fmt(iso) : '';
      document
        .querySelectorAll('.v .cd')
        .forEach((c) => c.setAttribute('aria-pressed', c.dataset.iso === iso));
      if (!pop.hidden) draw();
    };
    dIn.addEventListener('click', () => open(pop.hidden));
    dIn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        open(true);
      }
    });
    pop.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      if (b.dataset.m) {
        off = Math.max(0, off + +b.dataset.m);
        draw();
      } else if (b.dataset.iso) {
        ctx.setDate(b.dataset.iso);
        ctx.month = off;
        ctx.drawCal();
        open(false);
      } else if (b.dataset.a === 'clear') {
        ctx.setDate('');
      } else if (b.dataset.a === 'today') {
        const t = today();
        ctx.setDate(t.getFullYear() + '-' + pad2(t.getMonth() + 1) + '-' + pad2(t.getDate()));
        ctx.month = 0;
        ctx.drawCal();
        open(false);
      }
    });
    ctx.onDpOut = (e) => {
      if (!pop.hidden && !wrap.contains(e.target)) open(false);
    };
    ctx.onDpKey = (e) => {
      if (e.key === 'Escape' && !pop.hidden) {
        open(false);
        dIn.focus();
      }
    };
    ctx.on(document, 'pointerdown', ctx.onDpOut);
    ctx.on(document, 'keydown', ctx.onDpKey);
  }
  ctx.drawCal = () => {
    const g = document.querySelector('.v .cg');
    if (!g) return;
    const now = new Date(),
      today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const first = new Date(now.getFullYear(), now.getMonth() + (ctx.month || 0), 1),
      y = first.getFullYear(),
      m = first.getMonth();
    document.querySelector('.v .cm').textContent = MONTHS[m] + ' ' + y;
    document.querySelector('.v .cn[data-d="-1"]').disabled = !ctx.month;
    const picked = document.querySelector('.v .ctaf input[name=date]').dataset.iso || '';
    let h = '<span></span>'.repeat((first.getDay() + 6) % 7);
    for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
      const iso = y + '-' + pad(m + 1) + '-' + pad(d);
      h +=
        '<button type="button" class="cd" data-iso="' +
        iso +
        '" aria-label="' +
        d +
        ' ' +
        MONTHS[m] +
        ' ' +
        y +
        '" aria-pressed="' +
        (iso === picked) +
        '"' +
        (new Date(y, m, d) < today ? ' disabled' : '') +
        '>' +
        d +
        '</button>';
    }
    g.innerHTML = h;
  };
  ctx.onCal = (e) => {
    const t = e.target;
    if (!t.closest) return;
    const n = t.closest('.v .cn'),
      d = t.closest('.v .cd');
    if (n) {
      ctx.month = Math.max(0, (ctx.month || 0) + +n.dataset.d);
      ctx.drawCal();
    }
    if (d) ctx.setDate(d.dataset.iso);
  };
  ctx.onDate = (e) => {
    if (!e.target.matches || !e.target.matches('.v .ctaf input[name=date]') || !e.target.value)
      return;
    const p = e.target.value.split('-').map(Number),
      now = new Date();
    ctx.month = Math.max(0, (p[0] - now.getFullYear()) * 12 + p[1] - 1 - now.getMonth());
    ctx.drawCal();
  };
  ctx.on(document, 'click', ctx.onCal);
  ctx.on(document, 'change', ctx.onDate);

  ctx.drawCal();
  ctx.defer(() => {
    if (ctx.dpk) ctx.dpk.remove();
  });
}
