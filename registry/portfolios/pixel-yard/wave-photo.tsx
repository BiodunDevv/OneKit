'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { WaveGrid } from '@/registry/ui/wave-grid';
import { Photo, type PhotoInfo } from '../shared/photo';
import { Ripples } from '../shared/ripples';

const shortest = 1100;
const longest = 2600;

export function WavePhoto({ photo, sizes }: { photo: PhotoInfo; sizes?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'waves' | 'opens' | 'open'>('waves');

  useEffect(() => {
    const image = box.current?.querySelector('img');
    if (!image || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState('open');
      return;
    }
    const began = performance.now();
    let moving = 0;
    let request = 0;
    const look = (now: number) => {
      const waves = box.current?.querySelector('[data-slot="wave-grid"]');
      if (!moving && waves?.getAttribute('data-state') === 'ready') moving = now;
      const loaded = image.complete;
      const seen = moving > 0 && now - moving > shortest;
      if (loaded && (seen || now - began > longest)) {
        setState('opens');
        return;
      }
      request = requestAnimationFrame(look);
    };
    request = requestAnimationFrame(look);
    return () => cancelAnimationFrame(request);
  }, []);

  return (
    <div ref={box} data-waves={state} className="relative size-full overflow-hidden bg-muted">
      {state === 'open' ? null : (
        <WaveGrid
          aria-hidden="true"
          cells={34}
          height={1.3}
          speed={1.25}
          base="--muted"
          colour="--primary"
          className="absolute inset-0 motion-reduce:hidden"
        />
      )}
      <div
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) setState('open');
        }}
        className={cn(
          'absolute inset-0 transition-[clip-path] duration-[1500ms] ease-[cubic-bezier(0.65,0,0.2,1)] motion-reduce:transition-none',
          state === 'waves' && 'motion-safe:[clip-path:circle(0%_at_55%_50%)]',
          state === 'opens' && '[clip-path:circle(125%_at_55%_50%)]',
        )}
      >
        <div
          className={cn(
            'size-full transition-transform duration-[2200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
            state === 'waves' && 'motion-safe:scale-125',
          )}
        >
          <Photo photo={photo} first sizes={sizes} />
        </div>
        {state === 'open' ? <Ripples photo={photo} /> : null}
      </div>
    </div>
  );
}
