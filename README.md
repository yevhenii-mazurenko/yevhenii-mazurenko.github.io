# Сайт-портфолио

Одностраничный сайт-визитка: услуги, работы, цены, вопросы, контакты. Страницы перелистываются листом. Четыре языка: EN (главная `/`), SK (`/sk/`), UA (`/uk/`), RU (`/ru/`).

Живая версия: https://yevhenii-mazurenko.github.io

Каждый `git push` в `main` сам пересобирает и выкладывает сайт (`.github/workflows/deploy.yml`).

## Стек
- [Astro](https://astro.build): собирает статический HTML. Без JavaScript сайт тоже полностью читается.
- Обычный CSS и обычный JS (canvas, clip-path), без фреймворков и библиотек.
- Хостинг: GitHub Pages.
- Шрифт Wix Madefor Display (с кириллицей) лежит локально через Fontsource, без запросов к Google.

## Где что лежит
| Файл | Что там |
|---|---|
| `src/data/site.ts` | имя, контакты, ссылки |
| `src/i18n/ui.ts` | все тексты на 4 языках: услуги, цены, вопросы, сообщения для WhatsApp |
| `src/components/Home.astro` | вёрстка главной |
| `src/styles/home.css` | стили главной |
| `src/scripts/pages.js` | перелистывание страниц листом при прокрутке |
| `src/scripts/wipe.js` | лист во весь экран: клик в меню и смена языка |
| `src/scripts/leaf.js` | большой лист на первом экране и в контактах |
| `src/scripts/details.js` | мелочи: время, кнопка за курсором, копирование почты |
| `src/layouts/Layout.astro` | `<head>`, SEO-теги, цвета и шрифты |
| `src/pages/` | по файлу на язык, каждый просто вызывает `Home` |

## Команды
```
npm install      # один раз, ставит зависимости
npm run dev      # локальный сервер: http://localhost:4321
npm run build    # готовый сайт в папке dist/
```

## Перед публикацией
1. Проверить цены в `src/i18n/ui.ts`. Они повторяются в статье `src/pages/sk/blog/` и в `priceRange` в `Home.astro`.
2. Когда будет свой домен, поменять `site` в `astro.config.mjs`.
