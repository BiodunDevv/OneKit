'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Head } from './head';
import { page } from './header';
import type { DualHome, Side } from './types';

const pop =
  'transition-[opacity,scale,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:starting:translate-y-5 motion-safe:starting:scale-90 motion-safe:starting:opacity-0';

export function Ask({ ask, sides }: { ask: DualHome['ask']; sides: [Side, Side] }) {
  const [at, setAt] = useState(0);
  const face = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const item = ask.items[at];

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const look = (x: number, y = 0) => {
    for (const eyes of face.current?.querySelectorAll<SVGElement>('[data-pupil]') ?? [])
      eyes.style.transform = `translate(${x}px, ${y}px)`;
  };
  const choose = (index: number) => {
    setAt(index);
    timers.current.forEach(clearTimeout);
    look(-12, 2);
    timers.current = [setTimeout(() => look(12, 2), 480), setTimeout(() => look(0), 1500)];
  };

  return (
    <section aria-labelledby="both-title" className="overflow-clip pt-20 lg:pt-32">
      <div className={cn(page, 'grid items-end gap-x-16 gap-y-5 lg:grid-cols-[7fr_4fr]')}>
        <Big id="both-title" lines={ask.title} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">{ask.text}</p>
      </div>
      <div className={cn(page, 'mt-10 lg:mt-14')}>
        <ul className="flex flex-wrap gap-2.5">
          {ask.items.map(({ question }, index) => (
            <li key={question}>
              <button
                type="button"
                aria-pressed={index === at}
                onClick={() => choose(index)}
                className="min-h-11 cursor-pointer rounded-full border border-foreground/30 px-5 py-2 text-start font-medium text-sm transition-[background-color,color,scale] duration-200 hover:bg-muted active:scale-97 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 aria-pressed:border-transparent aria-pressed:bg-foreground aria-pressed:text-background sm:text-base"
              >
                {question}
              </button>
            </li>
          ))}
        </ul>
        <div
          aria-live="polite"
          className="mt-10 grid grid-cols-2 items-start gap-x-4 gap-y-8 lg:grid-cols-[1fr_minmax(0,30rem)_1fr] lg:gap-x-8"
        >
          {sides.map((side, index) => (
            <div
              key={`${side.id}${at}`}
              style={{ ...(index ? turned : undefined), transitionDelay: `${index * 420}ms` }}
              className={cn(
                pop,
                'relative min-h-36 rounded-3xl p-5 sm:p-8 lg:mt-24 lg:min-h-48',
                index
                  ? 'origin-bottom-left bg-background text-foreground max-lg:order-2 lg:order-3 lg:mt-44'
                  : 'origin-bottom-right bg-(--glaze) text-(--on-glaze)',
              )}
            >
              <p className="font-medium text-sm">{side.job}</p>
              <p className="mt-3 text-balance font-semibold text-lg leading-tight tracking-tight sm:text-3xl">
                {item?.answers[index]}
              </p>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-0 size-9 translate-y-1/2 rotate-45 bg-inherit max-lg:hidden',
                  index ? 'left-9' : 'right-9',
                )}
              />
            </div>
          ))}
          <div
            ref={face}
            className="relative mx-auto h-[min(92vw,34rem)] w-full max-w-[26rem] overflow-hidden max-lg:order-3 max-lg:col-span-2 lg:order-2 lg:h-[36rem]"
          >
            {sides.map((side, index) => (
              <span
                key={side.id}
                className={cn(
                  'absolute inset-0',
                  index ? '[clip-path:inset(0_0_0_50%)]' : '[clip-path:inset(0_50%_0_0)]',
                )}
              >
                <Head craft={side.craft} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
