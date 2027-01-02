import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { photoStudioContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { Prices } from './prices';
import { RollPage } from './roll-page';
import type { PhotoStudioContent } from './types';
import { Work } from './work';

export { photoStudioContent } from './content';
export type * from './types';

export interface PhotoStudioProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: PhotoStudioContent;
}

export const findRoll = (path: string, content: PhotoStudioContent = photoStudioContent) =>
  findItem(path, 'work', content.rolls);

export function photoStudioTitle(path: string, content: PhotoStudioContent = photoStudioContent) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/prices') return `${words.prices}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findRoll(path, content)?.name ?? words.missing}, ${name}`;
}

export function PhotoStudio({
  path = '/',
  base = '/',
  link = 'a',
  content = photoStudioContent,
}: PhotoStudioProps) {
  const item = findRoll(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="photo-studio"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={<End content={content} />}
      className="[--film-light:var(--background)] [--film:var(--foreground)] [--pencil:var(--primary)] dark:[--film-light:var(--foreground)] dark:[--film:var(--muted)]"
    >
      {item ? (
        <RollPage key={item.slug} {...shared} item={item} />
      ) : path === '/' ? (
        <Home {...shared} />
      ) : path === '/work' ? (
        <Work {...shared} />
      ) : path === '/prices' ? (
        <Prices {...shared} />
      ) : path === '/about' ? (
        <About {...shared} />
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
