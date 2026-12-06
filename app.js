/* Birthday site engine — you shouldn't need to edit this. All settings are in config.js */
(() => {
  'use strict';
  const C = window.BIRTHDAY_CONFIG || {};
  const $ = (s) => document.querySelector(s);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const vmin = () => Math.min(innerWidth, innerHeight) / 100;
  // Smoothly move an element's `left` (Web Animations API — reliable on all modern browsers)
  const moveLeft = (el, to, ms, easing) =>
    el.animate([{ left: getComputedStyle(el).left }, { left: to }], { duration: ms, easing, fill: 'forwards' });

  /* =================== Art (SVG) =================== */
  const star4 = (c) =>
    `<svg viewBox="0 0 24 24"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="${c}"/></svg>`;

  const tinyHeart = (c) =>
    `<svg viewBox="0 0 40 40"><path d="M20 34C8 25 3 18 5 11C7 5 15 4 20 11C25 4 33 5 35 11C37 18 32 25 20 34Z" fill="${c}"/></svg>`;

  const HEART = 'M20 34C8 25 3 18 5 11C7 5 15 4 20 11C25 4 33 5 35 11C37 18 32 25 20 34Z';
  const HEART_SKETCH = 'M19.6 33.2C9 25.5 4.2 17.6 6 11.6C8 6.2 15.4 5.6 20.2 12.2C24.6 5.4 32.4 6 34.4 11.8C35.8 18.2 31.4 25.4 20.4 33.6';
  const HEART_COLORS = [
    ['#f9b8c4', '#d9788c'], ['#ffd3b0', '#dd9466'], ['#ffe3a3', '#cfa24a'],
    ['#f6c1d9', '#c97aa0'], ['#fcd0c8', '#d98275'], ['#f4b4b4', '#cf7070'],
  ];
  const sketchHeart = (fill, stroke) =>
    `<svg viewBox="0 0 40 40"><path d="${HEART}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<path d="${HEART_SKETCH}" fill="none" stroke="${stroke}" stroke-width="1" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M11 13Q12 9.5 15.5 9.5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/></svg>`;

  const bunnySVG = () => `
<svg viewBox="0 0 100 130" aria-hidden="true">
  <g class="b-body">
    <g class="ear ear-l"><ellipse cx="38" cy="26" rx="9.5" ry="24" transform="rotate(-10 38 26)" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
      <ellipse cx="38" cy="29" rx="4.5" ry="16" transform="rotate(-10 38 29)" fill="#ffc9d6"/></g>
    <g class="ear ear-r"><ellipse cx="62" cy="26" rx="9.5" ry="24" transform="rotate(10 62 26)" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
      <ellipse cx="62" cy="29" rx="4.5" ry="16" transform="rotate(10 62 29)" fill="#ffc9d6"/></g>
    <ellipse cx="50" cy="100" rx="23" ry="19" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
    <ellipse cx="50" cy="62" rx="30" ry="25" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
    <path d="M65 42L58 37Q56 42 58 47Z M65 42L72 37Q74 42 72 47Z" fill="#f7a6b8"/><circle cx="65" cy="42" r="2.4" fill="#ee8aa2"/>
    <g class="eyes"><circle cx="40" cy="60" r="3.6" fill="#3b2f2f"/><circle cx="60" cy="60" r="3.6" fill="#3b2f2f"/>
      <circle cx="41.2" cy="58.8" r="1.2" fill="#fff"/><circle cx="61.2" cy="58.8" r="1.2" fill="#fff"/></g>
    <ellipse cx="33" cy="68" rx="5" ry="3" fill="#ffc2cf" opacity=".85"/><ellipse cx="67" cy="68" rx="5" ry="3" fill="#ffc2cf" opacity=".85"/>
    <ellipse cx="50" cy="66" rx="2.6" ry="1.9" fill="#ff8fab"/>
    <path d="M46.5 69.5Q48.3 72 50 69.8Q51.7 72 53.5 69.5" fill="none" stroke="#c98a95" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M50 108C42 102 41 96 45 94C47.5 93 49.3 94.5 50 96.5C50.7 94.5 52.5 93 55 94C59 96 58 102 50 108Z" fill="#ff8fab" stroke="#e86f8e" stroke-width="1"/>
    <ellipse cx="42" cy="98" rx="5" ry="4" fill="#fff" stroke="#e8d6cc" stroke-width="1.6"/>
    <ellipse cx="58" cy="98" rx="5" ry="4" fill="#fff" stroke="#e8d6cc" stroke-width="1.6"/>
  </g>
  <ellipse class="foot foot-l" cx="40" cy="119" rx="9" ry="5.5" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
  <ellipse class="foot foot-r" cx="60" cy="119" rx="9" ry="5.5" fill="#fff" stroke="#e8d6cc" stroke-width="2"/>
</svg>`;

  // Chibi mom: medium black hair, shiny black eyes, pink mouth,
  // white ruffled long-sleeve shirt, straight blue jeans, brown flats — holding balloons.
  const momSVG = () => `
<svg viewBox="0 -115 150 305" aria-hidden="true">
  <defs>
    <radialGradient id="mb1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffc6d4"/><stop offset="1" stop-color="#f497b0"/></radialGradient>
    <radialGradient id="mb2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#e2d4ff"/><stop offset="1" stop-color="#b49ef0"/></radialGradient>
    <radialGradient id="mb3" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#d0f4e4"/><stop offset="1" stop-color="#8fd3b4"/></radialGradient>
    <radialGradient id="mb4" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffe2c6"/><stop offset="1" stop-color="#f5b585"/></radialGradient>
  </defs>
  <g class="balloons">
    <g fill="none" stroke="#c8b6ae" stroke-width="1">
      <path d="M97 60Q84 10 72 -37"/><path d="M97 60Q100 0 104 -54"/><path d="M97 60Q118 20 128 -23"/><path d="M97 60Q95 20 96 -12"/>
    </g>
    <ellipse cx="72" cy="-62" rx="19" ry="22" fill="url(#mb1)"/><path d="M69.5 -40L74.5 -40L72 -36.5Z" fill="#f497b0"/>
    <ellipse cx="104" cy="-80" rx="20" ry="23" fill="url(#mb2)"/><path d="M101.5 -57L106.5 -57L104 -53.5Z" fill="#b49ef0"/>
    <ellipse cx="128" cy="-46" rx="17" ry="20" fill="url(#mb3)"/><path d="M125.5 -26L130.5 -26L128 -22.5Z" fill="#8fd3b4"/>
    <ellipse cx="96" cy="-34" rx="16" ry="19" fill="url(#mb4)"/><path d="M93.5 -15L98.5 -15L96 -11.5Z" fill="#f5b585"/>
  </g>
  <!-- back hair (medium length) -->
  <path d="M26 52Q24 16 60 15Q96 16 94 52L97 98Q93 107 85 104Q80 100 80 92L80 84L40 84L40 92Q40 100 35 104Q27 107 23 98Z" fill="#1c1a1f"/>
  <!-- jeans + flats -->
  <rect x="44" y="172" width="12" height="7" fill="#ffe4d4"/><rect x="64" y="172" width="12" height="7" fill="#ffe4d4"/>
  <rect x="41" y="131" width="18" height="45" rx="3" fill="#7a9fd6" stroke="#5f84bd" stroke-width="1.2"/>
  <rect x="61" y="131" width="18" height="45" rx="3" fill="#7a9fd6" stroke="#5f84bd" stroke-width="1.2"/>
  <path d="M50 136V174M70 136V174" stroke="#9cb9e3" stroke-width="1" stroke-dasharray="2.5 2"/>
  <ellipse cx="50" cy="181" rx="11" ry="5" fill="#8a5a3b"/><ellipse cx="70" cy="181" rx="11" ry="5" fill="#8a5a3b"/>
  <ellipse cx="47" cy="179.5" rx="4" ry="1.3" fill="#b07a55"/><ellipse cx="67" cy="179.5" rx="4" ry="1.3" fill="#b07a55"/>
  <!-- shirt -->
  <path d="M40 92Q60 84 80 92L83 134Q60 138 37 134Z" fill="#fff" stroke="#e6dccf" stroke-width="1.5"/>
  <rect x="39" y="129" width="42" height="6" rx="3" fill="#6a8fc9"/>
  <path d="M60 95q3 4 0 8q-3 4 0 8q3 4 0 8q-3 4 0 8" fill="none" stroke="#e6dccf" stroke-width="1.4"/>
  <!-- left arm (down) -->
  <path d="M43 96L35 121" stroke="#e6dccf" stroke-width="13" stroke-linecap="round"/>
  <path d="M43 96L35 121" stroke="#fff" stroke-width="10.5" stroke-linecap="round"/>
  <g fill="#fff" stroke="#e6dccf" stroke-width="1"><circle cx="30" cy="124" r="3"/><circle cx="34.5" cy="126" r="3"/><circle cx="39" cy="125" r="3"/></g>
  <circle cx="34" cy="130" r="4.8" fill="#ffe4d4"/>
  <!-- right arm (raised, holding balloons) -->
  <path d="M78 96L94 70" stroke="#e6dccf" stroke-width="13" stroke-linecap="round"/>
  <path d="M78 96L94 70" stroke="#fff" stroke-width="10.5" stroke-linecap="round"/>
  <g fill="#fff" stroke="#e6dccf" stroke-width="1"><circle cx="91" cy="68" r="3"/><circle cx="95" cy="65.5" r="3"/><circle cx="99" cy="68" r="3"/></g>
  <circle cx="97" cy="61" r="4.8" fill="#ffe4d4"/>
  <!-- ruffle collar -->
  <g fill="#fff" stroke="#e6dccf" stroke-width="1"><circle cx="50.5" cy="88.5" r="3.4"/><circle cx="55" cy="91" r="3.4"/><circle cx="60" cy="92" r="3.4"/><circle cx="65" cy="91" r="3.4"/><circle cx="69.5" cy="88.5" r="3.4"/></g>
  <!-- face -->
  <ellipse cx="60" cy="56" rx="31" ry="29" fill="#ffe4d4"/>
  <path d="M29 46Q23 70 31 88Q35 72 34 56Z M91 46Q97 70 89 88Q85 72 86 56Z" fill="#1c1a1f"/>
  <path d="M29 54Q27 21 60 19Q93 21 91 54Q86 42 78 40Q72 47 64 40Q58 47 50 40Q44 47 36 42Q31 46 29 54Z" fill="#1c1a1f"/>
  <path d="M44 26Q60 19 76 26" fill="none" stroke="#56505e" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  <g class="eyes"><ellipse cx="49" cy="61" rx="4.6" ry="5.6" fill="#121014"/><ellipse cx="71" cy="61" rx="4.6" ry="5.6" fill="#121014"/>
    <circle cx="50.6" cy="58.8" r="1.7" fill="#fff"/><circle cx="72.6" cy="58.8" r="1.7" fill="#fff"/>
    <circle cx="47.8" cy="63" r=".8" fill="#fff"/><circle cx="69.8" cy="63" r=".8" fill="#fff"/></g>
  <ellipse cx="41" cy="70" rx="5.5" ry="3.2" fill="#ffb0c0" opacity=".75"/><ellipse cx="79" cy="70" rx="5.5" ry="3.2" fill="#ffb0c0" opacity=".75"/>
  <path d="M55.5 70Q60 76.5 64.5 70Q60 72 55.5 70Z" fill="#ff7f9e"/>
</svg>`;

  const flowerSVG = (petal, center) =>
    `<svg viewBox="0 0 40 70"><path d="M20 70Q18 50 20 30" stroke="#8cc9a2" stroke-width="2.5" fill="none"/>` +
    `<ellipse cx="13" cy="52" rx="6" ry="3" fill="#a6d8b6" transform="rotate(-30 13 52)"/><g fill="${petal}">` +
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx="20" cy="12" rx="6" ry="9" transform="rotate(${a} 20 21)"/>`).join('') +
    `</g><circle cx="20" cy="21" r="5" fill="${center}"/></svg>`;

  /* =================== Text from config =================== */
  const setText = (sel, t) => { const el = $(sel); if (el && t != null) el.textContent = t; };
  setText('#dateLine', C.dateLine);
  setText('#welcomeTitle', C.welcomeTitle || 'Happy Birthday');
  setText('#welcomeSubtitle', C.welcomeSubtitle);
  setText('#startBtn', C.startButton || "Let's Celebrate!");
  setText('#cakeTitle', C.cakeTitle);
  setText('#wishBtn', C.wishButton || 'Make a wish :)');
  if (C.finalFont) document.documentElement.style.setProperty('--final-font', `'${C.finalFont}'`);

  (function buildMessage() {
    const msg = $('#message');
    const lines = Array.isArray(C.finalMessage) ? C.finalMessage : String(C.finalMessage || '').split('\n');
    lines.forEach((t, i) => {
      const s = document.createElement('span');
      s.className = 'line'; s.textContent = t; s.style.setProperty('--d', (0.3 + i * 1.4) + 's');
      msg.appendChild(s);
    });
    if (C.finalSignature) {
      const s = document.createElement('span');
      s.className = 'line sig'; s.textContent = C.finalSignature;
      s.style.setProperty('--d', (0.6 + lines.length * 1.4) + 's');
      msg.appendChild(s);
    }
  })();

  /* =================== 1. Welcome heart frame =================== */
  function buildHeartFrame() {
    const frame = $('#heartFrame'); frame.innerHTML = '';
    const W = innerWidth, H = innerHeight, small = Math.min(W, H) < 600;
    const size = small ? 30 : 40, gap = small ? 36 : 50, m = small ? 8 : 14;
    const cols = Math.max(2, Math.round((W - 2 * m - size) / gap));
    const rows = Math.max(2, Math.round((H - 2 * m - size) / gap));
    const pts = [];
    for (let i = 0; i <= cols; i++) { const x = m + i * (W - 2 * m - size) / cols; pts.push([x, m], [x, H - m - size]); }
    for (let j = 1; j < rows; j++) { const y = m + j * (H - 2 * m - size) / rows; pts.push([m, y], [W - m - size, y]); }
    pts.forEach(([x, y]) => {
      const [f, s] = pick(HEART_COLORS), sz = size * rand(0.75, 1.15);
      const d = document.createElement('div');
      d.className = 'h';
      d.style.cssText = `left:${x + (size - sz) / 2}px;top:${y + (size - sz) / 2}px;width:${sz}px;height:${sz}px;` +
        `--r:${rand(-22, 22).toFixed(1)}deg;animation-delay:${(-rand(0, 4)).toFixed(2)}s`;
      d.innerHTML = sketchHeart(f, s);
      frame.appendChild(d);
    });
  }
  buildHeartFrame();
  let rT;
  addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => { if ($('#welcome').classList.contains('active')) buildHeartFrame(); }, 200);
  });

  /* =================== Photos: preload =================== */
  const photos = (C.photos || [])
    .map((p) => (typeof p === 'string' ? { file: p } : p))
    .filter((p) => p && p.file)
    .map((p) => ({ ...p, src: encodeURI('images/' + p.file), ok: null }));
  photos.forEach((p) => {
    const im = new Image();
    im.onload = () => (p.ok = true);
    im.onerror = () => { p.ok = false; console.warn('Photo not found (check the name in config.js):', p.file); };
    im.src = p.src;
  });

  /* =================== Music =================== */
  const audio = $('#music'), muteBtn = $('#muteBtn');
  function fadeVolume(to, ms) {
    const from = audio.volume, t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / ms); audio.volume = from + (to - from) * k; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function startMusic() {
    if (!C.music) return;
    audio.src = encodeURI('music/' + C.music); audio.loop = true; audio.volume = 0;
    const p = audio.play();
    if (p && p.then) p.then(() => { muteBtn.style.display = 'flex'; fadeVolume(Math.min(1, Math.max(0, C.musicVolume ?? 0.6)), 3000); })
      .catch(() => console.warn('Music file not found or blocked:', C.music));
  }
  muteBtn.addEventListener('click', () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? '♪̸' : '♪';
    muteBtn.classList.toggle('off', audio.muted);
  });

  /* =================== Scene helper =================== */
  const show = (id) => document.querySelectorAll('.scene').forEach((s) => s.classList.toggle('active', s.id === id));

  /* =================== 2. Montage =================== */
  function makeSlide(p, i, dur) {
    const s = document.createElement('div'); s.className = 'slide';
    const bg = document.createElement('div'); bg.className = 'bg'; bg.style.backgroundImage = `url("${p.src}")`;
    const img = new Image(); img.className = 'fg'; img.alt = ''; img.src = p.src;
    img.style.animation = `kb${i % 4} ${dur}ms ease-in-out forwards`;
    s.append(bg, img);
    if (p.caption) { const c = document.createElement('div'); c.className = 'caption'; c.textContent = p.caption; s.appendChild(c); }
    return s;
  }
  async function runMontage() {
    // On slow phone data, give the first photo a moment to arrive (max 4s) so it doesn't pop in half-loaded
    for (let t = 0; t < 40 && photos.length && photos[0].ok === null; t++) await sleep(100);
    const list = photos.filter((p) => p.ok !== false);
    if (!list.length) return;
    const stage = $('#montageStage'), per = Math.max(2, Number(C.secondsPerPhoto) || 5) * 1000;
    show('montage');
    let prev = null;
    for (let i = 0; i < list.length; i++) {
      if (list[i].ok === false) continue;
      const slide = makeSlide(list[i], i, per + 2200);
      stage.appendChild(slide);
      void slide.offsetWidth;
      slide.classList.add('show');
      if (prev) { const p = prev; p.classList.remove('show'); setTimeout(() => p.remove(), 2200); }
      prev = slide;
      await sleep(per);
    }
    setTimeout(() => (stage.innerHTML = ''), 2500);
  }

  /* =================== 3. Bunny walk =================== */
  $('#bunny').innerHTML = bunnySVG();
  $('#cakeBunny').innerHTML = bunnySVG();

  function dropHeart(layer, x, y, moving, alt) {
    const el = document.createElement('div');
    el.className = 'foot-heart';
    el.style.left = x + 'px'; el.style.top = (y - 14 + (alt ? -3 : 3)) + 'px';
    el.innerHTML = tinyHeart(pick(['#ff9fb5', '#ffb8a8', '#f7c56b', '#f4a3c8']));
    layer.appendChild(el);
    el.animate([
      { opacity: 0, transform: 'scale(.4)' },
      { opacity: 0.9, transform: 'scale(1)', offset: 0.1 },
      { opacity: 0, transform: `translate(${moving ? -360 : 0}px,-6px) scale(.8)` },
    ], { duration: 3000, easing: 'linear' }).onfinish = () => el.remove();
  }
  function floatPhrase(layer, text, x, y, moving) {
    const wrap = document.createElement('div'); wrap.className = 'phrase-wrap';
    wrap.style.left = x + 'px'; wrap.style.top = y + 'px';
    const s = document.createElement('span'); s.className = 'phrase'; s.textContent = text;
    wrap.appendChild(s); layer.appendChild(wrap);
    const dx = moving ? -430 : rand(-20, 20);
    wrap.animate([
      { opacity: 0, transform: 'translate(0,0) scale(.8)' },
      { opacity: 1, transform: `translate(${dx * 0.15}px,-18px) scale(1)`, offset: 0.15 },
      { opacity: 1, transform: `translate(${dx * 0.7}px,-65px) scale(1)`, offset: 0.7 },
      { opacity: 0, transform: `translate(${dx}px,-95px) scale(.95)` },
    ], { duration: 3600, easing: 'ease-out' }).onfinish = () => wrap.remove();
  }

  async function runWalk() {
    const walk = $('#walk'), bunny = $('#bunny'), trail = $('#trail');
    show('walk');
    await sleep(1000);
    bunny.classList.add('walking');
    moveLeft(bunny, '44%', 2800, 'linear');

    const phrases = (C.trailPhrases && C.trailPhrases.length) ? C.trailPhrases : ['사랑해 엄마!'];
    let moving = false, pi = 0, tick = 0;
    const iv = setInterval(() => {
      const w = walk.getBoundingClientRect(), b = bunny.getBoundingClientRect();
      const x = b.left - w.left + b.width * 0.28;
      if (x > 0) dropHeart(trail, x, b.bottom - w.top, moving, tick % 2);
      if (tick % 3 === 1 && x > 60 && x < w.width - 60) {
        floatPhrase(trail, phrases[pi++ % phrases.length], b.left - w.left + b.width * 0.2, b.top - w.top, moving);
      }
      tick++;
    }, 420);

    await sleep(2800);
    moving = true; walk.classList.add('moving');      // camera follows: world scrolls by
    await sleep(5600);
    moving = false; walk.classList.remove('moving');
    moveLeft(bunny, '120%', 2400, 'ease-in');        // bunny leads us off to the right…
    await sleep(2000);
    clearInterval(iv);
    await sleep(500);

    // …and the scene pans over to the cake
    const cake = $('#cake');
    cake.style.transition = 'none';
    cake.classList.add('active');
    const ease = 'cubic-bezier(.65,0,.35,1)';
    walk.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], { duration: 2200, easing: ease, fill: 'forwards' });
    cake.animate([{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], { duration: 2200, easing: ease, fill: 'forwards' });
    await sleep(2250);
    walk.classList.remove('active');
    cake.style.transition = '';
  }

  /* =================== 4. Cake =================== */
  function dripPath(cx, cy, rx, ry, lens) {
    const yb = (x, off) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) + off;
    const f = (n) => n.toFixed(1);
    let d = `M${cx - rx} ${cy}`;
    for (let i = 0; i <= 60; i++) { const x = cx - rx + (2 * rx * i) / 60; d += ` L${f(x)} ${f(yb(x, -1))}`; }
    const step = (rx * 2) / (lens.length + 1), w = Math.min(9, step * 0.6);
    let x = cx + rx;
    d += ` L${f(x)} ${f(yb(x, 4))}`;
    for (let i = lens.length; i >= 1; i--) {
      const xc = cx - rx + step * i, L = lens[i - 1];
      for (let xx = x; xx > xc + w / 2; xx -= 4) d += ` L${f(xx)} ${f(yb(xx, 4))}`;
      const ys = yb(xc + w / 2, 4);
      d += ` L${f(xc + w / 2)} ${f(ys)} L${f(xc + w / 2)} ${f(ys + L)} A${w / 2} ${w / 2} 0 0 1 ${f(xc - w / 2)} ${f(ys + L)} L${f(xc - w / 2)} ${f(yb(xc - w / 2, 4))}`;
      x = xc - w / 2;
    }
    for (let xx = x; xx > cx - rx; xx -= 4) d += ` L${f(xx)} ${f(yb(xx, 4))}`;
    return d + ` L${cx - rx} ${cy + 4}Z`;
  }
  function pearls(cx, cy, rx, ry, n, r) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const t = 0.08 + (i / (n - 1)) * (Math.PI - 0.16);
      s += `<circle cx="${(cx + rx * Math.cos(t)).toFixed(1)}" cy="${(cy + ry * Math.sin(t)).toFixed(1)}" r="${r}" fill="url(#pearl)" stroke="#c9a24a" stroke-width=".4"/>`;
    }
    return s;
  }
  function buildCake() {
    const n = Math.max(1, Math.min(12, parseInt(C.candles, 10) || 5));
    const candles = [];
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0.5 : i / (n - 1);
      candles.push({ x: 150 + (t - 0.5) * 2 * Math.min(50, 10 + n * 8), y: n === 1 ? 120 : (i % 2 ? 116 : 124) });
    }
    candles.sort((a, b) => a.y - b.y);
    const candleSVG = candles.map((c, i) => `
      <g transform="translate(${c.x.toFixed(1)} ${c.y})">
        <rect x="-4.5" y="-46" width="9" height="46" rx="2" fill="url(#stripe)" stroke="#e7d8b8" stroke-width=".6"/>
        <line x1="0" y1="-46" x2="0" y2="-51" stroke="#5a4636" stroke-width="1.4" stroke-linecap="round"/>
        <g class="flame-unit">
          <circle class="halo" cx="0" cy="-60" r="17" fill="url(#halo)"/>
          <g class="flame-wrap"><g class="flame" style="animation-delay:${(-i * 0.37).toFixed(2)}s">
            <path d="M0 -71C6 -62 7 -56 0 -50C-7 -56 -6 -62 0 -71Z" fill="url(#flameG)"/>
            <path d="M0 -63C3 -58.5 3.5 -55 0 -52C-3.5 -55 -3 -58.5 0 -63Z" fill="#fffbe6"/>
          </g></g>
        </g>
      </g>`).join('');

    $('#cakeHolder').innerHTML = `
<svg id="cakeSvg" viewBox="0 0 300 335" aria-label="Birthday cake">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b8862f"/><stop offset=".45" stop-color="#f3dc9c"/><stop offset=".7" stop-color="#c9a24a"/><stop offset="1" stop-color="#e8cf8e"/></linearGradient>
    <linearGradient id="goldH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8862f"/><stop offset=".35" stop-color="#f1d892"/><stop offset=".6" stop-color="#d4ae5c"/><stop offset="1" stop-color="#b8862f"/></linearGradient>
    <linearGradient id="cream" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ece2d0"/><stop offset=".3" stop-color="#fffdf9"/><stop offset=".65" stop-color="#fffaf2"/><stop offset="1" stop-color="#e6dbc7"/></linearGradient>
    <radialGradient id="pearl" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2c784"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#ffd778" stop-opacity=".6"/><stop offset="1" stop-color="#ffd778" stop-opacity="0"/></radialGradient>
    <radialGradient id="glowBack"><stop offset="0" stop-color="#fff3d1" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d1" stop-opacity="0"/></radialGradient>
    <linearGradient id="flameG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff9d3d"/><stop offset=".5" stop-color="#ffc457"/><stop offset="1" stop-color="#ffe9a3"/></linearGradient>
    <pattern id="stripe" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="8" height="8" fill="#fffdf8"/><rect width="2.4" height="8" fill="#d9b866"/></pattern>
  </defs>
  <ellipse cx="150" cy="190" rx="150" ry="140" fill="url(#glowBack)"/>
  <!-- stand -->
  <ellipse cx="150" cy="326" rx="46" ry="7" fill="url(#goldH)"/>
  <path d="M137 300L131 324H169L163 300Z" fill="url(#goldH)"/>
  <ellipse cx="150" cy="291" rx="137" ry="19" fill="#b8862f"/>
  <ellipse cx="150" cy="287" rx="137" ry="19" fill="url(#goldH)"/>
  <ellipse cx="150" cy="285" rx="129" ry="15" fill="#fbf3e0"/>
  <!-- bottom tier -->
  <path d="M38 196L38 282A112 15 0 0 0 262 282L262 196Z" fill="url(#cream)"/>
  <path d="M38 277A112 15 0 0 0 262 277" fill="none" stroke="url(#goldH)" stroke-width="4"/>
  ${pearls(150, 283, 112, 15, 24, 2.8)}
  <ellipse cx="150" cy="196" rx="112" ry="15" fill="#fffdf8" stroke="#efe5d2" stroke-width="1"/>
  <path d="${dripPath(150, 196, 112, 15, [14, 24, 10, 30, 16, 12, 26, 18, 11, 22, 15, 28])}" fill="url(#gold)"/>
  <text x="150" y="254" text-anchor="middle" font-family="'Dancing Script',cursive" font-weight="700" font-size="28" fill="url(#gold)">${escapeXML(C.cakeText || 'Happy Birthday')}</text>
  <!-- top tier -->
  <path d="M80 120L80 196A70 10 0 0 0 220 196L220 120Z" fill="url(#cream)"/>
  <path d="M80 192A70 10 0 0 0 220 192" fill="none" stroke="url(#goldH)" stroke-width="3.5"/>
  ${pearls(150, 197, 70, 10, 16, 2.4)}
  <ellipse cx="150" cy="120" rx="70" ry="10" fill="#fffdf8" stroke="#efe5d2" stroke-width="1"/>
  <path d="${dripPath(150, 120, 70, 10, [10, 18, 8, 22, 12, 16, 9, 20])}" fill="url(#gold)"/>
  <path d="M150 172C141 166 139 160 143 157.5C146 156 148.5 157.5 150 160C151.5 157.5 154 156 157 157.5C161 160 159 166 150 172Z" fill="url(#gold)"/>
  ${candleSVG}
</svg>`;

    // twinkly gold dots in the background
    const dots = $('#goldDots');
    for (let i = 0; i < 34; i++) {
      const d = document.createElement('i'), s = rand(2, 5);
      d.style.cssText = `left:${rand(2, 98)}%;top:${rand(2, 98)}%;width:${s}px;height:${s}px;animation-delay:${-rand(0, 3)}s;animation-duration:${rand(2, 4)}s`;
      dots.appendChild(d);
    }
  }
  function escapeXML(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  buildCake();

  function addSmoke(unit) {
    for (let k = 0; k < 3; k++) {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('class', 'smoke');
      p.setAttribute('d', 'M0 -52C-4 -60 4 -66 0 -74C-4 -82 4 -88 0 -96');
      p.style.animationDelay = (k * 0.35) + 's';
      unit.appendChild(p);
    }
  }

  async function runCake() {
    const cake = $('#cake');
    if (!cake.classList.contains('active')) { show('cake'); await sleep(1400); }
    const cb = $('#cakeBunny'), btn = $('#wishBtn');

    // bunny walks in and stops beside the cake
    await sleep(200);
    const svg = $('#cakeSvg').getBoundingClientRect(), bw = cb.getBoundingClientRect().width;
    cb.style.bottom = Math.max(8, innerHeight - svg.bottom) + 'px';
    cb.classList.add('walking');
    moveLeft(cb, Math.max(6, svg.left - bw * 0.85) + 'px', 2600, 'ease-out');
    await sleep(2600);
    cb.classList.remove('walking');

    btn.classList.add('ready');
    await new Promise((r) => btn.addEventListener('click', r, { once: true }));
    btn.disabled = true; btn.classList.remove('ready'); btn.classList.add('gone');
    await sleep(500);

    const units = [...document.querySelectorAll('#cakeSvg .flame-unit')];
    units.forEach((u, i) => setTimeout(() => {
      const w = u.querySelector('.flame-wrap');
      w.classList.add('blow');
      setTimeout(() => { w.classList.add('out'); u.querySelector('.halo').classList.add('out'); addSmoke(u); }, 280);
    }, i * 110));
    await sleep(units.length * 110 + 900);

    const m = $('#cakeMsg');
    m.textContent = C.afterWishText || '';
    m.classList.add('show');
    cb.classList.add('cheer');
    await sleep(3200);
  }

  /* =================== 5. Magical transport =================== */
  const SPARK_COLORS = ['#ffd76e', '#ffffff', '#ffc2d4', '#d9c8ff', '#bfeedd', '#ffe6a8'];
  function spark(layer) {
    const el = document.createElement('div'), size = rand(8, 22);
    el.className = 'spark';
    el.style.width = el.style.height = size + 'px';
    el.style.marginLeft = el.style.marginTop = (-size / 2) + 'px';
    el.innerHTML = star4(pick(SPARK_COLORS));
    layer.appendChild(el);
    const u = vmin(), a = rand(0, Math.PI * 2), r0 = rand(0, 30) * u, r1 = rand(25, 60) * u;
    const x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0, x1 = Math.cos(a + 1.2) * r1, y1 = Math.sin(a + 1.2) * r1;
    el.animate([
      { transform: `translate(${x0}px,${y0}px) scale(0) rotate(0deg)`, opacity: 0 },
      { transform: `translate(${(x0 + x1) / 2}px,${(y0 + y1) / 2}px) scale(1) rotate(90deg)`, opacity: 1, offset: 0.35 },
      { transform: `translate(${x1}px,${y1}px) scale(.3) rotate(200deg)`, opacity: 0 },
    ], { duration: rand(1400, 2200), easing: 'ease-out' }).onfinish = () => el.remove();
  }

  async function runMagic() {
    const m = $('#magic');
    m.classList.remove('fade');
    m.classList.add('on');
    const iv = setInterval(() => { spark(m); spark(m); }, 60);
    await sleep(3350);                            // screen is now filled with soft light
    const world = $('#world'), cake = $('#cake');
    [world, cake].forEach((s) => (s.style.transition = 'none'));
    cake.classList.remove('active'); world.classList.add('active');
    void world.offsetWidth;
    [world, cake].forEach((s) => (s.style.transition = ''));
    await sleep(250);
    m.classList.add('fade');
    runWorld();
    await sleep(1400);
    clearInterval(iv);
    await sleep(1400);
    m.classList.remove('on', 'fade');
  }

  /* =================== 6. Dreamy world + message =================== */
  function buildWorld() {
    const W = innerWidth;
    $('#momBob').innerHTML = momSVG();

    const stars = $('#stars');
    for (let i = 0; i < 34; i++) {
      const s = document.createElement('div'), z = rand(6, 15);
      s.className = 'star';
      s.style.cssText = `left:${rand(2, 98)}%;top:${rand(2, 55)}%;width:${z}px;height:${z}px;animation-delay:${-rand(0, 3)}s;animation-duration:${rand(1.8, 3.4)}s`;
      s.innerHTML = star4(pick(['#ffffff', '#fff3c4', '#ffe0ec']));
      stars.appendChild(s);
    }
    const lights = $('#lights');
    const LIGHT = ['255,236,170', '255,200,220', '220,205,255', '200,240,225', '255,255,255'];
    for (let i = 0; i < 22; i++) {
      const l = document.createElement('div'), z = rand(6, 22), c = pick(LIGHT), dur = rand(14, 26);
      l.className = 'light';
      l.style.cssText = `left:${rand(0, 100)}%;width:${z}px;height:${z}px;--dur:${dur}s;--delay:${-rand(0, dur)}s;--sway:${rand(-40, 40)}px;` +
        `background:radial-gradient(circle,rgba(${c},.95) 0%,rgba(${c},.45) 45%,rgba(${c},0) 70%)`;
      lights.appendChild(l);
    }
    const clouds = $('#clouds');
    [[6, 18, 120], [62, 26, 150], [30, 38, 90]].forEach(([x, y, w], i) => {
      const c = document.createElement('div');
      c.className = 'cloud';
      c.style.cssText = `left:${x}%;top:${y}%;width:${w}px;animation-delay:${-i * 4}s`;
      c.innerHTML = `<svg viewBox="0 0 120 50" width="100%"><g fill="#fff"><ellipse cx="60" cy="34" rx="56" ry="14"/><ellipse cx="44" cy="26" rx="22" ry="16"/><ellipse cx="72" cy="22" rx="24" ry="19"/></g></svg>`;
      clouds.appendChild(c);
    });
    const flowers = $('#flowers');
    const PETALS = [['#ffc6d4', '#ffe7a0'], ['#e2d4ff', '#fff3c4'], ['#ffd9b8', '#fff'], ['#ffffff', '#ffd76e'], ['#f7b6c9', '#fff6d6'], ['#c9ecdc', '#ffe7a0']];
    const count = Math.round(W / 34) + 8;
    for (let i = 0; i < count; i++) {
      const f = document.createElement('div'), w = rand(22, 46), [p, c] = pick(PETALS);
      f.className = 'flower';
      f.style.cssText = `left:${rand(-2, 98)}%;bottom:${rand(-1, 9)}%;width:${w}px;height:${w * 1.75}px;animation-delay:${-rand(0, 3.4)}s`;
      f.innerHTML = flowerSVG(p, c);
      flowers.appendChild(f);
    }
  }
  buildWorld();

  function trailSpark(layer, x, y) {
    const el = document.createElement('div'), z = rand(6, 14);
    el.className = 'tspark';
    el.style.cssText = `left:${x - z / 2}px;top:${y - z / 2}px;width:${z}px;height:${z}px`;
    el.innerHTML = star4(pick(SPARK_COLORS));
    layer.appendChild(el);
    el.animate([
      { opacity: 1, transform: 'scale(1) rotate(0)' },
      { opacity: 0, transform: `translate(${rand(-15, 15)}px,${rand(10, 30)}px) scale(.2) rotate(120deg)` },
    ], { duration: 1800, easing: 'ease-out' }).onfinish = () => el.remove();
  }

  async function runWorld() {
    const world = $('#world'), mom = $('#mom');
    await sleep(400);
    mom.classList.add('fly');                    // balloons carry her in
    const iv = setInterval(() => {
      const w = world.getBoundingClientRect(), r = mom.getBoundingClientRect();
      trailSpark(world, r.left - w.left + r.width * 0.4, r.bottom - w.top - r.height * 0.05);
    }, 150);
    await sleep(6500);
    clearInterval(iv);
    await sleep(500);
    $('#message').classList.add('show');
    await sleep(5000);
    $('#replayBtn').classList.add('show');
  }
  $('#replayBtn').addEventListener('click', () => { location.hash = ''; location.reload(); });

  /* =================== Run it =================== */
  async function play(from) {
    if (from === 'montage') { await runMontage(); from = 'walk'; }
    if (from === 'walk') { await runWalk(); from = 'cake'; }
    if (from === 'cake') { await runCake(); await runMagic(); return; }
    if (from === 'world') { show('world'); await runWorld(); }
  }

  // Keep the phone screen awake during the show (Android dims after ~30s of no touching)
  let wakeLock = null;
  async function keepAwake() {
    try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch (e) { /* not supported — fine */ }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && wakeLock) keepAwake();   // re-acquire after switching apps
  });

  $('#startBtn').addEventListener('click', () => {
    $('#startBtn').disabled = true;
    keepAwake();
    startMusic();
    play('montage');
  }, { once: true });

  // Preview shortcut: open index.html#walk, #cake or #world to jump straight to a scene.
  const jump = location.hash.slice(1);
  if (['walk', 'cake', 'world'].includes(jump)) play(jump);
})();
