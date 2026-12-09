{
  const CATS = {
    singles: {
      label: 'Singles', pair: false,
      rule: 'One on one. The court plays long and narrow: inside the singles sidelines, all the way to the back line. Serve diagonally into the opposite box.'
    },
    mixed: {
      label: 'Mixed', pair: true,
      rule: 'Doubles with mixed pairs: one man and one woman on each side. The full width is in play. On the serve, the box stops at the doubles long service line, so the back strip is out.'
    },
    doubles: {
      label: 'Doubles', pair: true,
      rule: 'Two on two across the full width of the court. The serve has to land short of the doubles long service line, so the back strip is out on the serve but in during the rally.'
    },
    u15: {
      label: 'U15', pair: false,
      rule: 'The junior draw, for players under 15 on the day. The format for this draw is still to be confirmed, so the court is shown without a format.'
    }
  };
  const EMAIL = 'info@thrivedc.org.uk';
  const SVGNS = 'http://www.w3.org/2000/svg';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = { cat: 'singles', name: '' };
  try {
    const saved = JSON.parse(localStorage.getItem('thrive-entry') || '{}');
    if (saved.cat && CATS[saved.cat]) state.cat = saved.cat;
    if (typeof saved.name === 'string') state.name = saved.name.slice(0, 40);
  } catch (e) { /* storage unavailable */ }
  const save = () => {
    try { localStorage.setItem('thrive-entry', JSON.stringify({ cat: state.cat, name: state.name })); } catch (e) { /* ignore */ }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- Nav menu ---------------- */
  const menuBtn = $('#menuBtn');
  const navLinks = $('#navLinks');
  const closeMenu = () => { navLinks.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ---------------- The draw ---------------- */
  const drawFig = $('#draw');
  const drawSvg = $('#drawSvg');
  let firstDraw = true;

  const el = (tag, attrs, parent) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const fit = (text, max) => (text.length > max ? text.slice(0, max - 1).trimEnd() + '…' : text);

  function drawBracket() {
    const W = drawSvg.clientWidth;
    const H = drawSvg.clientHeight;
    if (!W || !H) return;
    const vertical = W < 640;
    const cat = CATS[state.cat];
    drawSvg.textContent = '';

    const defs = el('defs', {}, drawSvg);
    const f = el('filter', { id: 'dGlow', x: '-20%', y: '-20%', width: '140%', height: '140%' }, defs);
    el('feGaussianBlur', { stdDeviation: '4.5', result: 'b' }, f);
    const m = el('feMerge', {}, f);
    el('feMergeNode', { in: 'b' }, m);
    el('feMergeNode', { in: 'SourceGraphic' }, m);
    const rg = el('radialGradient', { id: 'sunHalo' }, defs);
    el('stop', { offset: '0', 'stop-color': '#ffd24a', 'stop-opacity': '.55' }, rg);
    el('stop', { offset: '1', 'stop-color': '#ffd24a', 'stop-opacity': '0' }, rg);

    // Layout along a main axis (rounds) and a cross axis (slots).
    const Lm = vertical ? H : W;
    const Lc = vertical ? W : H;
    const P = (mm, cc) => (vertical ? [cc, mm] : [mm, cc]);
    const slotMain = vertical ? 36 : Math.max(104, Math.min(170, W * 0.15));
    const slotCross = vertical ? Math.min(92, (W - 24) / 4 - 8) : 36;
    const padM = vertical ? 26 : 4;
    const crossTop = vertical ? 4 : 30;
    const crossSpan = Lc - crossTop - (vertical ? 4 : 22);
    const centreM = Lm / 2;
    const centreC = crossTop + crossSpan / 2;
    const slotsC = [0, 1, 2, 3].map(i => crossTop + (i + 0.5) * (crossSpan / 4));
    const r1End = padM + slotMain;
    const gap = vertical ? 14 : Math.max(16, W * 0.025);
    const xa = r1End + gap;
    const D = centreM - xa;
    const xq = xa + D * (vertical ? 0.22 : 0.34);
    const xs = xq + D * (vertical ? 0.16 : 0.3);
    const sunR = vertical ? 13 : 15;
    const rise = vertical ? 0 : Math.min(H * 0.24, 92);
    const sunC = centreC - rise;

    const lines = el('g', { class: 'd-glow' }, drawSvg);
    const leaves = el('g', {}, drawSvg);
    const route = el('g', { class: 'd-glow' }, drawSvg);
    const slots = el('g', {}, drawSvg);
    const pathD = pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const line = pts => el('path', { d: pathD(pts), class: 'd-line d-anim', pathLength: '1' }, lines);
    const entered = state.name.trim().length > 0;

    // A leaf from a to b, bulging w either side of its spine (the shape of the mark's leaves).
    const leaf = (a, b, w, fill, cls) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len * w, ny = dx / len * w;
      const mx = a[0] + dx * 0.5, my = a[1] + dy * 0.5;
      const f = v => v.toFixed(1);
      return el('path', {
        d: `M${f(a[0])} ${f(a[1])} Q${f(mx + nx)} ${f(my + ny)} ${f(b[0])} ${f(b[1])} Q${f(mx - nx)} ${f(my - ny)} ${f(a[0])} ${f(a[1])}Z`,
        fill, class: cls
      }, leaves);
    };

    [1, -1].forEach(side => {
      const mm = v => (side === 1 ? v : Lm - v);
      // round-one connectors
      [[0, 1], [2, 3]].forEach(([a, b]) => {
        const ca = slotsC[a], cb = slotsC[b], mid = (ca + cb) / 2;
        line([P(mm(r1End), ca), P(mm(xa), ca), P(mm(xa), cb), P(mm(r1End), cb)]);
        line([P(mm(xa), mid), P(mm(xq), mid)]);
      });
      const q1 = (slotsC[0] + slotsC[1]) / 2, q2 = (slotsC[2] + slotsC[3]) / 2;
      line([P(mm(xq), q1), P(mm(xq), q2)]);
      line([P(mm(xq), centreC), P(mm(xs), centreC)]);

      // the final: two leaves growing into the sun, like the Thrive mark
      const start = P(mm(xs), centreC);
      const end = P(mm(centreM - (vertical ? sunR + 4 : 2)), vertical ? centreC : sunC + sunR + 4);
      const span = Math.hypot(end[0] - start[0], end[1] - start[1]);
      const bend = vertical ? side * -1 : side;
      leaf(start, end, Math.min(22, span * (vertical ? 0.24 : 0.2)) * bend, side === 1 ? '#2f9e57' : '#8ccf4d', 'd-leaf');

      // your route through the draw, lit once you have typed a name
      if (side === 1 && entered) {
        el('path', {
          d: pathD([P(mm(r1End), slotsC[0]), P(mm(xa), slotsC[0]), P(mm(xa), q1), P(mm(xq), q1), P(mm(xq), centreC), P(mm(xs), centreC)]),
          class: 'd-route', pathLength: '1'
        }, route);
        leaf(start, end, Math.min(22, span * (vertical ? 0.24 : 0.2)) * bend, 'none', 'd-route-leaf');
      }

      // round-one slots
      slotsC.forEach((cc, i) => {
        const you = side === 1 && i === 0;
        const cx = mm(padM + slotMain / 2);
        const [x, y] = P(cx, cc);
        const w = vertical ? slotCross : slotMain;
        const h = vertical ? slotMain : slotCross;
        el('rect', { x: (x - w / 2).toFixed(1), y: (y - h / 2).toFixed(1), width: w.toFixed(1), height: h, rx: h / 2, class: you ? 'd-you' : 'd-slot' }, slots);
        let label;
        if (you) {
          const n = state.name.trim();
          label = n ? fit(n, vertical ? 8 : 16) : (vertical ? 'You?' : 'Your name');
        } else {
          label = vertical ? 'Open' : (cat.pair ? 'Open pair' : 'Open slot');
        }
        const t = el('text', { x: x.toFixed(1), y: (y + 4.5).toFixed(1), 'text-anchor': 'middle', class: you ? 'd-you-t' : 'd-slot-t' }, slots);
        t.textContent = label;
        // a shuttlecock resting on your slot
        if (you) {
          const sx0 = vertical ? x + w / 2 - 12 : x + w / 2 - 22;
          const sy0 = y - h / 2 + 1;
          const g = el('g', { class: 'd-shuttle', transform: `translate(${sx0.toFixed(1)} ${sy0.toFixed(1)}) rotate(24)` }, slots);
          el('path', { d: 'M-4.5 -7 L4.5 -7 L11 -29 L-11 -29 Z', class: 'sh-skirt' }, g);
          el('path', { d: 'M0 -7V-29M-2.4 -7L-6 -29M2.4 -7L6 -29M-6.6 -15.5H6.6', class: 'sh-rib' }, g);
          el('path', { d: 'M-5 -7.5H5V-4A5 5 0 0 1 -5 -4Z', class: 'sh-cork' }, g);
        }
      });
    });

    // the champion: the sun
    const [sx, sy] = P(centreM, sunC);
    el('circle', { cx: sx, cy: sy, r: sunR * 3, fill: 'url(#sunHalo)' }, drawSvg);
    el('circle', { cx: sx, cy: sy, r: sunR, class: 'd-sun' }, drawSvg);
    const champ = vertical
      ? el('text', { x: sx + sunR + 14, y: sy + 4.5, 'text-anchor': 'start', class: 'd-label' }, drawSvg)
      : el('text', { x: sx, y: sy - sunR - 14, 'text-anchor': 'middle', class: 'd-label' }, drawSvg);
    champ.textContent = cat.label + ' champion';
    if (!vertical) {
      const fin = el('text', { x: sx, y: centreC + 30, 'text-anchor': 'middle', class: 'd-label' }, drawSvg);
      fin.textContent = 'Final';
    }

    if (firstDraw && !reduceMotion.matches) {
      drawFig.classList.add('drawn');
      $$('.d-anim', drawSvg).forEach((p, i) => { p.style.animationDelay = (0.15 + (i % 8) * 0.06) + 's'; });
    } else {
      drawFig.classList.remove('drawn');
    }
    firstDraw = false;
  }

  const ro = new ResizeObserver(() => drawBracket());
  ro.observe(drawSvg);

  /* ---------------- Category sync ---------------- */
  const court = $('#court');
  const partnerRow = $('#partnerRow');

  function setCat(cat, opts = {}) {
    if (!CATS[cat]) return;
    const changed = cat !== state.cat;
    state.cat = cat;
    $$('[data-seg] input').forEach(i => { i.checked = i.value === cat; });
    court.dataset.cat = cat;
    $('#ruleTitle').textContent = CATS[cat].label;
    $('#ruleText').textContent = CATS[cat].rule;
    $('#drawCapCat').textContent = CATS[cat].label;
    partnerRow.hidden = !CATS[cat].pair;
    drawBracket();
    if (changed && !opts.silent && !reduceMotion.matches) {
      drawFig.classList.remove('relit');
      void drawFig.offsetWidth;
      drawFig.classList.add('relit');
    }
    save();
  }
  $$('[data-seg] input').forEach(i => i.addEventListener('change', () => setCat(i.value)));

  /* ---------------- Name sync ---------------- */
  const quickName = $('#quickName');
  const fName = $('#fName');
  function setName(v, from) {
    state.name = v.slice(0, 40);
    if (from !== quickName) quickName.value = state.name;
    if (from !== fName) fName.value = state.name;
    drawBracket();
    save();
  }
  quickName.addEventListener('input', () => setName(quickName.value, quickName));
  fName.addEventListener('input', () => { setName(fName.value, fName); clearErr(fName); });

  $('#quick').addEventListener('submit', e => {
    e.preventDefault();
    $('#enter').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    const next = state.name.trim() ? (CATS[state.cat].pair ? $('#fPartner') : $('#fAge')) : fName;
    setTimeout(() => next.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 600);
  });

  /* ---------------- Entry form ---------------- */
  const form = $('#entry');
  const ticket = $('#ticket');
  const fields = { partner: $('#fPartner'), age: $('#fAge'), contact: $('#fContact'), notes: $('#fNotes') };

  function showErr(input, msg) {
    const err = document.getElementById(input.id + 'Err');
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', err.id);
    if (msg) err.textContent = msg;
    err.hidden = false;
  }
  function clearErr(input) {
    const err = document.getElementById(input.id + 'Err');
    input.removeAttribute('aria-invalid');
    if (err) err.hidden = true;
  }
  Object.values(fields).forEach(f => f.addEventListener('input', () => { if (document.getElementById(f.id + 'Err')) clearErr(f); }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const cat = CATS[state.cat];
    const name = fName.value.trim();
    const partner = fields.partner.value.trim();
    const ageRaw = fields.age.value.trim();
    const age = Number(ageRaw);
    const contact = fields.contact.value.trim();
    const bad = [];

    if (!name) { showErr(fName); bad.push(fName); }
    if (cat.pair && !partner) { showErr(fields.partner); bad.push(fields.partner); }
    if (!ageRaw || !Number.isFinite(age) || age < 5 || age > 99) {
      showErr(fields.age, 'Add your age on the day, as a number.'); bad.push(fields.age);
    } else if (state.cat === 'u15' && age >= 15) {
      showErr(fields.age, 'U15 is for players under 15. Try Singles, Doubles or Mixed instead.'); bad.push(fields.age);
    }
    if (!contact || contact.length < 6) { showErr(fields.contact); bad.push(fields.contact); }

    if (bad.length) { bad[0].focus(); ticket.hidden = true; return; }

    const lines = [
      'Thrive Badminton Open: entry',
      '',
      'Draw: ' + cat.label,
      'Name: ' + name
    ];
    if (cat.pair) lines.push('Partner: ' + partner);
    lines.push('Age on the day: ' + age, 'Contact: ' + contact);
    if (fields.notes.value.trim()) lines.push('Notes: ' + fields.notes.value.trim());
    const body = lines.join('\n');

    $('#ticketBody').textContent = body;
    $('#mailBtn').href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent('Badminton Open entry: ' + cat.label + ' – ' + name) +
      '&body=' + encodeURIComponent(body);
    $('#copyMsg').innerHTML = 'Not sent yet. Send it to <strong>' + EMAIL + '</strong>, or paste it in a DM to <strong>@thrive_devoncornwall</strong>.';
    ticket.hidden = false;
    ticket.focus({ preventScroll: true });
    ticket.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
  });

  $('#copyBtn').addEventListener('click', async () => {
    const msg = $('#copyMsg');
    try {
      await navigator.clipboard.writeText($('#ticketBody').textContent);
      msg.innerHTML = 'Copied. Paste it into an email to <strong>' + EMAIL + '</strong> or a DM to <strong>@thrive_devoncornwall</strong>.';
    } catch (err) {
      const range = document.createRange();
      range.selectNodeContents($('#ticketBody'));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      msg.innerHTML = 'Copying is blocked here, so the entry is selected. Copy it yourself and send it to <strong>' + EMAIL + '</strong>.';
    }
  });

  /* ---------------- Court: the serve draws in as the court arrives ---------------- */
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    court.classList.add('court-wait');
    const courtIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { court.classList.remove('court-wait'); court.classList.add('court-play'); courtIO.disconnect(); }

      });
    }, { threshold: 0.45 });
    courtIO.observe(court);
    court.addEventListener('animationend', () => court.classList.add('court-done'));
  }

  /* ---------------- Start ---------------- */
  quickName.value = state.name;
  fName.value = state.name;
  setCat(state.cat, { silent: true });
}
