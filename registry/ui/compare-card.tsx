'use client';

import { Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { AnimatedNumber } from '@/registry/ui/animated-number';
import { Button } from '@/registry/ui/button';

export type CompareItem = { id: string; name: string; total?: number };

export type CompareRow = {
  id: string;
  label: string;
  values: (string | null)[];
  best: number;
  why: string;
};

export type CompareCardProps = {
  items: CompareItem[];
  rows: CompareRow[];
  status?: 'loading' | 'ready';
  matters?: string;
  formatTotal?: (total: number) => string;
  totalNote?: string;
  onChoose?: (id: string) => void;
  className?: string;
};

export function CompareCard({
  items,
  rows,
  status = 'ready',
  matters: first = rows[0]?.id,
  formatTotal,
  totalNote,
  onChoose,
  className,
}: CompareCardProps) {
  const ready = status === 'ready';
  const [matters, setMatters] = useState<string | null>(first ?? null);
  const [at, setAt] = useState(() => rows.find((row) => row.id === first)?.best ?? 0);
  const [chosen, setChosen] = useState<string | null>(null);
  const action = useRef<HTMLButtonElement>(null);
  const swapped = useRef(false);
  const item = items[at] ?? items[0];
  const reason = rows.find((row) => row.id === matters)?.why ?? 'Your choice';
  const columns = {
    gridTemplateColumns: `var(--label) repeat(${items.length}, minmax(3.75rem, 1fr))`,
  };

  useEffect(() => {
    if (!swapped.current) return;
    swapped.current = false;
    action.current?.focus({ preventScroll: true });
  });

  const choose = (id: string | null) => {
    swapped.current = true;
    setChosen(id);
  };

  if (!item) return null;

  if (chosen) {
    return (
      <div
        data-slot="compare-card"
        data-part="surface"
        className={cn(
          'flex w-full items-center gap-3 rounded-3xl border bg-card p-4 text-card-foreground',
          className,
        )}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check aria-hidden="true" className="size-4" />
        </span>
        <p role="status" className="min-w-0 flex-1 truncate font-medium text-sm">
          You chose {items.find((entry) => entry.id === chosen)?.name}
        </p>
        <Button ref={action} variant="ghost" size="sm" onClick={() => choose(null)}>
          Change
        </Button>
      </div>
    );
  }

  const text = (index: number) =>
    cn(
      'pointer-events-none relative min-w-0 break-words px-1 text-xs leading-tight transition-colors @md:px-3 @md:text-sm',
      index === at && ready ? 'text-foreground' : 'text-muted-foreground',
    );
  const bar = (
    <span
      aria-hidden="true"
      className="block h-3 w-2/3 animate-pulse rounded-full bg-muted motion-reduce:animate-none"
    />
  );

  return (
    <div
      data-slot="compare-card"
      data-part="surface"
      aria-busy={!ready}
      className={cn(
        '@container relative isolate w-full select-none overflow-hidden rounded-3xl border bg-card p-3 text-card-foreground',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          '-z-10 pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ember-via/25 to-transparent transition-opacity duration-500 motion-reduce:transition-none',
          ready ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div className="px-3 pt-2 pb-4" aria-live="polite">
        <p className="font-semibold text-xl tracking-tight">{ready ? item.name : 'Comparing…'}</p>
        <p className="text-muted-foreground text-sm">{ready ? reason : 'This takes a moment.'}</p>
      </div>

      <div className="relative [--label:4.5rem] @md:[--label:8rem]">
        <div className="absolute inset-y-0 right-0 left-(--label) flex">
          {items.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              disabled={!ready}
              aria-label={entry.name}
              aria-pressed={index === at}
              onClick={() => {
                setAt(index);
                setMatters(null);
              }}
              className={cn(
                'flex-1 cursor-pointer rounded-2xl transition-[background-color,scale] duration-200 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 active:scale-[0.98] disabled:cursor-default motion-reduce:transition-none',
                index === at && ready ? 'bg-muted' : 'enabled:hover:bg-muted/50',
              )}
            />
          ))}
        </div>

        <div className="pointer-events-none relative grid h-11 items-center" style={columns}>
          <span />
          {items.map((entry, index) => (
            <span key={entry.id} aria-hidden="true" className={cn(text(index), 'font-medium')}>
              {ready ? entry.name : bar}
            </span>
          ))}
        </div>
        {rows.map((row) => (
          <div
            key={row.id}
            className="pointer-events-none relative grid h-11 items-center"
            style={columns}
          >
            <button
              type="button"
              disabled={!ready}
              aria-pressed={row.id === matters}
              aria-label={`${row.label} matters most`}
              onClick={() => {
                setMatters(row.id);
                setAt(row.best);
              }}
              className={cn(
                'pointer-events-auto mr-1 h-9 min-w-0 cursor-pointer rounded-xl px-2 text-left text-xs leading-tight transition-colors @md:px-3 @md:text-sm focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default',
                row.id === matters
                  ? 'font-semibold text-foreground'
                  : 'text-muted-foreground enabled:hover:bg-muted enabled:hover:text-foreground',
              )}
            >
              {row.label}
            </button>
            {items.map((entry, index) => (
              <span key={entry.id} className={cn(text(index), 'tabular-nums')}>
                {ready ? (row.values[index] ?? 'Not found') : bar}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 pt-4 pr-1 pb-1 pl-3">
        <p className="min-w-0 truncate text-muted-foreground text-sm">
          {ready && item.total !== undefined ? (
            <>
              <AnimatedNumber
                value={item.total}
                duration={0.4}
                format={formatTotal}
                className="font-semibold text-base text-foreground"
              />{' '}
              {totalNote}
            </>
          ) : null}
        </p>
        <Button
          ref={action}
          disabled={!ready}
          className="shrink-0"
          onClick={() => {
            choose(item.id);
            onChoose?.(item.id);
          }}
        >
          Choose this one
        </Button>
      </div>
    </div>
  );
}
