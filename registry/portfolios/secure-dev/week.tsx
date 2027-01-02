'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useStill } from '../shared/still';
import { serif } from './header';
import type { SecureDevProject } from './types';

export function Week({ days }: { days: SecureDevProject['days'] }) {
  const box = useRef<HTMLOListElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.7', 'end 0.7'] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <ol ref={box} className="relative grid gap-12 ps-9 sm:ps-14">
      <li aria-hidden="true" className="absolute inset-y-2 start-[5px] w-0.5 bg-border" />
      <motion.li
        aria-hidden="true"
        style={still ? undefined : { scaleY }}
        className="absolute inset-y-2 start-[5px] w-0.5 origin-top bg-primary"
      />
      {days.map((day) => (
        <li key={day.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute top-1.5 -start-9 size-3 bg-primary sm:-start-14"
          />
          <p className="text-muted-foreground">{day.day}</p>
          <h3 className={`${serif} mt-1 text-3xl tracking-[-0.025em] sm:text-4xl`}>{day.title}</h3>
          <p className="mt-2 max-w-lg text-pretty text-lg text-muted-foreground leading-relaxed">
            {day.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
