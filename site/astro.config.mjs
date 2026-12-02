// @ts-check
import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

// Keystatic editor (/keystatic) is added only for the dev server.
// Production build stays fully static with no editor.
/** @type {import('astro').AstroIntegration} */
const editorInDev = {
  name: 'editor-in-dev',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      if (command === 'dev') updateConfig({ integrations: [react(), keystatic()] });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://jovke01.github.io',
  base: '/dane-website',
  integrations: [markdoc(), editorInDev],
  vite: {
    plugins: [tailwindcss()]
  }
});
