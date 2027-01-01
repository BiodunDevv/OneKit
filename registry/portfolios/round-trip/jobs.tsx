'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { itemOf } from '../shared/paths';
import { useStill } from '../shared/still';
import type { PageProps } from './header';
import type { RoundTripProject } from './types';

export const layersOf = (item: RoundTripProject) => [
  ...new Set(item.built.map(({ layer }) => layer)),
];

function Job({
  item,
  level: Title = 'h3',
  content,
  base,
  link: Link,
}: PageProps & { item: RoundTripProject; level?: 'h2' | 'h3' }) {
  const box = useRef<HTMLLIElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.95', 'start 0.35'] });
  const clipPath = useTransform(scrollYProgress, (part) => {
    const left = (1 - part) * 50;
    return `inset(${left * 0.35}% ${left * 0.42}% round var(--radius-3xl))`;
  });
  return (
    <li ref={box} className="group relative grid items-center gap-x-14 gap-y-7 lg:grid-cols-12">
      <motion.div
        data-part="picture"
        style={still ? undefined : { clipPath }}
        className="aspect-[6/5] overflow-hidden rounded-3xl bg-muted sm:aspect-[3/2] lg:col-span-8"
      >
        <div className="size-full transition-[scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none sm:[&_[data-tall]]:w-[27%]">
          {item.picture}
        </div>
      </motion.div>
      <div className="lg:col-span-4">
        <p className="text-muted-foreground">
          {item.who}, {item.year}
        </p>
        <Title className="mt-2 font-medium text-4xl tracking-[-0.04em] sm:text-5xl">
          <Link
            href={itemOf(base, 'work', item.slug)}
            className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-4"
          >
            {item.name}
          </Link>
        </Title>
        <p className="mt-4 text-pretty text-lg">{item.line}</p>
        <ul className="mt-7 border-border border-t">
          {layersOf(item).map((layer) => (
            <li key={layer} className="border-border border-b py-2.5 text-sm">
              {content.words.layers[layer]}
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="mt-7 grid size-12 place-items-center rounded-full bg-foreground text-background transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
        >
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </li>
  );
}

export function Jobs({ level, ...props }: PageProps & { level?: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-y-24 lg:gap-y-36">
      {props.content.projects.map((item) => (
        <Job key={item.slug} item={item} level={level} {...props} />
      ))}
    </ul>
  );
}
