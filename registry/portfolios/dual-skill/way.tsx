'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { Rise } from '../shared/rise';
import { useStill } from '../shared/still';
import { Big } from './big';
import { page } from './header';
import { icons } from './style';
import type { DualHome, Side } from './types';

const weave = (count: number, way: 1 | -1) => {
  let path = `M${100 + way * 74} 0`;
  for (let row = 0; row < count; row++) {
    const from = 100 + way * 74 * (row % 2 ? -1 : 1);
    const to = 200 - from;
    path += `C${from} ${row * 100 + 50} ${to} ${row * 100 + 50} ${to} ${row * 100 + 100}`;
  }
  return path;
};

export function Way({
  way,
  sides,
  shared,
}: {
  way: DualHome['way'];
  sides: [Side, Side];
  shared: string;
}) {
  const box = useRef<HTMLOListElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 0.7', 'end 0.6'] });
  const outer = useTransform(scrollYProgress, (value) => `translate3d(0,${(value - 1) * 100}%,0)`);
  const inner = useTransform(scrollYProgress, (value) => `translate3d(0,${(1 - value) * 100}%,0)`);
  const count = way.steps.length;

  const lines = (className?: string) => (
    <svg
      viewBox={`0 0 200 ${count * 100}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('absolute inset-0 size-full overflow-visible', className)}
    >
      {([1, -1] as const).map((side) => (
        <path
          key={side}
          d={weave(count, side)}
          fill="none"
          stroke={side === 1 ? 'var(--way-one)' : 'var(--way-two)'}
          strokeWidth={6}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );

  return (
    <section
      aria-labelledby="way-title"
      className={cn(page, 'py-20 [--way-one:var(--glaze)] [--way-two:var(--foreground)] lg:py-32')}
    >
      <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[7fr_4fr]">
        <Big id="way-title" lines={way.title} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">{way.text}</p>
      </div>
      <ol ref={box} className="relative mt-12 grid auto-rows-fr lg:mt-16">
        <li
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 lg:left-1/2 lg:w-56 lg:-translate-x-1/2"
        >
          {lines('[--way-one:var(--border)] [--way-two:var(--border)]')}
          <motion.div
            style={still ? undefined : { transform: outer }}
            className="absolute inset-y-0 -inset-x-2 overflow-hidden will-change-transform"
          >
            <motion.div
              style={still ? undefined : { transform: inner }}
              className="absolute inset-y-0 inset-x-2 will-change-transform"
            >
              {lines()}
            </motion.div>
          </motion.div>
        </li>
        {way.steps.map((step, index) => {
          const Icon = icons[sides[step.by === 1 ? 1 : 0].craft];
          const Other = icons[sides[1].craft];
          return (
            <li
              key={step.title}
              className="relative grid min-h-52 items-center py-6 ps-24 lg:min-h-64 lg:grid-cols-2 lg:gap-x-72 lg:ps-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-8 flex h-12 min-w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2 rounded-full bg-foreground px-3.5 text-background ring-8 ring-background lg:left-1/2 lg:h-16 lg:min-w-16 lg:px-5"
              >
                <Icon className="size-5" />
                {step.by === 2 ? <Other className="size-5 max-lg:hidden" /> : null}
              </span>
              <Rise className={cn(index % 2 ? 'lg:col-start-2' : 'lg:text-end')}>
                <p className="text-muted-foreground text-sm">
                  {step.by === 2 ? shared : sides[step.by].job}
                </p>
                <h3 className="mt-1 font-semibold text-3xl tracking-tight sm:text-4xl">
                  {step.title}
                </h3>
                <p
                  className={cn(
                    'mt-2.5 max-w-md text-pretty text-lg text-muted-foreground',
                    index % 2 === 0 && 'lg:ms-auto',
                  )}
                >
                  {step.text}
                </p>
              </Rise>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
