// @ts-check
import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
  // Live domain (no www). Must match SITE_URL in src/data/contact.ts
  site: 'https://naccountstax.in',

  integrations: [
    tailwind(),
    sitemap()
  ],

  output: 'static',
})