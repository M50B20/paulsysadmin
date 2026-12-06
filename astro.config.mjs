import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://paulsysadmin.fr',
  trailingSlash: 'ignore',
  build: { assets: 'assets', inlineStylesheets: 'always' },
  compressHTML: true,
});
