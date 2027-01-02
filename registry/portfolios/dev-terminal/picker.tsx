'use client';

import { type KeyboardEvent, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import type { ScreensProps } from '../shared/screen-row';

const cut =
  '[clip-path:polygon(1.25rem_0,100%_0,100%_calc(100%-1.25rem),calc(100%-1.25rem)_100%,0_100%,0_1.25rem)]';

export function Picker({
  views,
  names,
  name,
  label,
  className,
}: Omit<ScreensProps, 'words'> & { names: string[]; name: string }) {
  const [at, setAt] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const move = (event: KeyboardEvent) => {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = (at + by + views.length) % views.length;
    setAt(next);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };
  return (
    <div
      className={cn(
        'grid items-center gap-y-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]',
        className,
      )}
    >
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        className={`${cut} bg-(--ink) p-4 text-(--paper) sm:p-8 max-lg:order-2`}
      >
        {names.map((one, index) => {
          const on = index === at;
          return (
            <button
              key={one}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={on}
              aria-controls={`${id}-view`}
              tabIndex={on ? 0 : -1}
              onClick={() => setAt(index)}
              onKeyDown={move}
              className={cn(
                'flex min-h-14 w-full cursor-pointer items-center gap-4 px-4 text-start font-mono text-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-current focus-visible:-outline-offset-2 sm:min-h-16 sm:text-2xl',
                on ? 'bg-(--primary) text-(--primary-foreground)' : 'hover:bg-(--paper)/10',
              )}
            >
              <span aria-hidden="true" className={cn(!on && 'opacity-50')}>
                {on ? '>' : '$'}
              </span>
              {name} {one}
            </button>
          );
        })}
      </div>
      <div
        id={`${id}-view`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${at}`}
        className="relative mx-auto grid w-[clamp(15rem,24vw,20rem)] max-lg:order-1"
      >
        {views.map((view, index) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
            key={index}
            aria-hidden={index !== at}
            className={cn(
              'col-start-1 row-start-1 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none [&>*]:w-full!',
              index < at && '-translate-y-10 opacity-0',
              index > at && 'translate-y-10 opacity-0',
            )}
          >
            {view}
          </div>
        ))}
      </div>
    </div>
  );
}
