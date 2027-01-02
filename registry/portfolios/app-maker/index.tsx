import type { ElementType } from 'react';
import { Foot } from '../shared/foot';
import { Frame } from '../shared/frame';
import { Missing } from '../shared/missing';
import { findItem } from '../shared/paths';
import { About } from './about';
import { AppList } from './app-list';
import { AppPage } from './app-page';
import { appMakerContent } from './content';
import { Header, page } from './header';
import { Home } from './home';
import { ReleasesPage } from './releases-page';
import type { AppMakerContent } from './types';

export { appMakerContent } from './content';
export type * from './types';

export interface AppMakerProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: AppMakerContent;
}

export const findApp = (path: string, content: AppMakerContent = appMakerContent) =>
  findItem(path, 'apps', content.apps);

export function appMakerTitle(path: string, content: AppMakerContent = appMakerContent) {
  const { name, role, title, words } = content;
  if (path === '/') return `${title}, by ${name}, ${role}`;
  if (path === '/apps') return `${words.apps}, ${title}`;
  if (path === '/releases') return `${words.releases}, ${title}`;
  if (path === '/about') return `${words.about}, ${title}`;
  return `${findApp(path, content)?.name ?? words.missing}, ${title}`;
}

export function AppMaker({
  path = '/',
  base = '/',
  link = 'a',
  content = appMakerContent,
}: AppMakerProps) {
  const item = findApp(path, content);
  const shared = { content, base, link };
  return (
    <Frame
      slot="app-maker"
      words={content.words}
      header={<Header {...shared} path={path} />}
      footer={
        <>
          <p
            aria-hidden="true"
            style={{ fontSize: `${Math.min(21.5, 188 / content.title.length)}vw` }}
            className="select-none overflow-hidden pb-[0.06em] whitespace-nowrap text-center font-semibold leading-[1.05] tracking-[-0.065em]"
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
