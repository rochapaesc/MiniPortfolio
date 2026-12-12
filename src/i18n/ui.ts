import type { Locale } from '@/i18n/config';

// Textos da interface. O português é a referência: todo idioma precisa ter as mesmas chaves.
const ptBr = {
  'site.description':
    'Gabriel Rocha, engenheiro de software. Criou o Weducar, o WScan e o Licittudo, sistemas em produção, e publicou pesquisa em machine learning no CLEI 2026.',
  skipLink: 'Pular para os trabalhos',
  'profile.avatarAlt': 'Foto de perfil de Gabriel Rocha',
  'profile.bio':
    'Sou formado em Análise e Desenvolvimento de Sistemas. Programo desde o ensino médio, e há mais de dois anos isso é o meu trabalho. Criei os sistemas desta página e cuido deles de ponta a ponta.',
  'actions.contact': 'Enviar e-mail',
  'actions.linkedin': 'LinkedIn',
  'socials.label': 'Outros perfis',
  'works.title': 'Trabalhos',
  'works.allLive': 'todos em produção',
  'works.status.live': 'Em produção',
  'works.status.development': 'Em desenvolvimento',
  'works.status.archived': 'Encerrado',
  'works.private': 'Privado',
  'works.screenshotAlt': 'Página de apresentação do {name}',
  'works.link.website': 'Ver site',
  'works.link.repository': 'Repositório',
  'works.link.google-play': 'Google Play',
  'works.link.app-store': 'App Store',
  'research.title': 'Pesquisa',
  'research.intro':
    'Fora do trabalho, estudo machine learning e deep learning e desenvolvo projetos na área.',
  'research.coauthored': 'Também sou coautor de {link} no {venue}.',
  'research.coauthoredLink': 'outro artigo',
  'openSource.title': 'Código aberto',
  'repos.empty': 'Os repositórios não carregaram desta vez. A lista completa está no GitHub.',
  'repos.viewAll': 'Ver todos no GitHub',
  'repos.star.one': 'estrela',
  'repos.star.other': 'estrelas',
  'links.lattes': 'Currículo Lattes',
  'language.label': 'Idioma',
} as const;

export type UiKey = keyof typeof ptBr;

export const ui: Record<Locale, Record<UiKey, string>> = {
  'pt-br': ptBr,
  en: {
    'site.description':
      'Gabriel Rocha, software engineer. Built Weducar, WScan and Licittudo, all live in production, and published machine learning research at CLEI 2026.',
    skipLink: 'Skip to work',
    'profile.avatarAlt': 'Profile picture of Gabriel Rocha',
    'profile.bio':
      "I have a degree in Systems Analysis and Development. I've been programming since high school, and for more than two years it has been my job. I built the systems on this page and take care of them end to end.",
    'actions.contact': 'Send an email',
    'actions.linkedin': 'LinkedIn',
    'socials.label': 'Other profiles',
    'works.title': 'Work',
    'works.allLive': 'all live',
    'works.status.live': 'Live',
    'works.status.development': 'In development',
    'works.status.archived': 'Archived',
    'works.private': 'Private',
    'works.screenshotAlt': '{name} landing page',
    'works.link.website': 'Visit site',
    'works.link.repository': 'Repository',
    'works.link.google-play': 'Google Play',
    'works.link.app-store': 'App Store',
    'research.title': 'Research',
    'research.intro':
      'Outside work, I study machine learning and deep learning and build projects in the field.',
    'research.coauthored': 'I also co-authored {link} at {venue}.',
    'research.coauthoredLink': 'another paper',
    'openSource.title': 'Open source',
    'repos.empty': "The repositories didn't load this time. The full list is on GitHub.",
    'repos.viewAll': 'See all on GitHub',
    'repos.star.one': 'star',
    'repos.star.other': 'stars',
    'links.lattes': 'Lattes CV (Brazilian academic record)',
    'language.label': 'Language',
  },
};
