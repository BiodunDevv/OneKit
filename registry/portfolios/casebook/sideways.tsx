'use client';

import { motion, useTransform } from 'motion/react';
import type { Detail } from '../shared/detail';
import { between, useStage } from '../shared/stage';

export function Sideways({ desk }: { desk: Detail['desk'] }) {
  const { box, still, now } = useStage('start 0');
  const transform = useTransform(now, (value) => {
    const along = between(0.06, 0.96)(value);
    return `translate3d(calc((100vw - 100%) * ${along}), 0, 0)`;
  });
  return (
    <div ref={box} dir="ltr" className="motion-safe:h-[340svh]">
      <div
        tabIndex={still ? 0 : undefined}
        className="overflow-hidden py-10 motion-safe:sticky motion-safe:top-0 motion-safe:flex motion-safe:h-svh motion-safe:items-center motion-safe:pt-20 motion-reduce:overflow-x-auto"
      >
        <motion.div
          style={still ? undefined : { transform }}
          className="flex w-max items-center gap-[9vw] px-5 will-change-transform sm:px-8 xl:px-[max(2rem,calc(50vw-38rem))]"
        >
          <div className="w-[max(44rem,min(88vw,76rem,calc((100svh-9rem)*1.6)))] max-sm:w-[150vw] shrink-0 overflow-hidden rounded-3xl border border-border shadow-black/10 shadow-xl">
            {desk.view}
          </div>
          <ol className="flex items-stretch gap-[7vw]">
            {desk.notes.map((note) => (
              <li
                key={note.title}
                className="flex w-[min(78vw,27rem)] flex-col justify-center border-foreground/15 border-s ps-7 sm:ps-10"
              >
                <h3 className="text-balance font-semibold text-3xl leading-tight tracking-tight sm:text-5xl">
                  {note.title}
                </h3>
                <p className="mt-5 text-pretty text-lg leading-relaxed sm:text-xl">{note.text}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </div>
  );
}
