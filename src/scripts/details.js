// Мелочи: время в Братиславе, кнопка тянется за курсором, кружок на скриншотах, копирование почты.
export function details(root) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const time = root.querySelector('[data-time]');
  const tick = () => {
    const now = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Bratislava' });
    time.textContent = `${time.dataset.time}, ${now.format(new Date())}`;
  };
  if (time) {
    tick();
    setInterval(tick, 10000);
  }

  root.addEventListener(
    'pointermove',
    (e) => {
      const el = e.pointerType !== 'touch' && e.target.closest('.shot, .btn');
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (el.classList.contains('shot')) {
        el.style.setProperty('--x', `${x}px`);
        el.style.setProperty('--y', `${y}px`);
      } else if (!still.matches) {
        el.style.translate = `${(x - r.width / 2) * 0.12}px ${(y - r.height / 2) * 0.22}px`;
      }
    },
    { passive: true }
  );
  root.addEventListener('pointerout', (e) => {
    const btn = e.target.closest('.btn');
    if (btn && !btn.contains(e.relatedTarget)) btn.style.translate = '';
  });

  const copy = root.querySelector('[data-copy]');
  copy?.addEventListener('click', async () => {
    const label = copy.querySelector('span');
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      label.textContent = copy.dataset.copied;
    } catch {
      label.textContent = copy.dataset.hold;
    }
    setTimeout(() => (label.textContent = copy.dataset.label), 1800);
  });
}
