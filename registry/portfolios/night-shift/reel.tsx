'use client';

import { ArrowRight } from 'lucide-react';
import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { focus, itemOf } from '../shared/paths';
import { Rise } from '../shared/rise';
import { useStill } from '../shared/still';
import { type PageProps, page, Two, title } from './header';
import type { NightShiftProject } from './types';

const small = 'size-full sm:[&_[data-tall]]:w-[30%]';

export function Cards({
  level: Title = 'h3',
  content,
  base,
  link: Link,
  className,
}: PageProps & { level?: 'h2' | 'h3'; className?: string }) {
  return (
    <ul className={cn('grid gap-x-6 gap-y-16 lg:grid-cols-2 lg:gap-y-24', className)}>
      {content.projects.map((item, index) => (
        <li key={item.slug}>
          <Rise delay={(index % 2) * 90} className="group relative">
            <div
              data-part="picture"
              className="aspect-[6/5] overflow-hidden rounded-3xl bg-muted lg:aspect-[4/3]"
            >
              <div className="size-full transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none">
                <div className={small}>{item.picture}</div>
              </div>
            </div>
            <Title className="mt-6 font-semibold text-3xl tracking-[-0.04em] sm:text-4xl">
              <Link
                href={itemOf(base, 'work', item.slug)}
                className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-4"
              >
                {item.name}
              </Link>
            </Title>
            <p className="mt-2 max-w-md text-pretty text-lg">{item.line}</p>
            <p className="mt-2 text-muted-foreground">
              {item.who}, {item.year}
            </p>
          </Rise>
        </li>
      ))}
    </ul>
  );
}

function Side({
  item,
  place,
  turn,
}: {
  item: NightShiftProject;
  place: number;
  turn: MotionValue<number>;
}) {
  const transform = useTransform(
    turn,
    (now) =>
      `translateZ(-50cqh) rotateX(${Math.max(-1, Math.min(1, now - place)) * 90}deg) translateZ(50cqh)`,
  );
  const visibility = useTransform(turn, (now) =>
    Math.abs(now - place) < 0.995 ? 'visible' : 'hidden',
  );
  return (
    <motion.div
      data-part="picture"
      style={{ transform, visibility }}
      className="absolute inset-0 overflow-hidden rounded-3xl bg-muted backface-hidden"
    >
      <div className={small}>{item.picture}</div>
    </motion.div>
  );
}

export function Reel(props: PageProps) {
  const { content, base, link: Link } = props;
  const { projects, words } = content;
  const box = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const turn = useTransform(scrollYProgress, (part) => {
    const all = Math.min(projects.length - 0.001, part * projects.length);
    const whole = Math.floor(all);
    if (whole >= projects.length - 1) return projects.length - 1;
    const rest = Math.max(0, (all - whole - 0.55) / 0.45);
    return whole + rest * rest * (3 - 2 * rest);
  });
  useMotionValueEvent(turn, 'change', (value) => setNow(Math.round(value)));

  const heading = (
    <h2 id="work-title" className={title}>
      <Two text={words.workTitle} />
    </h2>
  );

  return (
    <section aria-labelledby="work-title" className="bg-background">
      <div className={cn(page, 'pt-24 pb-24 lg:pt-36', !still && 'lg:hidden')}>
        {heading}
        <Cards {...props} className="mt-14" />
      </div>
      {still ? null : (
        <div
          ref={box}
          style={{ height: `${projects.length * 90 + 60}svh` }}
          className="relative max-lg:hidden"
        >
          <div className="sticky top-0 h-svh">
            <div
              className={`${page} grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] items-center gap-16 pt-16`}
            >
              <div className="self-center">
                <h2 className="mb-10 text-balance font-semibold text-4xl leading-[1.04] tracking-[-0.045em] xl:text-5xl">
                  <Two text={words.workTitle} />
                </h2>
                <ol>
                  {projects.map((item, index) => {
                    const on = index === now;
                    return (
                      <li key={item.slug} className="border-border border-t py-5 last:border-b">
                        <Link
                          href={itemOf(base, 'work', item.slug)}
                          className={`${focus} group block`}
                        >
                          <span
                            className={cn(
                              'flex items-center justify-between font-semibold text-3xl tracking-[-0.04em] transition-colors duration-300 xl:text-4xl',
                              !on && 'text-muted-foreground group-hover:text-foreground',
                            )}
                          >
                            {item.name}
                            <ArrowRight
                              aria-hidden="true"
                              className={cn(
                                'size-6 transition-[opacity,translate] duration-300 rtl:rotate-180',
                                !on && '-translate-x-3 opacity-0',
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
                              on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0',
                            )}
                          >
                            <span className="overflow-hidden">
                              <span className="block pt-2 text-pretty text-lg">{item.line}</span>
                              <span className="mt-1 block text-muted-foreground">
                                {item.who}, {item.year}
                              </span>
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="relative h-[min(70svh,44rem)] [container-type:size] [perspective:180cqh]">
                {projects.map((item, place) => (
                  <Side key={item.slug} item={item} place={place} turn={turn} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
