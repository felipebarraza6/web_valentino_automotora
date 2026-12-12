// @ts-check
import { defineConfig } from 'astro/config';

// Project Pages: https://felipebarraza6.github.io/web_valentino_automotora/
// Cloudflare (raíz del dominio): BASE_PATH=/ npm run build
// Workers Builds define WORKERS_CI=1, así que ahí se publica en la raíz sin cambiar el comando.
const onCloudflareWorkers = Boolean(process.env.WORKERS_CI);
export default defineConfig({
  site: 'https://felipebarraza6.github.io',
  base: process.env.BASE_PATH ?? (onCloudflareWorkers ? '/' : '/web_valentino_automotora/'),
  compressHTML: true,
});
