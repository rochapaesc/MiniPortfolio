import { defineCollection } from 'astro:content';
import { GITHUB_TOKEN } from 'astro:env/server';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { PROFILE } from '@/data/profile';
import { githubRepositoriesLoader } from '@/loaders/github-repositories';

// Seções de texto do perfil ("Sobre mim", "Nota"...), escritas em Markdown.
const sections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
  }),
});

// Repositórios exibidos na aba "Projetos", buscados no GitHub durante o build.
const repositories = defineCollection({
  loader: githubRepositoriesLoader({ username: PROFILE.githubUsername, token: GITHUB_TOKEN }),
});

export const collections = { sections, repositories };
