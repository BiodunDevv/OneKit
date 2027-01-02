import { findItem } from '../shared/paths';
import type { DualContent } from './types';

export const projectOf = (path: string, content: DualContent) =>
  findItem(path, 'work', content.projects);

export const sideOf = (path: string, content: DualContent) =>
  content.sides.find(({ id }) => path === `/${id}`);

export function titleOf(path: string, content: DualContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/about') return `${words.about}, ${name}`;
  const found = sideOf(path, content)?.name ?? projectOf(path, content)?.name;
  return `${found ?? words.missing}, ${name}`;
}
