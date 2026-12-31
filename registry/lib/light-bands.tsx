'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

export type BandColors = readonly [string, string, string];

const stripes =
  'repeating-linear-gradient(100deg, var(--void) 0%, var(--void) 7%, transparent 10%, transparent 12%, var(--void) 16%)';
const edge = 'radial-gradient(ellipse at 100% 0%, black 40%, transparent 70%)';

export function LightBands({
  colors = ['var(--ember-via)', 'var(--ember-from)', 'var(--ember-to)'],
  seconds = 60,
  className,
}: {
  colors?: BandColors;
  seconds?: number;
  className?: string;
}) {
  const drift = useRef<HTMLDivElement>(null);
  const [one, two, three] = colors;
  const bands = `repeating-linear-gradient(100deg, ${one} 10%, ${two} 15%, ${one} 20%, ${three} 25%, ${one} 30%)`;

  useEffect(() => {
    const layer = drift.current;
    if (!layer?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const motion = layer.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
      { duration: (seconds * 2000) / 3, iterations: Number.POSITIVE_INFINITY },
    );
    return () => motion.cancel();
  }, [seconds]);

  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-0 overflow-hidden', className)}
      style={{
        backgroundImage: `${stripes}, ${bands}`,
        backgroundSize: '300% 100%, 200% 100%',
        backgroundPosition: '50% 50%',
        maskImage: edge,
        WebkitMaskImage: edge,
      }}
    >
      <div
        className="absolute inset-0 overflow-hidden mix-blend-difference"
        style={{ backgroundImage: bands }}
      >
        <div
          ref={drift}
          className="absolute inset-y-0 -left-1/2 w-[400%] will-change-transform"
          style={{ backgroundImage: stripes, backgroundSize: '50% 100%' }}
        />
      </div>
    </div>
  );
}
