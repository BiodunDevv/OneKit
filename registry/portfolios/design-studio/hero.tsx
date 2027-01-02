'use client';

import { ArrowRight, Moon, Sun } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { Photo } from '../shared/photo';
import { enter } from '../shared/rise';
import { useStill } from '../shared/still';
import type { PageProps } from './home';
import { clockOf, greetingAt, hourOf, sunAt } from './sun';

const watch = (change: () => void) => {
  const timer = setInterval(change, 20_000);
  return () => clearInterval(timer);
};
const now = () => {
  const date = new Date();
  return date.getHours() * 60 + date.getMinutes();
};

export const useMinutes = () => useSyncExternalStore(watch, now, () => 720);

const curve =
  'absolute size-(--radius-3xl) bg-background [mask:radial-gradient(circle_at_0_0,transparent_calc(var(--radius-3xl)-0.5px),black_var(--radius-3xl))]';

export function Hero({ content, base, link: Link }: PageProps) {
  const { hours, words } = content;
  const clock = useMinutes();
  const [picked, setPicked] = useState<number | null>(null);
  const box = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: box, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const minutes = picked ?? clock;
  const hour = minutes / 60;
  const shown = hourOf(hour, hours);
  const Lamp = sunAt(hour).up ? Sun : Moon;

  return (
    <section
      ref={box}
      aria-labelledby="hello-title"
      className="relative -mt-[4.5rem] h-svh min-h-[40rem] p-2 sm:p-3"
    >
      <div className="relative isolate flex size-full flex-col justify-end overflow-hidden rounded-3xl bg-(--ink) text-(--paper)">
        <motion.div className="absolute inset-0 -z-20" style={still ? undefined : { y }}>
          {hours.map(({ from, photo }) => (
            <div
              key={from}
              aria-hidden={from !== shown.from}
              className={cn(
                'absolute inset-0 transition-[opacity,scale] duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                from === shown.from ? 'scale-100' : 'scale-105 opacity-0',
              )}
            >
              <Photo photo={photo} first={from === shown.from} sizes="100vw" />
            </div>
          ))}
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-(--ink)/90 [mask-image:linear-gradient(to_top,black,color-mix(in_srgb,black_62%,transparent)_38%,transparent_82%)]"
        />

        <div className="px-5 pb-8 sm:px-10 lg:pb-14">
          <p className={`${enter} font-medium text-lg`}>{greetingAt(hour, content.greetings)}</p>
          <h1
            id="hello-title"
            className={`${enter} mt-3 max-w-[13ch] text-balance font-semibold text-[clamp(2.75rem,7.4vw,7.25rem)] leading-[0.94] tracking-[-0.05em] delay-75`}
          >
            {content.headline}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-6 lg:max-w-[58%]">
            <p className={`${enter} max-w-md text-pretty text-lg leading-relaxed delay-150`}>
              {content.intro}
            </p>
            <Button
              asChild
              size="lg"
              className={`${enter} bg-(--paper) text-(--ink) delay-200 hover:bg-(--paper)`}
            >
              <Link href={at(base, 'work')}>
                {words.seeWork}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative bg-background pt-3 text-foreground lg:absolute lg:right-0 lg:bottom-0 lg:w-[27rem] lg:rounded-tl-3xl lg:ps-3">
          <span aria-hidden="true" className={cn(curve, 'bottom-full right-0 max-lg:hidden')} />
          <span aria-hidden="true" className={cn(curve, 'right-full bottom-0 max-lg:hidden')} />
          <div
            data-part="panel"
            className="flex items-center gap-3 rounded-full bg-muted px-4 py-1 sm:px-5"
          >
            <label
              htmlFor="design-studio-hour"
              className="flex shrink-0 items-center gap-2 text-sm"
            >
              <Lamp aria-hidden="true" className="size-4" />
              <span className="font-medium max-sm:sr-only">{words.hour}</span>
            </label>
            <input
              id="design-studio-hour"
              type="range"
              min={0}
              max={1439}
              step={10}
              value={minutes}
              aria-valuetext={clockOf(hour)}
              onChange={(event) => setPicked(Number(event.target.value))}
              className="h-11 min-w-0 flex-1 cursor-pointer accent-primary"
            />
            <span className="w-11 text-end font-medium text-sm tabular-nums">{clockOf(hour)}</span>
            <button
              type="button"
              disabled={picked === null}
              onClick={() => setPicked(null)}
              className="min-h-9 shrink-0 rounded-full px-2.5 font-medium text-sm transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring disabled:text-muted-foreground disabled:hover:bg-transparent"
            >
              {words.now}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
