'use client';

import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Photo } from '../shared/photo';
import { useStill } from '../shared/still';
import { page, title } from './home';
import { clockOf } from './sun';
import type { DesignStudioContent } from './types';

export function Day({ content }: { content: DesignStudioContent }) {
  const { about, words } = content;
  const { day } = about;
  const from = day[0]?.hour ?? 0;
  const to = day.at(-1)?.hour ?? 0;
  const track = useRef<HTMLElement>(null);
  const row = useRef<HTMLOListElement>(null);
  const still = useStill();
  const [room, setRoom] = useState(0);
  const [hour, setHour] = useState(from);
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.06, 0.94], [0, -room]);

  useMotionValueEvent(scrollYProgress, 'change', (part) => {
    const along = Math.min(1, Math.max(0, (part - 0.06) / 0.88));
    setHour(Math.round((from + along * (to - from)) * 6) / 6);
  });

  useEffect(() => {
    const list = row.current;
    if (!list || still) return;
    const wide = matchMedia('(min-width: 64rem) and (min-height: 40rem)');
    const measure = () => setRoom(wide.matches ? list.scrollWidth - list.clientWidth : 0);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(list);
    return () => watch.disconnect();
  }, [still]);

  return (
    <section
      ref={track}
      aria-labelledby="day-title"
      style={room ? { height: `calc(100svh + ${room * 1.15}px)` } : undefined}
    >
      <div
        className={
          room
            ? 'sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16 pb-6'
            : undefined
        }
      >
        <div className={`${page} flex items-end justify-between gap-8`}>
          <div>
            <h2 id="day-title" className={title}>
              {words.day}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-lg text-muted-foreground">
              {words.dayAbout}
            </p>
          </div>
          {room ? (
            <p
              aria-hidden="true"
              className="font-semibold text-6xl tabular-nums leading-none tracking-[-0.05em] xl:text-8xl"
            >
              {clockOf(hour)}
            </p>
          ) : null}
        </div>
        <motion.ol
          ref={row}
          style={room ? { x } : undefined}
          aria-label={words.day}
          tabIndex={room ? undefined : 0}
          className={`mt-10 flex gap-4 px-5 focus-visible:outline-2 focus-visible:outline-ring sm:px-8 lg:gap-6 xl:px-[max(2rem,calc((100vw-84rem)/2+2rem))] ${
            room
              ? 'w-full'
              : 'snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-4 [scrollbar-width:none] sm:scroll-px-8'
          }`}
        >
          {day.map((part) => (
            <li
              key={part.hour}
              className="w-[82vw] shrink-0 snap-start sm:w-[30rem] lg:w-[clamp(34rem,46vw,46rem)]"
            >
              <div
                data-part="picture"
                className="aspect-[4/3] overflow-hidden rounded-3xl bg-muted lg:aspect-auto lg:h-[min(48svh,30rem)]"
              >
                <Photo photo={part.photo} sizes="(min-width: 64rem) 46vw, 82vw" />
              </div>
              <div className="mt-5 grid gap-x-8 gap-y-1 sm:grid-cols-[6rem_1fr]">
                <p className="pt-0.5 font-medium text-muted-foreground tabular-nums">
                  {clockOf(part.hour)}
                </p>
                <div>
                  <h3 className="font-semibold text-2xl tracking-tight">{part.title}</h3>
                  <p className="mt-1 max-w-sm text-pretty text-muted-foreground">{part.text}</p>
                </div>
              </div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
