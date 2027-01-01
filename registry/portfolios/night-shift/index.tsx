import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { nightShiftContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { ProjectPage } from './project-page';
import type { NightShiftContent } from './types';
import { Work } from './work';

export { nightShiftContent } from './content';
export type * from './types';

export interface NightShiftProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: NightShiftContent;
}

export const findProject = (path: string, content: NightShiftContent = nightShiftContent) =>
  findItem(path, 'work', content.projects);

export function nightShiftTitle(path: string, content: NightShiftContent = nightShiftContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findProject(path, content)?.name ?? words.missing}, ${name}`;
}

export function NightShift({
  path = '/',
  base = '/',
  link = 'a',
  content = nightShiftContent,
}: NightShiftProps) {
  const item = findProject(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="night-shift"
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
