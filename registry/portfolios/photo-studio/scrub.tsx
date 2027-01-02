'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Photo } from '../shared/photo';
import { spot } from './frames';
import { Print } from './print';
import type { Roll } from './types';

export function Scrub({ roll, sizes }: { roll: Roll; sizes: string }) {
  const { frames, kept } = roll;
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(kept);
  const box = useRef<HTMLDivElement>(null);
  const main = frames[kept];

  useEffect(() => {
    const node = box.current;
    const card: HTMLElement | null = node?.closest('li') ?? node;
    if (!node || !card) return;
    const back = () => setNow(kept);
    const move = (event: PointerEvent) => {
      const area = node.getBoundingClientRect();
      const part = (event.clientX - area.left) / area.width;
      if (part < 0 || part >= 1 || event.clientY < area.top || event.clientY > area.bottom)
        return back();
      setReady(true);
      setNow(Math.floor(part * frames.length));
    };
    card.addEventListener('pointermove', move, { passive: true });
    card.addEventListener('pointerleave', back);
    card.addEventListener('pointercancel', back);
    return () => {
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', back);
      card.removeEventListener('pointercancel', back);
    };
  }, [frames.length, kept]);

  return (
    <div ref={box} className="relative size-full overflow-hidden">
      {main ? (
        <Print photo={main.photo} sizes={sizes} style={{ objectPosition: spot(main.at) }} />
      ) : null}
      {ready
        ? frames.map((frame, index) =>
            index === kept ? null : (
              <Photo
                key={frame.photo.src}
                photo={{ ...frame.photo, about: '' }}
                first
                sizes={sizes}
                style={{ objectPosition: spot(frame.at) }}
                className={cn('absolute inset-0 duration-0', now !== index && 'invisible')}
              />
            ),
          )
        : null}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-x-4 bottom-4 flex gap-1 rounded-full bg-background p-1.5 transition-opacity duration-200',
          ready ? 'opacity-100' : 'opacity-0',
        )}
      >
        {frames.map((frame, index) => (
          <span
            key={frame.photo.src}
            className={cn(
              'h-1 flex-1 rounded-full',
              index === now ? 'bg-primary' : 'bg-foreground/15',
            )}
          />
        ))}
      </div>
    </div>
  );
}
