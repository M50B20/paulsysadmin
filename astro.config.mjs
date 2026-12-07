import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://paulsysadmin.fr',
  trailingSlash: 'ignore',
  build: { assets: 'assets', inlineStylesheets: 'always' },
  compressHTML: true,
  // Anciennes pages de la v1 : redirigées vers la section correspondante
  // pour ne pas laisser de 404 dans Google Search Console.
  redirects: {
    '/contact': '/#contact',
    '/projets': '/#projects',
    '/projet_iot_siteweb': '/#projects',
    '/projet_lab_vm': '/#projects',
    '/competences': '/#skills',
    '/parcours': '/#path',
    '/ressources': '/',
  },
});
