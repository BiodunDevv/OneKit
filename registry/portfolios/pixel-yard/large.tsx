'use client';

import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { itemOf } from '../shared/paths';
import { Photo } from '../shared/photo';
import { useStill } from '../shared/still';
import type { PageProps } from './cards';
import { page } from './header';
import type { YardProject } from './types';

const side = 'max(1rem, (100vw - 80rem) / 2 + 1rem)';

export function LargeProject({ item, base, link: Link }: PageProps & { item: YardProject }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'start start'] });
  const left = useTransform(scrollYProgress, (now) => (1 - Math.min(1, now / 0.94)) ** 2);
  const clipPath = useTransform(
    left,
    (part) =>
      `inset(${(part * 17).toFixed(3)}% calc(${side} * ${Math.min(1, part * 3).toFixed(4)} + ${(part * 19).toFixed(3)}%) round ${(28 * Math.min(1, part * 6)).toFixed(2)}px)`,
  );
  const scale = useTransform(left, [1, 0], [1.3, 1]);
  const screen = useTransform(left, [1, 0], [0.66, 1]);
  return (
    <article className="group relative">
      <div ref={box} className="relative h-[74svh] min-h-[30rem] lg:h-svh">
        <motion.div
          style={still ? undefined : { clipPath }}
          className="absolute inset-0 overflow-hidden bg-muted"
        >
          <motion.div style={still ? undefined : { scale }} className="size-full">
            <Photo photo={item.photo} sizes="100vw" />
          </motion.div>
          <motion.div
            style={still ? undefined : { scale: screen }}
            className="absolute inset-0 grid place-items-center lg:[&>*]:w-[clamp(0px,62%,60rem)] lg:[&>*[data-tall]]:w-[min(24%,36svh)]"
          >
            {item.screen}
          </motion.div>
        </motion.div>
      </div>
      <div
        className={`${page} grid items-start gap-x-16 gap-y-3 pt-8 lg:grid-cols-[1fr_1fr_auto] lg:pt-10`}
      >
        <h3 className="font-semibold text-4xl tracking-[-0.035em] sm:text-5xl">
          <Link
            href={itemOf(base, 'projects', item.slug)}
            className="outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:-outline-offset-4"
          >
            {item.name}
          </Link>
        </h3>
        <p className="max-w-md text-pretty text-lg text-muted-foreground">
          {item.line} {item.kind}, {item.year}.
        </p>
        <ArrowRight
          aria-hidden="true"
          className="size-9 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none max-lg:hidden rtl:rotate-180"
        />
      </div>
    </article>
  );
}
