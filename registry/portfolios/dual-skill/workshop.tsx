'use client';

import { ArrowRight } from 'lucide-react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { itemOf } from '../shared/paths';
import { Big } from './big';
import { type PageProps, page } from './header';
import { poster } from './style';
import { System } from './system';
import type { DualProject, Side } from './types';

export function Workshop({
  side,
  items,
  base,
  link: Link,
  words,
}: Pick<PageProps, 'base' | 'link'> & {
  side: Side;
  items: DualProject[];
  words: PageProps['content']['words'];
}) {
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0', 'end 1'] });
  useMotionValueEvent(scrollYProgress, 'change', (value) =>
    setOn(Math.min(items.length - 1, Math.max(0, Math.floor(value * items.length * 0.999)))),
  );
  return (
    <section id="play" aria-labelledby="play-title" className="scroll-mt-16">
      <div className={cn(page, 'pt-20 lg:pt-28')}>
        <Big id="play-title" lines={side.playTitle} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">{side.playText}</p>
      </div>
      <div ref={box} style={{ height: `${items.length * 95 + 30}vh` }} className="relative">
        <div className="sticky top-16 flex h-[calc(100dvh-4rem)] items-center overflow-hidden pb-14">
          <div className={cn(page, 'grid items-center gap-x-12 gap-y-4 lg:grid-cols-[4fr_7fr]')}>
            <div>
              <ul>
                {items.map((item, index) => (
                  <li key={item.slug}>
                    <Link
                      href={itemOf(base, 'work', item.slug)}
                      onFocus={() => setOn(index)}
                      className={cn(
                        poster,
                        'block origin-left text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.08] transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none',
                        index === on ? 'translate-x-2' : 'text-muted-foreground',
                      )}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid">
                {items.map((item, index) => (
                  <div
                    key={item.slug}
                    inert={index !== on}
                    className={cn(
                      'col-start-1 row-start-1 transition-opacity duration-400 motion-reduce:transition-none',
                      index !== on && 'opacity-0',
                    )}
                  >
                    <p className="max-w-sm text-pretty text-lg leading-snug">{item.line}</p>
                    <Link
                      href={itemOf(base, 'work', item.slug)}
                      className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 font-medium text-background text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
                    >
                      {words.open.replace('{name}', item.name)}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid">
              {items.map((item, index) => (
                <div key={item.slug} aria-hidden={index !== on} className="col-start-1 row-start-1">
                  <div
                    className={cn(
                      'transition-opacity duration-300 motion-reduce:transition-none',
                      index !== on && 'opacity-0',
                    )}
                  >
                    <System parts={item.parts} live={index === on} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
