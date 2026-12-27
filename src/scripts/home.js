// Точка входа: запускает всё, что движется на главной.
import { leaf } from './leaf.js';
import { pages } from './pages.js';
import { details } from './details.js';
import { playWipe } from './wipe.js';

const root = document.querySelector('[data-root]');
const wipe = document.querySelector('[data-wipe]');
const still = matchMedia('(prefers-reduced-motion: reduce)');

pages(root, wipe, document.querySelector('.stemnav'));
details(root);
leaf(document.querySelector('[data-leaf="hero"]'), {
  b: [0.84, 1.14], c: [0.6, 0.66], t: [0.89, 0.13], w: 0.4, px: [0.62, 1.1, 0.3, 0.9, 0.68, 0.56],
});
leaf(document.querySelector('[data-leaf="contact"]'), {
  b: [1.06, 0.98], c: [0.74, 0.88], t: [0.5, 0.12], w: 0.42, px: [1.1, 1.0, 0.7, 0.94, 0.3, 0.56],
});

// Смена языка — это переход на другой адрес (/sk/, /uk/...), так каждый язык видит Google.
// Лист закрывает экран здесь, а расходится уже на новой странице.
root.querySelectorAll('.lng').forEach((a) =>
  a.addEventListener('click', (e) => {
    if (a.hasAttribute('aria-current')) return e.preventDefault();
    if (still.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const r = a.getBoundingClientRect();
    playWipe(wipe, r.left + r.width / 2, r.top + r.height / 2, {
      stay: true,
      onCovered: () => {
        try {
          sessionStorage.setItem('leaf', '1');
        } catch {}
        location.href = a.href;
      },
    });
  })
);

const html = document.documentElement;
if (html.classList.contains('arrive')) {
  playWipe(wipe, innerWidth / 2, innerHeight / 2, { covered: true });
  html.classList.remove('arrive');
}
// Кнопка «Назад» в браузере возвращает страницу с закрытым экраном: убираем лист
addEventListener('pageshow', (e) => {
  if (e.persisted) wipe.style.display = 'none';
});
