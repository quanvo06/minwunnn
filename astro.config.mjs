import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://minwunnn.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
