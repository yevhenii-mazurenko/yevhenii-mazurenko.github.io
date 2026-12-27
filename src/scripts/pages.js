// Перелистывание страниц листом. Следующая страница лежит поверх текущей и обрезана
// по контуру листа (clip-path). Прокрутка задаёт цель, а лист догоняет её как на пружине.
import { playWipe } from './wipe.js';

export function pages(root, wipe, nav) {
  const S = Array.from(root.querySelectorAll('[data-page]')),
    mq = matchMedia('(prefers-reduced-motion: reduce)');
  let live = false,
    vh = 0,
    W = 0,
    tops = [],
    hs = [],
    raf = 0,
    last = 0,
    busy = false,
    lastW = 0;
  let idle = 0,
    gliding = 0,
    touching = false,
    gid = 0;
  const O = S.map((el) => el.parentElement);
  let snap = true,
    lt = 0,
    dir = 1;
  const E = S.map(() => 0),
    V = S.map(() => 0);
  const F = S.map((el, i) => {
    const c = document.createElement('canvas'),
      d = document.createElement('div');
    c.setAttribute('aria-hidden', 'true');
    d.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:5;display:none';
    d.style.cssText = 'position:absolute;inset:0;background:#03100A;opacity:0;pointer-events:none;z-index:6';
    el.append(c, d);
    return { c, d, g: c.getContext('2d'), in: el.querySelector('[data-inner]'), p: -1 };
  });
  const scroller = () => document.scrollingElement;
  const pos = () => -root.getBoundingClientRect().top;
  const measure = () => {
    vh = innerHeight;
    W = root.clientWidth;
    lastW = innerWidth;
    S.forEach((el, i) => {
      const o = O[i].style;
      el.style.minHeight = '';
      el.style.position = 'relative';
      o.position = 'relative';
      o.top = o.height = o.marginTop = o.pointerEvents = '';
    });
    live = !mq.matches && root.offsetHeight > vh * 1.6;
    if (nav) nav.style.display = live ? 'flex' : 'none';
    let y = 0;
    S.forEach((el, i) => {
      if (live) el.style.minHeight = vh + 'px';
      const h = el.offsetHeight,
        o = O[i].style;
      hs[i] = h;
      tops[i] = y;
      y += h;
      F[i].p = -1;
      if (live) {
        o.pointerEvents = 'none';
        el.style.pointerEvents = 'auto';
        if (i) {
          o.height = h + vh + 'px';
          o.marginTop = -vh + 'px';
          el.style.position = 'sticky';
          el.style.top = '0px';
        }
        if (i < S.length - 1) {
          o.position = 'sticky';
          o.top = (i ? -h : vh - h) + 'px';
        }
      } else {
        el.style.clipPath = '';
        delete el.dataset.off;
        delete el.dataset.wait;
        F[i].d.style.opacity = 0;
        F[i].c.style.display = 'none';
        if (F[i].in) F[i].in.style.transform = '';
      }
    });
    snap = true;
    frame();
  };
  const cl = (x) => Math.max(0, Math.min(1, x)),
    sm = (x) => {
      x = cl(x);
      return x * x * (3 - 2 * x);
    };
  const leafAt = (p, side, v) => {
    const T = vh * (1.04 - 1.0 * sm(p / 0.62) - 1.5 * sm((p - 0.5) / 0.5)),
      Bs = vh * (1.12 + 2.2 * sm((p - 0.4) / 0.6)),
      L = Bs - T;
    const HW = W * (0.03 + (W < 800 ? 0.36 : 0.22) * sm(p / 0.6) + 1.5 * Math.pow(sm((p - 0.32) / 0.68), 1.6)),
      bend = side * W * 0.1 * (1 - sm(p)) + Math.max(-1, Math.min(1, v / 3)) * W * 0.04 * (1 - p);
    return {
      L,
      y: (u) => T + u * L,
      mid: (u) => W * 0.5 + bend * Math.pow(1 - u, 2),
      half: (u) => HW * Math.pow(Math.sin(Math.PI * Math.pow(cl(u), 0.84)), 1.32),
    };
  };
  const veins = (i, p, l) => {
    const f = F[i],
      g = f.g,
      q = Math.min(devicePixelRatio || 1, 1.5);
    if (f.w !== W || f.h !== vh) {
      f.w = W;
      f.h = vh;
      f.c.width = W * q;
      f.c.height = vh * q;
      f.c.style.width = W + 'px';
      f.c.style.height = vh + 'px';
    }
    f.c.style.display = 'block';
    g.setTransform(q, 0, 0, q, 0, 0);
    g.clearRect(0, 0, W, vh);
    const a = 1 - sm((p - 0.62) / 0.33);
    g.globalAlpha = a;
    g.fillStyle = S[i].dataset.bg;
    g.fillRect(0, 0, W, vh);
    g.fillStyle = 'rgba(3,16,10,0.09)';
    g.beginPath();
    for (let k = 0; k <= 60; k++) g.lineTo(l.mid(k / 60), l.y(k / 60));
    g.lineTo(W * 3, l.y(1));
    g.lineTo(W * 3, l.y(0));
    g.fill();
    g.strokeStyle = S[i].dataset.vein;
    g.lineCap = 'round';
    g.lineWidth = 3;
    g.beginPath();
    for (let k = 0; k <= 60; k++) g.lineTo(l.mid(k / 60), l.y(k / 60));
    g.stroke();
    g.lineWidth = 1.5;
    for (let k = 1; k < 34; k++)
      for (const sd of [-1, 1]) {
        const u = k / 34,
          e = Math.max(u * 0.45, u - 0.13),
          x0 = l.mid(u),
          y0 = l.y(u),
          x1 = l.mid(e) + sd * l.half(e),
          y1 = l.y(e);
        if (y1 > vh || y0 < -vh) continue;
        g.beginPath();
        g.moveTo(x0, y0);
        g.quadraticCurveTo(x0 + (x1 - x0) * 0.6, y0 - (y0 - y1) * 0.2, x1, y1);
        g.stroke();
      }
    g.lineWidth = 5;
    for (const sd of [-1, 1]) {
      g.beginPath();
      for (let k = 0; k <= 70; k++) {
        const u = k / 70;
        g.lineTo(l.mid(u) + sd * l.half(u), l.y(u));
      }
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  const frame = () => {
    raf = 0;
    if (!live) return;
    const now = performance.now(),
      dt = Math.min(0.05, now - lt > 200 ? 0.0167 : (now - lt) / 1000);
    lt = now;
    const y = pos(),
      moved = Math.abs(y - last) > 0.5;
    if (moved) dir = y > last ? 1 : -1;
    last = y;
    let cur = 0,
      run = false;
    const G = S.map((el, i) => (i ? cl(((y + vh - tops[i]) / vh - 0.05) / 0.93) : 1));
    G.forEach((goal, i) => {
      if (snap) {
        E[i] = goal;
        V[i] = 0;
        return;
      }
      const n = 4,
        d = dt / n,
        w = 7.5;
      for (let k = 0; k < n; k++) {
        V[i] += (w * w * (goal - E[i]) - 2 * w * V[i]) * d;
        E[i] += V[i] * d;
      }
      if (Math.abs(goal - E[i]) < 0.0006 && Math.abs(V[i]) < 0.01) {
        E[i] = goal;
        V[i] = 0;
      } else run = true;
    });
    snap = false;
    const P = E.map(cl);
    P.push(0);
    S.forEach((el, i) => {
      const f = F[i],
        p = P[i];
      if (p > 0.55) cur = i;
      if (i && (p !== f.p || (p > 0 && p < 1))) {
        if (p >= 1 || p <= 0) {
          el.style.clipPath = p >= 1 ? 'none' : 'inset(0 0 100% 0)';
          f.c.style.display = 'none';
        } else {
          const l = leafAt(p, i % 2 ? 1 : -1, V[i]),
            a = [],
            b = [],
            down = Math.max(0, Math.min(hs[i] - vh, y - tops[i]));
          f.c.style.transform = down ? 'translateY(' + down + 'px)' : '';
          for (let j = 0; j <= 64; j++) {
            const u = j / 64,
              yy = (l.y(u) + down).toFixed(1) + 'px';
            a.push((l.mid(u) - l.half(u)).toFixed(1) + 'px ' + yy);
            b.push((l.mid(u) + l.half(u)).toFixed(1) + 'px ' + yy);
          }
          el.style.clipPath = 'polygon(' + b.concat(a.reverse()).join(',') + ')';
          veins(i, p, l);
        }
        if (p > 0.6) {
          if (el.dataset.wait) delete el.dataset.wait;
        } else if (p <= 0.4) el.dataset.wait = '1';
        const b = F[i - 1];
        b.d.style.opacity = p * 0.5;
        if (b.in) b.in.style.transform = p > 0 && p < 1 ? 'translateY(' + (-p * vh * 0.07).toFixed(1) + 'px)' : '';
      }
      const off = p <= 0 || P[i + 1] >= 1;
      if (off) el.dataset.off = '1';
      else if (el.dataset.off) {
        delete el.dataset.off;
        el.dispatchEvent(new CustomEvent('uncover', { detail: P[i + 1] <= 0 }));
      }
      f.p = p;
    });
    if (nav) {
      nav.style.color = S[cur].dataset.fg;
      nav.querySelectorAll('button').forEach((b) => {
        if (b.dataset.go === S[cur].dataset.page) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    }
    if (run) ask();
    if (moved || !idle) {
      clearTimeout(idle);
      idle = 0;
      const half = G.findIndex((p, i) => i && p > 0 && p < 1);
      if (half > 0 && !busy && !gliding)
        idle = setTimeout(() => {
          idle = 0;
          settle(half, G[half]);
        }, 170);
    }
  };
  const settle = (i, p) => {
    if (touching) {
      idle = setTimeout(() => settle(i, p), 260);
      return;
    }
    const sc = scroller(),
      from = pos(),
      to = p > (dir > 0 ? 0.15 : 0.85) ? tops[i] : tops[i] - vh,
      t0 = performance.now(),
      T = 550 + (750 * Math.abs(to - from)) / vh,
      id = ++gid;
    gliding = id;
    const st = (n) => {
      if (gliding !== id) return;
      const k = cl((n - t0) / T);
      sc.scrollTop += from + ((to - from) * (1 - Math.cos(Math.PI * k))) / 2 - pos();
      ask();
      if (k < 1) requestAnimationFrame(st);
      else {
        gliding = 0;
      }
    };
    requestAnimationFrame(st);
  };
  const stop = (e) => {
    if (e.type === 'touchstart') touching = true;
    if (e.type === 'touchend' || e.type === 'touchcancel') touching = false;
    else gliding = 0;
    clearTimeout(idle);
    idle = 0;
    if (live) ask();
  };
  const EV = ['wheel', 'touchstart', 'touchend', 'touchcancel', 'keydown', 'pointerdown'];
  const focus = (e) => {
    if (!live || busy) return;
    const i = S.findIndex((x) => x.contains(e.target));
    if (i >= 0 && (S[i].dataset.off || F[i].p < 1)) {
      const k = e.target;
      jump(i, true);
      k.focus({ preventScroll: true });
    }
  };
  const ask = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const jump = (i, quiet) => {
    gliding = 0;
    const sc = scroller(),
      t = live ? tops[i] : S[i].getBoundingClientRect().top - root.getBoundingClientRect().top;
    sc.scrollTop += t - pos();
    last = pos();
    snap = true;
    if (live) frame();
    if (quiet) return;
    S[i].setAttribute('tabindex', '-1');
    S[i].style.outline = 'none';
    S[i].focus({ preventScroll: true });
  };
  // Клик в меню: лист закрывает экран, под ним прыгаем на нужную страницу
  const travel = (i, ox, oy) => {
    if (mq.matches || !wipe) return jump(i);
    if (busy) return;
    busy = true;
    playWipe(wipe, ox, oy, {
      dark: S[i].dataset.page === 'services' || S[i].dataset.page === 'faq',
      onCovered: () => jump(i),
      onEnd: () => (busy = false),
    });
  };
  const click = (e) => {
    const b = e.target.closest && e.target.closest('[data-go]');
    if (!b || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const r = b.getBoundingClientRect(),
      i = S.findIndex((x) => x.dataset.page === b.dataset.go);
    if (i >= 0) travel(i, r.left + r.width / 2, r.top + r.height / 2);
  };
  const rs = () => {
    if (innerWidth !== lastW || Math.abs(innerHeight - vh) > 120) measure();
  };
  const ro = new ResizeObserver(() => {
    if (S.some((el, i) => Math.abs(el.offsetHeight - hs[i]) > 1)) measure();
  });
  S.forEach((el) => ro.observe(el));
  root.addEventListener('click', click);
  document.addEventListener('scroll', ask, { passive: true, capture: true });
  addEventListener('resize', rs);
  mq.addEventListener('change', measure);
  root.addEventListener('focusin', focus);
  EV.forEach((n) => addEventListener(n, stop, { passive: true }));
  measure();
  // Адрес с якорем (например /sk/#pricing): сразу открываем нужную страницу
  const start = S.findIndex((x) => x.id && '#' + x.id === location.hash);
  if (start > 0) jump(start, true);
}
