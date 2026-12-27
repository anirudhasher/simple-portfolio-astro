// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { SITE } from './src/config';

// https://astro.build/config
export default defineConfig({
    site: SITE.website,
    integrations: [mdx(), react(), icon(), sitemap()],
    markdown: {
        shikiConfig: {
            theme: 'plastic',
            wrap: true,
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
});
