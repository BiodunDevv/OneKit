'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Sunrise({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage('start 0.8');
  const sun = useTransform(now, (value) => {
    const up = ease(between(0, 0.85)(value));
    return `translate3d(-50%, ${(1 - up) * 74}svh, 0) scale(${0.16 + up * 0.84})`;
  });
  const desk = useTransform(now, (value) => {
    const up = ease(between(0.22, 0.9)(value));
    return `translate3d(0, ${(1 - up) * 86}svh, 0) scale(${0.86 + up * 0.14})`;
  });
  return (
    <div ref={box} className="motion-safe:h-[230svh]">
      <div className="relative grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-4 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-[17svh] sm:px-6">
        <motion.div
          aria-hidden="true"
          style={still ? undefined : { transform: sun }}
          className="absolute top-[max(8svh,calc(50%-52vw))] left-1/2 aspect-square w-[min(74vw,74svh)] rounded-full bg-(--ember-via) will-change-transform motion-reduce:-translate-x-1/2"
        />
        <motion.div
          style={still ? undefined : { transform: desk }}
          className="w-full max-w-[min(88rem,calc((80svh-2.5rem)*1.6))] will-change-transform max-sm:max-w-none"
        >
          <Pan
            now={now}
            className="rounded-2xl border border-border shadow-2xl shadow-black/15 sm:rounded-3xl"
          >
            {children}
          </Pan>
        </motion.div>
      </div>
    </div>
  );
}
