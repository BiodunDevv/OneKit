export const homeOf = (base: string) => (base === '/' ? '/' : base.replace(/\/$/, ''));
export const at = (base: string, name: string) => `${base.replace(/\/$/, '')}/${name}`;
export const projectOf = (base: string, slug: string) =>
  `${base.replace(/\/$/, '')}/projects/${encodeURIComponent(slug)}`;
export const lineId = 'command-line';
export const focus =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4';
export const page = 'mx-auto w-full max-w-7xl px-5 sm:px-8';
