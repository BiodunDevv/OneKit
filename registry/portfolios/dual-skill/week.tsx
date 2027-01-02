'use client';

import {
  type MotionValue,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type CSSProperties, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { turned } from '../shared/turned';
import { Big } from './big';
import { page } from './header';
import { icons, poster } from './style';
import type { DualHome, Side } from './types';
import { useMedia } from './use-media';

type Days = DualHome['week']['days'];

const size = 'text-[clamp(3.6rem,17vw,17rem)] leading-[1.2]';

function Reel({ days, now }: { days: Days; now: MotionValue<number> }) {
  const transform = useTransform(
    now,
    (value) => `translate3d(0,${(-value / days.length) * 100}%,0)`,
  );
  return (
    <div
      className={cn(
        poster,
        size,
        'absolute inset-x-0 top-[40%] h-[1.2em] -translate-y-1/2 overflow-hidden text-center sm:top-[44%]',
      )}
    >
      <motion.div style={{ transform }} className="will-change-transform">
        {days.map((day) => (
          <span key={day.name} className="block h-[1.2em]">
            {day.name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function List({ days, sides }: { days: Days; sides: [Side, Side] }) {
  return (
    <ol className={cn(page, 'pb-20')}>
      {days.map((day) => (
        <li
          key={day.name}
          className="grid gap-x-10 gap-y-4 border-border border-t py-8 lg:grid-cols-[3fr_4fr_4fr]"
        >
          <h3 className={cn(poster, 'text-4xl leading-[1.1] sm:text-5xl')}>{day.name}</h3>
          {sides.map((side, index) => (
            <p key={side.id} className="text-pretty text-lg">
              <span className="block text-muted-foreground text-sm">{side.job}</span>
              {day.does[index]}
            </p>
          ))}
        </li>
      ))}
    </ol>
  );
}

export function Week({
  week,
  sides,
  label,
}: {
  week: DualHome['week'];
  sides: [Side, Side];
  label: string;
}) {
  const { days } = week;
  const last = days.length - 1;
  const box = useRef<HTMLDivElement>(null);
  const plain = useMedia('(prefers-reduced-motion: reduce), (max-height: 33rem)');
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end end'] });
  const place = useTransform(scrollYProgress, (value) => {
    const whole = Math.min(last, value * (last + 0.5));
    const day = Math.floor(whole);
    const part = Math.min(1, Math.max(0, (whole - day - 0.3) / 0.7));
    return day + part * part * (3 - 2 * part);
  });
  const now = useSpring(place, { stiffness: 260, damping: 40, mass: 0.6 });
  const seam = useTransform(now, (value) => {
    const day = Math.max(0, Math.min(last, Math.floor(value)));
    const from = days[day]?.share ?? 0.5;
    const to = days[Math.min(last, day + 1)]?.share ?? from;
    return (from + (to - from) * (value - day)) * 100;
  });
  const outer = useTransform(seam, (value) => `translate3d(${value}%,0,0)`);
  const inner = useTransform(seam, (value) => `translate3d(${-value}%,0,0)`);
  useMotionValueEvent(place, 'change', (value) => setAt(Math.round(value)));

  const back = {
    '--background': 'var(--bar-text)',
    '--foreground': 'var(--bar)',
  } as CSSProperties;

  return (
    <section aria-labelledby="week-title">
      <div
        className={cn(
          page,
          'grid items-end gap-x-16 gap-y-5 pt-16 pb-12 lg:grid-cols-[7fr_4fr] lg:pb-16',
        )}
      >
        <Big id="week-title" lines={week.title} className="text-[clamp(3rem,9vw,9rem)]" />
        <p className="max-w-md text-pretty text-lg text-muted-foreground lg:pb-4">{week.text}</p>
      </div>
      {plain ? (
        <List days={days} sides={sides} />
      ) : (
        <div ref={box} style={{ height: `${days.length * 62 + 60}vh` }} className="relative">
          <div className="sticky top-0 h-dvh overflow-hidden border-border border-y bg-background text-foreground">
            <div aria-hidden="true">
              <Reel days={days} now={now} />
            </div>
            <motion.div
              aria-hidden="true"
              style={{ ...turned, transform: outer } as never}
              className="absolute inset-0 overflow-hidden will-change-transform"
            >
              <motion.div
                style={{ transform: inner }}
                className="absolute inset-0 bg-background text-foreground will-change-transform"
              >
                <Reel days={days} now={now} />
              </motion.div>
            </motion.div>
            <ol
              aria-label={label}
              className={cn(page, 'absolute inset-x-0 top-20 flex justify-center gap-2 sm:top-24')}
            >
              {days.map((day, index) => (
                <li
                  key={day.name}
                  className={cn(
                    'rounded-full border px-3 py-1.5 font-medium text-sm transition-colors duration-300 sm:px-4',
                    index === at
                      ? 'border-transparent bg-(--glaze) text-(--on-glaze)'
                      : 'border-border bg-card text-card-foreground',
                  )}
                >
                  <span aria-hidden="true">{day.name.slice(0, 3)}</span>
                  <span className="sr-only">{day.name}</span>
                </li>
              ))}
            </ol>
            <div className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[90rem] sm:grid-cols-2 sm:px-8 sm:pb-24">
              {sides.map((side, index) => {
                const Icon = icons[side.craft];
                return (
                  <div
                    key={side.id}
                    style={index ? turned : back}
                    className={cn(
                      'text-foreground max-sm:border-border max-sm:border-t max-sm:bg-background max-sm:px-4 max-sm:py-5',
                      index ? 'max-sm:pb-20 sm:justify-self-end sm:text-end' : '',
                    )}
                  >
                    <h3
                      className={cn(
                        'flex items-center gap-2 font-medium text-sm',
                        index && 'sm:justify-end',
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                      {side.job}
                    </h3>
                    <ul className="mt-2 grid sm:w-[26vw] sm:max-w-sm">
                      {days.map((day, place) => (
                        <li
                          key={day.name}
                          className={cn(
                            'text-pretty font-medium text-lg leading-snug transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [grid-area:1/1] sm:text-2xl',
                            place !== at && 'opacity-0',
                            place < at && '-translate-y-5',
                            place > at && 'translate-y-5',
                          )}
                        >
                          <span className="sr-only">{day.name}: </span>
                          {day.does[index]}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
