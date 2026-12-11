import type { Locale } from '@/i18n/config';

// Textos da interface. O português é a referência: todo idioma precisa ter as mesmas chaves.
const ptBr = {
  'site.description':
    'Gabriel Rocha, desenvolvedor full-stack. Sistemas que coloquei no ar, código aberto e contato.',
  'profile.avatarAlt': 'Foto de perfil de Gabriel Rocha',
  'profile.bio':
    'Desenvolvo sistemas web e mobile há mais de 2 anos, do banco de dados à interface, com Python/Django, PostgreSQL, React e Flutter.',
  'actions.contact': 'Enviar e-mail',
  'actions.resume': 'Currículo Lattes',
  'socials.label': 'Redes sociais',
  'works.title': 'Trabalhos',
  'works.status.live': 'Em produção',
  'works.status.development': 'Em desenvolvimento',
  'works.status.archived': 'Encerrado',
  'works.private': 'Privado',
  'works.screenshotAlt': 'Tela inicial do {name}',
  'works.link.website': 'Ver site',
  'works.link.repository': 'Repositório',
  'works.link.google-play': 'Google Play',
  'works.link.app-store': 'App Store',
  'openSource.title': 'Código aberto',
  'openSource.subtitle': 'no GitHub',
  'openSource.snakeAlt':
    'Animação de uma cobrinha percorrendo o gráfico de contribuições do GitHub',
  'repos.empty': 'Os repositórios não carregaram desta vez. A lista completa está no GitHub.',
  'repos.viewAll': 'Ver todos no GitHub',
  'repos.star.one': 'estrela',
  'repos.star.other': 'estrelas',
  'footer.builtWith': 'Feito com Astro',
  'footer.source': 'Código-fonte',
  'links.opensInNewTab': '(abre em nova aba)',
  'language.label': 'Idioma',
} as const;

export type UiKey = keyof typeof ptBr;

export const ui: Record<Locale, Record<UiKey, string>> = {
  'pt-br': ptBr,
  en: {
    'site.description':
      'Gabriel Rocha, full-stack developer. Systems I have shipped, open source work and contact.',
    'profile.avatarAlt': 'Profile picture of Gabriel Rocha',
    'profile.bio':
      "I've been building web and mobile systems for over 2 years, from the database to the interface, with Python/Django, PostgreSQL, React and Flutter.",
    'actions.contact': 'Send an email',
    'actions.resume': 'Lattes CV',
    'socials.label': 'Social profiles',
    'works.title': 'Work',
    'works.status.live': 'Live',
    'works.status.development': 'In development',
    'works.status.archived': 'Archived',
    'works.private': 'Private',
    'works.screenshotAlt': '{name} home screen',
    'works.link.website': 'Visit site',
    'works.link.repository': 'Repository',
    'works.link.google-play': 'Google Play',
    'works.link.app-store': 'App Store',
    'openSource.title': 'Open source',
    'openSource.subtitle': 'on GitHub',
    'openSource.snakeAlt': 'Animation of a snake eating through the GitHub contribution graph',
    'repos.empty': "The repositories didn't load this time. The full list is on GitHub.",
    'repos.viewAll': 'See all on GitHub',
    'repos.star.one': 'star',
    'repos.star.other': 'stars',
    'footer.builtWith': 'Built with Astro',
    'footer.source': 'Source code',
    'links.opensInNewTab': '(opens in a new tab)',
    'language.label': 'Language',
  },
};
