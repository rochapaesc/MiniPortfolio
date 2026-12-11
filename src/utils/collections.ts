// Ordena entradas de coleções pelo campo `order` do frontmatter/dados.
export function sortByOrder<T extends { data: { order: number } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}
