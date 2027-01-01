'use client';

import { type MotionValue, motion, useMotionTemplate, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from './still';

export const ease = (part: number) => (part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2);

export const between = (from: number, to: number) => (now: number) =>
  Math.min(1, Math.max(0, (now - from) / (to - from)));

export function useStage(from: `start ${number}` = 'start 0.75') {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: [from, 'end end'] });
  return { box, still, now: scrollYProgress };
}

export function Pan({
  now,
  children,
  className,
}: {
  now?: MotionValue<number>;
  children: ReactNode;
  className?: string;
}) {
  const own = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: own, offset: ['start 0.6', 'end 0.3'] });
  const part = useTransform(now ?? scrollYProgress, (value) => ease(between(0.3, 0.95)(value)));
  const transform = useMotionTemplate`translate3d(calc(var(--pan) * ${part}), 0, 0)`;
  return (
    <div
      ref={own}
      tabIndex={still ? 0 : undefined}
      className={cn(
        'overflow-hidden [--pan:0px] max-sm:[--pan:calc(100vw-2rem-42rem)] motion-reduce:max-sm:overflow-x-auto',
        className,
      )}
    >
      <motion.div className="max-sm:w-[42rem]" style={still ? undefined : { transform }}>
        {children}
      </motion.div>
    </div>
  );
}
