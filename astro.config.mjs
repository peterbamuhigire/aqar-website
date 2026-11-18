// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://aqarproperty.co.uk',
  trailingSlash: 'always',
  integrations: [sitemap({
    // The root URL is a noindex language redirect; list only the canonical /en/ and /fr/ pages.
    filter: (page) => page !== 'https://aqarproperty.co.uk/',
    i18n: {
      defaultLocale: 'en',
      locales: {
        en: 'en-GB',
        fr: 'fr-FR',
      },
    },
  })],
  vite: {
    plugins: [tailwindcss()]
  }
});
