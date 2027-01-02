'use client';

import { type MotionStyle, motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { ScreenRow, type ScreensProps } from '../shared/screen-row';
import { useStill } from '../shared/still';
import { holes } from './film';

export function Strip({ views, label }: Omit<ScreensProps, 'words' | 'className'>) {
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const still = useStill();
  const [far, setFar] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -far]);

  useEffect(() => {
    const whole = box.current;
    const long = row.current;
    if (!whole || !long) return;
    const read = () => setFar(Math.max(0, long.scrollWidth - whole.clientWidth));
    const watch = new ResizeObserver(read);
    watch.observe(whole);
    watch.observe(long);
    return () => watch.disconnect();
  }, []);

  const edge = <span aria-hidden="true" className={holes} />;
  if (still)
    return (
      <div className="bg-(--film) py-3 text-[clamp(10px,1.3vw,18px)]">
        {edge}
        <ScreenRow views={views} label={label} />
        {edge}
      </div>
    );
  return (
    <div ref={box} className="h-[260svh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-10">
        <motion.div
          ref={row}
          style={
            {
              x,
              width: `calc(var(--one) * ${views.length} + var(--gap) * ${views.length - 1} + 24vw)`,
            } as MotionStyle
          }
          className="min-w-full shrink-0 bg-(--film) py-3 text-[clamp(10px,1.3vw,18px)] will-change-transform [--gap:clamp(1.5rem,5vw,5rem)] [--one:min(66vw,19rem,31svh)]"
        >
          {edge}
          {/* biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls */}
          <div role="group" aria-label={label} className="flex gap-(--gap) px-[12vw] py-5 sm:py-7">
            {views.map((view, index) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
                key={index}
                className="w-(--one) shrink-0 [&>*]:w-full!"
              >
                {view}
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="flex gap-(--gap) px-[12vw] pb-3 text-(--film-light) text-sm tabular-nums"
          >
            {views.map((_, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the numbers never change places
              <span key={index} className="w-(--one) shrink-0">
                {index + 21}
              </span>
            ))}
          </div>
          {edge}
        </motion.div>
      </div>
    </div>
  );
}
