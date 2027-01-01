'use client';

import { ArrowUpRight } from 'lucide-react';
import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { itemOf } from '../shared/paths';
import { useStill } from '../shared/still';
import type { PageProps } from './home';
import type { DaybreakProject } from './types';

function Sheet({
  item,
  place,
  count,
  part,
  base,
  link: Link,
}: {
  item: DaybreakProject;
  place: number;
  count: number;
  part: MotionValue<number>;
} & Pick<PageProps, 'base' | 'link'>) {
  const still = useStill();
  const scale = useTransform(
    part,
    [(place + 0.35) / count, Math.min(1, (place + 1.2) / count)],
    [1, place === count - 1 ? 1 : 0.93],
  );
  return (
    <li className="motion-safe:lg:sticky motion-safe:lg:top-3">
      <motion.div
        style={still ? undefined : { scale }}
        data-part="picture"
        className="group relative isolate h-[36rem] origin-top overflow-hidden rounded-3xl bg-muted sm:h-[40rem] lg:h-[calc(100svh-1.5rem)] lg:max-h-[56rem] lg:min-h-[34rem] max-lg:[&>div:first-child>div]:items-start max-lg:[&_[data-tall]]:w-[15rem] max-lg:[&_[data-tall]]:translate-y-10 max-lg:[&_[data-part=screen]:not([data-tall])]:mt-16 max-lg:[&_[data-part=screen]:not([data-tall])]:w-[88%] lg:[&_[data-part=screen]]:transition-[translate] lg:[&_[data-part=screen]]:duration-700 lg:[&_[data-part=screen]]:ease-[cubic-bezier(0.16,1,0.3,1)] lg:[&_[data-part=screen]:not([data-tall])]:w-[48%] lg:[&_[data-part=screen]:not([data-tall])]:translate-x-[40%] lg:[&_[data-tall]]:w-[min(21%,20rem)] lg:[&_[data-tall]]:translate-x-[105%]"
      >
        {item.picture}
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-background lg:inset-x-auto lg:bottom-5 lg:left-5 lg:w-[27rem]">
          <div data-part="panel" className="rounded-2xl bg-background p-5 text-foreground sm:p-7">
            <h3 className="font-semibold text-3xl tracking-[-0.035em] sm:text-5xl">
              <Link
                href={itemOf(base, 'work', item.slug)}
                className="outline-none after:absolute after:-inset-[200rem] after:z-10 focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-8"
              >
                {item.name}
              </Link>
            </h3>
            <p className="mt-3 text-pretty text-lg leading-snug">{item.line}</p>
            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="text-muted-foreground text-sm">
                {item.role}, {item.year}
              </p>
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full bg-foreground text-background transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
              >
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </li>
  );
}

export function Stack({ content, base, link }: PageProps) {
  const box = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  return (
    <ul ref={box} className="grid gap-3 px-2 sm:px-3">
      {content.projects.map((item, place) => (
        <Sheet
          key={item.slug}
          item={item}
          place={place}
          count={content.projects.length}
          part={scrollYProgress}
          base={base}
          link={link}
        />
      ))}
    </ul>
  );
}
