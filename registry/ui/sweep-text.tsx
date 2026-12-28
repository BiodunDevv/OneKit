'use client';

import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface SweepTextProps {
  /** One phrase, or several to take turns. */
  text: string | string[];
  /** Seconds for one pass of light. */
  duration?: number;
  /** Seconds a phrase rests before the next. */
  rest?: number;
  className?: string;
}

export function SweepText({ text, duration = 1.4, rest = 1.6, className }: SweepTextProps) {
  const phrases = Array.isArray(text) ? text : [text];
  const count = phrases.length;
  const [at, setAt] = useState(0);
  const still = useReducedMotion();
  const sweep = useMotionValue(0);
  const position = useTransform(sweep, (value) => `${100 - value * 100}% 0`);

  useEffect(() => {
    if (still) {
      sweep.set(1);
      return;
    }
    sweep.set(0);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const run = animate(sweep, 1, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        if (count > 1) timer = setTimeout(() => setAt((at + 1) % count), rest * 1000);
      },
    });
    return () => {
      run.stop();
      clearTimeout(timer);
    };
  }, [at, count, duration, rest, still, sweep]);

  return (
    <span className={cn('inline-block', className)}>
      <span className="sr-only">{phrases.join(', ')}</span>
      <motion.span
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(100deg, var(--foreground) 34%, var(--ember-from) 42%, var(--ember-via) 50%, var(--ember-to) 56%, transparent 66%)',
          backgroundSize: '300% 100%',
          backgroundPosition: position,
        }}
        className="inline-block bg-clip-text pb-[0.1em] text-transparent"
      >
        {phrases[at] ?? phrases[0]}
      </motion.span>
    </span>
  );
}
