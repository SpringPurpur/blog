// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE are set by the GitHub Pages workflow (.github/workflows/deploy.yml).
// Locally they are unset, so the dev server serves from "/".
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE || '/',
});
