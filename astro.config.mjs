// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Адрес сайта (нужен для SEO и hreflang-ссылок). Купишь домен — поменяй здесь.
  site: 'https://yevhenii-mazurenko.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'sk', 'uk', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
