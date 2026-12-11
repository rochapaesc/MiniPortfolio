import { defineCollection } from 'astro:content';
import { GITHUB_TOKEN } from 'astro:env/server';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { PROFILE } from '@/data/profile';
import { githubRepositoriesLoader } from '@/loaders/github-repositories';

const localizedText = z.object({ 'pt-br': z.string(), en: z.string() });

// Sistemas reais em que trabalhei: a seção principal do site. Um arquivo YAML por trabalho.
const works = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number().int(),
      /** Destaque: ocupa a largura toda da coluna no desktop. */
      featured: z.boolean().default(false),
      status: z.enum(['live', 'development', 'archived']),
      description: localizedText,
      /** Print da tela inicial, em 16:10. Sem imagem, o cartão fica só com o texto. */
      image: image().optional(),
      role: z.string().optional(),
      stack: z.array(z.string()).default([]),
      year: z.number().int().optional(),
      /** Sistema de cliente sem acesso público: aparece com cadeado e sem links. */
      private: z.boolean().default(false),
      links: z
        .array(
          z.object({
            type: z.enum(['website', 'repository', 'google-play', 'app-store']),
            url: z.url(),
          }),
        )
        .default([]),
    }),
});

// Repositórios da seção "Código aberto", buscados no GitHub durante o build.
const repositories = defineCollection({
  loader: githubRepositoriesLoader({ username: PROFILE.githubUsername, token: GITHUB_TOKEN }),
});

export const collections = { works, repositories };
