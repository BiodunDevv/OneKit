'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';

const shapes = {
  highlight: { d: 'M2 56 C 24 50, 52 60, 98 50', width: 62 },
  underline: { d: 'M2 92 C 30 84, 62 96, 98 87 M 8 98 C 40 92, 66 100, 92 95', width: 2 },
  circle: {
    d: 'M54 4 C 14 2, -2 30, 3 56 C 8 92, 46 101, 72 94 C 98 86, 106 50, 94 26 C 84 8, 60 0, 36 8',
    width: 2,
  },
  box: { d: 'M3 6 L 97 3 L 98 95 L 2 97 L 4 2', width: 2 },
  strike: { d: 'M1 55 C 32 48, 66 58, 99 46', width: 2 },
};

const tones = {
  ember: 'text-ember-via',
  primary: 'text-primary',
  success: 'text-success',
  danger: 'text-destructive',
};

export interface HandDrawnMarksProps {
  children: ReactNode;
  mark?: keyof typeof shapes;
  /** A theme colour, so it follows light, dark and your palette. */
  tone?: keyof typeof tones;
  delay?: number;
  className?: string;
}

export function HandDrawnMarks({
  children,
  mark = 'highlight',
  tone = 'ember',
  delay = 0,
  className,
}: HandDrawnMarksProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  const shape = shapes[mark];

  return (
    <span ref={ref} className={cn('relative isolate inline-block px-1', className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className={cn(
          'pointer-events-none absolute -inset-y-0.5 inset-x-0 h-[calc(100%+0.25rem)] w-full overflow-visible',
          mark === 'highlight' ? '-z-10 opacity-35' : '',
          tones[tone],
        )}
      >
        <motion.path
          d={shape.d}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect={mark === 'highlight' ? undefined : 'non-scaling-stroke'}
          strokeWidth={shape.width}
          initial={{ pathLength: still ? 1 : 0, opacity: still ? 1 : 0 }}
          animate={seen ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: still ? 0 : 0.7, delay, ease: 'easeInOut' }}
        />
      </svg>
      {children}
    </span>
  );
}
