import { inr, shortDate as fd, MONTHS as MON } from '../core/format';
import { BOOKED, COUPONS, PLAN_EVENTS as EV, DEMO_BOOKINGS as DEMO } from '../content/bookings';

/**
 * Plan Builder: pick events, see the total, get a quote, pay the advance.
 * Quotes are kept in this browser only (localStorage). There is no server behind it yet.
 */
export function planBuilder(ctx) {
  const { scroller, off, aim } = ctx;

  const DAY = 10000,
    FMT = { both: 'Photos and video', photo: 'Photos only', video: 'Video only' };
  const st = (ctx.pb = {
    ev: {},
    coupon: null,
    step: 0,
    qid: '',
    file: null,
    info: {},
    quote: null,
  });
  EV.forEach((e) => {
    st.ev[e.id] = { on: false, fmt: 'both', dr: 0, d1: '', d2: '' };
  });
  const rt = () => document.querySelector('.v');
  const $ = (s, r) => (r || rt()).querySelector(s),
    $$ = (s, r) => Array.from((r || rt()).querySelectorAll(s));
  const price = (e) => {
    const s = st.ev[e.id];
    return (s.fmt === 'both' || !e.half ? e.p : e.half) + s.dr * DAY;
  };
  const calc = () => {
    const on = EV.filter((e) => st.ev[e.id].on);
    const sub = on.reduce((s, e) => s + price(e), 0);
    const disc = st.coupon ? Math.min(sub, st.coupon.off) : 0;
    const tot = sub - disc;
    const adv = tot === 0 ? 0 : tot < 100000 ? 5000 : 10000;
    return { on, sub, disc, tot, adv, bal: tot - adv };
  };
  const setF = (k, v) =>
    $$('[data-f="' + k + '"]').forEach((n) => {
      n.textContent = v;
    });
  const sync = () => {
    const c = calc();
    $$('.pb-ev').forEach((el) => {
      const e = EV.find((x) => x.id === el.dataset.id),
        s = st.ev[e.id];
      el.classList.toggle('on', s.on);
      $('.pb-pic', el).setAttribute('aria-pressed', s.on);
      $('.pb-ov b', el).textContent = inr(price(e) - s.dr * DAY);
      $$('[data-fmt]', el).forEach((b) => b.setAttribute('aria-checked', b.dataset.fmt === s.fmt));
      $('.pb-st output', el).textContent = s.dr + (s.dr === 1 ? ' day' : ' days');
    });
    const cin = st.ev.cin.on && !st.ev.wed.on;
    const cm = $('.pb-ev[data-id="cin"] .pb-msg');
    if (cm) cm.hidden = !cin;
    $('.pb-lines').innerHTML = c.on
      .map((e) => {
        const s = st.ev[e.id];
        return (
          '<li><span>' +
          e.n +
          '<small>' +
          FMT[s.fmt] +
          (s.dr ? ' + drone ' + s.dr + (s.dr === 1 ? ' day' : ' days') : '') +
          '</small></span><b>' +
          inr(price(e)) +
          '</b></li>'
        );
      })
      .join('');
    $('.pb-empty').hidden = c.on.length > 0;
    setF('sub', inr(c.sub));
    setF('tot', inr(c.tot));
    setF('adv', inr(c.adv));
    setF('bal', inr(c.bal));
    const dr = $('.pb-r.disc');
    dr.hidden = !c.disc;
    setF('disc', '-' + inr(c.disc));
    if (c.on.length) $('.pb-sum .pb-err').hidden = true;
    const mini = ctx.mini;
    mini.querySelector('b').textContent = inr(c.tot);
    mini.classList.toggle('on', st.step === 0 && c.on.length > 0);
  };
  const evSummary = () => {
    const c = calc();
    return c.on.map((e) => e.n).join(', ');
  };
  const go = (n) => {
    st.step = n;
    $$('.pb-p').forEach((p) => p.classList.toggle('on', +p.dataset.p === n));
    $$('.pb-steps li').forEach((li, i) => {
      li.classList.toggle('on', i === n);
      li.classList.toggle('ok', i < n);
    });
    const bk = $('.pb-bk');
    if (bk && n !== 3) bk.hidden = true;
    sync();
    const t = $('#builder'),
      s = scroller(),
      y = s.scrollTop + t.getBoundingClientRect().top - 120;
    if (off()) s.scrollTop = y;
    else aim(s, () => y);
  };
  // calendar
  let calOpen = null;
  const drawCal = (box, view) => {
    const f = box.closest('.pb-f'),
      btn = $('.pb-d', f),
      s = st.ev[btn.dataset.ev],
      cur = s[btn.dataset.key];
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
      '<i></i>'.repeat(first).replace(/<i><\/i>/g, '<span></span>');
    for (let d = 1; d <= days; d++) {
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'),
        past = new Date(y, m, d) < today;
      h +=
        '<button type="button" data-day="' +
        iso +
        '"' +
        (past ? ' disabled' : '') +
        ' class="' +
        (BOOKED.includes(iso) ? 'bk ' : '') +
        (iso === cur ? 'sel' : '') +
        '">' +
        d +
        '</button>';
    }
    box.innerHTML = h + '</div>';
    box._v = view;
  };
  const closeCal = () => {
    if (calOpen) {
      calOpen.hidden = true;
      calOpen = null;
    }
  };
  ctx.onPb = (e) => {
    const t = e.target;
    if (!t.closest || !(t.closest('.v') || t.closest('.pb-mini'))) return;
    const pic = t.closest('[data-pick]');
    if (pic) {
      const s = st.ev[pic.dataset.pick];
      s.on = !s.on;
      if (!s.on) closeCal();
      return sync();
    }
    const fm = t.closest('[data-fmt]');
    if (fm) {
      st.ev[fm.closest('.pb-ev').dataset.id].fmt = fm.dataset.fmt;
      return sync();
    }
    const dr = t.closest('[data-dr]');
    if (dr) {
      const s = st.ev[dr.closest('.pb-ev').dataset.id];
      s.dr = Math.max(0, Math.min(10, s.dr + +dr.dataset.dr));
      return sync();
    }
    const db = t.closest('.pb-d');
    if (db) {
      const box = db.parentNode.querySelector('.pb-cal'),
        was = box === calOpen;
      closeCal();
      if (!was) {
        const cur = st.ev[db.dataset.ev][db.dataset.key],
          n = cur ? new Date(cur + 'T00:00:00') : new Date();
        drawCal(box, { y: n.getFullYear(), m: n.getMonth() });
        box.hidden = false;
        calOpen = box;
      }
      return;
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
      const f = dd.closest('.pb-f'),
        b = $('.pb-d', f);
      st.ev[b.dataset.ev][b.dataset.key] = dd.dataset.day;
      b.classList.add('set');
      b.firstChild.textContent = fd(dd.dataset.day);
      $('.pb-warn', f).hidden = !BOOKED.includes(dd.dataset.day);
      closeCal();
      return;
    }
    if (t.closest('.pb-ap')) {
      const v = $('.pb-cp input').value.trim().toUpperCase(),
        m = $('.pb-cm'),
        c = COUPONS[v];
      m.hidden = false;
      if (c && calc().sub) {
        st.coupon = c;
        m.className = 'pb-cm ok';
        m.textContent = 'Coupon applied. You save ' + inr(Math.min(calc().sub, c.off)) + '.';
      } else {
        st.coupon = null;
        m.className = 'pb-cm no';
        m.textContent = 'That code isn\u2019t valid or has expired.';
      }
      return sync();
    }
    const g = t.closest('[data-go]');
    if (g) {
      const n = +g.dataset.go;
      if (n === 1 && !calc().on.length) {
        $('.pb-sum .pb-err').hidden = false;
        return;
      }
      return go(n);
    }
    if (t.closest('.pb-ch') && !t.closest('.pb-cal') && t.closest('.pb-up')) {
      $('.pb-up input[type=file]').click();
      return;
    }
    if (t.closest('.pb-cu')) {
      const b = t.closest('.pb-cu'),
        txt = $('.pb-upi b').textContent;
      try {
        navigator.clipboard.writeText(txt);
      } catch (x) {}
      b.textContent = 'Copied';
      setTimeout(() => {
        b.textContent = 'Copy UPI ID';
      }, 1600);
      return;
    }
    if (t.closest('.pb-sub') && !t.closest('.pb-sub').disabled) {
      const b = t.closest('.pb-sub');
      b.textContent = 'Sending\u2026';
      b.disabled = true;
      setTimeout(() => {
        st.quote.status = 'check';
        st.quote.paid = 0;
        save();
        b.textContent = 'Submit payment';
        go(3);
      }, 900);
      return;
    }
    if (t.closest('.pb-tr')) {
      const bk = $('.pb-bk');
      showBook(st.quote);
      return;
    }
    if (!t.closest('.pb-f')) closeCal();
  };
  ctx.on(document, 'click', ctx.onPb);
  // quotes (kept in this browser only in this demo)
  const store = () => {
    try {
      return JSON.parse(localStorage.getItem('vs_q') || '[]');
    } catch (x) {
      return [];
    }
  };
  const save = () => {
    try {
      const a = store().filter((q) => q.id !== st.quote.id);
      a.push(st.quote);
      localStorage.setItem('vs_q', JSON.stringify(a));
    } catch (x) {
      ctx.mem = ctx.mem || [];
      ctx.mem = ctx.mem.filter((q) => q.id !== st.quote.id).concat(st.quote);
    }
  };
  const all = () =>
    store()
      .concat(ctx.mem || [])
      .concat(DEMO);
  const STAT = {
    wait: [
      'Waiting for advance',
      'Pay the advance to hold your dates. Until then, someone else can book them.',
    ],
    check: [
      'Checking your payment',
      'We\u2019ve got your screenshot and we\u2019re matching it with our account. We\u2019ll confirm on WhatsApp.',
    ],
    booked: [
      'Booked',
      'Your dates are held. We\u2019ll call you [two weeks] before your first event to plan the day.',
    ],
  };
  const showBook = (q) => {
    const bk = $('.pb-bk');
    const s = STAT[q.status] || STAT.wait;
    const line = s[1].replace(/\[(.*?)\]/g, '<span class="ph">[$1]</span>');
    bk.innerHTML =
      '<div class="pb-bc"><span class="pb-bs' +
      (q.status === 'booked' ? ' ok' : '') +
      '">' +
      s[0] +
      '</span><p>' +
      line +
      '</p><dl><div><dt>Name</dt><dd>' +
      (q.name || '') +
      '<br><small>' +
      (q.email || 'No email given') +
      '</small></dd></div><div><dt>Package</dt><dd>' +
      q.pkg +
      '</dd></div><div><dt>Event dates</dt><dd>' +
      (q.dates || 'Date not set yet') +
      '</dd></div><div><dt>Place</dt><dd>' +
      (q.city || '\u2014') +
      '</dd></div><div><dt>Total</dt><dd>' +
      inr(q.tot) +
      '</dd></div><div><dt>Paid</dt><dd>' +
      inr(q.paid || 0) +
      '</dd></div><div><dt>Balance</dt><dd>' +
      inr(q.tot - (q.paid || 0)) +
      '</dd></div></dl></div>';
    bk.hidden = false;
    const s2 = scroller(),
      y = s2.scrollTop + bk.getBoundingClientRect().top - 120;
    if (off()) s2.scrollTop = y;
    else aim(s2, () => y);
  };
  ctx.onPbSub = (e) => {
    const f = e.target;
    if (!f.closest) return;
    if (f.matches('.pb-tf')) {
      e.preventDefault();
      const v = f.q.value.trim().toLowerCase(),
        dg = v.replace(/\D/g, ''),
        m = $('.pb-tmsg');
      const q =
        v &&
        all().find(
          (x) =>
            x.id.toLowerCase() === v ||
            (dg.length >= 7 && x.phone.replace(/\D/g, '').endsWith(dg.slice(-10))) ||
            (x.email && x.email.toLowerCase() === v),
        );
      if (q) {
        m.hidden = true;
        $('#builder').scrollIntoView;
        showBook(q);
      } else {
        m.hidden = false;
        $('.pb-bk').hidden = true;
      }
      return;
    }
    if (f.matches('.pb-form')) {
      e.preventDefault();
      const n = f.name.value.trim(),
        p = f.phone.value.replace(/\D/g, ''),
        er = $('.pb-err', f);
      if (!n || p.length < 7) {
        er.hidden = false;
        return;
      }
      er.hidden = true;
      const b = $('button[type=submit]', f);
      b.textContent = 'Making your quote\u2026';
      b.disabled = true;
      setTimeout(() => {
        const c = calc();
        st.qid = 'VS-' + Math.random().toString(36).slice(2, 8).toUpperCase();
        const ds = c.on
          .map((e) => st.ev[e.id])
          .flatMap((s) => [s.d1, s.d2])
          .filter(Boolean);
        st.quote = {
          id: st.qid,
          name: n,
          phone: f.phone.value.trim(),
          email: f.email.value.trim(),
          city: f.city.value.trim(),
          note: f.note.value.trim(),
          pkg: evSummary(),
          dates: ds.map(fd).join(', '),
          tot: c.tot,
          adv: c.adv,
          paid: 0,
          status: 'wait',
        };
        save();
        setF('qid', st.qid);
        b.textContent = 'Get my quote';
        b.disabled = false;
        st.file = null;
        $('.pb-fn').textContent = '';
        const sb = $('.pb-sub');
        sb.disabled = true;
        sb.textContent = 'Upload your screenshot to continue';
        go(2);
      }, 900);
    }
  };
  ctx.on(document, 'submit', ctx.onPbSub);
  ctx.onPbFile = (e) => {
    const i = e.target;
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
    st.file = f;
    $('.pb-fn').textContent = f.name;
    const sb = $('.pb-sub');
    sb.disabled = false;
    sb.textContent = 'Submit payment';
  };
  ctx.on(document, 'change', ctx.onPbFile);
  ctx.onPbKey = (e) => {
    if (e.key === 'Escape') closeCal();
  };
  ctx.on(document, 'keydown', ctx.onPbKey);
  // mobile total bar
  const mini = (ctx.mini = document.createElement('div'));
  mini.className = 'pb-mini';
  mini.innerHTML =
    '<span>Total <b></b></span><button type="button" data-go="1">Next: your details</button>';
  document.body.appendChild(mini);
  $$('.pb-steps li')[0].classList.add('on');
  sync();

  ctx.defer(() => mini.remove());
}
