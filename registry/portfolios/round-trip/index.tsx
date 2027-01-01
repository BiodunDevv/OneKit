import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { roundTripContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import type { RoundTripContent } from './types';
import { Work } from './work';

export { roundTripContent } from './content';
export type * from './types';

export interface RoundTripProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: RoundTripContent;
}

export const findProject = (path: string, content: RoundTripContent = roundTripContent) =>
  findItem(path, 'work', content.projects);

export function roundTripTitle(path: string, content: RoundTripContent = roundTripContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function RoundTrip({
  path = '/',
  base = '/',
  link = 'a',
  content = roundTripContent,
}: RoundTripProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="round-trip"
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
