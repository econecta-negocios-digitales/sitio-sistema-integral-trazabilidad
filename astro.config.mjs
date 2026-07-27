import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://econecta.com.ar', // URL de producción simulada para eConecta
  integrations: [sitemap()],
});
