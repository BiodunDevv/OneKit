'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/utils';

export interface CollageImage {
  src: string;
  alt: string;
}

export interface PhotoCollageProps extends Omit<ComponentProps<'div'>, 'children'> {
  images: readonly CollageImage[];
  defaultTidy?: boolean;
  tidyLabel?: string;
  scatterLabel?: string;
}

const places = [
  { x: '34%', y: '-14%', rotate: -11 },
  { x: '10%', y: '20%', rotate: 7 },
  { x: '-4%', y: '-20%', rotate: -4 },
  { x: '-14%', y: '16%', rotate: 9 },
  { x: '-36%', y: '-8%', rotate: -8 },
] as const;

export function PhotoCollage({
  images,
  defaultTidy = false,
  tidyLabel = 'Tidy up',
  scatterLabel = 'Scatter',
  className,
  ...props
}: PhotoCollageProps) {
  const [tidy, setTidy] = useState(defaultTidy);
  const still = useReducedMotion();

  return (
    <div
      data-slot="photo-collage"
      className={cn('flex w-full max-w-2xl flex-col items-center gap-14 py-10', className)}
      {...props}
    >
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: The button below does the same. */}
      {/* biome-ignore lint/a11y/noNoninteractiveElementInteractions: The button below does the same. */}
      <ul
        onClick={() => setTidy(!tidy)}
        className="flex w-full cursor-pointer justify-center gap-2 sm:gap-3"
      >
        {images.map((image, index) => {
          const place = places[index % places.length] ?? places[0];
          return (
            <motion.li
              key={image.src}
              initial={false}
              animate={tidy ? { x: 0, y: 0, rotate: 0 } : place}
              transition={
                still
                  ? { duration: 0 }
                  : { type: 'spring', bounce: 0.42, duration: 0.9, delay: index * 0.03 }
              }
              className="min-w-0 max-w-32 flex-1"
            >
              <img
                src={image.src}
                alt={image.alt}
                draggable={false}
                className="aspect-4/5 w-full rounded-xl border-4 border-card object-cover shadow-foreground/15 shadow-lg"
              />
            </motion.li>
          );
        })}
      </ul>
      <button
        type="button"
        aria-pressed={tidy}
        onClick={() => setTidy(!tidy)}
        className="min-h-10 rounded-full border border-input bg-card px-5 font-semibold text-sm transition-[scale] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:scale-97"
      >
        {tidy ? scatterLabel : tidyLabel}
      </button>
    </div>
  );
}
