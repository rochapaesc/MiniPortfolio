// Cliente mínimo da API do GitHub, usado apenas durante o build.

export interface GitHubRepository {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stars: number;
  forks: number;
  language: { name: string; color: string | null } | null;
}

const API_URL = 'https://api.github.com';

const PINNED_REPOSITORIES_QUERY = /* GraphQL */ `
  query PinnedRepositories($login: String!, $first: Int!) {
    user(login: $login) {
      pinnedItems(first: $first, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }
  }
`;

interface PinnedRepositoryNode {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: { name: string; color: string | null } | null;
}

interface PinnedRepositoriesResponse {
  data?: { user: { pinnedItems: { nodes: PinnedRepositoryNode[] } } | null };
  errors?: { message: string }[];
}

interface RestRepository {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  archived: boolean;
}

const emptyToNull = (value: string | null): string | null => value?.trim() || null;

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API ${path} respondeu ${response.status} ${response.statusText}`);
  }

  return (await response.json()) as T;
}

/** Repositórios fixados no perfil. A API GraphQL exige token, mesmo para dados públicos. */
export async function fetchPinnedRepositories(
  username: string,
  token: string,
  limit = 6,
): Promise<GitHubRepository[]> {
  const body = await request<PinnedRepositoriesResponse>(
    '/graphql',
    {
      method: 'POST',
      body: JSON.stringify({
        query: PINNED_REPOSITORIES_QUERY,
        variables: { login: username, first: limit },
      }),
    },
    token,
  );

  if (body.errors?.length) {
    throw new Error(body.errors.map((error) => error.message).join('; '));
  }

  return (body.data?.user?.pinnedItems.nodes ?? []).map((node) => ({
    name: node.name,
    description: emptyToNull(node.description),
    url: node.url,
    homepageUrl: emptyToNull(node.homepageUrl),
    stars: node.stargazerCount,
    forks: node.forkCount,
    language: node.primaryLanguage,
  }));
}

/** Alternativa sem token: repositórios próprios atualizados mais recentemente. */
export async function fetchRecentRepositories(
  username: string,
  limit = 6,
  token?: string,
): Promise<GitHubRepository[]> {
  const repositories = await request<RestRepository[]>(
    `/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=30`,
    {},
    token,
  );

  return (
    repositories
      // Ignora forks, arquivados e o repositório especial do perfil (usuario/usuario)
      .filter((repo) => !repo.fork && !repo.archived && repo.name !== username)
      .slice(0, limit)
      .map((repo) => ({
        name: repo.name,
        description: emptyToNull(repo.description),
        url: repo.html_url,
        homepageUrl: emptyToNull(repo.homepage),
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language ? { name: repo.language, color: null } : null,
      }))
  );
}
