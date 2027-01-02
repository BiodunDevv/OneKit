import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { fullStackContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import { Stack } from './stack';
import type { FullStackContent } from './types';
import { Work } from './work';

export { fullStackContent } from './content';
export type * from './types';

export interface FullStackProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: FullStackContent;
}

export const findProject = (path: string, content: FullStackContent = fullStackContent) =>
  findItem(path, 'work', content.projects);

export function fullStackTitle(path: string, content: FullStackContent = fullStackContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/stack') return `${words.stack}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function FullStack({
  path = '/',
  base = '/',
  link = 'a',
  content = fullStackContent,
}: FullStackProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="full-stack"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={<End content={content} />}
      className="[--said:var(--foreground)]"
    >
      {item ? (
        <ProjectPage key={item.slug} {...shared} item={item} />
      ) : path === '/' ? (
        <Home {...shared} />
      ) : path === '/work' ? (
        <Work {...shared} />
      ) : path === '/stack' ? (
        <Stack {...shared} />
      ) : path === '/about' ? (
        <About content={content} />
      ) : (
        <Missing
          words={content.words}
          base={base}
          link={link}
          className={`${page} py-28 lg:py-40`}
        />
      )}
    </Frame>
  );
}
