// Prefixa caminhos de arquivos de public/ com o base do site (ex.: /MiniPortfolio),
// para que funcionem tanto em desenvolvimento quanto no GitHub Pages.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href);
}
