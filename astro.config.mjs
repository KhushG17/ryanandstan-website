import { defineConfig } from 'astro/config';

// https://astro.build
// BASE_PATH is only set for the GitHub Pages preview (served from /ryanandstan-website/).
// The Hostinger build leaves it unset, so the live site is served from the root as normal.
export default defineConfig({
  site: 'https://ryanandstan.com',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
