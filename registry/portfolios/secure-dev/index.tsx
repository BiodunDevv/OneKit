import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { secureDevContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { Method } from './method';
import { ProjectPage } from './project-page';
import type { SecureDevContent } from './types';
import { Work } from './work';

export { secureDevContent } from './content';
export type * from './types';

export interface SecureDevProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: SecureDevContent;
}

export const findProject = (path: string, content: SecureDevContent = secureDevContent) =>
  findItem(path, 'work', content.projects);

export function secureDevTitle(path: string, content: SecureDevContent = secureDevContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/method') return `${words.method}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function SecureDev({
  path = '/',
  base = '/',
  link = 'a',
  content = secureDevContent,
}: SecureDevProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="secure-dev"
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
      ) : path === '/method' ? (
        <Method content={content} />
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
