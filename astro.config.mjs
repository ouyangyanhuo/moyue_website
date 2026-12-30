import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://moyue.pages.dev',
  i18n: {
    defaultLocale: 'zh-cn',
    locales: ['zh-cn', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  build: {
    assets: '_astro',
  },
});
