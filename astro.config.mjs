// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mrsoto.vercel.app', // activa canonical y hreflang absolutos
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false }, // español en /, inglés en /en/
  },
  vite: { plugins: [tailwindcss()] },
});
