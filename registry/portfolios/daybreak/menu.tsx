'use client';

import { ArrowRight } from 'lucide-react';
import { type ElementType, type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

export interface MenuProps {
  items: { label: string; about: string; year: string; href: string; picture: ReactNode }[];
  all: { label: string; href: string };
  link: ElementType;
}

export function Menu({ items, all, link: Link }: MenuProps) {
  const [at, setAt] = useState(0);
  return (
    <div
      data-part="panel"
      className="grid w-[46rem] max-w-full origin-top -translate-y-3 scale-[0.97] grid-cols-[1fr_1.05fr] gap-3 rounded-[2rem] border border-border bg-popover p-3 text-popover-foreground opacity-0 shadow-2xl shadow-foreground/15 transition-[opacity,scale,translate] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:translate-y-0 group-data-open/drop:scale-100 group-data-open/drop:opacity-100"
    >
      <div className="flex flex-col">
        <ul className="relative flex-1">
          <li
            aria-hidden="true"
            style={{ translate: `0 ${at * 100}%` }}
            className="absolute inset-x-0 top-0 h-17 rounded-[1.4rem] bg-foreground/7 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span className="absolute top-1/2 left-4 size-3 -translate-y-1/2 rounded-full bg-(--ember-via)" />
          </li>
          {items.map((item, place) => (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                onPointerEnter={() => setAt(place)}
                onFocus={() => setAt(place)}
                className="flex h-17 items-center gap-3 rounded-[1.4rem] ps-11 pe-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-lg tracking-tight">{item.label}</span>
                  <span className="block truncate text-muted-foreground text-sm">{item.about}</span>
                </span>
                <span className="text-muted-foreground text-sm tabular-nums">{item.year}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={all.href}
          className="group/all mt-2 flex min-h-12 items-center justify-between rounded-full bg-foreground px-5 font-medium text-background text-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
        >
          {all.label}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-200 ease-out group-hover/all:translate-x-1 rtl:rotate-180"
          />
        </Link>
      </div>
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-[1.4rem] bg-muted [&_[data-tall]]:w-[36%]"
      >
        {items.map((item, place) => (
          <div
            key={item.href}
            className={cn(
              'absolute inset-0 transition-[opacity,scale] duration-400 ease-out',
              place !== at && 'scale-105 opacity-0',
            )}
          >
            {item.picture}
          </div>
        ))}
      </div>
    </div>
  );
}
