'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { Computer } from '../shared/computer';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Grow({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage();
  const transform = useTransform(now, (value) => {
    const left = 1 - ease(between(0.05, 0.8)(value));
    return `perspective(110rem) translate3d(${left * 46}%, 0, 0) rotateY(${left * -62}deg)`;
  });
  return (
    <div ref={box} className="motion-safe:h-[210svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-4 pt-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh sm:px-6">
        <motion.div
          style={still ? undefined : { transform }}
          className="w-full max-w-[min(96rem,calc((100svh-9rem)*1.24))] will-change-transform max-sm:max-w-none"
        >
          <Pan now={now}>
            <Computer>{children}</Computer>
          </Pan>
        </motion.div>
      </div>
    </div>
  );
}
