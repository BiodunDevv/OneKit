export const focus =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4';

export const homeOf = (base: string) => (base === '/' ? '/' : base.replace(/\/$/, ''));
export const at = (base: string, name: string) => `${base.replace(/\/$/, '')}/${name}`;
export const itemOf = (base: string, list: string, slug: string) =>
  `${at(base, list)}/${encodeURIComponent(slug)}`;

export function findItem<T extends { slug: string }>(path: string, list: string, items: T[]) {
  const [, name, slug, rest] = path.split('/');
  if (name !== list || !slug || rest) return undefined;
  return items.find((item) => encodeURIComponent(item.slug) === slug);
}
