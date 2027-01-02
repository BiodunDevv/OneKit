'use client';

import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { at, focus, homeOf } from '../shared/paths';
import { turned } from '../shared/turned';
import { Big } from './big';
import { Head } from './head';
import { Mark, type PageProps } from './header';
import { icons, pill, poster } from './style';
import type { Side } from './types';

const move =
  'transition-transform duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none';
const seams = {
  left: ['translate-x-full', '-translate-x-full'],
  leanLeft: ['translate-x-[64%]', '-translate-x-[64%]'],
  middle: ['translate-x-1/2', '-translate-x-1/2'],
  leanRight: ['translate-x-[36%]', '-translate-x-[36%]'],
  right: ['translate-x-0', 'translate-x-0'],
} as const;

type Seam = keyof typeof seams;

export function Split({
  content,
  base,
  link: Link,
  opening,
}: PageProps & { opening: number | null }) {
  const { name, role, sides, words } = content;
  const [leaned, setSeam] = useState<Seam>('middle');
  const leaving = opening !== null;
  const seam = leaving ? (opening ? 'right' : 'left') : leaned;
  const [opened, setOpened] = useState(false);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setOpened(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    for (const eyes of box.current?.querySelectorAll<SVGElement>('[data-pupil]') ?? [])
      eyes.style.transform = '';
  }, [leaving]);

  const look = (x: number, y: number) => {
    for (const eyes of box.current?.querySelectorAll<SVGElement>('[data-pupil]') ?? [])
      eyes.style.transform = `translate(${x}px, ${y}px)`;
  };
  const follow = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || leaving) return;
    look((event.clientX / innerWidth - 0.5) * 22, (event.clientY / innerHeight - 0.45) * 12);
  };
  const lean = (index: number) => setSeam(index ? 'leanRight' : 'leanLeft');

  const layer = (side: Side, index: number) => {
    const Icon = icons[side.craft];
    return (
      <div
        className={cn(
          'absolute inset-0 flex items-end justify-center overflow-hidden bg-background text-foreground',
        )}
      >
        <div
          data-face={side.craft}
          className="w-[min(72vw,68dvh)] max-sm:mb-[14dvh] max-sm:w-[min(94vw,54dvh)]"
        >
          <Head craft={side.craft} />
        </div>
        <div
          className={cn(
            'absolute inset-y-0 flex w-1/2 flex-col justify-between px-4 pt-24 pb-24 transition-opacity duration-300 sm:px-20 sm:pt-28 sm:pb-8',
            index ? 'right-0 items-end text-end' : 'left-0 items-start',
            leaving && 'opacity-0',
          )}
        >
          <Big
            as="p"
            lines={words.split[index] ?? []}
            className="text-[clamp(3.4rem,min(11.4vw,25dvh),14rem)] leading-[0.98]!"
          />
          <div className={cn('flex flex-col bg-background/0', index ? 'items-end' : 'items-start')}>
            <h2
              className={cn(
                poster,
                'text-3xl max-xl:sr-only [@media(max-aspect-ratio:5/4)]:sr-only',
              )}
            >
              {side.job}
            </h2>
            <p className="mt-2 max-w-60 text-pretty text-muted-foreground text-sm leading-relaxed max-xl:hidden [@media(max-aspect-ratio:5/4)]:hidden">
              {side.intro}
            </p>
            <Link
              href={at(base, side.id)}
              onFocus={() => !leaving && lean(index)}
              onPointerEnter={(event: PointerEvent) =>
                event.pointerType === 'mouse' && !leaving && lean(index)
              }
              className={cn(
                pill,
                'mt-4 max-sm:h-11 max-sm:gap-2 max-sm:pr-3.5 max-sm:text-[0.8125rem]',
                index ? 'bg-(--glaze) text-(--on-glaze)' : 'bg-foreground text-background',
              )}
            >
              <span
                className={cn(
                  'grid size-9 shrink-0 place-items-center rounded-full max-sm:size-8',
                  index ? 'bg-(--on-glaze) text-(--glaze)' : 'bg-background text-foreground',
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
              </span>
              {side.enter}
            </Link>
          </div>
        </div>
      </div>
    );
  };

  const arrow =
    'pointer-events-auto grid size-11 place-items-center rounded-md border transition-[background-color,color,scale] duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none';
  const [outer, inner] = seams[seam];

  return (
    <section
      ref={box}
      data-slot="dual-split"
      onPointerMove={follow}
      onPointerLeave={() => !leaving && setSeam('middle')}
      className="relative h-dvh min-h-[34rem] overflow-hidden bg-background"
    >
      <h1 className="sr-only">
        {name}, {role}. {words.split.flat().join(' ')}
      </h1>
      {layer(sides[0], 0)}
      <div
        style={turned}
        className={cn(
          'absolute inset-0 overflow-hidden motion-safe:starting:translate-x-full',
          move,
          !opened && !leaving && 'delay-500',
          leaving && 'duration-[640ms]!',
          outer,
        )}
      >
        <div
          className={cn(
            'absolute inset-0 motion-safe:starting:-translate-x-full',
            move,
            !opened && !leaving && 'delay-500',
            leaving && 'duration-[640ms]!',
            inner,
          )}
        >
          {layer(sides[1], 1)}
        </div>
      </div>
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-5 flex justify-center gap-3 transition-opacity duration-300 sm:bottom-8',
          leaving && 'opacity-0',
        )}
      >
        {sides.map((side, index) => {
          const on = seam === (index ? 'leanRight' : 'leanLeft');
          const Arrow = index ? ArrowRight : ArrowLeft;
          return (
            <button
              key={side.id}
              type="button"
              aria-pressed={on}
              aria-label={words.peek.replace('{side}', side.job.toLowerCase())}
              style={index ? turned : undefined}
              onClick={() => setSeam(on ? 'middle' : index ? 'leanRight' : 'leanLeft')}
              className={cn(
                arrow,
                index && 'order-2',
                'border-foreground/30 bg-background text-foreground hover:bg-foreground hover:text-background focus-visible:outline-ring aria-pressed:border-transparent aria-pressed:bg-(--glaze) aria-pressed:text-(--on-glaze)',
              )}
            >
              <Arrow aria-hidden="true" className="size-4" />
            </button>
          );
        })}
        <a
          href="#more"
          aria-label={words.down}
          className={cn(
            arrow,
            'order-1 border-foreground/30 bg-background text-foreground hover:bg-foreground hover:text-background focus-visible:outline-ring',
          )}
        >
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </div>
      <Link
        href={homeOf(base)}
        aria-label={`${name}, ${words.home}`}
        className={cn(
          focus,
          'absolute top-0 left-4 flex items-start gap-4 transition-opacity duration-300 sm:left-20',
          leaving && 'opacity-0',
        )}
      >
        <Mark content={content} />
        <span className="pt-6 font-semibold text-xs uppercase tracking-[0.24em] max-sm:hidden">
          {name}
        </span>
      </Link>
      <div
        style={turned}
        className={cn(
          'absolute top-5 right-4 text-foreground transition-opacity duration-300 sm:right-20',
          leaving && 'opacity-0',
        )}
      >
        <Link
          href={at(base, 'about')}
          className="inline-flex min-h-10 items-center rounded-md bg-foreground px-3.5 font-medium text-background text-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
        >
          {words.about}
        </Link>
      </div>
    </section>
  );
}
