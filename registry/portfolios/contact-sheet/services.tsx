'use client';

import { Plus } from 'lucide-react';
import { type PointerEvent, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Photo } from '../shared/photo';
import type { ContactSheetContent } from './types';

type Service = ContactSheetContent['services'][number];

function Row({ item, open, onOpen }: { item: Service; open: boolean; onOpen: () => void }) {
  const [side, setSide] = useState('origin-bottom');
  const id = useId();
  const turn = (event: PointerEvent<HTMLLIElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setSide(event.clientY < box.top + box.height / 2 ? 'origin-top' : 'origin-bottom');
  };
  return (
    <li
      onPointerEnter={turn}
      onPointerLeave={turn}
      className="group relative isolate border-border border-b transition-colors duration-300 hover:text-background motion-reduce:transition-none"
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 scale-y-0 bg-foreground transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 motion-reduce:transition-none',
          side,
        )}
      />
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onOpen}
          className="flex w-full items-center justify-between gap-6 py-6 text-start font-semibold text-3xl tracking-[-0.03em] transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 group-hover:px-6 motion-reduce:transition-none sm:py-9 sm:text-5xl"
        >
          {item.name}
          <Plus
            aria-hidden="true"
            className={cn(
              'size-7 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
              open && 'rotate-45',
            )}
          />
        </button>
      </h3>
      <div
        id={id}
        className={cn(
          'grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-x-12 gap-y-5 pb-8 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:px-6 motion-reduce:transition-none sm:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
            <div>
              <p className="max-w-lg text-pretty text-lg leading-relaxed sm:text-xl">{item.text}</p>
              <p className="mt-4 opacity-70">{item.time}</p>
            </div>
            <div data-part="picture" className="aspect-[3/2] overflow-hidden rounded-2xl">
              <Photo photo={item.photo} sizes="(min-width: 40rem) 22rem, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Services({ items }: { items: Service[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  return (
    <ul className="border-border border-t">
      {items.map((item) => (
        <Row
          key={item.id}
          item={item}
          open={open === item.id}
          onOpen={() => setOpen(open === item.id ? null : item.id)}
        />
      ))}
    </ul>
  );
}
