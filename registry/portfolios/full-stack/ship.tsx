'use client';

import { motion, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { page, Two, title } from './header';
import type { FullStackContent } from './types';

function Terminal({ lines }: { lines: string[] }) {
  return (
    <div className="grid content-start gap-1 font-mono text-[13px] leading-6 sm:text-sm">
      {lines.map((line, index) => (
        <p
          // biome-ignore lint/suspicious/noArrayIndexKey: the lines never change places
          key={index}
          style={{ transitionDelay: `${index * 110}ms` }}
          className={cn(
            'min-h-6 transition-opacity duration-300 motion-safe:starting:opacity-0',
            line.startsWith('$') ? 'font-semibold' : 'opacity-80',
          )}
        >
          {line}
        </p>
      ))}
    </div>
  );
}

export function Ship({ content }: { content: FullStackContent }) {
  const { ship, words } = content;
  const list = useRef<HTMLOListElement>(null);
  const [now, setNow] = useState(0);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.55', 'end 0.55'] });
  const shown = ship[now];

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const watch = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setNow(items.indexOf(entry.target as HTMLElement));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const item of items) watch.observe(item);
    return () => watch.disconnect();
  }, []);

  return (
    <section aria-labelledby="ship-title" className="border-border border-t">
      <div className={`${page} grid gap-x-16 gap-y-12 py-24 lg:grid-cols-2 lg:py-36`}>
        <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
          <div>
            <h2 id="ship-title" className={title}>
              <Two text={words.ship} />
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-lg text-muted-foreground">
              {words.shipAbout}
            </p>
          </div>
          <div
            aria-hidden="true"
            className="h-64 rounded-3xl bg-foreground p-7 text-background max-lg:hidden"
          >
            {shown ? <Terminal key={shown.id} lines={shown.lines} /> : null}
          </div>
        </div>
        <div className="relative">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-border" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: still ? 1 : scrollYProgress }}
            className="absolute inset-y-0 left-0 w-0.5 origin-top bg-primary"
          />
          <ol ref={list}>
            {ship.map((step, index) => (
              <li
                key={step.id}
                className="flex flex-col justify-center py-8 ps-8 lg:min-h-[46svh] lg:ps-14"
              >
                <h3
                  className={cn(
                    'font-medium text-3xl tracking-[-0.035em] transition-colors duration-300 sm:text-4xl',
                    index > now && !still && 'lg:text-muted-foreground',
                  )}
                >
                  {step.title}
                </h3>
                <p className="mt-3 max-w-md text-pretty text-lg text-muted-foreground">
                  {step.text}
                </p>
                <div className="mt-6 rounded-2xl bg-foreground p-5 text-background lg:hidden">
                  <Terminal lines={step.lines} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
