import type { Locale } from '@/i18n/config';

// Textos da interface. O português é a referência: todo idioma precisa ter as mesmas chaves.
const ptBr = {
  'site.description':
    'Gabriel Rocha, engenheiro de software com foco em back-end e mobile. Criou o Weducar, o WScan e o Licittudo, sistemas em produção.',
  skipLink: 'Pular para os trabalhos',
  'profile.avatarAlt': 'Foto de perfil de Gabriel Rocha',
  'profile.bio':
    'Há mais de 2 anos coloco sistemas no ar, com foco em back-end. Os três abaixo estão em produção.',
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
  'openSource.title': 'Código aberto',
  'repos.empty': 'Os repositórios não carregaram desta vez. A lista completa está no GitHub.',
  'repos.viewAll': 'Ver todos no GitHub',
  'repos.star.one': 'estrela',
  'repos.star.other': 'estrelas',
  'footer.contact': 'Contato',
  'footer.lattes': 'Currículo Lattes',
  'footer.source': 'Código-fonte do site',
  'language.label': 'Idioma',
} as const;

export type UiKey = keyof typeof ptBr;

export const ui: Record<Locale, Record<UiKey, string>> = {
  'pt-br': ptBr,
  en: {
    'site.description':
      'Gabriel Rocha, software engineer focused on back end and mobile. Built Weducar, WScan and Licittudo, all live in production.',
    skipLink: 'Skip to work',
    'profile.avatarAlt': 'Profile picture of Gabriel Rocha',
    'profile.bio':
      "For over 2 years I've been shipping systems, with a focus on the back end. The three below are live.",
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
    'openSource.title': 'Open source',
    'repos.empty': "The repositories didn't load this time. The full list is on GitHub.",
    'repos.viewAll': 'See all on GitHub',
    'repos.star.one': 'star',
    'repos.star.other': 'stars',
    'footer.contact': 'Contact',
    'footer.lattes': 'Lattes CV (Brazilian academic record)',
    'footer.source': 'Site source code',
    'language.label': 'Language',
  },
};
