// All interactions for the portfolio, in plain TypeScript (no animation library).
// One requestAnimationFrame loop drives the mouse-reactive pieces so they share a frame.

const root = document.documentElement;
(window as unknown as { __motion: boolean }).__motion = true; // tells the safety net in Base.astro we're running
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const interactive = finePointer && !reduce;

const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const mouse = { x: innerWidth / 2, y: innerHeight / 3, inside: false };
addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.inside = true; }, { passive: true });
document.documentElement.addEventListener('mouseleave', () => { mouse.inside = false; });

// Shared animation loop.
const tasks: Array<(t: number) => void> = [];
const loop = (t: number) => { if (!document.hidden) tasks.forEach((f) => f(t)); requestAnimationFrame(loop); };

/* ---------- 1. Intro loader ---------- */
function intro() {
  const loader = $('[data-loader]');
  const skip = root.classList.contains('no-intro') || !loader;
  const finish = () => {
    root.classList.add('loaded');
    try { sessionStorage.setItem('intro-seen', '1'); } catch {}
    setTimeout(() => root.classList.add('intro-done'), skip ? 1800 : 2500);
    if (loader) setTimeout(() => (loader.style.display = 'none'), 1200);
  };
  if (skip) { requestAnimationFrame(finish); return; }

  const count = $('[data-count]', loader!)!;
  const steps = $$('[data-step]', loader!);
  const start = performance.now();
  const dur = 1700;
  const tick = (now: number) => {
    const t = clamp((now - start) / dur);
    const v = Math.round(easeInOut(t) * 100);
    count.textContent = String(v);
    steps.forEach((s) => { if (v >= Number(s.dataset.step)) s.classList.add('on'); });
    if (t < 1) requestAnimationFrame(tick); else setTimeout(finish, 280);
  };
  requestAnimationFrame(tick);
}

/* ---------- 2. Custom cursor ---------- */
function cursor() {
  const c = $('.cursor');
  if (!interactive || !c) return;
  root.classList.add('has-cursor');
  const ring = $('.cursor-ring', c)!;
  const dot = $('.cursor-dot', c)!;
  const label = $('[data-cursor-label]', c)!;
  let rx = mouse.x, ry = mouse.y;

  tasks.push(() => {
    rx += (mouse.x - rx) * 0.17;
    ry += (mouse.y - ry) * 0.17;
    dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    c.style.opacity = mouse.inside ? '1' : '0';
  });

  document.addEventListener('pointerover', (e) => {
    const t = (e.target as Element).closest('[data-cursor]:not(.cursor), a, button');
    c.classList.remove('is-hover', 'is-link');
    if (!t) return;
    const text = t.getAttribute('data-cursor');
    if (text) { label.textContent = text; c.classList.add('is-hover'); }
    else c.classList.add('is-link');
  });
  addEventListener('pointerdown', () => c.classList.add('is-down'));
  addEventListener('pointerup', () => c.classList.remove('is-down'));
}

