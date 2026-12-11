import GitHubIcon from '@tabler/icons/outline/brand-github.svg';
import InstagramIcon from '@tabler/icons/outline/brand-instagram.svg';

import type { SocialLink } from '@/types/profile';

// Perfis secundários, em ícones abaixo dos botões. O LinkedIn tem botão próprio.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/rochapaesc', icon: GitHubIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/rochapaesc/', icon: InstagramIcon },
];
