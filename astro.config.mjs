// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import { externalLinks } from './src/lib/markdown/external-links';

// https://astro.build/config
export default defineConfig({
  // Publicado no GitHub Pages como página de projeto: https://rochapaesc.github.io/MiniPortfolio/
  site: 'https://rochapaesc.github.io',
  base: '/MiniPortfolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    // Permite que o Astro baixe e otimize o avatar do GitHub durante o build
    domains: ['avatars.githubusercontent.com'],
  },
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});
