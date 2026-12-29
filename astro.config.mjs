// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Адрес сайта (нужен для SEO и hreflang-ссылок). Купишь домен — поменяй здесь.
  site: 'https://yevhenii-mazurenko.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'sk', 'uk', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
  // Карта сайта для Google: sitemap-index.xml со всеми языковыми версиями
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/courier/'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', sk: 'sk', uk: 'uk', ru: 'ru' },
      },
    }),
  ],
});
