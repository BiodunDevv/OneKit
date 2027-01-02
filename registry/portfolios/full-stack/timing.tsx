'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useStill } from '../shared/still';
import type { FullStackContent } from './types';

type Part = FullStackContent['timing'][number];

function Bar({ part, all, now }: { part: Part; all: number; now: MotionValue<number> }) {
  const still = useStill();
  const scaleX = useTransform(now, (value) =>
    Math.min(1, Math.max(0, (value * all - part.from) / part.long)),
  );
  return (
    <li className="grid items-center gap-x-8 gap-y-3 border-border border-b py-6 lg:grid-cols-[16rem_1fr] lg:py-7">
      <div className="flex items-baseline justify-between gap-4 lg:block">
        <p className="font-medium text-xl tracking-[-0.02em]">{part.name}</p>
        <p className="font-mono text-muted-foreground text-sm">{part.long} ms</p>
      </div>
      <div>
        <div aria-hidden="true" className="relative h-9 bg-muted">
          <motion.span
            style={{
              left: `${(part.from / all) * 100}%`,
              width: `${(part.long / all) * 100}%`,
              scaleX: still ? 1 : scaleX,
            }}
            className="absolute inset-y-0 min-w-1 origin-left bg-primary"
          />
        </div>
        <p className="mt-3 max-w-prose text-pretty text-muted-foreground">{part.text}</p>
      </div>
    </li>
  );
}

export function Timing({ content }: { content: FullStackContent }) {
  const { timing } = content;
  const box = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.75', 'end 0.7'] });
  const all = Math.max(...timing.map((part) => part.from + part.long));
  return (
    <ol ref={box} className="border-border border-t">
      {timing.map((part) => (
        <Bar key={part.name} part={part} all={all} now={scrollYProgress} />
      ))}
    </ol>
  );
}
