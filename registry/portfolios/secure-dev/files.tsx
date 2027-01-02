'use client';

import { ArrowRight } from 'lucide-react';
import { type ElementType, useState } from 'react';
import { cn } from '@/lib/utils';
import { bigCut } from './cut';
import { Scene } from './scene';
import type { SceneName } from './scenes';

export function Files({
  items,
  all,
  link: Link,
}: {
  items: { label: string; about: string; href: string; scene: SceneName }[];
  all: { label: string; href: string };
  link: ElementType;
}) {
  const [at, setAt] = useState(0);
  return (
    <div className="grid w-[40rem] grid-cols-[1fr_15rem] gap-5 border border-border border-t-0 bg-popover p-5 text-popover-foreground shadow-foreground/10 shadow-xl transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_0_100%_0)] group-data-open/drop:[clip-path:inset(0_-3rem_-3rem_-3rem)]">
      <div className="flex flex-col">
        <ul>
          {items.map((item, index) => (
            <li key={item.href} className="border-border border-b">
              <Link
                href={item.href}
                onPointerEnter={() => setAt(index)}
                onFocus={() => setAt(index)}
                className="group/file flex min-h-15 items-center gap-3 py-2 focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-7 w-1 origin-bottom bg-primary transition-transform duration-200 motion-reduce:transition-none',
                    index !== at && 'scale-y-0',
                  )}
                />
                <span>
                  <span className="block font-semibold tracking-tight">{item.label}</span>
                  <span className="block text-muted-foreground text-sm">{item.about}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={all.href}
          className="mt-auto flex min-h-11 items-center gap-2 pt-3 font-medium text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
        >
          {all.label}
          <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
        </Link>
      </div>
      <div className={cn(bigCut, 'relative min-h-64')}>
        {items.map((item, index) => (
          <div
            key={item.href}
            className={cn(
              'absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none',
              index !== at && 'opacity-0',
            )}
          >
            <Scene name={item.scene} wide={240} tall={280} />
          </div>
        ))}
      </div>
    </div>
  );
}
