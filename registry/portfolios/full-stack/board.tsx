'use client';

import { ArrowRight } from 'lucide-react';
import { type ElementType, useState } from 'react';

export interface BoardProps {
  items: { label: string; about: string; href: string }[];
  all: { label: string; href: string };
  link: ElementType;
}

const row =
  'relative flex h-16 items-center gap-4 rounded-lg ps-14 pe-4 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2';

export function Board({ items, all, link: Link }: BoardProps) {
  const [stop, setStop] = useState(0);
  return (
    <div
      data-part="panel"
      className="w-[27rem] origin-top-left -translate-y-3 rounded-xl border border-border bg-popover p-2 text-popover-foreground opacity-0 shadow-2xl shadow-foreground/15 transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:translate-y-0 group-data-open/drop:opacity-100"
    >
      <ul className="relative">
        <li
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-[1.6875rem] w-0.5 origin-top scale-y-0 bg-foreground/20 transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-open/drop:scale-y-100"
        />
        <li
          aria-hidden="true"
          style={{ translate: `0 ${stop * 4}rem` }}
          className="absolute top-5 left-4 z-10 grid size-6 place-items-center rounded-full bg-primary transition-[translate] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <span className="size-2 rounded-full bg-primary-foreground" />
        </li>
        {items.map((item, place) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onPointerEnter={() => setStop(place)}
              onFocus={() => setStop(place)}
              className={row}
            >
              <span
                aria-hidden="true"
                className="absolute left-[1.4375rem] size-2.5 rounded-full bg-muted-foreground"
              />
              <span className="flex-1">
                <span className="block font-semibold tracking-tight">{item.label}</span>
                <span className="block text-muted-foreground text-sm">{item.about}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mx-2 my-2 border-foreground/25 border-t-2 border-dashed" />
      <Link
        href={all.href}
        className="group/all flex min-h-11 items-center justify-between rounded-lg px-4 font-medium text-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2"
      >
        {all.label}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 ease-out group-hover/all:translate-x-1 rtl:rotate-180"
        />
      </Link>
    </div>
  );
}
