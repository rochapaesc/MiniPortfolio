// Metadados globais do site, usados no <head>. Textos traduzíveis ficam em src/i18n/ui.ts.
export const SITE = {
  title: 'Gabriel Rocha',
  // Cor da barra do navegador no celular, uma para cada tema (iguais a --color-bg)
  themeColor: { light: '#f7f8f6', dark: '#0c0e0b' },
  // Imagem exibida quando o link é compartilhado (WhatsApp, LinkedIn...), em public/, 1200x630
  socialImage: { path: '/og-image.png', width: 1200, height: 630 },
  sourceUrl: 'https://github.com/rochapaesc/MiniPortfolio',
} as const;
