'use client';

import {
  type MotionValue,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { type ReactNode, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { ScreenRow, type ScreensProps, screenWord } from '../shared/screen-row';
import { between, ease } from '../shared/stage';
import { useStill } from '../shared/still';

const settle = between(0.3, 0.7);
const stopAt = (part: number, count: number) => {
  const along = part * count - 0.5;
  if (along <= 0) return 0;
  if (along >= count - 1) return count - 1;
  const last = Math.floor(along);
  return last + ease(settle(along - last));
};

function Stop({
  now,
  index,
  on,
  children,
}: {
  now: MotionValue<number>;
  index: number;
  on: boolean;
  children: ReactNode;
}) {
  const away = useTransform(now, (value) => index - value);
  const x = useTransform(away, (value) => value * 128);
  const y = useTransform(away, (value) => Math.min(60, value * value * 13));
  const turn = useTransform(away, (value) => Math.max(-30, Math.min(30, value * 11)));
  const scale = useTransform(away, (value) => 1 - Math.min(1, Math.abs(value)) * 0.16);
  const visibility = useTransform(away, (value) => (Math.abs(value) > 3.4 ? 'hidden' : 'visible'));
  const transform = useMotionTemplate`translate3d(${x}%, ${y}%, 0) rotate(${turn}deg) scale(${scale})`;
  return (
    <motion.div
      aria-hidden={!on}
      style={{ transform, visibility }}
      className="col-start-1 row-start-1 will-change-transform [&>*]:w-full!"
    >
      {children}
    </motion.div>
  );
}

export function Route({ views, label, words }: ScreensProps) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const count = views.length;
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const now = useTransform(scrollYProgress, (part) => stopAt(part, count));
  const along = useTransform(now, (value) => value / Math.max(1, count - 1));
  useMotionValueEvent(now, 'change', (value) => setAt(Math.round(value)));

  if (still) return <ScreenRow views={views} label={label} className="pb-20" />;

  const go = (index: number) => {
    const node = box.current;
    if (!node) return;
    const range = node.offsetHeight - innerHeight;
    const top = node.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (range * (index + 0.5)) / count, behavior: 'smooth' });
  };

  return (
    <div ref={box} style={{ height: `${count * 70 + 100}svh` }}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls */}
      <div
        role="group"
        aria-label={label}
        className="sticky top-0 grid h-svh grid-rows-[1fr_auto] overflow-hidden pt-24 pb-6 sm:pb-8"
      >
        <div className="grid place-items-center">
          <div className="grid w-[min(68vw,20rem,33svh)]">
            {views.map((view, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
              <Stop key={index} now={now} index={index} on={index === at}>
                {view}
              </Stop>
            ))}
          </div>
        </div>
        <div className="relative mx-auto flex w-[min(86vw,30rem)] justify-between">
          <span
            aria-hidden="true"
            className="absolute inset-x-5 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground/15"
          >
            <motion.span
              style={{ scaleX: along }}
              className="block size-full origin-left rounded-full bg-primary rtl:origin-right"
            />
          </span>
          {views.map((_, index) => (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: the stops never change places
              key={index}
              type="button"
              data-part="plain"
              aria-label={screenWord(words.screen, index, count)}
              aria-pressed={index === at}
              onClick={() => go(index)}
              className="relative grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span
                className={cn(
                  'size-4 rounded-full border-4 border-background bg-foreground/25 outline-2 outline-transparent transition-[scale,background-color] duration-300 motion-reduce:transition-none',
                  index <= at && 'bg-primary',
                  index === at && 'scale-150',
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
