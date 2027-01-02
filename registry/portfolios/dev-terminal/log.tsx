'use client';

import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import type { DevTerminalContent } from './types';

export function Log({ items }: { items: DevTerminalContent['history'] }) {
  const box = useRef<HTMLOListElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.75', 'end 0.6'] });
  const drawn = still ? undefined : { pathLength: scrollYProgress };
  return (
    <ol ref={box} className="relative">
      <svg
        viewBox="0 0 40 400"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute top-0 left-0 h-full w-10 overflow-visible"
      >
        <path
          d="M8 10V400M8 110C8 150 30 130 30 170V250C30 290 8 270 8 310"
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-border [stroke-width:2]"
        />
        <motion.path
          d="M8 10V400"
          vectorEffect="non-scaling-stroke"
          style={drawn}
          className="fill-none stroke-primary [stroke-width:2]"
        />
        <motion.path
          d="M8 110C8 150 30 130 30 170V250C30 290 8 270 8 310"
          vectorEffect="non-scaling-stroke"
          style={drawn}
          className="fill-none stroke-primary [stroke-width:2]"
        />
      </svg>
      {items.map((item, index) => (
        <li key={`${item.years}${item.place}`} className="relative ps-16 pb-12 last:pb-0">
          <span
            aria-hidden="true"
            className={cn(
              'absolute top-2 left-0 size-4 rounded-full border-4 border-background outline-2 outline-primary',
              index ? 'bg-background' : 'bg-primary',
            )}
          />
          <p className="font-mono text-muted-foreground text-sm">{item.years}</p>
          <h3 className="mt-1.5 font-semibold text-xl tracking-tight sm:text-2xl">
            {item.role}, {item.place}
          </h3>
          <p className="mt-1.5 max-w-prose text-pretty text-lg text-muted-foreground">
            {item.about}
          </p>
        </li>
      ))}
    </ol>
  );
}
