'use client';

import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { focus } from './paths';

export interface Folder {
  title: string;
  text: string;
  gets: readonly string[];
}

const tab =
  'flex h-13 items-center gap-3 whitespace-nowrap rounded-t-2xl border border-border border-b-0 bg-card px-5';

function Label({ title, number }: { title: string; number: number }) {
  return (
    <>
      <span className="text-muted-foreground text-sm tabular-nums">0{number}</span>
      <span className="font-semibold tracking-tight max-sm:sr-only">{title}</span>
    </>
  );
}

export function Folders({ items, gets }: { items: readonly Folder[]; gets: string }) {
  const list = useRef<HTMLOListElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const bodies = [...(list.current?.querySelectorAll<HTMLElement>('[data-part="body"]') ?? [])];
    const sized = new ResizeObserver(() =>
      setHeight(Math.max(...bodies.map((body) => body.offsetHeight)) + 2),
    );
    for (const body of bodies) sized.observe(body);
    return () => sized.disconnect();
  }, []);

  function show(index: number) {
    const all = list.current;
    const first = all?.children[0];
    if (!all || !(first instanceof HTMLElement)) return;
    const step = first.offsetHeight + Number.parseFloat(getComputedStyle(all).rowGap);
    const stop = Number.parseFloat(getComputedStyle(first).top) || 88;
    scrollTo({
      top: all.getBoundingClientRect().top + scrollY - stop + step * index,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <ol
      ref={list}
      className="mt-12 flex flex-col gap-10 [@media(min-height:40rem)]:after:h-[28vh] lg:mt-16"
    >
      {items.map((item, index) => (
        <li
          key={item.title}
          className="pointer-events-none top-17 sm:top-22 [@media(min-height:40rem)]:sticky"
        >
          <div className="relative z-10 -mb-px flex gap-3 ps-6 sm:max-lg:gap-2 lg:gap-9 lg:ps-0">
            {items.slice(0, index).map((before, place) => (
              <span key={before.title} aria-hidden="true" className={cn(tab, 'invisible')}>
                <Label title={before.title} number={place + 1} />
              </span>
            ))}
            <h3>
              <button
                type="button"
                onClick={() => show(index)}
                className={cn(tab, focus, 'pointer-events-auto cursor-pointer rounded-b-none')}
              >
                <Label title={item.title} number={index + 1} />
              </button>
            </h3>
          </div>
          <div
            data-part="card"
            style={{ minHeight: height }}
            className="pointer-events-auto rounded-3xl border border-border bg-card text-card-foreground"
          >
            <div
              data-part="body"
              className="grid content-start gap-x-16 gap-y-8 p-6 sm:min-h-88 sm:p-10 lg:grid-cols-[7fr_5fr] lg:p-12"
            >
              <div>
                <p
                  aria-hidden="true"
                  className="mb-4 font-semibold text-muted-foreground sm:hidden"
                >
                  {item.title}
                </p>
                <p className="max-w-2xl text-pretty font-medium text-2xl leading-snug tracking-tight sm:text-4xl">
                  {item.text}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">{gets}</p>
                <ul className="mt-4 grid gap-3 text-lg">
                  {item.gets.map((get) => (
                    <li key={get} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                      {get}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
