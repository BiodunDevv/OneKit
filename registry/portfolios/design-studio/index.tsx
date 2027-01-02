import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { designStudioContent } from './content';
import { End } from './end';
import { Header } from './header';
import { Home, page } from './home';
import { ProjectPage } from './project-page';
import type { DesignStudioContent } from './types';
import { Week } from './week';
import { Work } from './work';

export { designStudioContent } from './content';
export type * from './types';

export interface DesignStudioProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: DesignStudioContent;
}

export const findProject = (path: string, content: DesignStudioContent = designStudioContent) =>
  findItem(path, 'work', content.projects);

export function designStudioTitle(
  path: string,
  content: DesignStudioContent = designStudioContent,
) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/week') return `${words.ways}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function DesignStudio({
  path = '/',
  base = '/',
  link = 'a',
  content = designStudioContent,
}: DesignStudioProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="design-studio"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={<End content={content} />}
    >
      {item ? (
        <ProjectPage key={item.slug} {...shared} item={item} />
      ) : path === '/' ? (
        <Home {...shared} />
      ) : path === '/work' ? (
        <Work {...shared} />
      ) : path === '/week' ? (
        <Week {...shared} />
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
