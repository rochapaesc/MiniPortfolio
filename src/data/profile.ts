import type { Profile } from '@/types/profile';

// A bio fica em src/i18n/ui.ts, porque muda com o idioma.
export const PROFILE: Profile = {
  name: 'Gabriel Rocha',
  headline: ['Software Engineer', 'Back-end', 'Django', 'Mobile', 'Flutter', 'Docker'],
  githubUsername: 'rochapaesc',
  avatarUrl: 'https://avatars.githubusercontent.com/u/53454609?v=4',
  contactEmail: 'rochagabriell.dev@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/rochapaesc/',
  // Currículo Lattes: formação acadêmica, fica no rodapé
  lattesUrl: 'https://lattes.cnpq.br/2056493473704491',
};
