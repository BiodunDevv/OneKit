import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { About } from './about';
import { consoleContent } from './content';
import { Home } from './home';
import { at, page } from './paths';
import { ProjectPage } from './project-page';
import { Projects } from './projects';
import { Shell } from './shell';
import type { ConsoleContent } from './types';

export { consoleContent } from './content';
export type * from './types';

export interface ConsoleProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: ConsoleContent;
}

export function findProject(path: string, content: ConsoleContent = consoleContent) {
  const slug = path.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  return slug ? content.projects.find((item) => encodeURIComponent(item.slug) === slug) : undefined;
}

export function consoleTitle(path: string, content: ConsoleContent = consoleContent) {
  if (path === '/') return `${content.name}, ${content.role}`;
  if (path === '/about') return `${content.words.about}, ${content.name}`;
  if (path === '/projects') return `${content.words.projects}, ${content.name}`;
  return `${findProject(path, content)?.name ?? content.words.missing}, ${content.name}`;
}

export function Console({
  path = '/',
  base = '/',
  link = 'a',
  content = consoleContent,
}: ConsoleProps) {
  const item = findProject(path, content);
  const Link = link;
  return (
    <Shell content={content} base={base} path={path} link={link}>
      {item ? (
        <ProjectPage key={item.slug} content={content} item={item} base={base} link={link} />
      ) : path === '/' ? (
        <Home content={content} base={base} link={link} />
      ) : path === '/projects' ? (
        <Projects content={content} base={base} link={link} />
      ) : path === '/about' ? (
        <About content={content} />
      ) : (
        <div className={`${page} py-28 lg:py-40`}>
          <h1 className="text-balance font-semibold text-4xl tracking-tight sm:text-6xl">
            {content.words.missing}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{content.words.missingAbout}</p>
          <Button asChild size="lg" className="mt-8">
            <Link href={at(base, 'projects')}>{content.words.allProjects}</Link>
          </Button>
        </div>
      )}
    </Shell>
  );
}
