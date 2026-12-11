import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';

import {
  fetchPinnedRepositories,
  fetchRecentRepositories,
  type GitHubRepository,
} from '@/lib/github/client';

interface GitHubRepositoriesLoaderOptions {
  username: string;
  token?: string;
  limit?: number;
}

export const githubRepositorySchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  url: z.url(),
  homepageUrl: z.url().nullable(),
  stars: z.number().int().nonnegative(),
  forks: z.number().int().nonnegative(),
  language: z.object({ name: z.string(), color: z.string().nullable() }).nullable(),
  /** Posição original (ordem dos fixados no perfil). */
  order: z.number().int(),
});

/**
 * Carrega os repositórios do GitHub durante o build.
 * Usa os fixados no perfil quando há token; senão, os atualizados mais recentemente.
 * Em caso de falha, o build continua com a lista vazia em vez de quebrar o site.
 */
export function githubRepositoriesLoader({
  username,
  token,
  limit = 6,
}: GitHubRepositoriesLoaderOptions): Loader {
  return {
    name: 'github-repositories',
    schema: githubRepositorySchema,
    async load({ store, logger, parseData, generateDigest }) {
      let repositories: GitHubRepository[] = [];

      try {
        if (token) {
          repositories = await fetchPinnedRepositories(username, token, limit);
        } else {
          logger.warn(
            'GITHUB_TOKEN não definido: usando repositórios recentes em vez dos fixados.',
          );
        }

        if (repositories.length === 0) {
          repositories = await fetchRecentRepositories(username, limit, token);
        }
      } catch (error) {
        logger.error(`Não foi possível carregar os repositórios: ${String(error)}`);
        return;
      }

      store.clear();

      for (const [order, repository] of repositories.entries()) {
        const data = await parseData({ id: repository.name, data: { ...repository, order } });
        store.set({ id: repository.name, data, digest: generateDigest(data) });
      }

      logger.info(`${repositories.length} repositórios carregados.`);
    },
  };
}
