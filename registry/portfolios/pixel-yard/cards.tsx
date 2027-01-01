import type { ElementType } from 'react';
import { itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import { Swell } from '../shared/swell';
import type { PixelYardContent } from './types';

export interface PageProps {
  content: PixelYardContent;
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
          <Swell from={0.8}>
            <div className="group relative">
              <div
                data-part="picture"
                className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted"
              >
                <Photo photo={item.photo} sizes="(min-width: 48rem) 50vw, 100vw" />
                <div className="absolute inset-0 grid place-items-center overflow-hidden transition-[translate,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.02] motion-reduce:transition-none">
                  {item.screen}
                </div>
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
          </Swell>
        </li>
      ))}
    </ul>
  );
}
