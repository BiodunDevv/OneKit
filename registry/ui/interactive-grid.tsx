'use client';

import { type ComponentProps, type CSSProperties, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface HighlightItem {
  label: string;
  href?: string;
  color?: string;
}

export interface InteractiveGridProps extends Omit<ComponentProps<'div'>, 'children'> {
  rows: readonly (readonly HighlightItem[])[];
  colors?: readonly string[];
  activeTextColor?: string;
  transitionDuration?: number;
  highlightFirst?: boolean;
}

const tones = ['destructive', 'info', 'success', 'primary', 'warning'];
const sheen =
  'radial-gradient(120% 120% at 50% 0%, color-mix(in srgb, white 28%, transparent), transparent 52%), linear-gradient(180deg, transparent 55%, color-mix(in srgb, black 22%, transparent))';

export function InteractiveGrid({
  rows,
  colors,
  activeTextColor,
  transitionDuration = 250,
  highlightFirst = true,
  className,
  ...props
}: InteractiveGridProps) {
  const [active, setActive] = useState(highlightFirst ? 0 : -1);
  const [placed, setPlaced] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLElement | null)[]>([]);
  const items = rows.flat();
  const tone = tones[active % tones.length];
  const own = items[active]?.color ?? colors?.[active % colors.length];
  const color = own ?? `var(--${tone})`;
  const ink = activeTextColor ?? (own ? 'white' : `var(--${tone}-foreground)`);

  useLayoutEffect(() => {
    const box = grid.current;
    const glow = light.current;
    if (!box || !glow || active < 0) return;
    const place = () => {
      const cell = cells.current[active];
      if (!cell) return;
      glow.style.transform = `translate(${cell.offsetLeft}px, ${cell.offsetTop}px)`;
      glow.style.width = `${cell.offsetWidth}px`;
      glow.style.height = `${cell.offsetHeight}px`;
      glow.style.opacity = '1';
    };
    if (glow.style.opacity !== '1') {
      const { transitionProperty } = glow.style;
      glow.style.transitionProperty = 'none';
      place();
      glow.getBoundingClientRect();
      glow.style.transitionProperty = transitionProperty;
      setPlaced(true);
    } else place();
    const sizes = new ResizeObserver(place);
    sizes.observe(box);
    return () => sizes.disconnect();
  }, [active]);

  let count = -1;
  return (
    <div data-slot="interactive-grid" className={cn('@container w-full', className)} {...props}>
      <div
        ref={grid}
        style={{ '--ink': ink } as CSSProperties}
        data-part="panel"
        className="relative mx-auto flex w-full max-w-[940px] flex-col border border-foreground/20 @2xl:h-[340px]"
      >
        <div
          ref={light}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 opacity-0 transition-[transform,width,height,background-color,opacity] ease-[ease] motion-reduce:transition-none"
          style={{
            backgroundColor: color,
            backgroundImage: sheen,
            transitionDuration: `${transitionDuration}ms`,
          }}
        />
        {rows.map((row) => (
          <ul
            key={row.map((item) => item.label).join()}
            className="flex flex-1 flex-col border-foreground/20 not-last:border-b @2xl:flex-row"
          >
            {row.map((item) => {
              count += 1;
              const at = count;
              const words = `( ${item.label} )`;
              const look = cn(
                'relative flex size-full min-h-12 items-center justify-center p-2 text-center font-medium font-mono text-[13px] uppercase outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
                at === active ? 'text-(--ink)' : 'text-muted-foreground',
              );
              return (
                <li
                  key={item.label}
                  ref={(node) => {
                    cells.current[at] = node;
                  }}
                  data-active={at === active || undefined}
                  style={at === active && !placed ? { backgroundColor: color } : undefined}
                  onPointerEnter={() => setActive(at)}
                  className="flex-1 border-foreground/20 not-last:border-b @2xl:not-last:border-r @2xl:not-last:border-b-0"
                >
                  {item.href ? (
                    <a href={item.href} onFocus={() => setActive(at)} className={look}>
                      {words}
                    </a>
                  ) : (
                    <span className={look}>{words}</span>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default InteractiveGrid;
