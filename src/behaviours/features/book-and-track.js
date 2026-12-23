import { inr, shortDate as fd, MONTHS as MON } from '../core/format';
import { BOOKED, BOOKING_PACKAGES as PKG, DEMO_BOOKINGS as DEMO } from '../content/bookings';

/**
 * Book and track: find a booking, pick a date, pay the advance.
 * Bookings are kept in this browser only (localStorage). There is no server behind it yet.
 */
export function bookAndTrack(ctx) {
  const { scroller, off, aim } = ctx;

  const rt = () => document.querySelector('.v'),
    $ = (s, r) => (r || rt()).querySelector(s),
    $$ = (s, r) => Array.from((r || rt()).querySelectorAll(s));
  const st = (ctx.bt = { step: 0, q: null, date: '' });
  const store = () => {
    try {
      return JSON.parse(localStorage.getItem('vs_q') || '[]');
    } catch (x) {
      return [];
    }
  };
  const save = () => {
    try {
      const a = store().filter((q) => q.id !== st.q.id);
      a.push(st.q);
      localStorage.setItem('vs_q', JSON.stringify(a));
    } catch (x) {
      ctx.mem = (ctx.mem || []).filter((q) => q.id !== st.q.id).concat(st.q);
    }
  };
  const all = () =>
    store()
      .concat(ctx.mem || [])
      .concat(DEMO);
  const STAT = {
    wait: [
      'Waiting for advance',
      'Pay the advance to hold your date. Until then, someone else can book it.',
    ],
    check: [
      'Checking your payment',
      'We\u2019ve got your screenshot. We\u2019ll confirm on WhatsApp once it\u2019s matched.',
    ],
    booked: [
      'Booked',
      'Your date is held. We\u2019ll call you [two weeks] before the event to plan the day.',
    ],
  };
  const setF = (k, v) =>
    $$('[data-f="' + k + '"]').forEach((n) => {
      n.textContent = v;
    });
  const go = (n) => {
    st.step = n;
    $$('.pb-p').forEach((p) => p.classList.toggle('on', +p.dataset.p === n));
    $$('.pb-steps li').forEach((li, i) => {
      li.classList.toggle('on', i === n);
      li.classList.toggle('ok', i < n);
    });
    const t = $('#bk'),
      s = scroller(),
      y = s.scrollTop + t.getBoundingClientRect().top - 120;
    if (off()) s.scrollTop = y;
    else aim(s, () => y);
  };
  // calendar (one big month view)
  const drawCal = (box, view) => {
    const y = view.y,
      m = view.m,
      first = new Date(y, m, 1).getDay(),
      days = new Date(y, m + 1, 0).getDate(),
      today = new Date();
    today.setHours(0, 0, 0, 0);
    let h =
      '<div class="pb-ch"><button type="button" data-cm="-1" aria-label="Previous month">\u2039</button><span>' +
      MON[m] +
      ' ' +
      y +
      '</span><button type="button" data-cm="1" aria-label="Next month">\u203a</button></div><div class="pb-g">' +
      ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => '<span>' + d + '</span>').join('') +
      '<span></span>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      h +=
        '<button type="button" data-day="' +
        iso +
        '"' +
        (new Date(y, m, d) < today ? ' disabled' : '') +
        ' class="' +
        (BOOKED.includes(iso) ? 'bk ' : '') +
        (iso === st.date ? 'sel' : '') +
        '">' +
        d +
        '</button>';
    }
    box.innerHTML = h + '</div>';
    box._v = view;
  };
  const calBox = () => $('[data-main]');
  const initCal = () => {
    const n = st.date ? new Date(st.date + 'T00:00:00') : new Date();
    drawCal(calBox(), { y: n.getFullYear(), m: n.getMonth() });
  };
  const showBook = (q) => {
    st.q = q;
    const s = STAT[q.status] || STAT.wait,
      pk = PKG.find((p) => p.n === q.pkg) || {};
    const img = $('.bt-bk img');
    img.src = pk.img || PKG[2].img;
    img.style.objectPosition = pk.pos || '50% 40%';
    const line = s[1].replace(/\[(.*?)\]/g, '<span class="ph">[$1]</span>');
    $('.bt-bc').innerHTML =
      '<span class="pb-bs' +
      (q.status === 'booked' ? ' ok' : '') +
      '">' +
      s[0] +
      '</span><p>' +
      line +
      '</p><dl><div><dt>Name</dt><dd>' +
      (q.name || '') +
      '</dd></div><div><dt>Package</dt><dd>' +
      q.pkg +
      '</dd></div><div><dt>Event date</dt><dd>' +
      (q.dates || 'Date not set yet') +
      '</dd></div><div><dt>Total</dt><dd>' +
      (q.tot ? inr(q.tot) : 'To be confirmed') +
      '</dd></div><div><dt>Paid so far</dt><dd>' +
      inr(q.paid || 0) +
      '</dd></div><div><dt>Balance</dt><dd>' +
      (q.tot ? inr(q.tot - (q.paid || 0)) : 'To be confirmed') +
      '</dd></div></dl>' +
      (q.status === 'wait'
        ? '<button type="button" class="px-btn" data-resume>Pay the advance</button>'
        : '');
    go(4);
  };
  const toPay = () => {
    setF('qid', st.q.id);
    setF('adv', inr(st.q.adv));
    $('.pb-fn').textContent = '';
    $('.pb-ok').hidden = true;
    const sb = $('.pb-sub');
    sb.disabled = true;
    sb.textContent = 'Upload your screenshot to continue';
    $('.pb-up input').value = '';
    go(3);
  };
  ctx.onBt = (e) => {
    const t = e.target;
    if (!t.closest || !t.closest('.v')) return;
    const g = t.closest('[data-go]');
    if (g) {
      const n = +g.dataset.go;
      if (n === 2 && !st.date) {
        $('.bt-c.pb-err').hidden = false;
        return;
      }
      return go(n);
    }
    const cm = t.closest('[data-cm]');
    if (cm) {
      const box = cm.closest('.pb-cal'),
        v = box._v,
        d = new Date(v.y, v.m + +cm.dataset.cm, 1);
      return drawCal(box, { y: d.getFullYear(), m: d.getMonth() });
    }
    const dd = t.closest('[data-day]');
    if (dd) {
      st.date = dd.dataset.day;
      $('.bt-c.pb-err').hidden = true;
      $('.bt-cal .pb-warn').hidden = !BOOKED.includes(st.date);
      drawCal(calBox(), calBox()._v);
      return;
    }
    if (t.closest('[data-resume]')) return toPay();
    if (t.closest('.pb-up .pb-ch')) {
      $('.pb-up input[type=file]').click();
      return;
    }
    if (t.closest('.pb-cu')) {
      const b = t.closest('.pb-cu');
      try {
        navigator.clipboard.writeText($('.pb-upi b').textContent);
      } catch (x) {}
      b.textContent = 'Copied';
      setTimeout(() => {
        b.textContent = 'Copy UPI ID';
      }, 1600);
      return;
    }
    const sb = t.closest('.pb-sub');
    if (sb && !sb.disabled) {
      sb.textContent = 'Sending\u2026';
      sb.disabled = true;
      setTimeout(() => {
        st.q.status = 'check';
        st.q.paid = 0;
        save();
        sb.textContent = 'Submit payment';
        $('.pb-ok').hidden = false;
        setTimeout(() => showBook(st.q), 1800);
      }, 900);
      return;
    }
    if (t.closest('a[href="#"]') && t.closest('.bt-bk,.bt-c')) {
      e.preventDefault();
      $('.bt-find input').value = '';
      go(0);
    }
  };
  ctx.on(document, 'click', ctx.onBt);
  ctx.onBtSub = (e) => {
    const f = e.target;
    if (!f.closest) return;
    if (f.matches('.bt-find')) {
      e.preventDefault();
      const v = f.q.value.trim(),
        er = $('.pb-err', f),
        b = $('button', f);
      if (!v) {
        er.hidden = false;
        er.textContent = 'Enter your Quote ID, phone number or email.';
        return;
      }
      er.hidden = true;
      b.textContent = 'Looking\u2026';
      b.disabled = true;
      setTimeout(() => {
        b.textContent = 'Continue';
        b.disabled = false;
        const low = v.toLowerCase(),
          dg = v.replace(/\D/g, ''),
          isMail = v.includes('@'),
          isPhone = !isMail && /^[\d\s+()-]+$/.test(v) && dg.length >= 7;
        const q = all().find(
          (x) =>
            x.id.toLowerCase() === low ||
            (isPhone && (x.phone || '').replace(/\D/g, '').endsWith(dg.slice(-10))) ||
            (isMail && x.email && x.email.toLowerCase() === low),
        );
        if (q) return showBook(q);
        if (isPhone || isMail) {
          st.q = null;
          st.date = '';
          st.contact = v;
          initCal();
          const d = $('.bt-det');
          if (isMail) d.email.value = v;
          else d.phone.value = v;
          return go(1);
        }
        er.hidden = false;
        er.textContent =
          'We couldn\u2019t find that Quote ID. Check your WhatsApp message from us, or try your phone number.';
      }, 700);
      return;
    }
    if (f.matches('.bt-det')) {
      e.preventDefault();
      const n = f.name.value.trim(),
        p = f.phone.value.replace(/\D/g, ''),
        er = $('.pb-err', f);
      if (!n || p.length < 7) {
        er.hidden = false;
        return;
      }
      er.hidden = true;
      const sb = $('button[type=submit]', f);
      sb.textContent = 'Saving\u2026';
      sb.disabled = true;
      setTimeout(() => {
        const pk = PKG.find((x) => x.id === f.pkg.value),
          tot = pk.p || parseInt(f.tot.value.replace(/\D/g, ''), 10) || 0;
        st.q = {
          id: 'VS-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
          name: n,
          phone: f.phone.value.trim(),
          email: f.email.value.trim(),
          pkg: pk.n,
          dates: fd(st.date),
          tot,
          adv: tot && tot >= 100000 ? 10000 : 5000,
          paid: 0,
          status: 'wait',
        };
        save();
        sb.textContent = 'Next: pay the advance';
        sb.disabled = false;
        toPay();
      }, 800);
    }
  };
  ctx.on(document, 'submit', ctx.onBtSub);
  ctx.onBtChange = (e) => {
    const i = e.target;
    if (i.matches && i.matches('.bt-det select')) $('[data-tot]').hidden = i.value !== 'plan';
    if (!i.matches || !i.matches('.pb-up input[type=file]')) return;
    const f = i.files[0],
      er = $('.pb-up .pb-err');
    if (!f) return;
    const okT = /^(image\/(png|jpeg)|application\/pdf)$/.test(f.type);
    if (!okT || f.size > 10 * 1024 * 1024) {
      er.hidden = false;
      er.textContent = !okT
        ? 'Please choose a PNG, JPG or PDF file.'
        : 'That file is over 10 MB. Please choose a smaller one.';
      i.value = '';
      return;
    }
    er.hidden = true;
    $('.pb-fn').textContent = f.name;
    const sb = $('.pb-sub');
    sb.disabled = false;
    sb.textContent = 'Submit payment';
  };
  ctx.on(document, 'change', ctx.onBtChange);
  $$('.pb-steps li')[0].classList.add('on');
  initCal();
}
