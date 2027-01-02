'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { cn } from '@/lib/utils';
import type { ScreensProps } from '../shared/screen-row';
import { useStill } from '../shared/still';

const rise = 3.25;

function Step({
  place,
  count,
  part,
  children,
}: {
  place: number;
  count: number;
  part: MotionValue<number>;
  children: ReactNode;
}) {
  const still = useStill();
  const y = useTransform(part, (now) => {
    const one = Math.min(1, Math.max(0, now * 1.5 - place * 0.1));
    return `${((1 - one) ** 3 * (10 + place * 5)).toFixed(3)}rem`;
  });
  const tall = (place + 1) * rise;
  return (
    <li className="flex w-[13.5rem] shrink-0 snap-center flex-col justify-end sm:w-auto sm:min-w-[13rem] sm:flex-1">
      <motion.div style={still ? undefined : { y }} className="will-change-transform">
        <div className="mx-auto w-[86%] max-w-[17rem] [&>*]:w-full!">{children}</div>
        <div
          aria-hidden="true"
          style={{ height: `${tall}rem` }}
          className={cn('mt-4 bg-primary', place === count - 1 && 'pe-0')}
        />
        <div aria-hidden="true" className="-mb-28 h-28 bg-primary" />
      </motion.div>
    </li>
  );
}

export function StairWalk({ views, label, className }: Omit<ScreensProps, 'words'>) {
  const box = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start end', 'end 0.95'] });
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls
    <div
      ref={box}
      role="group"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: it can be scrolled with the keys
      tabIndex={0}
      className={cn(
        'snap-x overflow-x-auto overflow-y-hidden focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2',
        className,
      )}
    >
      <ul className="flex min-w-full max-sm:w-max">
        {views.map((view, place) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
          <Step key={place} place={place} count={views.length} part={scrollYProgress}>
            {view}
          </Step>
        ))}
      </ul>
    </div>
  );
}
