'use client';

import { type ComponentProps, type CSSProperties, memo, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export interface PerspectiveGridProps extends ComponentProps<'div'> {
  gridSize?: number;
  showOverlay?: boolean;
  fadeRadius?: number;
  colors?: readonly [string, string, string, string];
}

const Tiles = memo(function Tiles({ count }: { count: number }) {
  return Array.from({ length: count }, (_, at) => (
    <i
      // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
      key={at}
      className="min-h-px min-w-px border border-foreground/10 transition-colors duration-[1500ms] hover:duration-0 nth-[4n+1]:hover:bg-(--tile-1) nth-[4n+2]:hover:bg-(--tile-2) nth-[4n+3]:hover:bg-(--tile-3) nth-[4n]:hover:bg-(--tile-4) motion-reduce:duration-0"
    />
  ));
});

export function PerspectiveGrid({
  gridSize = 40,
  showOverlay = true,
  fadeRadius = 80,
  colors = ['var(--info)', 'var(--success)', 'var(--warning)', 'var(--destructive)'],
  className,
  style,
  children,
  ...props
}: PerspectiveGridProps) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [one, two, three, four] = colors;

  return (
    <div
      data-slot="perspective-grid"
      className={cn('relative size-full overflow-hidden bg-background', className)}
      style={
        {
          perspective: '2000px',
          '--tile-1': one,
          '--tile-2': two,
          '--tile-3': three,
          '--tile-4': four,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 grid aspect-square w-[80rem] origin-center"
        style={{
          transform: 'translate(-50%, -50%) rotateX(30deg) rotateY(-5deg) rotateZ(20deg) scale(2)',
          gridTemplate: `repeat(${gridSize}, 1fr) / repeat(${gridSize}, 1fr)`,
        }}
      >
        {ready ? <Tiles count={gridSize * gridSize} /> : null}
      </div>
      {showOverlay ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle, transparent 25%, var(--background) ${fadeRadius}%)`,
          }}
        />
      ) : null}
      {children ? <div className="pointer-events-none absolute inset-0">{children}</div> : null}
    </div>
  );
}
