import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://trac.econecta.com.ar', // URL de producción de TRAC
  integrations: [sitemap()],
});
