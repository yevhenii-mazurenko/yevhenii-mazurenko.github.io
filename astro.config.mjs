// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Поменяй на свой домен, когда он будет (нужно для SEO и hreflang-ссылок).
  site: 'https://example.com',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'sk', 'uk', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
