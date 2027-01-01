import type { ElementType } from 'react';
import { Foot } from '../shared/foot';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { AppList } from './app-list';
import { AppPage } from './app-page';
import { fiftyTwoContent } from './content';
import { Header, page } from './header';
import { Home } from './home';
import { ReleasesPage } from './releases-page';
import type { FiftyTwoContent } from './types';

export { fiftyTwoContent } from './content';
export type * from './types';

export interface FiftyTwoProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: FiftyTwoContent;
}

export const findApp = (path: string, content: FiftyTwoContent = fiftyTwoContent) =>
  findItem(path, 'apps', content.apps);

export function fiftyTwoTitle(path: string, content: FiftyTwoContent = fiftyTwoContent) {
  const { name, role, title, words } = content;
  if (path === '/') return `${title}, by ${name}, ${role}`;
  if (path === '/apps') return `${words.apps}, ${title}`;
  if (path === '/releases') return `${words.releases}, ${title}`;
  if (path === '/about') return `${words.about}, ${title}`;
  return `${findApp(path, content)?.name ?? words.missing}, ${title}`;
}

export function FiftyTwo({
  path = '/',
  base = '/',
  link = 'a',
  content = fiftyTwoContent,
}: FiftyTwoProps) {
  const item = findApp(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="fifty-two"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={
        <>
          <p
            aria-hidden="true"
            className="select-none overflow-hidden pb-[0.06em] whitespace-nowrap text-center font-semibold text-[21.5vw] leading-[1.05] tracking-[-0.065em]"
          >
            {content.title}
          </p>
          <Foot {...content} className={page} />
        </>
      }
    >
      {item ? (
        <AppPage key={item.slug} {...shared} item={item} />
      ) : path === '/' ? (
        <Home {...shared} />
      ) : path === '/apps' ? (
        <AppList {...shared} />
      ) : path === '/releases' ? (
        <ReleasesPage content={content} />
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
