'use client';

import * as React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface HighlightItem {
  label: string;
  color?: string;
}

export interface HighlightGridProps {
  rows?: HighlightItem[][];
  colors?: string[];
  transitionDuration?: number;
  highlightFirst?: boolean;
  className?: string;
}

const DEFAULT_COLORS = [
  'color-mix(in oklab, var(--info) 60%, black)',
  'color-mix(in oklab, var(--success) 60%, black)',
  'color-mix(in oklab, var(--destructive) 60%, black)',
  'color-mix(in oklab, var(--ember-via) 60%, black)',
  'color-mix(in oklab, var(--warning) 60%, black)',
  'color-mix(in oklab, var(--info) 45%, black)',
  'color-mix(in oklab, var(--success) 45%, black)',
  'color-mix(in oklab, var(--ember-via) 45%, black)',
];

const DEFAULT_ROWS: HighlightItem[][] = [
  [{ label: 'html' }, { label: 'css' }, { label: 'javascript' }],
  [
    { label: 'gsap' },
    { label: 'scrolltrigger' },
    { label: 'react' },
    { label: 'next.js' },
    { label: 'three.js' },
  ],
];

export function HighlightGrid({
  rows = DEFAULT_ROWS,
  colors = DEFAULT_COLORS,
  transitionDuration = 250,
  highlightFirst = true,
  className,
}: HighlightGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<Map<number, HTMLElement>>(new Map());
  const activeRef = useRef<{ gi: number; color: string } | null>(null);
  const [active, setActive] = useState<number | null>(highlightFirst ? 0 : null);

  const gridRows = useMemo(() => {
    let gi = 0;
    return rows.map((row) =>
      row.map((item) => {
        const idx = gi++;
        return { label: item.label, color: item.color ?? colors[idx % colors.length], gi: idx };
      }),
    );
  }, [rows, colors]);

  const moveTo = useCallback((gi: number, color: string) => {
    const grid = gridRef.current;
    const highlight = highlightRef.current;
    const el = cellRefs.current.get(gi);
    if (!grid || !highlight || !el) return;

    const rect = el.getBoundingClientRect();
    const crect = grid.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    highlight.style.opacity = '1';
    highlight.style.transform = `translate(${rect.left - crect.left}px, ${rect.top - crect.top}px)`;
    highlight.style.width = `${rect.width}px`;
    highlight.style.height = `${rect.height}px`;
    highlight.style.backgroundColor = color;
    activeRef.current = { gi, color };
  }, []);

  useEffect(() => {
    let rafId: number;
    const updatePosition = () => {
      if (activeRef.current) {
        moveTo(activeRef.current.gi, activeRef.current.color);
      } else if (highlightFirst && gridRows[0]?.[0]) {
        const first = gridRows[0][0];
        const h = highlightRef.current;
        if (h) {
          h.style.transitionDuration = '0s';
          moveTo(first.gi, first.color!);
          rafId = requestAnimationFrame(() => {
            if (h) h.style.transitionDuration = `${transitionDuration}ms`;
          });
        }
      }
    };

    rafId = requestAnimationFrame(updatePosition);

    let resizeRaf: number;
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        if (activeRef.current) moveTo(activeRef.current.gi, activeRef.current.color);
      });
    };

    const grid = gridRef.current;
    const ro = grid ? new ResizeObserver(onResize) : null;
    if (grid && ro) ro.observe(grid);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [gridRows, highlightFirst, moveTo, transitionDuration]);

  return (
    // biome-ignore lint/a11y/useSemanticElements: A fieldset is for form controls.
    <div
      role="group"
      aria-label="Highlight grid"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: Scrolls sideways on narrow screens.
      tabIndex={0}
      className={cn(
        'relative flex min-h-[360px] w-full items-center justify-start overflow-x-auto overflow-y-hidden lg:justify-center',
        className,
      )}
    >
      <div
        ref={gridRef}
        className="relative mx-auto flex h-[280px] w-[92%] min-w-[600px] max-w-[940px] shrink-0 flex-col border border-[color-mix(in_oklab,black_15%,transparent)] dark:border-[color-mix(in_oklab,white_20%,transparent)] sm:h-[340px]"
      >
        <div
          ref={highlightRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-0 opacity-0"
          style={{
            backgroundImage:
              'radial-gradient(120% 120% at 50% 0%, color-mix(in oklab, white 28%, transparent), color-mix(in oklab, white 0%, transparent) 52%), linear-gradient(180deg, color-mix(in oklab, white 0%, transparent) 55%, color-mix(in oklab, black 22%, transparent))',
            transitionProperty: 'transform, width, height, background-color, opacity',
            transitionDuration: `${transitionDuration}ms`,
            transitionTimingFunction: 'ease',
          }}
        />

        {gridRows.map((row, r) => (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
            key={r}
            className={cn(
              'flex flex-1',
              r < gridRows.length - 1 &&
                'border-b border-[color-mix(in_oklab,black_15%,transparent)] dark:border-[color-mix(in_oklab,white_20%,transparent)]',
            )}
          >
            {row.map((cell, c) => {
              const isActive = active === cell.gi;
              return (
                // biome-ignore lint/a11y/noStaticElementInteractions: Pointer decoration only; nothing is lost without it.
                <div
                  key={cell.gi}
                  ref={(el) => {
                    if (el) cellRefs.current.set(cell.gi, el);
                    else cellRefs.current.delete(cell.gi);
                  }}
                  // The cell takes the colour once the highlight has arrived.
                  style={{
                    backgroundColor: isActive ? cell.color : undefined,
                    transition: isActive
                      ? `background-color 0s linear ${transitionDuration}ms`
                      : undefined,
                  }}
                  onMouseEnter={() => {
                    setActive(cell.gi);
                    moveTo(cell.gi, cell.color!);
                  }}
                  className={cn(
                    'flex h-full flex-1 items-center justify-center p-2 text-center',
                    c < row.length - 1 &&
                      'border-r border-[color-mix(in_oklab,black_15%,transparent)] dark:border-[color-mix(in_oklab,white_20%,transparent)]',
                  )}
                >
                  <p
                    className={cn(
                      'relative z-[2] whitespace-nowrap font-mono text-[13px] font-medium uppercase transition-colors duration-200 select-none',
                      isActive
                        ? 'text-[color-mix(in_oklab,white_100%,transparent)]'
                        : 'text-[color-mix(in_oklab,white_40%,black)] dark:text-[color-mix(in_oklab,white_70%,transparent)]',
                    )}
                  >
                    ( {cell.label} )
                  </p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HighlightGrid;
