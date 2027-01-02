'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { Computer } from '../shared/computer';
import { between, ease, Pan, useStage } from '../shared/stage';

export function Open({ children }: { children: ReactNode }) {
  const { box, still, now } = useStage();
  const transform = useTransform(now, (value) => {
    const left = 1 - ease(between(0.05, 0.7)(value));
    return `translate3d(0, ${left * 10}svh, 0) scale(${1 - left * 0.34})`;
  });
  const night = useTransform(now, (value) => 1 - ease(between(0.34, 0.7)(value)));
  return (
    <div ref={box} className="motion-safe:h-[230svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-4 pt-14 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh sm:px-6">
        <motion.div
          style={still ? undefined : { transform }}
          className="w-full max-w-[min(92rem,calc((100svh-9rem)*1.24))] will-change-transform max-sm:max-w-none"
        >
          <Pan now={now}>
            <Computer>
              {children}
              {still ? null : (
                <motion.span
                  aria-hidden="true"
                  style={{ opacity: night }}
                  className="absolute inset-0 bg-(--ink) will-change-[opacity]"
                />
              )}
            </Computer>
          </Pan>
        </motion.div>
      </div>
    </div>
  );
}
