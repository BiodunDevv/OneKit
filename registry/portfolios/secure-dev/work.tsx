'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { itemOf } from '../shared/paths';
import { enter } from '../shared/rise';
import { bigCut } from './cut';
import { type PageProps, page, serif } from './header';
import { Scene } from './scene';

export function Work({ content, base, link: Link }: PageProps) {
  const { projects, words } = content;
  const [at, setAt] = useState(0);
  return (
    <div className={`${page} pt-14 pb-24 sm:pt-20 lg:pb-36`}>
      <h1 className={`${enter} ${serif} text-6xl tracking-[-0.035em] sm:text-8xl`}>{words.work}</h1>
      <p className={`${enter} mt-5 max-w-md text-pretty text-lg text-muted-foreground delay-100`}>
        {words.workAbout}
      </p>
      <div className="mt-12 grid items-start gap-x-16 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <ul className="border-border border-t">
          {projects.map((item, index) => (
            <li
              key={item.slug}
              onPointerEnter={() => setAt(index)}
              className="group relative border-border border-b py-7 sm:py-9"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-y-0 -start-4 w-1 origin-top bg-primary transition-transform duration-300 ease-out max-lg:hidden motion-reduce:transition-none',
                  index !== at && 'scale-y-0',
                )}
              />
              <div className={`${bigCut} mb-6 aspect-[3/2] lg:hidden`}>
                <Scene name={item.scene} wide={480} tall={320} />
              </div>
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="font-bold text-3xl tracking-[-0.04em] sm:text-5xl">
                    <Link
                      href={itemOf(base, 'work', item.slug)}
                      onFocus={() => setAt(index)}
                      className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-ring"
                    >
                      {item.name}
                    </Link>
                  </h2>
                  <p className={`${serif} mt-3 max-w-lg text-pretty text-xl leading-snug`}>
                    {item.line}
                  </p>
                  <p className="mt-4 text-muted-foreground">
                    {item.who}, {item.year}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-7 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
                />
              </div>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className={`${bigCut} sticky top-28 aspect-[5/6] max-lg:hidden`}>
          {projects.map((item, index) => (
            <div
              key={item.slug}
              style={{ clipPath: index <= at ? 'inset(0)' : 'inset(100% 0 0 0)' }}
              className="absolute inset-0 transition-[clip-path] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none"
            >
              <Scene name={item.scene} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
