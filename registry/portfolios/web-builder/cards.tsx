import type { ElementType } from 'react';
import { itemOf } from '../shared/paths';
import { Blocks, stepped } from './blocks';
import type { WebBuilderContent } from './types';

export interface PageProps {
  content: WebBuilderContent;
  base: string;
  link: ElementType;
}

export function ProjectCards({
  content,
  base,
  link: Link,
  level: Title = 'h3',
}: PageProps & { level?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
      {content.projects.map((item) => (
        <li key={item.slug}>
          <div className="group relative">
            <div data-part="picture" style={stepped} className="relative aspect-[4/3] bg-muted">
              <Blocks className="size-full">
                <div className="size-full transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
                  {item.picture}
                </div>
              </Blocks>
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-6">
              <Title className="font-semibold text-2xl tracking-tight sm:text-3xl">
                <Link
                  href={itemOf(base, 'projects', item.slug)}
                  className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-4"
                >
                  {item.name}
                </Link>
              </Title>
              <p className="shrink-0 text-muted-foreground tabular-nums">{item.year}</p>
            </div>
            <p className="mt-2 max-w-md text-pretty text-lg text-muted-foreground">{item.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
