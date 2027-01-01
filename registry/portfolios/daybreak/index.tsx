import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { daybreakContent } from './content';
import { End } from './end';
import { Header } from './header';
import { Home, page } from './home';
import { ProjectPage } from './project-page';
import type { DaybreakContent } from './types';
import { Work } from './work';

export { daybreakContent } from './content';
export type * from './types';

export interface DaybreakProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: DaybreakContent;
}

export const findProject = (path: string, content: DaybreakContent = daybreakContent) =>
  findItem(path, 'work', content.projects);

export function daybreakTitle(path: string, content: DaybreakContent = daybreakContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function Daybreak({
  path = '/',
  base = '/',
  link = 'a',
  content = daybreakContent,
}: DaybreakProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="daybreak"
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
