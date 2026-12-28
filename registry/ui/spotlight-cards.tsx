'use client';

import type { ComponentProps, PointerEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SpotlightCard {
  id: string;
  title: string;
  body: string;
  icon?: ReactNode;
  href: string;
}

export interface SpotlightCardsProps extends ComponentProps<'ul'> {
  cards: readonly SpotlightCard[];
}

/** Cards that share one light, following the pointer across their edges. */
export function SpotlightCards({ cards, className, onPointerMove, ...props }: SpotlightCardsProps) {
  function follow(event: PointerEvent<HTMLUListElement>) {
    for (const card of event.currentTarget.querySelectorAll('li')) {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', `${event.clientX - box.left}px`);
      card.style.setProperty('--y', `${event.clientY - box.top}px`);
    }
    onPointerMove?.(event);
  }

  return (
    <ul
      className={cn('group/spot grid w-full gap-3 sm:grid-cols-3', className)}
      onPointerMove={follow}
      {...props}
    >
      {cards.map((card) => (
        <li
          key={card.id}
          className="relative overflow-hidden rounded-2xl bg-border p-px has-focus-visible:bg-ring"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(180px_circle_at_var(--x,50%)_var(--y,-60px),var(--ember-via),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
          />
          <div className="relative flex h-full flex-col gap-2 rounded-[15px] bg-card p-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[15px] bg-[radial-gradient(240px_circle_at_var(--x,50%)_var(--y,-80px),color-mix(in_oklab,var(--ember-via)_16%,transparent),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
            />
            {card.icon ? (
              <span aria-hidden="true" className="text-ring [&_svg]:size-5">
                {card.icon}
              </span>
            ) : null}
            <a
              href={card.href}
              className="font-medium outline-none after:absolute after:inset-0 focus-visible:underline"
            >
              {card.title}
            </a>
            <p className="text-muted-foreground text-sm">{card.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
