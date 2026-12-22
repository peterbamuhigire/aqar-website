// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { getPageKeyFromPath, getLocalizedPath, languages } from './src/utils/i18n';

// https://astro.build/config
export default defineConfig({
  site: 'https://aqarproperty.co.uk',
  trailingSlash: 'always',
  integrations: [sitemap({
    // The root URL is a noindex language redirect; list only the canonical /en/ and /fr/ pages.
    filter: (page) => page !== 'https://aqarproperty.co.uk/',
    // English and French slugs differ, including all three guides.
    serialize(item) {
      const key = getPageKeyFromPath(new URL(item.url).pathname);
      item.links = languages.map(lang => ({
        lang, url: new URL(getLocalizedPath(key, lang), item.url).href
      }));
      return item;
    },
  })],
  vite: {
    plugins: [tailwindcss()]
  }
});
