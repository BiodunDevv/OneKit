'use client';

import { motion, useInView, useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export type SquiggleShape = 'swoop' | 'wave' | 'loop' | 'bounce' | 'zigzag';
export type SquiggleDirection =
  'right' | 'down-right' | 'down' | 'down-left' | 'left' | 'up-left' | 'up' | 'up-right';

export interface SquiggleArrowProps
  extends Omit<ComponentPropsWithRef<'span'>, 'children' | 'color'> {
  shape?: SquiggleShape;
  direction?: SquiggleDirection;
  flip?: boolean;
  size?: number;
  weight?: number;
  seconds?: number;
  delay?: number;
  label?: string;
}

const lines: Record<SquiggleShape, { line: string; head: string }> = {
  swoop: {
    line: 'M5 42C22 17 52 7 80 17c13 5 24 14 32 25',
    head: 'M98.500 39.500c5 2.500 9.500 3 14 3.200.700-5 .300-10.500-1.500-16.200',
  },
  wave: {
    line: 'M4 33c9-13 17-14 24-2s16 13 24 0 17-13 25 0c7 11 18 9 35-1',
    head: 'M98 21.500c5 3.500 10 6.300 15 8.500-3.500 4-7 8.500-10 14',
  },
  loop: {
    line: 'M4 39c17 4 36 1 47-10C58 21 55 9 45 11c-11 2-9 21 6 26 20 6 42 1 61-8',
    head: 'M97 23c5.500 2 10.500 4 15.500 5.700-3 4.300-5.700 9-8 14.800',
  },
  bounce: {
    line: 'M4 42C9 21 20 15 28 20s9 14 11 23c5-15 14-20 21-16s8 9 10 16c6-13 21-18 42-16',
    head: 'M99 18c5 3.500 9.500 6.200 14 8.800-4.500 3.500-8.500 7.500-12 12.700',
  },
  zigzag: {
    line: 'M4 38 21 18l13 23 16-23 13 22 15-18c10 4 21 6 34 6.500',
    head: 'M100 17.500c4 4.500 8.500 8 12.500 11-5 2.700-9.500 6-13.500 10.500',
  },
};

const turns: Record<SquiggleDirection, number> = {
  right: 0,
  'down-right': 45,
  down: 90,
  'down-left': 135,
  left: 180,
  'up-left': 225,
  up: 270,
  'up-right': 315,
};

export function SquiggleArrow({
  shape = 'swoop',
  direction = 'right',
  flip = false,
  size = 120,
  weight = 3.5,
  seconds = 0.7,
  delay = 0,
  label,
  className,
  style,
  ...props
}: SquiggleArrowProps) {
  const root = useRef<HTMLSpanElement>(null);
  const seen = useInView(root, { once: true, amount: 0.6 });
  const still = useReducedMotion() ?? false;
  const [run, setRun] = useState(0);
  const { line, head } = lines[shape];
  const draw = (length: number, wait: number) => ({
    initial: still ? false : { pathLength: 0, opacity: 0 },
    animate: seen || still ? { pathLength: 1, opacity: 1 } : undefined,
    transition: {
      pathLength: { duration: length, delay: wait, ease: [0.45, 0.05, 0.25, 1] as const },
      opacity: { duration: 0.01, delay: wait },
    },
  });

  return (
    <span
      {...props}
      ref={root}
      data-slot="squiggle-arrow"
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      onPointerEnter={(event) => {
        props.onPointerEnter?.(event);
        if (event.pointerType === 'mouse') setRun(run + 1);
      }}
      className={cn('inline-block shrink-0 text-foreground', className)}
      style={{
        width: size,
        transform: `rotate(${turns[direction]}deg)${flip ? ' scaleY(-1)' : ''}`,
        ...style,
      }}
    >
      <svg
        key={run}
        aria-hidden="true"
        viewBox="0 0 118 54"
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="block w-full overflow-visible"
      >
        <motion.path d={line} {...draw(seconds, run ? 0 : delay)} />
        <motion.path d={head} {...draw(seconds * 0.35, (run ? 0 : delay) + seconds * 0.92)} />
      </svg>
    </span>
  );
}
