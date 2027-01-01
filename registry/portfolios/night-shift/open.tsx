'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { between, ease, useStage } from '../shared/stage';
import { Laptop } from './laptop';

export function Open({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage();
  const opened = useTransform(now, (value) => ease(between(0.18, 0.8)(value)));
  const lid = useTransform(opened, [0, 1], [-87, 0]);
  const scale = useTransform(now, (value) => 0.8 + 0.2 * ease(between(0.1, 0.9)(value)));
  const y = useTransform(opened, [0, 1], ['-30%', '0%']);
  return (
    <div ref={box} className="motion-safe:h-[230svh]">
      <div className="grid place-items-center overflow-hidden pt-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <motion.div
          style={still ? undefined : { scale, y }}
          className="w-[150vw] sm:w-[min(112vw,calc((100svh-9rem)*1.72))]"
        >
          <Laptop lid={still ? undefined : lid}>{children}</Laptop>
        </motion.div>
      </div>
    </div>
  );
}
