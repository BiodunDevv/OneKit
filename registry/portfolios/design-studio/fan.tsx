'use client';

import { type MotionValue, motion, useScroll, useTransform } from 'motion/react';
import { type ReactNode, useRef } from 'react';
import { ScreenRow, type ScreensProps } from '../shared/screen-row';
import { ease } from '../shared/stage';
import { useStill } from '../shared/still';

function Ray({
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
  const off = place - (count - 1) / 2;
  const transform = useTransform(part, (now) => {
    const open = ease(Math.min(1, now / 0.9));
    return `translateY(${(1 - open) * 22 + Math.abs(off) * 1.5 * open}%) rotate(calc(var(--step) * ${(off * open).toFixed(4)}))`;
  });
  return (
    <motion.div
      style={{ transform, zIndex: count - Math.round(Math.abs(off)) }}
      className="absolute start-1/2 top-[calc(var(--w)*0.5)] -ms-[calc(var(--w)/2)] w-(--w) origin-[50%_190%] will-change-transform"
    >
      <div className="transition-[translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[7%] [&>*]:w-full!">
        {children}
      </div>
    </motion.div>
  );
}

export function Fan({ views, label, className }: Omit<ScreensProps, 'words'>) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.95', 'start 0.12'] });
  const sun = useTransform(scrollYProgress, [0, 1], ['60%', '0%']);
  if (still) return <ScreenRow views={views} label={label} className={className} />;
  return (
    <div className={className}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls */}
      <div
        ref={box}
        role="group"
        aria-label={label}
        className="relative isolate h-[calc(var(--w)*2.75)] overflow-hidden [--step:14deg] [--w:clamp(10.5rem,19vw,17rem)] max-sm:[--step:11deg]"
      >
        <motion.span
          aria-hidden="true"
          style={{ y: sun }}
          className="absolute start-1/2 top-[calc(var(--w)*0.95)] -z-10 -ms-[calc(var(--w)*1.7)] size-[calc(var(--w)*3.4)] rounded-full bg-(--ember-via)"
        />
        {views.map((view, place) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
          <Ray key={place} place={place} count={views.length} part={scrollYProgress}>
            {view}
          </Ray>
        ))}
      </div>
    </div>
  );
}
