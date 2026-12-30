/* Moorway homepage — motion. Vanilla JS, no build step. */
(() => {
  'use strict';
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- split headline into words ---------- */
  $$('[data-split]').forEach(el => {
    let i = 0;
    const wrap = (text, em) => text.split(/(\s+)/).map(t => {
      if (!t) return '';
      if (/^\s+$/.test(t)) return ' ';
      const inner = em ? `<em>${t}</em>` : t;
      return `<span class="w"><span style="--wi:${i++}">${inner}</span></span>`;
    }).join('');
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.innerHTML = Array.from(el.childNodes).map(n =>
      n.nodeType === 3 ? wrap(n.textContent, false) : wrap(n.textContent, n.nodeName === 'EM')
    ).join('');
    Array.from(el.children).forEach(c => c.setAttribute('aria-hidden', 'true'));
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  });

  /* ---------- reveal on scroll ---------- */
  const onShow = new Map();
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const fn = onShow.get(e.target); if (fn) { onShow.delete(e.target); fn(); }
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .fan, .stage, .price-card, .final').forEach(el => io.observe(el));
  // hero items are above the fold: show at once
  $$('.hero .rv').forEach(el => requestAnimationFrame(() => el.classList.add('in')));

  /* ---------- nav: background, progress rope, active link ---------- */
  const nav = $('#nav'), bar = $('#ropeBar');
  const navLinks = $$('.nav-links a[href^="#"]');   // page links (like ./install/) have no section here
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);

  /* ---------- hero parallax + stage ---------- */
  const arcs = $('.harbour .arcs'), hills = $('.harbour .hills'), mooring = $('.harbour .mooring');
  const stage = $('#stage'), mac = $('#stageMac'), sphone = $('#stagePhone');

  function frameScroll() {
    const y = window.scrollY, vh = window.innerHeight;
    nav.classList.toggle('scrolled', y > 20);
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;

    if (!RM && y < vh * 1.6) {
      arcs && (arcs.style.transform = `translateY(${y * 0.45}px)`);
      hills && (hills.style.transform = `translateY(${y * 0.15}px)`);
      mooring && (mooring.style.transform = `translateX(${y * 0.45}px)`);
    }
    if (stage && !RM) {
      const r = stage.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.95));
      mac.style.setProperty('--rx', `${lerp(26, 0, p)}deg`);
      mac.style.setProperty('--sc', lerp(0.88, 1, p).toFixed(4));
      mac.style.setProperty('--gx', `${lerp(-70, 140, p)}%`);
      sphone.style.setProperty('--py', `${lerp(120, 0, p)}px`);
      sphone.style.setProperty('--px', `${lerp(60, 0, p)}px`);
      sphone.style.setProperty('--pr', `${lerp(14, 4, p)}deg`);
    }
    // active nav link
    let cur = null;
    sections.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < vh * 0.45 && r.bottom > vh * 0.45) cur = i; });
    navLinks.forEach((a, i) => a.classList.toggle('on', i === cur));
  }

  /* ---------- tour: sticky scrollytelling with a guided cursor ---------- */
  const steps = $$('#steps .step'), imgs = $$('#tourStage .tour-img'), dots = $$('#tourDots i');
  const cursor = $('#tourCursor'), stepsEl = $('#steps'), stick = $('.tour-stick');
  // where the cursor goes on each screenshot (percent of the window)
  const CUR = [[12.3, 62.3], [87, 4.4], [69.6, 56.3], [94, 11.9], [34.8, 52.7], [39.7, 32.5], [8.1, 29.4]];
  let activeStep = -1, clkTimer;
  function setStep(i) {
    if (i === activeStep) return;
    activeStep = i;
    steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
    imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    if (cursor) {
      const [x, y] = CUR[i] || [50, 50];
      cursor.style.left = x + '%'; cursor.style.top = y + '%';
      cursor.classList.remove('clk'); clearTimeout(clkTimer);
      clkTimer = setTimeout(() => { void cursor.offsetWidth; cursor.classList.add('clk'); }, RM ? 0 : 1050);
    }
    const fr = $('.tour-frame');
    if (fr && !RM) { fr.style.setProperty('--ry', `${i % 2 ? 4 : -4}deg`); fr.style.setProperty('--rx2', `${i % 2 ? -1.5 : 2}deg`); }
  }
  function tourScroll() {
    if (!steps.length) return;
    const vh = window.innerHeight, mid = vh * 0.5;
    let best = 0, bd = Infinity;
    steps.forEach((s, k) => { const r = s.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = k; } });
    setStep(best);
    const r = stepsEl.getBoundingClientRect();
    stepsEl.style.setProperty('--prog', clamp((mid - r.top) / r.height).toFixed(4));
  }
  if (stick) {
    const setTh = () => { const st = $('#tourStage'); if (st) stick.style.setProperty('--th', `${st.offsetHeight / 2}px`); };
    setTh(); window.addEventListener('resize', setTh);
    if (imgs[0]) imgs[0].addEventListener('load', setTh);
  }
  setStep(0);

  /* ---------- scroll + raf loop ---------- */
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frameScroll(); tourScroll(); }); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  frameScroll(); tourScroll();

  /* ---------- reel: duplicate once for a seamless loop ---------- */
  const reel = $('#reelTrack');
  if (reel) Array.from(reel.children).forEach(f => { const c = f.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('img').forEach(i => i.alt = ''); reel.appendChild(c); });

  /* ---------- pairing demo ---------- */
  const pd = $('#pairDemo');
  if (pd) {
    const qr = $('#pdQr'), boxes = $$('#pdBoxes b'), st = $('#pdStatusText');
    // a decorative pattern that only looks like a QR code: it encodes nothing
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const N = 21, cells = [];
    const finder = (r, c) => { for (const [fr, fc] of [[0, 0], [0, 14], [14, 0]]) { const y = r - fr, x = c - fc; if (y >= 0 && y < 7 && x >= 0 && x < 7) return (y === 0 || y === 6 || x === 0 || x === 6 || (y > 1 && y < 5 && x > 1 && x < 5)) ? 1 : 0; if (y >= -1 && y <= 7 && x >= -1 && x <= 7) return 0; } return -1; };
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const f = finder(r, c); const on = f === -1 ? rnd() > 0.52 : f === 1; const i = document.createElement('i'); if (!on) i.className = 'off'; qr.appendChild(i); cells.push(i); }
    const order = cells.map((c, i) => i).sort(() => rnd() - 0.5);
    const digits = '482913';
    const showFinal = () => { cells.forEach(c => c.classList.add('on')); boxes.forEach((b, i) => b.textContent = digits[i]); pd.classList.add('linked'); st.textContent = 'Connected and encrypted'; };
    let running = false;
    async function loop() {
      if (running) return; running = true;
      if (RM) { showFinal(); return; }
      while (true) {
        pd.classList.remove('linked'); st.textContent = 'Not connected';
        boxes.forEach(b => { b.textContent = ''; b.classList.remove('cur', 'pop'); });
        cells.forEach(c => c.classList.remove('on'));
        await sleep(300);
        for (let k = 0; k < order.length; k += 14) { order.slice(k, k + 14).forEach(i => cells[i].classList.add('on')); await sleep(16); }
        await sleep(500);
        for (let i = 0; i < 6; i++) {
          boxes.forEach(b => b.classList.remove('cur')); boxes[i].classList.add('cur'); await sleep(260);
          boxes[i].textContent = digits[i]; boxes[i].classList.add('pop'); await sleep(200);
        }
        boxes.forEach(b => b.classList.remove('cur'));
        st.textContent = 'Connecting…'; await sleep(700);
        pd.classList.add('linked'); st.textContent = 'Connected and encrypted';
        await sleep(3600);
      }
    }
    onShow.set(pd, loop); io.observe(pd);
  }

  /* ---------- how it connects: a rope you can tug ---------- */
  const rs = $('#ropeScene');
  if (rs) {
    const svg = $('#ropeSvg'), path = $('#ropePath'), knot = $('#ropeKnot'), pk = $('#packets');
    const P0 = { x: 120, y: 102 }, P2 = { x: 780, y: 102 };
    const MODES = {
      auto: { mid: 168, speed: 0.42, n: 3, h: 'Automatic', p: "Cable when plugged in, Wi-Fi when not. Moorway hands over by itself — even to your phone's hotspot." },
      cable: { mid: 116, speed: 0.75, n: 5, h: 'Cable', p: 'Fastest for big files. Plug in and Moorway picks the cable up by itself.' },
      wifi: { mid: 226, speed: 0.3, n: 2, h: 'Wi-Fi', p: "Any Wi-Fi you both share, or your phone's hotspot. No cable needed once you've paired." },
    };
    let mode = 'auto', M = { x: 450, y: 168 }, V = { x: 0, y: 0 }, dragging = false, visible = false, last = 0, tAuto = 0;
    const packets = [];
    function setPackets(n) {
      pk.innerHTML = ''; packets.length = 0;
      for (let i = 0; i < n; i++) { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', '6'); c.setAttribute('class', 'packet'); pk.appendChild(c); packets.push({ el: c, t: i / n, dir: i % 2 ? -1 : 1 }); }
    }
    function render() {
      const C = { x: 2 * M.x - (P0.x + P2.x) / 2, y: 2 * M.y - (P0.y + P2.y) / 2 };
      path.setAttribute('d', `M${P0.x} ${P0.y} Q${C.x.toFixed(1)} ${C.y.toFixed(1)} ${P2.x} ${P2.y}`);
      knot.setAttribute('cx', M.x.toFixed(1)); knot.setAttribute('cy', M.y.toFixed(1));
      const L = path.getTotalLength();
      packets.forEach(p => { const pt = path.getPointAtLength((p.dir > 0 ? p.t : 1 - p.t) * L); p.el.setAttribute('cx', pt.x.toFixed(1)); p.el.setAttribute('cy', pt.y.toFixed(1)); p.el.setAttribute('opacity', (Math.sin(p.t * Math.PI)).toFixed(2)); });
    }
    function step(now) {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now;
      if (!dragging) {
        let ty = MODES[mode].mid;
        if (mode === 'auto') { tAuto += dt; ty = 168 + Math.sin(tAuto * 0.9) * 36; }
        const k = 90, d = 7;
        V.x += ((450 - M.x) * k - V.x * d) * dt; V.y += ((ty - M.y) * k - V.y * d) * dt;
        M.x += V.x * dt; M.y += V.y * dt;
      }
      packets.forEach(p => { p.t += MODES[mode].speed * dt; if (p.t > 1) p.t -= 1; });
      render();
      if (visible && !RM) requestAnimationFrame(step); else running2 = false;
    }
    let running2 = false;
    const start = () => { if (!running2 && !RM) { running2 = true; last = performance.now(); requestAnimationFrame(step); } };
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible) start(); })).observe(rs);

    const toLocal = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(svg.getScreenCTM().inverse()); };
    rs.addEventListener('pointerdown', e => {
      const p = toLocal(e); if (Math.hypot(p.x - M.x, p.y - M.y) > 70 && e.target !== knot && e.target !== path) return;
      dragging = true; rs.classList.add('drag'); rs.setPointerCapture(e.pointerId); e.preventDefault();
    });
    rs.addEventListener('pointermove', e => {
      if (!dragging) return; const p = toLocal(e);
      M.x = clamp(p.x, 200, 700); M.y = clamp(p.y, 30, 290); V.x = V.y = 0; if (RM) render();
    });
    const end = () => { if (!dragging) return; dragging = false; rs.classList.remove('drag'); if (RM) { M = { x: 450, y: MODES[mode].mid }; render(); } };
    rs.addEventListener('pointerup', end); rs.addEventListener('pointercancel', end);

    const seg = $('#modeSeg'), mt = $('#modeText');
    $$('button', seg).forEach((b, i) => b.addEventListener('click', () => {
      mode = b.dataset.mode;
      $$('button', seg).forEach(x => x.setAttribute('aria-selected', String(x === b)));
      seg.style.setProperty('--m', i);
      mt.innerHTML = `<h3>${MODES[mode].h}</h3><p>${MODES[mode].p}</p>`;
      mt.classList.remove('swap'); void mt.offsetWidth; mt.classList.add('swap');
      V.y += mode === 'cable' ? -260 : 260; setPackets(MODES[mode].n); if (RM) { M.y = MODES[mode].mid; render(); }
    }));
    setPackets(MODES[mode].n); render();
  }
  $$('.switch').forEach(s => s.addEventListener('click', () => { const on = !s.classList.contains('on'); s.classList.toggle('on', on); s.setAttribute('aria-pressed', String(on)); }));

  /* ---------- ⌘K typing ---------- */
  const vs = $('.viz-search');
  if (vs) {
    const typed = $('#typed');
    const go = async () => {
      if (RM) { typed.textContent = 'screen'; vs.classList.add('show'); return; }
      while (true) {
        typed.textContent = ''; vs.classList.remove('show'); await sleep(700);
        for (const ch of 'screen') { typed.textContent += ch; await sleep(110 + Math.random() * 90); }
        await sleep(250); vs.classList.add('show'); await sleep(3200);
      }
    };
    onShow.set(vs, go); io.observe(vs);
  }

  /* ---------- price: count down from the regular price ---------- */
  const pc = $('#priceCard'), num = $('#priceNum');
  if (pc && num && !RM) {
    onShow.set(pc, () => {
      const t0 = performance.now(), from = 14.99, to = 7.99, dur = 1400;
      (function tick(t) { const k = clamp((t - t0) / dur); const e = 1 - Math.pow(1 - k, 4); num.textContent = (from + (to - from) * e).toFixed(2); if (k < 1) requestAnimationFrame(tick); })(t0);
    });
  }

  /* ---------- tiles: spotlight + tilt; magnetic buttons ---------- */
  if (!RM && window.matchMedia('(hover:hover)').matches) {
    $$('.tile').forEach(t => {
      t.addEventListener('pointermove', e => {
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty('--mx', `${x * 100}%`); t.style.setProperty('--my', `${y * 100}%`);
        t.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
      });
      t.addEventListener('pointerleave', () => { t.style.transform = ''; });
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }
})();
