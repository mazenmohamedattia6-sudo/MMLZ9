const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
function el(name, attrs, parent) {
  const e = document.createElementNS(NS, name);
  for (const k in (attrs || {})) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const lerp = (a, b, t) => a + (b - a) * t;
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ───────────── the reply (edit freely) ───────────── */
const REPLIES = [
  'الأمنية دي بقت أمنيتي أنا كمان، وهعمل كل اللي أقدر عليه عشان تتحقق.',
  'أنا سمعتها والله، وهتفضل أمنية محفوظة في قلبي لحد ما تتحقق.',
  'أي حاجة بتتمنيها، أنا أول واحد هيحاول يحققهالك.'
];
const CLOSING = 'انتي تستاهلي كل حاجة حلوة في الدنيا، وأنا فرحان إنك في حياتي. وإن شاء الله كل أمنياتنا تتحقق سوا.';

/* ───────────── scene layers ───────────── */
const scene = $('scene');
const gSun = el('g', {}, scene);
const gBack = el('g', {}, scene);
const gHill = el('g', {}, scene);
const gString = el('g', {}, scene);
const gKite = el('g', {}, scene);
const gFront = el('g', {}, scene);
const gSpark = el('g', {}, scene);

// sun
el('circle', { cx: 300, cy: 92, r: 38, fill: '#FFF3C4', opacity: .55 }, gSun);
el('circle', { cx: 300, cy: 92, r: 22, fill: '#FFE08A', opacity: .9 }, gSun);

// clouds
function cloud(parent, x, y, s, dur, delay, op) {
  const o = el('g', { transform: `translate(${x} ${y}) scale(${s})`, opacity: op || 1 }, parent);
  const g = el('g', { class: 'cloud' }, o);
  g.style.animationDuration = dur + 's';
  g.style.animationDelay = (-delay) + 's';
  [[0, 0, 28, 15], [26, -9, 24, 17], [-26, -5, 20, 13], [50, 3, 20, 11], [-48, 4, 16, 9]].forEach(b =>
    el('ellipse', { cx: b[0], cy: b[1], rx: b[2], ry: b[3], fill: '#fff' }, g));
}
cloud(gBack, 70, 250, .8, 18, 3, .55);
cloud(gBack, 300, 430, .9, 22, 9, .5);
cloud(gBack, 60, 520, .7, 20, 5, .45);
// front clouds (the kite disappears behind these)
cloud(gFront, 90, 62, 1.1, 16, 2);
cloud(gFront, 250, 104, 1.25, 19, 8);
cloud(gFront, 160, 30, 1, 17, 5);
cloud(gFront, 310, 38, .8, 21, 11);

// hill
el('path', { d: 'M0 606 Q80 574 160 596 T360 588 V640 H0 Z', fill: '#CDEBC6' }, gHill);
el('path', { d: 'M0 624 Q100 598 200 616 T360 610 V640 H0 Z', fill: '#B6DFAF' }, gHill);
[[40, 618], [300, 606], [220, 628], [120, 630]].forEach(f => {
  el('text', { x: f[0], y: f[1], 'font-size': 11, 'text-anchor': 'middle' }, gHill).textContent = '🌼';
});

// the hand / spool
const HAND = { x: 112, y: 602 };
el('circle', { cx: HAND.x, cy: HAND.y, r: 9, fill: '#F0C9D4', stroke: '#C9758F', 'stroke-width': 2 }, gHill);
el('line', { x1: HAND.x - 6, y1: HAND.y, x2: HAND.x + 6, y2: HAND.y, stroke: '#C9758F', 'stroke-width': 2 }, gHill);

/* ───────────── the kite ───────────── */
const stringShadow = el('path', { fill: 'none', stroke: 'rgba(91,58,69,.25)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gString);
const stringLine = el('path', { fill: 'none', stroke: '#fff', 'stroke-width': 1.2, 'stroke-linecap': 'round' }, gString);

const kite = el('g', {}, gKite);
const TAIL_N = 7, TAIL_GAP = 16, TAIL_Y0 = 62;
const tail = el('path', { fill: 'none', stroke: '#E9A6B8', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, kite);
const bowColors = ['#C9758F', '#BFA9EE', '#FFC98A', '#7ED6A5'];
const bows = [2, 4, 6].map((idx, n) => {
  const b = el('path', { d: 'M0 0 L-8 -5 L-8 5 Z M0 0 L8 -5 L8 5 Z', fill: bowColors[n % bowColors.length] }, kite);
  return { idx, node: b };
});

// panels
const P = { top: [0, -60], right: [44, -14], bottom: [0, 62], left: [-44, -14], c: [0, -14] };
const poly = (pts, fill) => el('polygon', { points: pts.map(p => p.join(',')).join(' '), fill, stroke: '#fff', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, kite);
poly([P.top, P.left, P.c], '#F4B6C2');
poly([P.top, P.right, P.c], '#FFE3B8');
poly([P.left, P.bottom, P.c], '#CDBDF2');
poly([P.right, P.bottom, P.c], '#F9D0DC');
// spars
el('line', { x1: 0, y1: -60, x2: 0, y2: 62, stroke: '#C99A6B', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, kite);
el('line', { x1: -44, y1: -14, x2: 44, y2: -14, stroke: '#C99A6B', 'stroke-width': 1.6, 'stroke-linecap': 'round' }, kite);
// paper patch for the wish
el('polygon', { points: '0,-46 34,-14 0,20 -34,-14', fill: 'rgba(255,255,255,.9)', stroke: '#F0C9D4', 'stroke-width': 1 }, kite);
const textG = el('g', {}, kite);

// envelope (the reply)
const env = el('g', { opacity: 0 }, kite);
const envGlow = el('circle', { class: 'glowEnv', cx: 0, cy: 0, r: 24, fill: '#FFE9A8', opacity: 0 }, env);
el('line', { x1: 0, y1: -9, x2: 0, y2: -15, stroke: '#C99A6B', 'stroke-width': 1.6 }, env);
el('rect', { x: -15, y: -9, width: 30, height: 20, rx: 3, fill: '#fff', stroke: '#C9758F', 'stroke-width': 1.6 }, env);
el('path', { d: 'M-15 -9 L0 4 L15 -9', fill: 'none', stroke: '#C9758F', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, env);
el('text', { x: 0, y: 9, 'text-anchor': 'middle', 'font-size': 10, fill: '#C9758F' }, env).textContent = '♥';
const envHit = el('circle', { id: 'envHit', cx: 0, cy: 0, r: 28, fill: 'transparent' }, env);
envHit.style.pointerEvents = 'none';

/* wish text on the kite */
function wrap(s, max) {
  const words = s.split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (let w of words) {
    while (w.length > max) {
      if (cur) { lines.push(cur); cur = ''; }
      lines.push(w.slice(0, max)); w = w.slice(max);
    }
    if (!w) continue;
    const trial = cur ? cur + ' ' + w : w;
    if (trial.length <= max) cur = trial;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 5);
}
function setKiteText(str, placeholder) {
  textG.innerHTML = '';
  const s = (str || '').trim();
  let lines, fs, op = 1;
  if (!s) { lines = ['أمنيتك', 'هنا ✨']; fs = 10; op = .45; }
  else {
    fs = s.length <= 12 ? 11 : s.length <= 24 ? 9.5 : 8.5;
    lines = wrap(s, fs >= 11 ? 8 : fs >= 9.5 ? 9 : 10);
  }
  const lh = fs + 3;
  const y0 = -14 - (lines.length - 1) * lh / 2 + fs * .34;
  lines.forEach((ln, i) => {
    const t = el('text', {
      x: 0, y: y0 + i * lh, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700,
      'font-family': 'Amiri, serif', fill: '#5B3A45', opacity: op, direction: 'rtl'
    }, textG);
    t.textContent = ln;
  });
}
setKiteText('');

/* ───────────── dusk stars ───────────── */
for (let i = 0; i < 16; i++) {
  const s = document.createElement('span');
  s.className = 'dstar';
  s.textContent = Math.random() > .5 ? '✦' : '✧';
  s.style.left = (Math.random() * 94 + 2) + 'vw';
  s.style.top = (Math.random() * 56 + 8) + 'vh';
  s.style.fontSize = (10 + Math.random() * 14) + 'px';
  s.style.animationDelay = (-Math.random() * 2.4) + 's';
  document.body.appendChild(s);
}

/* ───────────── effects ───────────── */
const fx = $('fx');
function burst(syms, n) {
  for (let i = 0; i < n; i++) {
    setTimeout(() => {
      const h = document.createElement('span');
      h.className = 'fl';
      h.textContent = syms[Math.floor(Math.random() * syms.length)];
      h.style.left = (8 + Math.random() * 84) + 'vw';
      h.style.fontSize = (16 + Math.random() * 18) + 'px';
      h.style.animationDuration = (2.6 + Math.random() * 1.8) + 's';
      fx.appendChild(h);
      setTimeout(() => h.remove(), 4600);
    }, i * 110);
  }
}
function sparkle(x, y) {
  const s = el('text', { class: 'spark', x, y, 'font-size': 8 + Math.random() * 8, 'text-anchor': 'middle' }, gSpark);
  s.textContent = Math.random() > .5 ? '✨' : '💗';
  s.animate([{ opacity: .95, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(14px)' }],
    { duration: 1300, fill: 'forwards' });
  setTimeout(() => s.remove(), 1350);
}
const toastEl = $('toast');
let toastT = null;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2400);
}
const hint = $('hint');

/* ───────────── animation loop ───────────── */
let phase = 'write';            // write → fly → wait → return → hover → read
let t0 = 0, lastSpark = 0;
const K = { x: 205, y: 330, s: 1.15, rot: 0, a: 1 };
const FLY = 5200, WAIT = 2600, BACK = 4800;
let tailEnd = { x: 0, y: TAIL_Y0 + (TAIL_N - 1) * TAIL_GAP };

function renderKite(t) {
  const deg = K.rot * 180 / Math.PI;
  kite.setAttribute('transform', `translate(${K.x} ${K.y}) rotate(${deg}) scale(${K.s})`);
  kite.setAttribute('opacity', K.a);

  // tail
  const sway = 1 + (phase === 'fly' || phase === 'return' ? .8 : 0);
  let d = '';
  const pts = [];
  for (let i = 0; i < TAIL_N; i++) {
    const x = Math.sin(t * 2.2 - i * .75) * (i * 2.1) * sway;
    const y = TAIL_Y0 + i * TAIL_GAP;
    pts.push([x, y]);
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  tail.setAttribute('d', d);
  bows.forEach((b, n) => {
    const p = pts[b.idx];
    const rot = Math.sin(t * 2.2 - b.idx * .75) * 18;
    b.node.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${rot.toFixed(1)})`);
    b.node.setAttribute('opacity', (b.idx === 6 && env.getAttribute('opacity') > 0) ? 0 : 1);
  });
  const end = pts[TAIL_N - 1];
  tailEnd = { x: end[0], y: end[1] };
  env.setAttribute('transform', `translate(${end[0].toFixed(1)} ${(end[1] + 14).toFixed(1)}) rotate(${(Math.sin(t * 2.2) * 8).toFixed(1)})`);

  // string: from the hand to the middle of the kite (drawn under the kite)
  const kx = K.x - Math.sin(K.rot) * (10 * K.s);
  const ky = K.y + Math.cos(K.rot) * (10 * K.s);
  const cx = (HAND.x + kx) / 2 - 12 + Math.sin(t * 1.6) * 8;
  const cy = (HAND.y + ky) / 2 + 36;
  const sd = `M${HAND.x} ${HAND.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${kx.toFixed(1)} ${ky.toFixed(1)}`;
  stringShadow.setAttribute('d', sd);
  stringLine.setAttribute('d', sd);
  gString.setAttribute('opacity', K.a);
}

function frame(now) {
  const t = now / 1000;

  if (phase === 'write' || phase === 'hover' || phase === 'read') {
    K.x = 205 + Math.sin(t * .9) * 9;
    K.y = 330 + Math.sin(t * 1.4) * 6;
    K.s = 1.15;
    K.rot = Math.sin(t * 1.1) * 5 * Math.PI / 180;
    K.a = 1;
  } else if (phase === 'fly') {
    const p = Math.min(1, (now - t0) / FLY), e = easeIO(p);
    K.x = lerp(205, 250, e) + Math.sin(t * 2.4) * 9 * (1 - e * .4);
    K.y = lerp(330, 44, e);
    K.s = lerp(1.15, .3, e);
    K.rot = Math.sin(t * 2) * 8 * Math.PI / 180;
    K.a = p < .8 ? 1 : Math.max(0, 1 - (p - .8) / .2);
    if (now - lastSpark > 260 && p < .8) { lastSpark = now; sparkle(K.x, K.y + 40 * K.s); }
    if (p >= 1) { phase = 'wait'; t0 = now; onWait(); }
  } else if (phase === 'wait') {
    K.a = 0;
    if (now - t0 > WAIT) { phase = 'return'; t0 = now; onReturn(); }
  } else if (phase === 'return') {
    const p = Math.min(1, (now - t0) / BACK), e = easeIO(p);
    K.x = lerp(165, 205, e) + Math.sin(t * 2) * 8 * (1 - e);
    K.y = lerp(36, 330, e);
    K.s = lerp(.3, 1.15, e);
    K.rot = Math.sin(t * 2) * 7 * Math.PI / 180;
    K.a = p < .15 ? p / .15 : 1;
    if (now - lastSpark > 300 && p > .15) { lastSpark = now; sparkle(K.x, K.y + 30 * K.s); }
    if (p >= 1) { phase = 'hover'; onHover(); }
  }

  renderKite(t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ───────────── flow ───────────── */
const form = $('wishForm'), input = $('wish');
let wishText = '';

input.addEventListener('input', () => { if (phase === 'write') setKiteText(input.value); });

form.addEventListener('submit', e => {
  e.preventDefault();
  if (phase !== 'write') return;
  const v = input.value.trim();
  if (!v) {
    input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
    toast('اكتبي أمنيتك الأول 💗');
    input.focus();
    return;
  }
  wishText = v;
  input.blur();
  form.classList.add('gone');
  hint.textContent = 'الأمنية بتطير في السما... 🌬️';
  phase = 'fly';
  t0 = performance.now();
  burst(['✨'], 6);
});

function onWait() {
  document.body.classList.add('away');
  hint.textContent = 'أمنيتك وصلت السما ✨.. استني الرد';
  toast('الأمنية وصلت ✨');
  // swap the text so the returning kite carries a heart instead
  setKiteText('♥');
  textG.querySelectorAll('text').forEach(t => { t.setAttribute('font-size', 26); t.setAttribute('fill', '#C9758F'); t.setAttribute('y', -5); });
  env.setAttribute('opacity', 1);
  envGlow.setAttribute('opacity', 0);
}

function onReturn() {
  hint.textContent = 'في حاجة راجعة مربوطة في الطيارة... 💌';
}

function onHover() {
  hint.textContent = 'دوسي على الظرف ✉️';
  envGlow.setAttribute('opacity', .6);
  envHit.style.pointerEvents = 'all';
  burst(['💗'], 4);
}

envHit.addEventListener('click', e => {
  e.stopPropagation();
  if (phase !== 'hover') return;
  phase = 'read';
  envHit.style.pointerEvents = 'none';
  hint.textContent = '';
  $('lWish').textContent = '«' + wishText + '»';
  $('lText').textContent = REPLIES[Math.floor(Math.random() * REPLIES.length)] + ' ' + CLOSING;
  $('letter').classList.add('open');
  $('letter').setAttribute('aria-hidden', 'false');
  burst(['💗', '✨'], 14);
});

$('again').addEventListener('click', () => {
  $('letter').classList.remove('open');
  $('letter').setAttribute('aria-hidden', 'true');
  document.body.classList.remove('away');
  env.setAttribute('opacity', 0);
  envGlow.setAttribute('opacity', 0);
  input.value = '';
  setKiteText('');
  form.classList.remove('gone');
  hint.textContent = '';
  wishText = '';
  phase = 'write';
});
