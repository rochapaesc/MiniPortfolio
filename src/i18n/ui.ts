import type { Locale } from '@/i18n/config';

// Textos da interface. O português é a referência: todo idioma precisa ter as mesmas chaves.
const ptBr = {
  'site.description':
    'Gabriel Rocha, engenheiro de software. Sistemas que já coloquei no ar, código aberto e contato.',
  'profile.avatarAlt': 'Foto de perfil de Gabriel Rocha',
  'profile.bio':
    'Desenvolvo software há mais de 2 anos, com foco em back-end (Python/Django) e aplicativos mobile (Flutter). Aqui estão os sistemas que já coloquei no ar e como falar comigo.',
  'actions.contact': 'Fale comigo',
  'actions.resume': 'Currículo',
  'socials.label': 'Redes sociais',
  'works.title': 'Trabalhos',
  'works.status.live': 'Em produção',
  'works.status.development': 'Em desenvolvimento',
  'works.status.archived': 'Encerrado',
  'works.private': 'Privado',
  'works.screenshotAlt': 'Tela inicial do {name}',
  'works.link.website': 'Acessar',
  'works.link.repository': 'Repositório',
  'works.link.google-play': 'Google Play',
  'works.link.app-store': 'App Store',
  'openSource.title': 'Código aberto',
  'openSource.subtitle': 'no GitHub',
  'openSource.snakeAlt':
    'Animação de uma cobrinha percorrendo o gráfico de contribuições do GitHub',
  'repos.empty': 'Nenhum repositório para mostrar no momento.',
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
      'Gabriel Rocha, software engineer. Systems I have shipped, open source work and contact.',
    'profile.avatarAlt': 'Profile picture of Gabriel Rocha',
    'profile.bio':
      "I've been building software for over 2 years, focused on back-end (Python/Django) and mobile apps (Flutter). Here are the systems I've shipped and how to reach me.",
    'actions.contact': 'Get in touch',
    'actions.resume': 'Résumé',
    'socials.label': 'Social profiles',
    'works.title': 'Work',
    'works.status.live': 'Live',
    'works.status.development': 'In development',
    'works.status.archived': 'Archived',
    'works.private': 'Private',
    'works.screenshotAlt': '{name} home screen',
    'works.link.website': 'Visit',
    'works.link.repository': 'Repository',
    'works.link.google-play': 'Google Play',
    'works.link.app-store': 'App Store',
    'openSource.title': 'Open source',
    'openSource.subtitle': 'on GitHub',
    'openSource.snakeAlt': 'Animation of a snake eating through the GitHub contribution graph',
    'repos.empty': 'No repositories to show right now.',
    'repos.viewAll': 'See all on GitHub',
    'repos.star.one': 'star',
    'repos.star.other': 'stars',
    'footer.builtWith': 'Built with Astro',
    'footer.source': 'Source code',
    'links.opensInNewTab': '(opens in a new tab)',
    'language.label': 'Language',
  },
};
