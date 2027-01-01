import type { ElementType } from 'react';
import { Foot } from '../shared/foot';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { pixelYardContent } from './content';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import { ProjectsPage } from './projects-page';
import type { PixelYardContent } from './types';

export { pixelYardContent } from './content';
export type * from './types';

export interface PixelYardProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: PixelYardContent;
}

export const findYardProject = (path: string, content: PixelYardContent = pixelYardContent) =>
  findItem(path, 'projects', content.projects);

export function pixelYardTitle(path: string, content: PixelYardContent = pixelYardContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/projects') return `${words.projects}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findYardProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function PixelYard({
  path = '/',
  base = '/',
  link = 'a',
  content = pixelYardContent,
}: PixelYardProps) {
  const item = findYardProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="pixel-yard"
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
