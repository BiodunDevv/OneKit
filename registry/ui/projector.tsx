'use client';

import type { ComponentProps, KeyboardEvent, ReactNode } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/registry/lib/utils';

export interface ProjectorItem {
  id: string;
  title: string;
  object: ReactNode;
  screen: ReactNode;
}

export interface ProjectorProps
  extends Omit<ComponentProps<'div'>, 'children' | 'defaultValue' | 'onChange'> {
  items: ProjectorItem[];
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  pickOnHover?: boolean;
  screenClassName?: string;
}

const HOVER_DELAY = 120;

export function Projector({
  items,
  label,
  value,
  defaultValue,
  onValueChange,
  pickOnHover = true,
  screenClassName,
  className,
  ...props
}: ProjectorProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue ?? items[0]?.id);
  const [lit, setLit] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLDivElement>(null);
  const beam = useRef<HTMLDivElement>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const hover = useRef(0);
  const wanted = value ?? inner;
  const current = Math.max(
    0,
    items.findIndex((item) => item.id === wanted),
  );

  const aim = useCallback(() => {
    const object = shelf.current?.children[current];
    if (!root.current || !wall.current || !beam.current || !object) return;
    const page = root.current.getBoundingClientRect();
    const screen = wall.current.getBoundingClientRect();
    const hand = object.getBoundingClientRect();
    const middle = hand.left + hand.width / 2 - page.left;
    const x = Math.min(Math.max(middle, 0), page.width);
    const y = hand.top + hand.height * 0.4 - page.top;
    const edge = screen.bottom - page.top - 24;
    const left = screen.left - page.left + 6;
    const right = screen.right - page.left - 6;
    beam.current.style.clipPath = `polygon(${left}px ${edge}px, ${right}px ${edge}px, ${x + 15}px ${y}px, ${x - 15}px ${y}px)`;
  }, [current]);

  useEffect(() => {
    aim();
    const size = new ResizeObserver(aim);
    if (root.current) size.observe(root.current);
    return () => size.disconnect();
  }, [aim]);

  useEffect(() => {
    if (!root.current) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        setLit(true);
      },
      { threshold: 0.4 },
    );
    seen.observe(root.current);
    return () => {
      seen.disconnect();
      window.clearTimeout(hover.current);
    };
  }, []);

  const pick = (index: number) => {
    const item = items[index];
    window.clearTimeout(hover.current);
    if (!item || index === current) return;
    setInner(item.id);
    onValueChange?.(item.id);
  };

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const back = getComputedStyle(event.currentTarget).direction === 'rtl' ? 1 : -1;
    const steps: Record<string, number> = {
      ArrowLeft: index + back,
      ArrowRight: index - back,
      Home: 0,
      End: items.length - 1,
    };
    const step = steps[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const next = (step + items.length) % items.length;
    pick(next);
    const button = shelf.current?.children[next];
    if (button instanceof HTMLElement) button.focus();
  };

  if (!items.length) return null;

  return (
    <div
      ref={root}
      data-slot="projector"
      data-lit={lit || undefined}
      className={cn('group/projector relative isolate w-full', className)}
      {...props}
    >
      <div
        ref={beam}
        aria-hidden="true"
        data-slot="projector-beam"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-8% from-primary via-26% via-primary/50 to-46% to-primary/15 opacity-0 transition-[opacity,clip-path] duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-data-lit/projector:opacity-70 motion-reduce:transition-none"
      />
      <div
        ref={wall}
        data-slot="projector-screen"
        className={cn(
          'relative mx-auto aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-2xl border bg-card shadow-foreground/10 shadow-xl',
          screenClassName,
        )}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`${id}-screen-${index}`}
            aria-labelledby={`${id}-object-${index}`}
            inert={index !== current}
            className={cn(
              'absolute inset-0 transition-opacity duration-[260ms] ease-out motion-reduce:transition-none [&>img]:size-full [&>img]:object-cover [&>img]:object-top',
              index === current ? 'z-10 opacity-100' : 'opacity-0 delay-[260ms]',
            )}
          >
            {item.screen}
          </div>
        ))}
      </div>
      <div
        ref={shelf}
        role="tablist"
        aria-label={label}
        data-slot="projector-shelf"
        onScroll={aim}
        className="mx-auto mt-6 flex max-w-3xl overflow-x-auto border-b [scrollbar-width:none]"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${id}-object-${index}`}
            aria-selected={index === current}
            aria-controls={`${id}-screen-${index}`}
            tabIndex={index === current ? 0 : -1}
            onClick={() => pick(index)}
            onKeyDown={(event) => move(event, index)}
            onPointerEnter={(event) => {
              if (!pickOnHover || event.pointerType !== 'mouse') return;
              window.clearTimeout(hover.current);
              hover.current = window.setTimeout(() => pick(index), HOVER_DELAY);
            }}
            onPointerLeave={() => window.clearTimeout(hover.current)}
            className="group/object flex h-32 min-w-24 flex-1 cursor-pointer flex-col items-center justify-end gap-2.5 rounded-t-2xl px-1.5 pt-6 pb-3 font-medium text-muted-foreground text-sm outline-none transition-colors hover:text-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 aria-selected:text-foreground"
          >
            <span
              aria-hidden="true"
              className="flex h-14 origin-bottom items-end justify-center transition-transform duration-[380ms] ease-[cubic-bezier(0.3,1.45,0.5,1)] group-hover/object:-translate-y-1 group-aria-selected/object:-translate-y-1.5 group-aria-selected/object:scale-120 motion-reduce:transition-none [&>*]:max-h-full"
            >
              {item.object}
            </span>
            <span className="max-w-full truncate">{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
