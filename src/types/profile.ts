import type { SvgComponent } from 'astro/types';

import type { Locale } from '@/i18n/config';

export interface Profile {
  name: string;
  /** Cargo e áreas de atuação, exibidos abaixo do nome (iguais nos dois idiomas). */
  headline: string[];
  githubUsername: string;
  avatarUrl: string;
  contactEmail: string;
  linkedinUrl: string;
  lattesUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SvgComponent;
}

/** Descrição de um repositório escrita à mão, em cada idioma. */
export type LocalizedText = Record<Locale, string>;
