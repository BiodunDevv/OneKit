import type { ElementType } from 'react';
import { Foot } from '../shared/foot';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { webBuilderContent } from './content';
import { CrewPage } from './crew-page';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import { ProjectsPage } from './projects-page';
import type { WebBuilderContent } from './types';

export { webBuilderContent } from './content';
export type * from './types';

export interface WebBuilderProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: WebBuilderContent;
}

export const findYardProject = (path: string, content: WebBuilderContent = webBuilderContent) =>
  findItem(path, 'projects', content.projects);

export function webBuilderTitle(path: string, content: WebBuilderContent = webBuilderContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/projects') return `${words.projects}, ${name}`;
  if (path === '/crew') return `${words.crew}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findYardProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function WebBuilder({
  path = '/',
  base = '/',
  link = 'a',
  content = webBuilderContent,
}: WebBuilderProps) {
  const item = findYardProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="web-builder"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={<Foot {...content} className={page} />}
    >
      {item ? (
        <ProjectPage key={item.slug} {...shared} item={item} />
      ) : path === '/' ? (
        <Home {...shared} />
      ) : path === '/projects' ? (
        <ProjectsPage {...shared} />
      ) : path === '/crew' ? (
        <CrewPage content={content} />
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
