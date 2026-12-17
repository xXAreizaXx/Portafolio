// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages (project site): https://<usuario>.github.io/<repo>/
// Si usas dominio propio, define SITE=https://tudominio.com y BASE=/ en el build.
const site = process.env.SITE ?? 'https://xxareizaxx.github.io';
const base = process.env.BASE ?? '/Portafolio';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-CO', en: 'en-US' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
