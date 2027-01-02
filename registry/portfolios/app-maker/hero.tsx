'use client';

import { ArrowRight, Pause, Play } from 'lucide-react';
import { type ElementType, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { at } from '../shared/paths';
import { enter } from '../shared/rise';
import { pair, Showcase } from '../shared/showcase';
import { useStill } from '../shared/still';
import { sayDate } from './calendar';
import type { AppMakerContent } from './types';

export interface PageProps {
  content: AppMakerContent;
  base: string;
  link: ElementType;
}

export function Hero({ content, base, link: Link }: PageProps) {
  const { apps, words } = content;
  const { releases, year } = content.years[0];
  const still = useStill();
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const going = !stopped && !still;
  const release = releases[index] ?? releases[0];

  useEffect(() => {
    if (!going) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((value) => (value + 1) % releases.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [going, releases.length]);

  if (!release) return null;
  const week = words.week.replace('{week}', `${release.week}`);
  const app = apps.find(({ slug }) => slug === release.app);
  const said = `${week}, ${app?.name ?? ''} ${release.version}, ${release.text}`;
  return (
    <section
      aria-labelledby="fifty-title"
      data-part="picture"
      className="relative isolate mx-2 flex min-h-[calc(100dvh-4.5rem)] flex-col justify-end overflow-hidden rounded-[2rem] bg-[var(--ink)] text-[var(--paper)] sm:mx-3"
    >
      <div className="relative h-[38svh] min-h-72 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
        {apps.map((item) => (
          <div
            key={item.slug}
            aria-hidden={item.slug !== release.app}
            className={cn(
              'absolute inset-0 transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
              item.slug !== release.app && 'translate-y-6 opacity-0',
            )}
          >
            <Showcase tone="ink" className="lg:[--aside:24cqw]" pieces={pair(item.detail)} />
          </div>
        ))}
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-10 sm:px-8 lg:pt-24">
        <h1
          id="fifty-title"
          className={`${enter} max-w-2xl text-balance lg:max-w-[min(42rem,calc(50vw-10rem))] font-semibold text-[clamp(2.9rem,6.6vw,6rem)] leading-[0.94] tracking-[-0.045em]`}
        >
          {content.headline}
        </h1>
        <div className="mt-6 grid justify-items-start gap-y-7">
          <p
            className={`${enter} max-w-md text-pretty lg:max-w-[min(28rem,calc(50vw-10rem))] text-lg leading-relaxed delay-100`}
          >
            {content.intro}
          </p>
          <div className={`${enter} flex flex-wrap gap-3 delay-200`}>
            <Button asChild size="lg">
              <Link href={at(base, 'apps')}>
                {words.allApps}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper)]/90"
            >
              <a href="#work-with-me">{words.offers}</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 w-full bg-[var(--ink)] sm:mt-14">
        <div className="mx-auto w-full max-w-7xl px-5 pt-6 pb-6 sm:px-8 sm:pb-8 lg:pb-20">
          <div className="mb-4 grid gap-x-6 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-baseline">
            <p className="font-semibold tabular-nums">
              {week}
              <span className="ms-3 font-normal">
                {app?.name} {release.version}
              </span>
            </p>
            <p className="min-h-12 text-pretty sm:min-h-0 sm:truncate">{release.text}</p>
            <p className="hidden tabular-nums sm:block">{sayDate(year, release.week)}</p>
          </div>
          <div className="flex items-center gap-4">
            {still ? null : (
              <button
                type="button"
                onClick={() => setStopped(!stopped)}
                aria-label={going ? words.pause : words.play}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-current transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2"
              >
                {going ? (
                  <Pause aria-hidden="true" className="size-4 fill-current" />
                ) : (
                  <Play aria-hidden="true" className="size-4 fill-current" />
                )}
              </button>
            )}
            <div className="relative h-11 min-w-0 flex-1 rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-current has-focus-visible:outline-offset-4">
              <div aria-hidden="true" className="flex h-full items-center gap-[2px] sm:gap-1">
                {releases.map((item, place) => (
                  <span
                    key={item.week}
                    className={cn(
                      'h-9 flex-1 rounded-full bg-current transition-[scale,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
                      place === index
                        ? 'opacity-100'
                        : place < index
                          ? 'scale-y-[0.34] opacity-80'
                          : 'scale-y-[0.34] opacity-35',
                    )}
                  />
                ))}
              </div>
              <input
                type="range"
                min={0}
                max={releases.length - 1}
                value={index}
                aria-label={words.pickWeek}
                aria-valuetext={said}
                onPointerDown={() => setStopped(true)}
                onChange={(event) => {
                  setStopped(true);
                  setIndex(Number(event.target.value));
                }}
                className="absolute inset-0 size-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