/* ---------- 3. Interactive network background ---------- */
function network() {
  const cv = $<HTMLCanvasElement>('[data-net]');
  const ctx = cv?.getContext('2d');
  if (!cv || !ctx) return;
  type Node = { x: number; y: number; vx: number; vy: number; r: number; g: number };
  let w = 0, h = 0, nodes: Node[] = [];
  const pulses: { x: number; y: number; r: number }[] = [];

  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(110, Math.floor((w * h) / 15000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.4 + 0.6, g: 0,
    }));
  };
  resize();
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(resize, 150); });
  // Click anywhere: a "ping" wave lights up the nodes it passes.
  addEventListener('pointerdown', (e) => { if (!reduce) pulses.push({ x: e.clientX, y: e.clientY, r: 0 }); });

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const LINK = 130, MOUSE = 190;
    for (const n of nodes) {
      if (!reduce) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        if (interactive && mouse.inside) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 140 && d > 0) { n.x += (dx / d) * (140 - d) * 0.025; n.y += (dy / d) * (140 - d) * 0.025; }
        }
      }
      for (const p of pulses) if (Math.abs(Math.hypot(n.x - p.x, n.y - p.y) - p.r) < 18) n.g = 1;
      n.g *= 0.95;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > LINK) continue;
        const near = interactive && mouse.inside && Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < MOUSE;
        const alpha = (1 - d / LINK) * (near ? 0.5 : 0.13) + Math.max(a.g, b.g) * 0.4;
        ctx.strokeStyle = near || a.g > 0.1 ? `rgba(122,240,196,${alpha})` : `rgba(255,255,255,${alpha})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      if (interactive && mouse.inside) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < MOUSE) {
          ctx.strokeStyle = `rgba(122,240,196,${(1 - d / MOUSE) * 0.35})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      ctx.fillStyle = a.g > 0.1 ? `rgba(122,240,196,${0.4 + a.g * 0.6})` : 'rgba(255,255,255,0.35)';
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r + a.g * 2, 0, Math.PI * 2); ctx.fill();
    }
    for (let k = pulses.length - 1; k >= 0; k--) {
      const p = pulses[k];
      p.r += 7;
      const life = 1 - p.r / 600;
      if (life <= 0) { pulses.splice(k, 1); continue; }
      ctx.strokeStyle = `rgba(122,240,196,${life * 0.35})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
    }
  };
  if (reduce) draw(); else tasks.push(draw);
}

/* ---------- 4. Spotlight + mouse parallax ---------- */
function parallax() {
  if (!interactive) return;
  const layers = $$('[data-depth]');
  let sx = mouse.x, sy = mouse.y;
  tasks.push(() => {
    sx += (mouse.x - sx) * 0.12;
    sy += (mouse.y - sy) * 0.12;
    root.style.setProperty('--mx', `${sx}px`);
    root.style.setProperty('--my', `${sy}px`);
    const nx = mouse.x / innerWidth - 0.5, ny = mouse.y / innerHeight - 0.5;
    for (const el of layers) {
      const d = Number(el.dataset.depth);
      el.style.setProperty('--px', `${nx * d}px`);
      el.style.setProperty('--py', `${ny * d}px`);
    }
  });
}

/* ---------- 5. Magnetic buttons ---------- */
function magnetic() {
  if (!interactive) return;
  for (const el of $$('[data-magnetic]')) {
    const inner = el.querySelector<HTMLElement>('span');
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
      if (inner) inner.style.transform = `translate(${x * 0.12}px, ${y * 0.15}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
      if (inner) inner.style.transform = '';
    });
  }
}

