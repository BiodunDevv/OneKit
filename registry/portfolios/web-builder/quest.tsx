'use client';

import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { Blocks, stepped } from './blocks';
import { Sprite } from './sprite';
import type { WebBuilderContent } from './types';

export function Quest({ content }: { content: WebBuilderContent }) {
  const { people, steps } = content;
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.72', 'start 0.12'] });
  const walk = useTransform(scrollYProgress, (part) => Math.round(part * 96) / 96);
  const left = useTransform(walk, (part) => `${part * 100}%`);
  const hop = useTransform(walk, (part) => (Math.round(part * 48) % 2 ? '-0.375rem' : '0rem'));
  useMotionValueEvent(walk, 'change', (part) =>
    setReached(Math.floor(part * (steps.length - 1) + 0.08)),
  );
  const on = still ? steps.length : reached;
  return (
    <div ref={box}>
      <div aria-hidden="true" className="relative mx-[calc(12.5%-0.75rem)] mb-8 h-24 max-lg:hidden">
        <span className="absolute inset-x-0 bottom-3 h-1.5 bg-[repeating-linear-gradient(90deg,var(--border)_0_0.75rem,transparent_0.75rem_1.5rem)]" />
        {steps.map((step, index) => (
          <span
            key={step.id}
            style={{ insetInlineStart: `${(index / (steps.length - 1)) * 100}%` }}
            className={cn(
              'absolute bottom-1.5 size-4.5 -translate-x-1/2 border-4 border-background transition-colors duration-150 rtl:translate-x-1/2',
              index <= on ? 'bg-primary' : 'bg-muted-foreground',
            )}
          />
        ))}
        {still ? null : (
          <motion.span
            style={{ insetInlineStart: left, y: hop }}
            className="absolute bottom-7 -ms-7 block size-14"
          >
            <Sprite rows={people[0]?.picture ?? []} className="size-full" />
            <span className="absolute inset-x-3 top-full flex justify-between">
              <span className="h-1.5 w-2 bg-foreground" />
              <span className="h-1.5 w-2 bg-foreground" />
            </span>
          </motion.span>
        )}
      </div>
      <ol className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className={cn(
              'transition-[translate] duration-300 [transition-timing-function:steps(4)] motion-reduce:transition-none',
              index > on && 'lg:translate-y-6',
            )}
          >
            <div style={stepped}>
              <Blocks className="aspect-[4/3] bg-muted">{step.picture}</Blocks>
            </div>
            <h3 className="mt-5 font-semibold text-2xl tracking-tight">{step.title}</h3>
            <p className="mt-2 text-pretty text-muted-foreground leading-relaxed">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
