'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Stand({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage('start 0.9');
  const transform = useTransform(now, (value) => {
    const up = ease(between(0.06, 0.82)(value));
    const left = 1 - up;
    return `perspective(1500px) translate3d(0, ${left * -6}svh, 0) rotateX(${left * 62}deg) rotateZ(${left * -16}deg) scale(${0.62 + up * 0.38})`;
  });
  return (
    <div ref={box} className="motion-safe:h-[220svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-4 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 sm:px-6">
        <motion.div
          style={still ? undefined : { transform }}
          className="w-full max-w-[min(92rem,calc((100svh-9rem)*1.6))] will-change-transform max-sm:max-w-none"
        >
          <Pan
            now={now}
            className="rounded-xl border-(--film-light) border-[0.5rem] bg-(--film-light) shadow-2xl shadow-black/30 sm:border-[0.9rem]"
          >
            {children}
          </Pan>
        </motion.div>
      </div>
    </div>
  );
}
