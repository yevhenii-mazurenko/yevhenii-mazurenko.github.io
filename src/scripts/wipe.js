// Лист во весь экран: вырастает из точки клика, закрывает страницу и расходится по центральной жилке.
// onCovered вызывается, когда экран полностью закрыт: в этот момент под листом меняется страница.
// covered: true — начать с уже закрытого экрана (вторая половина, после смены языка).
// stay: true — остаться закрытым (первая половина: дальше браузер откроет другую страницу).

const GROW = 850; // мс, лист растёт
const SPLIT = 1100; // мс, лист расходится

const ease = (t) => (1 - Math.cos(Math.PI * t)) / 2;
const easeOut = (t) => 1 - (1 - t) ** 2;
const clamp = (t) => Math.max(0, Math.min(1, t));

export function playWipe(canvas, x, y, { dark = false, covered = false, stay = false, onCovered, onEnd } = {}) {
  const w = innerWidth;
  const h = innerHeight;
  const ratio = Math.min(devicePixelRatio || 1, 1.5);
  const g = canvas.getContext('2d');
  const D = Math.hypot(w, h);
  const start = performance.now() - (covered ? GROW : 0);
  let done = covered;

  canvas.width = w * ratio;
  canvas.height = h * ratio;
  canvas.style.display = 'block';

  // Одна половина листа: side = -1 или 1
  const half = (side, length, width, offset, turn) => {
    const edge = (s) => side * width * Math.max(0, Math.cos((Math.PI / 2) * s)) ** 0.85;
    g.save();
    g.translate(0, side * offset);
    g.translate(-length, 0);
    g.rotate(side * turn);
    g.translate(length, 0);

    g.beginPath();
    g.moveTo(-length, 0);
    for (let j = 0; j <= 40; j++) g.lineTo((-1 + j / 20) * length, edge(-1 + j / 20));
    g.closePath();
    g.fillStyle = dark ? '#0A3A23' : '#3BE477';
    g.fill();
    if (side > 0) {
      g.fillStyle = 'rgba(3,16,10,0.12)';
      g.fill();
    }

    // боковые жилки
    g.strokeStyle = dark ? 'rgba(130,255,175,0.55)' : 'rgba(3,16,10,0.42)';
    g.lineWidth = 2;
    g.beginPath();
    for (let j = 1; j < 46; j++) {
      const s = -1 + j / 23;
      const e = Math.min(1, s + 0.16);
      g.moveTo(s * length, 0);
      g.quadraticCurveTo((s + 0.03) * length, edge(e) * 0.55, e * length, edge(e));
    }
    g.stroke();

    // центральная жилка
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(-length, 0);
    g.lineTo(length, 0);
    g.stroke();
    g.restore();
  };

  const step = (now) => {
    const a = clamp((now - start) / GROW);
    const b = clamp((now - start - GROW) / SPLIT);
    if (a >= 1 && !done) {
      done = true;
      onCovered?.();
    }
    const m = ease(a);
    const open = stay ? 0 : ease(b);
    const length = D * 1.7 * easeOut(a);
    const width = D * 1.45 * m ** 1.25;

    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    g.clearRect(0, 0, w, h);
    g.translate(x + (w / 2 - x) * m, y + (h / 2 - y) * m);
    g.rotate(-1.05 + 0.25 * m);
    half(-1, length, width, open * D * 0.78, open * 0.12);
    half(1, length, width, open * D * 0.78, open * 0.12);

    if (stay && a >= 1) return;
    if (b < 1) requestAnimationFrame(step);
    else {
      canvas.style.display = 'none';
      onEnd?.();
    }
  };
  if (covered) step(start + GROW);
  else requestAnimationFrame(step);
}
