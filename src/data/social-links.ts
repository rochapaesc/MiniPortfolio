import GitHubIcon from '@tabler/icons/outline/brand-github.svg';
import InstagramIcon from '@tabler/icons/outline/brand-instagram.svg';
import LinkedInIcon from '@tabler/icons/outline/brand-linkedin.svg';
import GistIcon from '@tabler/icons/outline/code.svg';

import type { SocialLink } from '@/types/profile';

// Fileira de ícones abaixo dos botões principais, na ordem de exibição.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/rochapaesc', icon: GitHubIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rochapaesc/', icon: LinkedInIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/rochapaesc/', icon: InstagramIcon },
  { label: 'Gist', href: 'https://gist.github.com/rochapaesc', icon: GistIcon },
];
