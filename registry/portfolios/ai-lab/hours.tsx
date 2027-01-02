'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { ScreenRow, type ScreensProps } from '../shared/screen-row';
import { useStill } from '../shared/still';

function Moon({ part }: { part: number }) {
  return (
    <span className="relative block size-5 overflow-hidden rounded-full bg-(--paper)/18">
      <span
        style={{ translate: `${(part - 1) * 100}% 0` }}
        className="absolute inset-0 rounded-full bg-(--paper) transition-[translate] duration-500 ease-out motion-reduce:transition-none"
      />
    </span>
  );
}

export function Hours({ views, label }: Omit<ScreensProps, 'words' | 'className'>) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [now, setNow] = useState(0);
  const count = views.length;
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (part) =>
    setNow(Math.min(count - 1, Math.floor(part * count))),
  );
  if (still)
    return (
      <ScreenRow views={views} label={label} className="mx-2 rounded-3xl bg-(--ink) sm:mx-3" />
    );
  return (
    <div ref={box} style={{ height: `${count * 62 + 60}svh` }} className="px-2 sm:px-3">
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls */}
      <div
        role="group"
        aria-label={label}
        className="sticky top-3 grid h-[calc(100svh-1.5rem)] place-items-center overflow-hidden rounded-3xl bg-(--ink) [perspective:90rem]"
      >
        <div className="grid w-[min(70vw,21rem,38svh)] translate-y-6">
          {views.map((view, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
              key={index}
              aria-hidden={index !== now}
              className={cn(
                'col-start-1 row-start-1 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform [&>*]:w-full!',
                index < now && '[transform:translate3d(0,-46%,-16rem)_rotateX(38deg)] opacity-0',
                index > now && '[transform:translate3d(0,46%,-16rem)_rotateX(-38deg)] opacity-0',
              )}
            >
              {view}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="absolute end-5 top-1/2 grid -translate-y-1/2 gap-4 sm:end-12"
        >
          {views.map((_, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the moons never change places
            <Moon key={index} part={index <= now ? 1 : 0} />
          ))}
        </div>
      </div>
    </div>
  );
}
