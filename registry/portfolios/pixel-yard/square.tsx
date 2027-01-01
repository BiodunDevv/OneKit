'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Square({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage('start 0.85');
  const clipPath = useTransform(now, (value) => {
    const left = 1 - ease(between(0.02, 0.62)(value));
    return `inset(calc((50% - 4rem) * ${left}) calc((50% - 4rem) * ${left}) round ${left * 14}px)`;
  });
  const y = useTransform(now, (value) => `${(1 - ease(between(0.2, 0.88)(value))) * 82}svh`);
  const scale = useTransform(now, (value) => 0.8 + 0.2 * ease(between(0.2, 0.92)(value)));
  return (
    <div ref={box} className="motion-safe:h-[240svh]">
      <motion.div
        style={still ? undefined : { clipPath }}
        className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden bg-(--primary) px-4 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 sm:px-6"
      >
        <motion.div
          style={still ? undefined : { y, scale }}
          className="w-full max-w-[min(92rem,calc((100svh-10rem)*1.6))] will-change-transform max-sm:max-w-none"
        >
          <Pan now={now} className="rounded-2xl shadow-2xl shadow-black/30 sm:rounded-3xl">
            {children}
          </Pan>
        </motion.div>
      </motion.div>
    </div>
  );
}
