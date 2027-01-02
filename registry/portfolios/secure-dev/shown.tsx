'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Computer } from '../shared/computer';
import { between, ease } from '../shared/stage';
import { useStill } from '../shared/still';
import { bigCut } from './cut';
import { title } from './header';
import type { SecureDevProject } from './types';

export function Shown({ shown }: { shown: NonNullable<SecureDevProject['shown']> }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 1', 'center 0.5'] });
  const part = useTransform(scrollYProgress, (value) => 1 - ease(between(0.1, 1)(value)));
  const desk = useTransform(part, (value) => `translate3d(${value * -14}%, 0, 0)`);
  const phone = useTransform(
    part,
    (value) => `translate3d(${value * 90}%, ${value * 12}%, 0) rotate(${value * 9}deg)`,
  );
  return (
    <section aria-labelledby="shown-title" className="border-border border-t py-16 lg:py-24">
      <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
        <h2 id="shown-title" className={title}>
          {shown.title}
        </h2>
        <p className="max-w-lg text-pretty text-lg text-muted-foreground lg:justify-self-end">
          {shown.text}
        </p>
      </div>
      <div ref={box} className={`${bigCut} mt-12 overflow-hidden bg-primary`}>
        <div className="flex items-end justify-center px-4 pt-10 pb-8 sm:px-10 sm:pt-16 sm:pb-12">
          <motion.div
            style={still ? undefined : { transform: desk }}
            className="w-[min(82%,54rem)] shrink-0 will-change-transform"
          >
            <Computer>{shown.web}</Computer>
          </motion.div>
          <motion.div
            style={still ? undefined : { transform: phone }}
            className="relative z-10 -ms-[13%] w-[clamp(6.5rem,24%,15rem)] shrink-0 will-change-transform [&>*]:w-full!"
          >
            {shown.app}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
