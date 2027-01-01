'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from './still';

export interface DriftProps {
  children: ReactNode;
  className?: string;
}

export function Drift({ children, className }: DriftProps) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  return (
    <div ref={box} className={cn('overflow-hidden', className)}>
      <motion.div className="size-full" style={still ? undefined : { y, scale: 1.14 }}>
        {children}
      </motion.div>
    </div>
  );
}
