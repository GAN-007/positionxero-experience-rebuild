import './style.css';
import Lenis from 'lenis';
import { createScene, WORKS } from './scene.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 768px), (pointer: coarse)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------------------------------------------------------------- loader */
const loaderEl = $('#loader'), barEl = $('#loader-bar');
let loadP = 0;
(function loaderArt() {
  const c = $('#loader-canvas'), g = c.getContext('2d');
  const t0 = performance.now();
  function frame(now) {
    if (loaderEl.classList.contains('is-done')) return;
    const dpr = Math.min(devicePixelRatio, 2), W = c.clientWidth, H = c.clientHeight;
    if (c.width !== W * dpr) { c.width = W * dpr; c.height = H * dpr; }
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const p = clamp((now - t0) / 1600), e = 1 - Math.pow(1 - p, 3);
    const cx = W / 2, cy = H * .45, r = Math.min(W, H) * .3;
    g.strokeStyle = 'rgba(200,210,216,.45)'; g.lineWidth = 1;
    // horizontal rules sweep in
    [-.62, -.24, -.06, .12, .5, .53].forEach((k, i) => {
      const y = cy + k * r * 1.3, w = W * .74 * sstep(i * .07, .5 + i * .07, p);
      g.beginPath(); g.moveTo(cx - w / 2, y); g.lineTo(cx + w / 2, y); g.stroke();
    });
    // double diagonals = the X
    g.strokeStyle = 'rgba(220,228,232,.55)';
    for (const o of [-5, 0, 5]) for (const s of [1, -1]) {
      const L = Math.hypot(W, H) * .55 * e;
      g.beginPath(); g.moveTo(cx + o - s * L * .78, cy - L * .64); g.lineTo(cx + o + s * L * .78 * (2 * e - 1), cy + L * .64 * (2 * e - 1)); g.stroke();
    }
    // dashed construction circles
    g.setLineDash([4, 4]); g.strokeStyle = 'rgba(200,210,216,.35)';
    g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * e); g.stroke();
    g.beginPath(); g.arc(cx, cy, r * .5, Math.PI / 2, Math.PI / 2 + Math.PI * 2 * e); g.stroke();
    g.beginPath(); g.moveTo(cx, cy - r * 1.05); g.lineTo(cx, cy - r * 1.05 + r * 2.3 * e); g.stroke();
    g.beginPath(); g.moveTo(cx - r * .87, cy - r * 1.1); g.lineTo(cx - r * .87, cy - r * 1.1 + r * 2.4 * e); g.stroke();
    g.beginPath(); g.moveTo(cx + r * .87, cy - r * 1.1); g.lineTo(cx + r * .87, cy - r * 1.1 + r * 2.4 * e); g.stroke();
    g.setLineDash([]);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

/* ---------------------------------------------------------------- scroll */
const lenis = new Lenis({ lerp: reduce ? 1 : 0.085, smoothWheel: !reduce, syncTouch: false });
lenis.stop();
let scrollY = 0;
lenis.on('scroll', ({ scroll }) => { scrollY = scroll; });

/* ---------------------------------------------------------------- sections */
const runways = $$('.runway').map((el) => ({
  el, hud: $('.hud', el), name: el.className.match(/runway--([\w-]+)/)[1], chapter: el.dataset.chapter,
  reveals: $$('[data-reveal]', el), top: 0, h: 0, p: 0, vis: 0,
}));
const byName = Object.fromEntries(runways.map((r) => [r.name, r]));
const ledger = $('#ledger');
let vh = innerHeight, ledgerTop = 0;
function measure() {
  vh = innerHeight;
  runways.forEach((r) => { r.top = r.el.offsetTop; r.h = r.el.offsetHeight; });
  ledgerTop = ledger.offsetTop;
}

/* chapter rail */
const chapterBtns = $$('#chapters button');
const chapterSpan = {};
function chapterRanges() {
  chapterBtns.forEach((b) => {
    const rs = runways.filter((r) => r.chapter === b.dataset.to);
    chapterSpan[b.dataset.to] = [rs[0].top, rs.at(-1).top + rs.at(-1).h - vh];
  });
}
chapterBtns.forEach((b) => b.addEventListener('click', () => {
  const [a, z] = chapterSpan[b.dataset.to];
  lenis.scrollTo(a + (b.dataset.to === 'kv' ? 0 : vh * .25), { duration: 1.6 });
}));
$$('[data-jump]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault(); lenis.scrollTo(byName[a.dataset.jump].top + vh * .3, { duration: 1.8 });
}));
$$('a[href^="#"]:not([data-jump])').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href'); if (id.length < 2) return;
  const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.6 });
}));

/* works HUD */
const wDots = $('#w-dots');
WORKS.forEach(() => wDots.append(document.createElement('li')));
let wIdx = -1;
function setWork(i) {
  if (i === wIdx) return; wIdx = i;
  const w = WORKS[i];
  $('#w-kicker').textContent = w.kicker; $('#w-sub').textContent = w.sub;
  $('#w-name').textContent = w.name; $('#w-desc').textContent = w.desc;
  $('#w-tags').innerHTML = w.tags.map((t) => `<li>${t}</li>`).join('');
  const card = $('#work-card'); card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');
  [...wDots.children].forEach((d, k) => d.classList.toggle('is-on', k === i));
}
setWork(0);

