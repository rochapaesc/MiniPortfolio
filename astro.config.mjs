// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, envField } from 'astro/config';

import { DEFAULT_LOCALE, LOCALE_KEYS, LOCALES } from './src/i18n/config';
import { externalLinks } from './src/lib/markdown/external-links';

// https://astro.build/config
export default defineConfig({
  // Publicado no GitHub Pages como página de projeto: https://rochapaesc.github.io/MiniPortfolio/
  site: 'https://rochapaesc.github.io',
  base: '/MiniPortfolio',
  trailingSlash: 'always',
  i18n: {
    locales: LOCALE_KEYS,
    defaultLocale: DEFAULT_LOCALE,
    // Português na raiz (/MiniPortfolio/), inglês em /MiniPortfolio/en/
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(
          LOCALE_KEYS.map((locale) => [locale, LOCALES[locale].htmlLang]),
        ),
      },
    }),
  ],
  env: {
    schema: {
      // Opcional: com ele, a aba Projetos mostra os repositórios fixados no perfil do GitHub
      GITHUB_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  image: {
    // Permite que o Astro baixe e otimize o avatar do GitHub durante o build
    domains: ['avatars.githubusercontent.com'],
  },
  markdown: {
    processor: satteri({ hastPlugins: [externalLinks] }),
  },
});
