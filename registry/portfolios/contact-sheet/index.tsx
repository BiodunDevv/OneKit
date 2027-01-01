import type { ElementType } from 'react';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { contactSheetContent } from './content';
import { End } from './end';
import { Header, page } from './header';
import { Home } from './home';
import { RollPage } from './roll-page';
import type { ContactSheetContent } from './types';
import { Work } from './work';

export { contactSheetContent } from './content';
export type * from './types';

export interface ContactSheetProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: ContactSheetContent;
}

export const findRoll = (path: string, content: ContactSheetContent = contactSheetContent) =>
  findItem(path, 'work', content.rolls);

export function contactSheetTitle(
  path: string,
  content: ContactSheetContent = contactSheetContent,
) {
  const { name, role, words } = content;
  if (path === '/') return `${name}, ${role}`;
  if (path === '/work') return `${words.work}, ${name}`;
  if (path === '/about') return `${words.about}, ${name}`;
  return `${findRoll(path, content)?.name ?? words.missing}, ${name}`;
}

export function ContactSheet({
  path = '/',
  base = '/',
  link = 'a',
  content = contactSheetContent,
}: ContactSheetProps) {
  const item = findRoll(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="contact-sheet"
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
