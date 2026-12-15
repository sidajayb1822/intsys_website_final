import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.intsystechnologies.com',
  integrations: [sitemap()],
  // Addresses used by the previous website, so old links and search results keep working.
  redirects: {
    '/surveillancesolutions': '/solutions/security/',
    '/weighingsolutions': '/solutions/weighing/',
    '/case-studies-1': '/case-studies/',
  },
});