/* ---------- 6. 3D tilt cards with a glow that follows the mouse ---------- */
function tilt() {
  if (!interactive) return;
  for (const el of $$('[data-tilt]')) {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      el.classList.add('tilting');
      el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`);
      el.style.setProperty('--rx', `${(0.5 - py) * 10}deg`);
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('tilting');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--rx', '0deg');
    });
  }
}

/* ---------- 7. Text scramble on hover ---------- */
const GLYPHS = '!<>-_\\/[]{}=+*^?#01';
const running = new WeakMap<Element, number>();
function scramble(el: HTMLElement, to: string, dur = 550) {
  cancelAnimationFrame(running.get(el) ?? 0);
  if (reduce) { el.textContent = to; return; }
  const from = el.textContent ?? '';
  const len = Math.max(from.length, to.length);
  const start = performance.now();
  const step = (now: number) => {
    const p = clamp((now - start) / dur);
    let out = '';
    for (let i = 0; i < len; i++) {
      if (i < p * len) out += to[i] ?? '';
      else out += to[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) running.set(el, requestAnimationFrame(step)); else el.textContent = to;
  };
  running.set(el, requestAnimationFrame(step));
}
function scrambles() {
  for (const el of $$('[data-scramble]')) {
    const text = el.textContent ?? '';
    el.addEventListener('pointerenter', () => scramble(el, text, 420));
  }

}

/* ---------- 8. Scroll reveals, counters, pipeline ---------- */
function observers() {
  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach((el) => reveal.observe(el));

  const counters = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      counters.unobserve(e.target);
      const el = e.target as HTMLElement, end = Number(el.dataset.countup);
      if (reduce) { el.textContent = String(end); continue; }
      const start = performance.now();
      const step = (now: number) => {
        const t = clamp((now - start) / 1800);
        el.textContent = String(Math.round(easeOutQuint(t) * end));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  $$('[data-countup]').forEach((el) => counters.observe(el));

  // The pipeline animates only while it's on screen (saves battery).
  const pipe = $('[data-pipe]');
  if (pipe && !reduce) {
    new IntersectionObserver(([e]) => pipe.classList.toggle('run', e.isIntersecting), { threshold: 0.3 }).observe(pipe);
  }
}

/* ---------- 9. Scroll-linked effects ---------- */
const KEYWORDS = /^(Xebia|Azure|AWS|Landing|Zones|migrations|security|hardening|cloud)/i;
function scrollFx() {
  const nav = $('[data-nav]');
  const bar = $('[data-progress]');
  const timeline = $('[data-timeline]');
  const statement = $('[data-light]');
  let words: HTMLElement[] = [];
  if (statement) {
    const parts = (statement.textContent ?? '').trim().split(/\s+/);
    statement.textContent = '';
    for (const p of parts) {
      const s = document.createElement('span');
      s.className = KEYWORDS.test(p) ? 'w key' : 'w';
      s.textContent = p;
      statement.append(s, ' ');
    }
    words = $$('.w', statement);
  }

  let lastY = scrollY;
  const update = () => {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar?.style.setProperty('--p', String(max > 0 ? y / max : 0));
    if (nav) {
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hidden', y > lastY && y > 400);
    }
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      timeline.style.setProperty('--tp', String(clamp((innerHeight * 0.65 - r.top) / r.height)));
    }
    if (statement && words.length) {
      const r = statement.getBoundingClientRect();
      const p = reduce ? 1 : clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3));
      const lit = Math.floor(p * words.length);
      words.forEach((w, i) => {
        w.classList.toggle('lit', i < lit);
        w.classList.toggle('hl', i < lit && w.classList.contains('key'));
      });
    }
    lastY = y;
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---------- 10. Marquee: speed and direction follow scrolling ---------- */
function marquee() {
  const m = $('[data-marquee]');
  if (!m || reduce) return;
  const track = $('.marquee-track', m)!;
  const group = $('.marquee-group', m)!;
  let x = 0, dir = 1, boost = 0, lastY = scrollY;
  addEventListener('scroll', () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (dy) dir = dy > 0 ? 1 : -1;
    boost = Math.min(16, Math.abs(dy) * 0.5);
  }, { passive: true });
  tasks.push(() => {
    const gw = group.offsetWidth;
    x -= (0.7 + boost) * dir;
    boost *= 0.92;
    if (x <= -gw) x += gw;
    if (x > 0) x -= gw;
    track.style.transform = `translate3d(${x}px, 0, 0)`;
  });
}

/* ---------- 11. Live terminal ---------- */
type Line = [cls: string, text: string];
const SCRIPT: { cmd: string; out: Line[] }[] = [
  { cmd: 'tofu plan -out=landing-zone.plan', out: [['o', 'Plan: 14 to add, 0 to change, 0 to destroy.']] },
  { cmd: 'trivy image --severity HIGH,CRITICAL portfolio:1.0', out: [['o', 'Total: 0 (HIGH: 0, CRITICAL: 0)'], ['ok', '✓ image clean, safe to ship']] },
  { cmd: 'az policy state summarize --policy-set cis-azure', out: [['ok', '✓ CIS benchmark: 100% compliant']] },
  { cmd: 'kubectl rollout status deploy/web -n prod', out: [['ok', 'deployment "web" successfully rolled out']] },
];
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function terminal() {
  const el = $('[data-term]');
  if (!el) return;
  const done: string[] = [];
  const render = (typing = '', caret = true) => {
    el.innerHTML = [...done, typing ? `<span class="p">$</span> ${esc(typing)}` : '<span class="p">$</span> ']
      .join('\n') + (caret ? '<span class="caret"></span>' : '');
  };
  if (reduce) {
    for (const s of SCRIPT) { done.push(`<span class="p">$</span> ${esc(s.cmd)}`); s.out.forEach(([c, t]) => done.push(`<span class="${c}">${esc(t)}</span>`)); }
    render('', false);
    return;
  }
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const run = async () => {
    await wait(root.classList.contains('no-intro') ? 900 : 3000);
    for (;;) {
      for (const s of SCRIPT) {
        for (let i = 1; i <= s.cmd.length; i++) { render(s.cmd.slice(0, i)); await wait(25 + Math.random() * 45); }
        await wait(380);
        done.push(`<span class="p">$</span> ${esc(s.cmd)}`);
        for (const [c, t] of s.out) { done.push(`<span class="${c}">${esc(t)}</span>`); render(); await wait(260); }
        await wait(900);
      }
      await wait(2200);
      done.length = 0;
      render();
    }
  };
  render();
  run();
}

/* ---------- 12. Small things: clock, copy email ---------- */
function extras() {
  const clock = $('[data-clock]');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick(); setInterval(tick, 20000);
  }
  for (const b of $$<HTMLButtonElement>('[data-copy]')) {
    const label = b.querySelector('span')!;
    const original = label.textContent ?? '';
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy ?? '');
        label.textContent = 'Copied ✓';
      } catch {
        location.href = `mailto:${b.dataset.copy}`;
      }
      setTimeout(() => (label.textContent = original), 1600);
    });
  }
}

/* ---------- 14. Hero "cloud core": a 3D point sphere with orbits and a scan line ---------- */
// ~1000 points on a sphere (Fibonacci spiral), rotated and projected with simple math.
// The mouse turns it, points bulge away from the cursor, and a scan line sweeps through.
function core() {
  const cv = $<HTMLCanvasElement>('[data-core]');
  const ctx = cv?.getContext('2d');
  if (!cv || !ctx) return;

  const N = innerWidth < 700 ? 800 : 1500;
  const golden = Math.PI * (3 - Math.sqrt(5));
  type P3 = { x: number; y: number; z: number };
  const pts: P3[] = Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i;
    return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
  });
  // Network hubs spread over the globe, each linked to its 2 nearest neighbours.
  const HUBS = 22;
  const hubs = Array.from({ length: HUBS }, (_, i) => pts[(Math.floor(((i + 0.5) / HUBS) * N) + ((i * 37) % 13)) % N]);
  const links: [number, number][] = [];
  hubs.forEach((h, i) => {
    hubs.map((o, j) => ({ j, d: Math.hypot(h.x - o.x, h.y - o.y, h.z - o.z) }))
      .filter((e) => e.j !== i).sort((a, b) => a.d - b.d).slice(0, 2)
      .forEach(({ j }) => { if (!links.some(([a, b]) => a === j && b === i)) links.push([i, j]); });
  });
  // Globe wireframe: 8 meridians + 5 latitude lines, drawn as dotted lines.
  const grid: P3[] = [];
  for (let m = 0; m < 8; m++) {
    const lon = (m / 8) * Math.PI;
    for (let s = 0; s < 80; s++) { const lat = (s / 80) * Math.PI * 2; grid.push({ x: Math.cos(lat) * Math.cos(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.sin(lon) }); }
  }
  for (const yy of [-0.7, -0.35, 0, 0.35, 0.7]) {
    const r = Math.sqrt(1 - yy * yy);
    for (let s = 0; s < 90; s++) { const a = (s / 90) * Math.PI * 2; grid.push({ x: Math.cos(a) * r, y: yy, z: Math.sin(a) * r }); }
  }
  // Gentle "breathing" of the surface.
  const morph = (p: P3, time: number) => 1 + 0.05 * Math.sin(p.y * 6 + time * 1.6) + 0.03 * Math.sin(p.x * 9 - time);
  // Orbit rings: tilt (around X), turn (around Y), radius (sphere = 1), speed, satellites.
  const rings = [
    { tilt: 1.15, turn: 0.4, r: 1.32, speed: 0.55, sats: 2 },
    { tilt: -0.45, turn: 1.3, r: 1.52, speed: -0.35, sats: 1 },
    { tilt: 0.25, turn: -0.9, r: 1.16, speed: 0.8, sats: 3 },
  ];
  const RING_STEPS = 140;

  let size = 0;
  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    size = cv.offsetWidth; // layout size: ignores the CSS scale used by the entry animation
    cv.width = size * dpr; cv.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);

  // Rotate a point around Y (a) then X (b).
  const rot = (x: number, y: number, z: number, a: number, b: number): [number, number, number] => {
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
    return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
  };

  let spin = 0, ay = 0, ax = 0.35;
  type Dot = { z: number; x: number; y: number; s: number; c: string };
  const dots: Dot[] = [];

  const draw = (t: number) => {
    const rect = cv.getBoundingClientRect();
    if (!size || rect.bottom < 0 || rect.top > innerHeight) return; // off screen: skip work
    const time = reduce ? 0 : t / 1000;
    const c = size / 2, R = size * 0.29, unit = size / 700;
    const over = interactive && mouse.inside;
    const k2 = size / (rect.width || size); // screen px -> canvas px (canvas may be scaled/moved)
    const mx = (mouse.x - rect.left) * k2, my = (mouse.y - rect.top) * k2;

    if (!reduce) {
      spin += 0.0032;
      const tay = over ? (mx / size - 0.5) * 1.1 : 0;
      const tax = over ? 0.35 + (my / size - 0.5) * 0.8 : 0.35;
      ay += (tay - ay) * 0.05;
      ax += (tax - ax) * 0.05;
    }
    const A = spin + ay, B = ax;
    const scanY = Math.sin(time * 0.7) * 0.95;
    dots.length = 0;

    const project = (x: number, y: number, z: number, k: number) => {
      const p = 3 / (3 - z);
      return [c + x * R * k * p, c + y * R * k * p] as const;
    };

    for (const g of grid) {
      const [x, y, z] = rot(g.x, g.y, g.z, A, B);
      const [px, py] = project(x, y, z, 1.01);
      dots.push({ z, x: px, y: py, s: 1.1 * unit, c: `rgba(122,240,196,${0.05 + ((z + 1) / 2) * 0.2})` });
    }

    // Hubs: projected once per frame; drawn as pulsing beacons and joined by links.
    const hp = hubs.map((h) => {
      const [x, y, z] = rot(h.x, h.y, h.z, A, B);
      const [px, py] = project(x, y, z, morph(h, time));
      return { x: px, y: py, z };
    });
    hp.forEach((h, i) => dots.push({ z: h.z + 0.01, x: h.x, y: h.y, s: -2, c: String(i) }));

    for (const pt of pts) {
      const [x, y, z] = rot(pt.x, pt.y, pt.z, A, B);
      let [px, py] = project(x, y, z, morph(pt, time));
      let hot = 0;
      if (over) {
        const dx = px - mx, dy = py - my, d = Math.hypot(dx, dy);
        if (d < 120 && d > 0) { hot = (120 - d) / 120; px += (dx / d) * hot * 26; py += (dy / d) * hot * 26; }
      }
      const depth = (z + 1) / 2;
      const scan = Math.max(0, 1 - Math.abs(y - scanY) / 0.06);
      const a = 0.2 + depth * 0.8;
      let col: string;
      if (hot > 0.05 || scan > 0) col = `rgba(235,255,247,${Math.min(1, a + hot + scan * 0.6)})`;
      else if (depth > 0.5) col = `rgba(122,240,196,${a})`;
      else col = `rgba(110,155,255,${a * 0.8})`;
      dots.push({ z, x: px, y: py, s: (1.2 + depth * 2.1 + hot * 1.6 + scan) * unit, c: col });
    }

    for (const ring of rings) {
      for (let i = 0; i < RING_STEPS; i++) {
        const u = (i / RING_STEPS) * Math.PI * 2;
        const [x0, y0, z0] = rot(Math.cos(u) * ring.r, 0, Math.sin(u) * ring.r, ring.turn, ring.tilt);
        const [x, y, z] = rot(x0, y0, z0, A * 0.6, B);
        const [px, py] = project(x, y, z, 1);
        dots.push({ z, x: px, y: py, s: 1.5 * unit, c: `rgba(170,190,255,${0.12 + ((z + 1) / 2) * 0.4})` });
      }
      for (let k = 0; k < ring.sats; k++) {
        const u = time * ring.speed + (k * Math.PI * 2) / ring.sats;
        const [x0, y0, z0] = rot(Math.cos(u) * ring.r, 0, Math.sin(u) * ring.r, ring.turn, ring.tilt);
        const [x, y, z] = rot(x0, y0, z0, A * 0.6, B);
        const [px, py] = project(x, y, z, 1);
        dots.push({ z, x: px, y: py, s: -1, c: '' }); // s = -1 marks a satellite
      }
    }

    dots.sort((p, q) => p.z - q.z); // far first, near last
    ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(c, c, 0, c, c, R * 1.15);
    glow.addColorStop(0, 'rgba(122,240,196,0.16)');
    glow.addColorStop(0.6, 'rgba(110,155,255,0.05)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    // Links between hubs: arcs bulging outward, with a data packet travelling along each.
    links.forEach(([i, j], n) => {
      const a = hp[i], b = hp[j];
      const depth = (a.z + b.z + 2) / 4;
      if (depth < 0.3) return; // hide links on the far side
      const mx2 = (a.x + b.x) / 2, my2 = (a.y + b.y) / 2;
      const cx = c + (mx2 - c) * 1.25, cy = c + (my2 - c) * 1.25;
      ctx.strokeStyle = `rgba(122,240,196,${(depth - 0.3) * 0.8})`;
      ctx.lineWidth = 1 * unit;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo(cx, cy, b.x, b.y); ctx.stroke();
      const f = (time * 0.35 + n * 0.137) % 1, u = 1 - f;
      const qx = u * u * a.x + 2 * u * f * cx + f * f * b.x, qy = u * u * a.y + 2 * u * f * cy + f * f * b.y;
      ctx.fillStyle = `rgba(235,255,247,${depth})`;
      ctx.beginPath(); ctx.arc(qx, qy, 1.8 * unit, 0, Math.PI * 2); ctx.fill();
    });

    for (const d of dots) {
      if (d.s === -2) {
        const i = Number(d.c), near = (d.z + 1) / 2;
        if (near < 0.35) continue;
        const pulse = 1 + 0.35 * Math.sin(time * 3 + i);
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, 10 * unit * pulse);
        g.addColorStop(0, `rgba(122,240,196,${near * 0.8})`);
        g.addColorStop(1, 'rgba(122,240,196,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(d.x, d.y, 10 * unit * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(235,255,247,${near})`;
        ctx.beginPath(); ctx.arc(d.x, d.y, 2.4 * unit, 0, Math.PI * 2); ctx.fill();
        continue;
      }
      if (d.s < 0) {
        const near = (d.z + 1) / 2;
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, 14 * unit);
        g.addColorStop(0, `rgba(122,240,196,${0.5 + near * 0.5})`);
        g.addColorStop(1, 'rgba(122,240,196,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(d.x, d.y, 14 * unit, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#eafff6';
        ctx.beginPath(); ctx.arc(d.x, d.y, (2 + near * 1.5) * unit, 0, Math.PI * 2); ctx.fill();
        continue;
      }
      ctx.fillStyle = d.c;
      ctx.fillRect(d.x - d.s / 2, d.y - d.s / 2, d.s, d.s);
    }
  };

  if (reduce) requestAnimationFrame(() => draw(0));
  else tasks.push(draw);
}

/* ---------- 13. Skills: hovering a card highlights its radar point, and back ---------- */
function skillsLink() {
  const pts = $$<SVGGElement>('.radar-pt');
  const cards = $$('.skill-card');
  const set = (g: string | undefined, on: boolean) => {
    pts.find((p) => p.dataset.g === g)?.classList.toggle('on', on);
    cards.find((c) => c.dataset.g === g)?.classList.toggle('on', on);
  };
  for (const el of [...pts, ...cards]) {
    el.addEventListener('pointerenter', () => set((el as HTMLElement | SVGGElement).dataset.g, true));
    el.addEventListener('pointerleave', () => set((el as HTMLElement | SVGGElement).dataset.g, false));
  }
}
intro();
cursor();
network();
parallax();
magnetic();
tilt();
scrambles();
observers();
scrollFx();
marquee();
terminal();
extras();
skillsLink();
core();
requestAnimationFrame(loop);
