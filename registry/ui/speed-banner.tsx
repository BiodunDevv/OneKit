'use client';

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface SpeedBannerProps {
  /** Words or pictures that repeat across the row. */
  children: ReactNode;
  /** Percent of one copy moved each second. */
  speed?: number;
  /** Move to the right instead of the left. */
  reverse?: boolean;
  className?: string;
}

export function SpeedBanner({ children, speed = 4, reverse, className }: SpeedBannerProps) {
  const offset = useMotionValue(0);
  const direction = useRef(reverse ? 1 : -1);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const x = useTransform(
    offset,
    (value) => `${((((value % 25) - 25) % 25) as number).toFixed(3)}%`,
  );

  useAnimationFrame((_, delta) => {
    if (still) return;
    const scrolled = velocity.get();
    if (Math.abs(scrolled) > 20) direction.current = Math.sign(scrolled) * (reverse ? 1 : -1);
    const boost = 1 + Math.min(Math.abs(scrolled) / 300, 5);
    offset.set(offset.get() + direction.current * speed * boost * (delta / 1000));
  });

  return (
    <div className={cn('w-full overflow-hidden whitespace-nowrap', className)}>
      <motion.div style={{ x }} className="flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy > 0 || undefined}
            className="flex shrink-0 items-center"
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
