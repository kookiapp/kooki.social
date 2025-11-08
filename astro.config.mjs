// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kooki.social',
  integrations: [
    alpinejs(),
    sitemap()
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  // Disable dev toolbar when running tests
  devToolbar: {
    enabled: process.env.CI ? false : true
  }
});