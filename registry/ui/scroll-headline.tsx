'use client';

import {
  animate,
  type MotionValue,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { type ElementType, type RefObject, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface ScrollHeadlineProps {
  text: string;
  as?: ElementType;
  scrub?: boolean;
  container?: RefObject<HTMLElement | null>;
  duration?: number;
  delay?: number;
  once?: boolean;
  className?: string;
}

function Word({
  children,
  progress,
  from,
  to,
}: {
  children: string;
  progress: MotionValue<number>;
  from: number;
  to: number;
}) {
  const filter = useTransform(progress, (value) => {
    const left = 1 - Math.min(1, Math.max(0, (value - from) / (to - from)));
    return left ? `blur(${(left * 0.5).toFixed(3)}em)` : 'none';
  });
  return (
    <motion.span style={{ filter }} className="inline-block">
      {children}
    </motion.span>
  );
}

export function ScrollHeadline({
  text,
  as: Comp = 'p',
  scrub = false,
  container,
  duration = 1.6,
  delay = 0,
  once = true,
  className,
}: ScrollHeadlineProps) {
  const ref = useRef<HTMLElement>(null);
  const id = `gooey${useId().replace(/\W/g, '')}`;
  const still = useReducedMotion();
  const seen = useInView(ref, { once, amount: 0.4, root: container });
  const played = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    container,
    offset: ['start 0.95', 'end 0.55'],
  });
  const progress = scrub && !still ? scrollYProgress : played;
  const [formed, setFormed] = useState(false);
  const words = text.split(/\s+/).filter(Boolean);
  const spread = 0.5 / Math.max(1, words.length - 1);

  useMotionValueEvent(progress, 'change', (value) => setFormed(value >= 1));

  useEffect(() => {
    if (still) {
      played.set(1);
      setFormed(true);
      return;
    }
    if (scrub) return;
    if (!seen) {
      played.set(0);
      return;
    }
    const run = animate(played, 1, { duration, delay, ease: [0.22, 0.6, 0.3, 1] });
    return () => run.stop();
  }, [still, scrub, seen, played, duration, delay]);

  return (
    <Comp
      ref={ref}
      data-slot="scroll-headline"
      className={cn('relative text-balance', className)}
      style={formed ? undefined : { filter: `url(#${id})` }}
    >
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={id} x="-10%" y="-20%" width="120%" height="140%">
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
          />
        </filter>
      </svg>
      {words.map((word, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: Words repeat and never change order.
        <span key={index}>
          <Word progress={progress} from={index * spread} to={index * spread + 0.5}>
            {word}
          </Word>{' '}
        </span>
      ))}
    </Comp>
  );
}
