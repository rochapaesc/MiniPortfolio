import type { Locale } from '@/i18n/config';

// Textos da interface. O português é a referência: todo idioma precisa ter as mesmas chaves.
const ptBr = {
  'site.description':
    'Mini portfólio de Gabriel Rocha, engenheiro de software com foco em back-end e mobile.',
  'profile.avatarAlt': 'Foto de perfil de Gabriel Rocha',
  'profile.bannerAlt': 'Animação de uma cobrinha percorrendo o gráfico de contribuições do GitHub',
  'tabs.label': 'Seções do perfil',
  'tabs.profile': 'Perfil',
  'tabs.projects': 'Projetos',
  'links.opensInNewTab': '(abre em nova aba)',
  'repos.empty': 'Nenhum projeto para mostrar no momento.',
  'repos.viewAll': 'Ver todos os repositórios no GitHub',
  'repos.homepage': 'Site',
  'repos.homepageOf': 'de {name}',
  'repos.star.one': 'estrela',
  'repos.star.other': 'estrelas',
  'repos.fork.one': 'fork',
  'repos.fork.other': 'forks',
  'language.label': 'Idioma',
} as const;

export type UiKey = keyof typeof ptBr;

export const ui: Record<Locale, Record<UiKey, string>> = {
  'pt-br': ptBr,
  en: {
    'site.description':
      'Mini portfolio of Gabriel Rocha, a software engineer focused on back-end and mobile.',
    'profile.avatarAlt': 'Profile picture of Gabriel Rocha',
    'profile.bannerAlt': 'Animation of a snake eating through the GitHub contribution graph',
    'tabs.label': 'Profile sections',
    'tabs.profile': 'Profile',
    'tabs.projects': 'Projects',
    'links.opensInNewTab': '(opens in a new tab)',
    'repos.empty': 'No projects to show right now.',
    'repos.viewAll': 'See all repositories on GitHub',
    'repos.homepage': 'Website',
    'repos.homepageOf': 'for {name}',
    'repos.star.one': 'star',
    'repos.star.other': 'stars',
    'repos.fork.one': 'fork',
    'repos.fork.other': 'forks',
    'language.label': 'Language',
  },
};
