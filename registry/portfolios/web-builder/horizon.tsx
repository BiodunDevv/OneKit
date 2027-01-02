'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { useStill } from '../shared/still';

export function Horizon({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], ['55%', '0%']);
  return (
    <div ref={box} className="overflow-hidden border-foreground border-b-4">
      <motion.div style={still ? undefined : { y }} className="mx-auto -mb-[18%] w-full max-w-3xl">
        {children}
      </motion.div>
    </div>
  );
}
