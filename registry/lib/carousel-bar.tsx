'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { cn } from '@/lib/utils';

export interface SlidesOptions {
  count: number;
  index?: number;
  defaultIndex?: number;
  loop?: boolean;
  onIndexChange?: (index: number) => void;
}

export function useSlides({
  count,
  index: held,
  defaultIndex = 0,
  loop = false,
  onIndexChange,
}: SlidesOptions) {
  const [own, setOwn] = useState(defaultIndex);
  const end = Math.max(0, count - 1);
  const keep = (value: number) => Math.min(end, Math.max(0, value));
  const index = keep(held ?? own);

  const go = (to: number) => {
    const next = loop && count ? (to + count) % count : keep(to);
    if (next === index) return;
    if (held === undefined) setOwn(next);
    onIndexChange?.(next);
  };
  const onKeys = (event: KeyboardEvent) => {
    if (event.defaultPrevented) return;
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by) return;
    event.preventDefault();
    go(index + by);
  };

  return { index, go, onKeys, atStart: !loop && index === 0, atEnd: !loop && index === end };
}

const arrow =
  'inline-flex size-9 items-center justify-center rounded-full outline-none transition-colors hover:bg-background/70 focus-visible:ring-2 focus-visible:ring-ring aria-disabled:cursor-not-allowed aria-disabled:opacity-35';

export function CarouselBar({
  titles,
  slides,
  className,
}: {
  titles: readonly string[];
  slides: ReturnType<typeof useSlides>;
  className?: string;
}) {
  const { index, go, atStart, atEnd } = slides;
  return (
    <div
      data-part="panel"
      className={cn(
        'absolute inset-x-4 bottom-5 z-10 mx-auto flex w-fit items-center justify-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 px-2 text-foreground shadow-sm backdrop-blur-sm',
        className,
      )}
    >
      <button
        type="button"
        aria-label="Previous picture"
        aria-disabled={atStart || undefined}
        onClick={() => go(index - 1)}
        className={arrow}
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </button>
      <div className="flex items-center justify-center">
        {titles.map((title, at) => (
          <button
            key={title}
            type="button"
            aria-label={`Picture ${at + 1}: ${title}`}
            aria-current={at === index || undefined}
            onClick={() => go(at)}
            className="group h-9 rounded-full px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="block h-2 w-2 rounded-full bg-current opacity-30 transition-[width,opacity] duration-300 group-aria-[current]:w-7 group-aria-[current]:opacity-100 motion-reduce:transition-none" />
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-label="Next picture"
        aria-disabled={atEnd || undefined}
        onClick={() => go(index + 1)}
        className={arrow}
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
