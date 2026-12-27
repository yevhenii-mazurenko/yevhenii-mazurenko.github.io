// Большой светящийся лист на canvas (первый экран и контакты).
// o — положение листа: b — низ стебля, c — изгиб, t — кончик, w — ширина, px — то же для телефона.
export function leaf(cv, o) {
  if (!cv) return null;
  const g = cv.getContext('2d'),
    mq = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0,
    seen = true,
    t0 = performance.now(),
    lx = 0.7,
    ly = 0.35,
    tx = lx,
    ty = ly,
    touched = 0,
    W = 0,
    H = 0,
    hit = null;
  const sec = cv.closest('[data-page]'),
    spores = Array.from({ length: 16 }, (_, i) => [(i * 0.618) % 1, (i * 0.377) % 1, 0.6 + (i % 5) * 0.35]);
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 1.5);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (now) => {
    const still = mq.matches,
      s = still ? 9 : (now - t0) / 1000;
    const grow = still ? 1 : 1 - Math.pow(1 - Math.min(1, 0.25 + s / 2.6), 4);
    if (!still && now - touched > 2500) {
      tx = 0.68 + Math.sin(s * 0.45) * 0.24;
      ty = 0.45 + Math.cos(s * 0.6) * 0.32;
    }
    lx += (tx - lx) * 0.05;
    ly += (ty - ly) * 0.05;
    g.clearRect(0, 0, W, H);
    const m = W < 800,
      q = o.px,
      B = m ? [q[0], q[1]] : o.b,
      C = m ? [q[2], q[3]] : o.c,
      T = m ? [q[4] + 0.1, q[5]] : o.t;
    const sw = Math.sin(s * 0.7) * 0.012,
      R = Math.min(W, H * 1.25);
    const P = (u) => {
      const v = 1 - u;
      return [
        (v * v * B[0] + 2 * v * u * (C[0] + sw) + u * u * (T[0] + sw * 3)) * W,
        (v * v * B[1] + 2 * v * u * C[1] + u * u * (T[1] + sw)) * H,
      ];
    };
    const N = 40,
      S = [[], []];
    for (let i = 0; i <= N; i++) {
      const u = 0.05 + 0.95 * (i / N),
        p = P(u),
        a = P(Math.max(0, u - 0.01)),
        b = P(Math.min(1, u + 0.01));
      let dx = b[0] - a[0],
        dy = b[1] - a[1];
      const l = Math.hypot(dx, dy) || 1;
      dx /= l;
      dy /= l;
      const open = Math.max(0, Math.min(1, grow * 1.7 - u * 0.7)),
        L = R * o.w * (m ? 0.95 : 1) * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.62) * 0.985 + 0.02), 0.8) * open;
      for (let k = 0; k < 2; k++) {
        const sd = k ? 1 : -1,
          an = (1.42 - u * 0.95) * (0.35 + 0.65 * open) + Math.sin(s * 0.9 + i * 0.22 + k) * 0.022;
        const ca = Math.cos(an),
          sa = Math.sin(an) * sd,
          ex = dx * ca - dy * sa,
          ey = dy * ca + dx * sa;
        const a2 = an + 0.5,
          cb = Math.cos(a2),
          sb = Math.sin(a2) * sd;
        S[k].push([
          p[0],
          p[1],
          p[0] + (dx * cb - dy * sb) * L * 0.5,
          p[1] + (dy * cb + dx * sb) * L * 0.5,
          p[0] + ex * L,
          p[1] + ey * L + L * 0.1,
        ]);
      }
    }
    g.lineCap = 'round';
    for (let i = 0; i < N; i++)
      for (let k = 0; k < 2; k++) {
        const a = S[k][i],
          b = S[k][i + 1],
          mx = (a[2] + a[4]) / 2,
          my = (a[3] + a[5]) / 2,
          nx = (b[2] + b[4]) / 2,
          ny = (b[3] + b[5]) / 2;
        const dd = Math.hypot(mx / W - lx, ((my / H - ly) * H) / W),
          e = Math.exp(-dd * dd * (m ? 4 : 14));
        const wave = still ? 0 : Math.pow(Math.max(0, Math.sin(i * 0.13 - s * 0.9 + k * 0.5)), 8) * 0.35,
          ring = hit
            ? Math.exp(-Math.pow(Math.hypot(mx - hit[0], my - hit[1]) / W - (now - hit[2]) / 1100, 2) * 260) *
              Math.max(0, 1 - (now - hit[2]) / 1300)
            : 0,
          br = Math.min(1, 0.16 + e * 0.8 + wave + ring);
        const gr = g.createLinearGradient(mx, my, nx + (nx - mx) * 0.4, ny + (ny - my) * 0.4);
        gr.addColorStop(
          0,
          'rgb(' +
            Math.round(6 + 60 * br * br) +
            ',' +
            Math.round(34 + 190 * br) +
            ',' +
            Math.round(26 + 88 * br) +
            ')',
        );
        gr.addColorStop(0.55, 'rgb(3,' + Math.round(22 + 78 * br) + ',' + Math.round(17 + 48 * br) + ')');
        gr.addColorStop(1, 'rgb(2,13,9)');
        g.beginPath();
        g.moveTo(a[0], a[1]);
        g.quadraticCurveTo(a[2], a[3], a[4], a[5]);
        g.lineTo(b[4], b[5]);
        g.quadraticCurveTo(b[2], b[3], b[0], b[1]);
        g.closePath();
        g.fillStyle = gr;
        g.fill();
        g.beginPath();
        g.moveTo(a[0], a[1]);
        g.quadraticCurveTo(a[2], a[3], a[4], a[5]);
        g.lineWidth = 0.8 + br * 1.1;
        g.strokeStyle =
          'rgba(' +
          Math.round(70 + 120 * br) +
          ',255,' +
          Math.round(140 + 40 * br) +
          ',' +
          (0.12 + br * 0.8).toFixed(3) +
          ')';
        g.stroke();
      }
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = P((i / 40) * Math.min(1, grow * 1.05));
      i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]);
    }
    g.strokeStyle = '#B9FFD0';
    g.lineWidth = 2.4;
    g.stroke();
    if (!still)
      for (const q2 of spores) {
        const y = (q2[1] - s * 0.012 * q2[2] + 40) % 1,
          x = q2[0] * 0.62 + 0.36 + Math.sin(s * 0.3 * q2[2] + q2[0] * 9) * 0.03;
        g.globalAlpha = Math.sin(Math.PI * y) * 0.7 * grow;
        g.fillStyle = '#8CFFB4';
        g.beginPath();
        g.arc(x * W, y * H, q2[2] * 1.3, 0, 7);
        g.fill();
      }
    g.globalAlpha = 1;
  };
  const loop = (n) => {
    draw(n);
    raf = seen && !mq.matches && !sec.dataset.off ? requestAnimationFrame(loop) : 0;
  };
  const down = (e) => {
    const r = cv.getBoundingClientRect();
    hit = [e.clientX - r.left, e.clientY - r.top, performance.now()];
  };
  sec.addEventListener('pointerdown', down);
  sec.addEventListener('uncover', (e) => {
    if (e.detail) t0 = performance.now();
    kick();
  });
  const kick = () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  };
  const move = (e) => {
    const r = cv.getBoundingClientRect();
    if (e.clientY < r.top || e.clientY > r.bottom) return;
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
    touched = performance.now();
  };
  const ro = new ResizeObserver(() => {
    size();
    draw(performance.now());
  });
  ro.observe(cv);
  const io = new IntersectionObserver((x) => {
    const v = x[0].isIntersecting;
    if (v && !seen) t0 = Math.max(t0, performance.now() - 9000);
    seen = v;
    if (v) kick();
  });
  io.observe(cv);
  size();
  kick();
  addEventListener('pointermove', move, { passive: true });
  mq.addEventListener('change', kick);
  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener('pointermove', move);
    mq.removeEventListener('change', kick);
  };
}
