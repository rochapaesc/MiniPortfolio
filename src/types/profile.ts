import type { SvgComponent } from 'astro/types';

export interface Profile {
  name: string;
  headline: string;
  githubUsername: string;
  avatarUrl: string;
  contactEmail: string;
  resumeUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: SvgComponent;
}
