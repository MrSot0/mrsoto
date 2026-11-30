// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // site: 'https://tu-dominio.com', // ← ponlo al publicar: activa las URLs absolutas de hreflang
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }, // español en /, inglés en /en/
  },
  vite: { plugins: [tailwindcss()] },
});
