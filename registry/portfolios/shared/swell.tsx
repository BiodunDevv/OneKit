'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from './still';

export interface SwellProps {
  children: ReactNode;
  from?: number;
  origin?: string;
  className?: string;
}

export function Swell({ children, from = 0.7, origin = '50% 50%', className }: SwellProps) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'start 0.1'] });
  const scale = useTransform(scrollYProgress, (now) => 1 - (1 - from) * (1 - now) ** 2);
  return (
    <div ref={box} className={className}>
      <motion.div
        style={still ? undefined : { scale, transformOrigin: origin }}
        className={cn('size-full', !still && 'will-change-transform')}
      >
        {children}
      </motion.div>
    </div>
  );
}
