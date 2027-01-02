'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';
import { Big } from './big';
import { page } from './header';
import { poster } from './style';
import type { DualHome, Side } from './types';
import { useMedia } from './use-media';

const disc = 'absolute aspect-square w-full rounded-full sm:w-[59%]';

export function Skills({
  skills,
  sides,
  shared,
}: {
  skills: DualHome['skills'];
  sides: [Side, Side];
  shared: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const wide = useMedia('(min-width: 40rem)');
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.95', 'center 0.55'] });
  const gap = useTransform(scrollYProgress, (value) => (still ? 0 : (1 - value) ** 2 * 46));
  const move = (x: number) => (wide ? `translate3d(${x}%,0,0)` : `translate3d(0,${x}%,0)`);
  const one = useTransform(gap, (value) => move(wide ? -value : 0));
  const two = useTransform(gap, (value) => move(wide ? value : value * 1.6));
  const back = useTransform(gap, (value) => move(value * (wide ? -2 : -1.6)));
  const near = useTransform(scrollYProgress, [0.66, 1], [0, 1]);

  const list = (items: string[], title: string, className: string) => (
    <div className={cn('absolute text-center', className)}>
      <h3 className={cn(poster, 'text-3xl leading-[1.1] sm:text-[clamp(1.6rem,3.2vw,3.25rem)]')}>
        {title}
      </h3>
      <ul className="mt-2 font-medium sm:mt-4 sm:text-[clamp(0.9rem,1.35vw,1.25rem)] sm:leading-[1.7]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <section aria-labelledby="skills-title" className="overflow-clip py-20 lg:py-32">
      <div className={cn(page, 'grid items-end gap-x-16 gap-y-5 lg:grid-cols-[7fr_4fr]')}>
        <Big id="skills-title" lines={skills.title} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">{skills.text}</p>
      </div>
      <div ref={box} className={cn(page, 'mt-12 max-w-[78rem] lg:mt-16')}>
        <div className="relative aspect-[59/96] sm:aspect-[100/59]">
          <motion.div
            style={{ transform: one }}
            className={cn(disc, 'top-0 left-0 bg-muted will-change-transform')}
          >
            {list(
              skills.own[0],
              sides[0].job,
              'inset-x-[14%] top-[17%] sm:top-1/2 sm:right-[36%] sm:left-[7%] sm:-translate-y-1/2',
            )}
          </motion.div>
          <motion.div
            style={{ transform: two }}
            className={cn(
              disc,
              'bottom-0 overflow-hidden bg-(--glaze) text-(--on-glaze) will-change-transform sm:right-0',
            )}
          >
            <motion.div
              aria-hidden="true"
              style={{ transform: back }}
              className="absolute bottom-[62.7%] aspect-square w-full rounded-full bg-foreground will-change-transform sm:right-[69.5%] sm:bottom-0"
            />
            {list(
              skills.own[1],
              sides[1].job,
              'inset-x-[14%] bottom-[14%] sm:top-1/2 sm:right-[7%] sm:bottom-auto sm:left-[36%] sm:-translate-y-1/2',
            )}
          </motion.div>
          <motion.div
            style={still ? undefined : { opacity: near }}
            className="absolute inset-x-[20%] top-1/2 -translate-y-1/2 text-center text-background sm:inset-x-[41.5%]"
          >
            <h3 className="font-semibold text-sm sm:text-[clamp(0.9rem,1.35vw,1.25rem)]">
              {shared}
            </h3>
            <ul className="mt-1 font-medium text-sm leading-relaxed sm:mt-3 sm:text-[clamp(0.75rem,1.2vw,1.1rem)] sm:leading-[1.8]">
              {skills.shared.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
