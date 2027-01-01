'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Grow({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage();
  const scale = useTransform(now, (value) => 0.52 + 0.48 * ease(between(0.05, 0.85)(value)));
  const y = useTransform(now, (value) => `${(1 - ease(between(0.05, 0.85)(value))) * -10}svh`);
  return (
    <div ref={box} className="motion-safe:h-[210svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-4 pt-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh sm:px-6">
        <motion.div
          style={still ? undefined : { scale, y }}
          className="w-full max-w-[min(96rem,calc((100svh-9rem)*1.6))] will-change-transform max-sm:max-w-none"
        >
          <Pan
            now={now}
            className="rounded-2xl border border-border shadow-2xl shadow-(color:--ink)/20 sm:rounded-3xl"
          >
            {children}
          </Pan>
        </motion.div>
      </div>
    </div>
  );
}
