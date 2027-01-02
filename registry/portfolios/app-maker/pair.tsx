'use client';

import { motion, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { Computer } from '../shared/computer';
import { between, ease, Pan, useStage } from '../shared/stage';

const spread = between(0.16, 0.82);

export function Pair({ phone, children }: { phone: ReactNode; children: ReactNode }) {
  const { box, still, now } = useStage('start 0.7');
  const part = useTransform(now, (value) => ease(spread(value)));
  const phoneMove = useTransform(
    part,
    (value) =>
      `translate3d(calc(var(--out) * ${value}), calc(var(--down) * ${value}), 0) scale(${1 - value * 0.34})`,
  );
  const deskMove = useTransform(
    part,
    (value) => `translate3d(0, ${(1 - value) * 4}%, 0) scale(${0.4 + value * 0.6})`,
  );
  return (
    <div ref={box} className="motion-safe:h-[230svh]">
      <div className="grid grid-cols-[minmax(0,1fr)] place-items-center overflow-hidden px-3 py-10 [--tall:min(74svh,44rem)] motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 sm:px-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-2 top-16 bottom-2 rounded-[2rem] bg-foreground/6 sm:inset-x-3 sm:bottom-3"
        />
        <div className="relative w-full max-w-[min(84rem,calc((100svh-12rem)*1.24))] [--down:11svh] [--out:20vw] max-sm:max-w-none sm:[--out:min(36vw,34rem)]">
          <motion.div
            style={still ? undefined : { transform: deskMove }}
            className="will-change-transform"
          >
            <Pan now={now}>
              <Computer>{children}</Computer>
            </Pan>
          </motion.div>
          <div className="absolute inset-0 grid place-items-center motion-reduce:hidden">
            <motion.div
              aria-hidden="true"
              style={still ? undefined : { transform: phoneMove }}
              className="w-[calc(var(--tall)*0.482)] will-change-transform [&>*]:w-full!"
            >
              {phone}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