/* calculator */
(function calc() {
  const v = $('#i-value'), l = $('#i-leads'), c = $('#i-close');
  const R = (n) => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/\s| /g, ',');
  function upd() {
    [v, l, c].forEach((i) => i.style.setProperty('--fill', ((i.value - i.min) / (i.max - i.min)) * 100 + '%'));
    const cust = l.value * c.value / 100, month = v.value * cust;
    $('#o-value').textContent = R(v.value) + (+v.value >= 25000 ? '+' : '');
    $('#o-leads').textContent = l.value; $('#o-close').textContent = c.value + '%';
    $('#o-year').textContent = R(month * 12);
    $('#o-month').textContent = `${R(month)}/mo · ${+cust.toFixed(1)} new customers/mo`;
  }
  [v, l, c].forEach((i) => i.addEventListener('input', upd)); upd();
})();

/* ---------------------------------------------------------------- binary trail */
(function trail() {
  if (mobile || reduce) return;
  const c = $('#trail'), g = c.getContext('2d'); const parts = []; let last = 0;
  const size = () => { const d = Math.min(devicePixelRatio, 2); c.width = innerWidth * d; c.height = innerHeight * d; g.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', (e) => {
    const now = performance.now(); if (now - last < 22) return; last = now;
    parts.push({ x: e.clientX + (Math.random() - .5) * 10, y: e.clientY + (Math.random() - .5) * 10, ch: Math.random() < .5 ? '0' : '1', life: 1 });
    if (parts.length > 60) parts.shift();
  }, { passive: true });
  (function draw() {
    g.clearRect(0, 0, innerWidth, innerHeight);
    g.font = '400 11px "IBM Plex Mono", monospace';
    const light = document.body.classList.contains('is-light');
    for (const p of parts) {
      p.life -= .018; p.y += .25; if (p.life <= 0) continue;
      g.fillStyle = light ? `rgba(18,24,31,${p.life * .5})` : `rgba(46,230,255,${p.life * .7})`;
      g.fillText(p.ch, p.x, p.y);
    }
    while (parts.length && parts[0].life <= 0) parts.shift();
    requestAnimationFrame(draw);
  })();
})();

/* ---------------------------------------------------------------- 3D */
let gl = null;
await Promise.race([
  Promise.all(['700 100px Archivo', '600 20px Archivo', '400 20px Inter', '400 16px "IBM Plex Mono"'].map((f) => document.fonts.load(f))),
  new Promise((r) => setTimeout(r, 2500)),
]);
try {
  gl = createScene($('#gl'), {
    mobile,
    onProgress: (p) => { loadP = p; barEl.style.width = (p * 100).toFixed(0) + '%'; },
  });
} catch (err) {
  console.warn('WebGL unavailable, running without the 3D layer', err);
  document.body.classList.add('no-gl');
}

/* keyframes: section progress -> scene targets */
function targets(y) {
  const P = (n) => byName[n].p;
  const at = (n) => y >= byName[n].top - vh * .5;
  const portrait = innerWidth / innerHeight < .8;
  const t = { xX: 0, xY: 0, xZ: 0, xS: 1, xRy: -.35, xRx: .12, wm: 1, ring: 0, ringA: 0, tint: 0, words: 1, bright: 1, svc: 0, svcA: 0, core: 1, camZ: 11, sceneX: 0, sceneY: 0 };

  // KV → intro: wordmark dissolves, X slides right (desktop) / up (phone) and turns
  const kv = sstep(0, 1, y / (byName.intro.top + vh * .3));
  t.wm = 1 - sstep(.05, .55, kv);
  t.core = 1 - sstep(.2, .9, kv);
  t.xRy = lerp(-.35, .55, kv);
  t.xX = portrait ? 0 : lerp(0, 2.6, kv);
  t.xY = portrait ? lerp(0, 1.4, kv) : 0;
  t.xS = lerp(1, portrait ? .8 : .92, kv);
  t.sceneY = portrait ? .3 : 0;

  // works: X recedes into the middle of the ring, panels orbit to the front one by one
  if (at('works')) {
    const into = sstep(-.12, .04, P('works'));
    t.xX = lerp(t.xX, 0, into); t.xY = lerp(t.xY, portrait ? .9 : 0, into);
    t.xS = lerp(t.xS, .7, into); t.xZ = lerp(0, -1.2, into);
    const n = WORKS.length, f = clamp(P('works')) * (n - 1) * 1.0;
    const i = Math.floor(f), frac = f - i;
    t.ring = Math.min(n - 1, i + sstep(.3, .7, frac));
    t.ringA = into * (1 - sstep(.96, 1.08, P('works')));
    t.xRy = .55 + P('works') * Math.PI * 2;
    t.tint = .5;
  }
  if (at('works-outro')) {
    const o = sstep(0, .5, P('works-outro'));
    t.xZ = lerp(t.xZ, 1, o); t.xS = lerp(t.xS, 1.15, o); t.xY = lerp(t.xY, portrait ? 1.2 : 0, o);
    t.camZ = lerp(11, 8.5, sstep(.3, 1.2, P('works-outro')));
    t.tint = .2;
  }
  // light chapters hide the scene entirely (veil handled outside)
  if (at('service')) {
    const s = P('service');
    t.svcA = sstep(-.1, .06, s) * (1 - sstep(.94, 1.05, s));
    t.svc = sstep(.42, .58, s);
    t.xS = .55; t.xX = portrait ? 0 : -3.6; t.xY = portrait ? 2.4 : 1.6; t.xZ = -6; t.xRy = s * 4; t.core = 0;
    t.words = .15; t.tint = 1; t.camZ = 11;
  }
  if (at('cognexa')) {
    const c = sstep(-.1, .3, P('cognexa'));
    t.bright = lerp(1, .45, c); t.xS = lerp(.55, .9, c); t.xX = portrait ? 0 : lerp(-3.6, 3.4, c); t.xY = portrait ? lerp(2.4, -1.6, c) : lerp(1.6, 0, c); t.xZ = -3;
  }
  return t;
}

