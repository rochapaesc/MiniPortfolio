import GistIcon from '@/assets/icons/gist.svg';
import GitHubIcon from '@/assets/icons/github.svg';
import InstagramIcon from '@/assets/icons/instagram.svg';
import LinkedInIcon from '@/assets/icons/linkedin.svg';
import MailIcon from '@/assets/icons/mail.svg';
import type { SocialLink } from '@/types/profile';

// A ordem aqui define a ordem de exibição (de cima para baixo, coluna por coluna).
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/rochapaesc', icon: GitHubIcon },
  { label: 'Gist', href: 'https://gist.github.com/rochapaesc', icon: GistIcon },
  { label: 'Email', href: 'mailto:rochagabriell.dev@gmail.com', icon: MailIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/rochapaesc/', icon: InstagramIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rochapaesc/', icon: LinkedInIcon },
];
