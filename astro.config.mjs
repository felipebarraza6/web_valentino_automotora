// @ts-check
import { defineConfig } from 'astro/config';

// Project Pages: https://felipebarraza6.github.io/web_valentino_automotora/
// Cloudflare (raíz del dominio): BASE_PATH=/ npm run build
export default defineConfig({
  site: 'https://felipebarraza6.github.io',
  base: process.env.BASE_PATH ?? '/web_valentino_automotora/',
  compressHTML: true,
});
