// Metadados globais do site, usados no <head>. Textos traduzíveis ficam em src/i18n/ui.ts.
export const SITE = {
  title: 'Gabriel Rocha',
  // Cor da barra do navegador no celular, uma para cada tema (iguais a --color-bg)
  themeColor: { light: '#fafafa', dark: '#0a0a0b' },
  // Imagem exibida quando o link é compartilhado (WhatsApp, LinkedIn, Discord...)
  socialImage: 'https://avatars.githubusercontent.com/u/53454609?v=4',
  sourceUrl: 'https://github.com/rochapaesc/MiniPortfolio',
} as const;
