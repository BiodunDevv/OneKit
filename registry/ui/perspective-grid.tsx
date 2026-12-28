'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

interface PerspectiveGridProps {
  className?: string;
  gridSize?: number;
  showOverlay?: boolean;
  fadeRadius?: number;
}

export function PerspectiveGrid({
  className,
  gridSize = 40,
  showOverlay = true,
  fadeRadius = 80,
}: PerspectiveGridProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tiles = useMemo(() => Array.from({ length: gridSize * gridSize }), [gridSize]);

  return (
    <div
      className={cn(
        'relative w-full h-full overflow-hidden bg-[color-mix(in_oklab,white_100%,transparent)] dark:bg-[color-mix(in_oklab,black_100%,transparent)]',
        '[--fade-stop:color-mix(in_oklab,_white_100%,_transparent)] dark:[--fade-stop:color-mix(in_oklab,_black_100%,_transparent)]',
        className,
      )}
      style={{
        perspective: '2000px',
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className="absolute w-[80rem] aspect-square grid origin-center"
        style={{
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%) rotateX(30deg) rotateY(-5deg) rotateZ(20deg) scale(2)',
          transformStyle: 'preserve-3d',
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {mounted &&
          tiles.map((_, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: A fixed list; order never changes.
              key={i}
              className="tile min-h-[1px] min-w-[1px] border border-[color-mix(in_oklab,white_70%,black)] dark:border-[color-mix(in_oklab,white_30%,black)] bg-transparent transition-colors duration-[1500ms] hover:duration-0"
            />
          ))}
      </div>

      {showOverlay && (
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: `radial-gradient(circle, transparent 25%, var(--fade-stop) ${fadeRadius}%)`,
          }}
        />
      )}
    </div>
  );
}

export default PerspectiveGrid;
