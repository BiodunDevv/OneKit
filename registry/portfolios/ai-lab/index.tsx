import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { aiLabContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import { Tests } from './tests';
import type { AiLabContent } from './types';
import { Work } from './work';

export { aiLabContent } from './content';
export type * from './types';

export interface AiLabProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: AiLabContent;
}

export const findProject = (path: string, content: AiLabContent = aiLabContent) =>
  findItem(path, 'work', content.projects);

export function aiLabTitle(path: string, content: AiLabContent = aiLabContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/tests') return `${words.tests}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function AiLab({ path = '/', base = '/', link = 'a', content = aiLabContent }: AiLabProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="ai-lab"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={<End content={content} />}
    >
      <div className="relative z-10 rounded-b-[2.5rem] bg-background">
        {item ? (
          <ProjectPage key={item.slug} {...shared} item={item} />
        ) : path === '/' ? (
          <Home {...shared} />
        ) : path === '/work' ? (
          <Work {...shared} />
        ) : path === '/tests' ? (
          <Tests content={content} />
        ) : path === '/about' ? (
          <About content={content} />
        ) : (
          <Missing
            words={content.words}
            base={base}
            link={link}
            className={`${page} py-40 lg:py-52`}
          />
        )}
      </div>
    </Frame>
  );
}
