import type { ElementType } from 'react';
import { Button } from '@/registry/ui/button';
import { About } from './about';
import { CasePage } from './case-page';
import { caseStudy } from './content';
import { Home } from './home';
import { Method } from './method';
import { at, page } from './paths';
import { Shell } from './shell';
import type { CaseStudyContent } from './types';
import { Work } from './work';

export { caseStudy } from './content';
export type * from './types';

export interface CaseStudyProps {
  path?: string;
  base?: string;
  link?: ElementType;
  content?: CaseStudyContent;
}

export function findCase(path: string, content: CaseStudyContent = caseStudy) {
  const slug = path.match(/^\/work\/([^/]+)\/?$/)?.[1];
  return slug ? content.cases.find((item) => encodeURIComponent(item.slug) === slug) : undefined;
}

export function caseStudyTitle(path: string, content: CaseStudyContent = caseStudy) {
  if (path === '/') return `${content.name}, ${content.role}`;
  if (path === '/method') return `${content.words.method}, ${content.name}`;
  if (path === '/about') return `${content.words.about}, ${content.name}`;
  if (path === '/work') return `${content.words.cases}, ${content.name}`;
  return `${findCase(path, content)?.title ?? content.words.missing}, ${content.name}`;
}

export function CaseStudy({
  path = '/',
  base = '/',
  link = 'a',
  content = caseStudy,
}: CaseStudyProps) {
  const item = findCase(path, content);
  const Link = link;
  return (
    <Shell content={content} base={base} path={path} link={link}>
      {item ? (
        <CasePage key={item.slug} content={content} item={item} base={base} link={link} />
      ) : path === '/' ? (
        <Home content={content} base={base} link={link} />
      ) : path === '/work' ? (
        <Work content={content} base={base} link={link} />
      ) : path === '/method' ? (
        <Method content={content} />
      ) : path === '/about' ? (
        <About content={content} />
      ) : (
        <div className={`${page} py-28 lg:py-40`}>
          <h1 className="text-balance font-semibold text-4xl tracking-tight sm:text-6xl">
            {content.words.missing}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{content.words.missingAbout}</p>
          <Button asChild size="lg" className="mt-8">
            <Link href={at(base, 'work')}>{content.words.allCases}</Link>
          </Button>
        </div>
      )}
    </Shell>
  );
}
