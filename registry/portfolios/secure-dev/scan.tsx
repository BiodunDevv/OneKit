'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { Scene } from './scene';
import type { SceneName } from './scenes';

export function Scan({
  name,
  wide = 520,
  tall = 620,
  className,
}: {
  name: SceneName;
  wide?: number;
  tall?: number;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.85', 'end 0.75'] });
  const outer = useTransform(scrollYProgress, (part) => `translate3d(0,${(part - 1) * 100}%,0)`);
  const inner = useTransform(scrollYProgress, (part) => `translate3d(0,${(1 - part) * 100}%,0)`);
  const opacity = useTransform(scrollYProgress, [0, 0.02, 0.96, 1], [0, 1, 1, 0]);
  return (
    <div ref={box} className={cn('relative overflow-hidden bg-muted', className)}>
      <motion.div
        style={still ? undefined : { transform: outer }}
        className="size-full overflow-hidden will-change-transform"
      >
        <motion.div
          style={still ? undefined : { transform: inner }}
          className="size-full will-change-transform"
        >
          <Scene name={name} wide={wide} tall={tall} />
        </motion.div>
        {still ? null : (
          <motion.span
            aria-hidden="true"
            style={{ opacity }}
            className="absolute inset-x-0 bottom-0 h-1 bg-foreground"
          />
        )}
      </motion.div>
    </div>
  );
}
