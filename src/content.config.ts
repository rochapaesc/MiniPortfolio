import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Seções de texto do perfil ("Sobre mim", "Nota"...), escritas em Markdown.
const sections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sections' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
  }),
});

export const collections = { sections };
