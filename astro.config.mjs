// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com', // We will change this later
  markdown: {
    shikiConfig: {
      theme: 'github-dark', // Beautiful dark theme for code
      wrap: true, // Wraps long lines of code
    },
  },
  vite: {
    plugins: [tailwindcss()]
  }
});