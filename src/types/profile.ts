import type { SvgComponent } from 'astro/types';

export interface Profile {
  name: string;
  headline: string;
  githubUsername: string;
  avatarUrl: string;
  avatarAlt: string;
  /** SVG da cobrinha gerado pelo Platane/snk; carregado em tempo real para continuar atualizado. */
  bannerUrl: string;
  bannerAlt: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SvgComponent;
}