function veilFor(y) {
  // dark → light across the works-outro tail, light → dark across the vision tail
  const inA = byName['works-outro'], outA = byName.vision;
  const a = sstep(inA.top + inA.h - vh * 1.3, inA.top + inA.h - vh * .55, y);
  const b = 1 - sstep(outA.top + outA.h - vh * 1.1, outA.top + outA.h - vh * .3, y);
  return Math.min(a, b);
}

/* ---------------------------------------------------------------- frame loop */
const veil = $('#veil'); let lastChapter = '';
function frame(time) {
  lenis.raf(time);
  const y = scrollY;
  for (const r of runways) {
    const span = Math.max(r.h - vh, vh * .35);
    r.p = (y - r.top) / span;
    let op;
    if (r.name === 'kv') op = 1 - sstep(.05, .5, y / vh);
    else op = sstep(-.12, .06, r.p) * (1 - sstep(.9, 1.04, r.p));
    if (r.name === 'service' || r.name === 'cognexa') op = Math.max(op, 0);
    if (Math.abs(op - r.vis) > .002) { r.vis = op; r.hud.style.opacity = op.toFixed(3); r.hud.style.visibility = op < .01 ? 'hidden' : 'visible'; }
    if (r.reveals.length) {
      const n = r.reveals.length;
      r.reveals.forEach((el, i) => el.classList.toggle('is-on', r.p > .02 + (i / n) * .55));
    }
  }
  // work index
  const wp = clamp(byName.works.p);
  setWork(Math.min(WORKS.length - 1, Math.round(wp * (WORKS.length - 1))));
  // services crossfade
  const sp = byName.service.p;
  $$('.svc').forEach((el, i) => { const a = i === 0 ? 1 - sstep(.42, .52, sp) : sstep(.48, .58, sp); el.style.opacity = a; });

  // veil / theme
  const v = veilFor(y); veil.style.opacity = v.toFixed(3);
  document.body.classList.toggle('is-light', v > .5);
  const inLedger = y > ledgerTop - vh * .6; document.body.classList.toggle('in-ledger', inLedger);

  // chapters
  let active = 'kv';
  for (const b of chapterBtns) { const [a] = chapterSpan[b.dataset.to]; if (y >= a - vh * .5) active = b.dataset.to; }
  chapterBtns.forEach((b) => {
    const on = b.dataset.to === active; b.classList.toggle('is-active', on);
    const [a, z] = chapterSpan[b.dataset.to]; b.style.setProperty('--p', (clamp((y - a) / Math.max(1, z - a)) * 100).toFixed(1) + '%');
  });
  if (active !== lastChapter) { lastChapter = active; const btn = chapterBtns.find((b) => b.dataset.to === active); if (mobile) btn?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }

  if (gl) gl.render(y, targets(y), v < .995 && y < ledgerTop + vh * .2);
  requestAnimationFrame(frame);
}

function start() {
  measure(); chapterRanges();
  requestAnimationFrame(frame);
}
addEventListener('resize', () => { measure(); chapterRanges(); lenis.resize(); });

/* wait for fonts + textures (cap at 6s so a slow image never blocks the page) */
const minShow = new Promise((r) => setTimeout(r, reduce ? 200 : 1700));
const fontsReady = document.fonts.ready;
const texReady = new Promise((r) => { const iv = setInterval(() => { if (loadP >= 1 || !gl) { clearInterval(iv); r(); } }, 100); setTimeout(r, 6000); });
start();
Promise.all([minShow, fontsReady, texReady]).then(() => {
  barEl.style.width = '100%';
  setTimeout(() => { loaderEl.classList.add('is-done'); lenis.start(); measure(); chapterRanges(); }, 250);
});
