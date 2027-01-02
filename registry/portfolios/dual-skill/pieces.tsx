'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import { itemOf } from '../shared/paths';
import { Rise } from '../shared/rise';
import { useStill } from '../shared/still';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Devices } from './devices';
import { type PageProps, page } from './header';
import { icons, poster } from './style';

function Doors({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.9', 'center 0.6'] });
  const eased = useTransform(scrollYProgress, (value) => 1 - (1 - value) ** 3);
  const up = useTransform(eased, (value) => `translate3d(0,${value * -102}%,0)`);
  const down = useTransform(eased, (value) => `translate3d(0,${value * 102}%,0)`);
  return (
    <div ref={box} className={cn('relative overflow-hidden', className)}>
      {children}
      {still ? null : (
        <div aria-hidden="true" className="pointer-events-none">
          <motion.div
            style={{ transform: up }}
            className="absolute inset-y-0 left-0 w-[calc(50%+1px)] bg-(--glaze) will-change-transform"
          />
          <motion.div
            style={{ transform: down }}
            className="absolute inset-y-0 right-0 w-1/2 bg-foreground will-change-transform"
          />
        </div>
      )}
    </div>
  );
}

export function Pieces({ content, base, link: Link }: PageProps) {
  const { home, projects, sides, words } = content;
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16">
      <div style={turned} className="bg-background text-foreground">
        <div
          className={cn(
            page,
            'grid items-end gap-x-16 gap-y-5 py-16 lg:grid-cols-[7fr_4fr] lg:pt-28 lg:pb-16',
          )}
        >
          <Big id="work-title" lines={home.work.title} className="text-[clamp(3rem,9vw,9rem)]" />
          <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">
            {home.work.text}
          </p>
        </div>
        <ul>
          {projects.map((item, index) => {
            const own = sides[1].id === item.side ? 1 : 0;
            const other = sides[own ? 0 : 1];
            const Icon = icons[sides[own].craft];
            return (
              <li key={item.slug} className="border-border border-t">
                <article
                  className={cn(
                    page,
                    'grid items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-[5fr_8fr] lg:py-20',
                    index % 2 && 'lg:grid-cols-[8fr_5fr]',
                  )}
                >
                  <Rise className={cn(index % 2 && 'lg:order-2')}>
                    <p className="flex items-center gap-2 font-medium text-sm">
                      <Icon aria-hidden="true" className="size-4" />
                      {sides[own].job}, {item.year}
                    </p>
                    <h3
                      className={cn(
                        poster,
                        'mt-3 text-[clamp(2.75rem,5.6vw,5.5rem)] leading-[1.04]',
                      )}
                    >
                      {item.name}
                    </h3>
                    <p className="mt-4 max-w-md text-pretty text-lg">{item.line}</p>
                    <div className="mt-6 border-border border-t pt-5">
                      <p className="font-medium text-sm">
                        {words.other.replace('{job}', other.job.toLowerCase())}
                      </p>
                      <p className="mt-1.5 max-w-md text-pretty text-muted-foreground">
                        {item.other}
                      </p>
                    </div>
                    <Link
                      href={itemOf(base, 'work', item.slug)}
                      className="mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-5.5 font-medium text-background text-sm transition-[scale] duration-150 active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
                    >
                      {words.open.replace('{name}', item.name)}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </Rise>
                  <Doors className="grid place-items-center rounded-3xl bg-muted px-4 py-8 sm:px-10 sm:py-12">
                    <Devices item={item} />
                  </Doors>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
