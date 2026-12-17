import { defineConfig } from 'astro/config';

// https://astro.build
// BASE_PATH is only set for the GitHub Pages preview (served from /ryanandstan-website/).
// The Hostinger build leaves it unset, so the live site is served from the root as normal.
export default defineConfig({
  site: 'https://ryanandstan.com',
  base: process.env.BASE_PATH || '/',
  // old URLs from before the client review of 17 Dec 2026
  redirects: {
    '/strategic-hiring': '/strategic-resourcing/',
    '/insights': '/research/',
  },
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
