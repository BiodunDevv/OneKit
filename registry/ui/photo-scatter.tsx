'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, useState } from 'react';
import { cn } from '@/lib/utils';

export interface ScatterSet {
  id: string;
  title: string;
  images: readonly { src: string; alt: string }[];
}

export interface PhotoScatterProps extends Omit<ComponentProps<'section'>, 'children'> {
  sets: readonly ScatterSet[];
  defaultSet?: string;
  onSetChange?: (id: string) => void;
}

const places = [
  { left: 17, top: 24, rotate: -9 },
  { left: 82, top: 26, rotate: 8 },
  { left: 21, top: 77, rotate: 7 },
  { left: 80, top: 76, rotate: -6 },
  { left: 50, top: 14, rotate: 3 },
  { left: 50, top: 88, rotate: -4 },
] as const;

export function PhotoScatter({
  sets,
  defaultSet,
  onSetChange,
  className,
  ...props
}: PhotoScatterProps) {
  const [picked, setPicked] = useState(defaultSet ?? sets[0]?.id);
  const still = useReducedMotion();
  const at = Math.max(
    0,
    sets.findIndex((set) => set.id === picked),
  );
  const current = sets[at];

  const pick = (id?: string) => {
    if (!id || id === current?.id) return;
    setPicked(id);
    onSetChange?.(id);
  };

  return (
    <section
      aria-label="Picture sets"
      data-slot="photo-scatter"
      className={cn('flex w-full max-w-3xl flex-col items-center gap-4', className)}
      {...props}
    >
      {/* biome-ignore lint/a11y/noStaticElementInteractions: The buttons below do the same. */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: The buttons below do the same. */}
      <div
        onClick={() => pick(sets[(at + 1) % sets.length]?.id)}
        className="@container relative aspect-4/5 w-full cursor-pointer overflow-clip sm:aspect-16/10"
      >
        <AnimatePresence initial={false}>
          {current?.images.slice(0, places.length).map((image, index) => {
            const place = places[index] ?? places[0];
            const away = still
              ? { opacity: 0 }
              : {
                  x: `${Math.sign(place.left - 50) * 70}cqw`,
                  y: `${(place.top - 50) * (place.left === 50 ? 2.4 : 0.5)}cqw`,
                  rotate: place.rotate * 6,
                  opacity: 0,
                };
            return (
              <motion.div
                key={`${current.id}-${image.src}`}
                initial={away}
                animate={
                  still
                    ? { opacity: 1 }
                    : { x: '0cqw', y: '0cqw', rotate: place.rotate, opacity: 1 }
                }
                exit={away}
                transition={
                  still
                    ? { duration: 0 }
                    : { type: 'spring', bounce: 0.18, duration: 0.9, delay: index * 0.035 }
                }
                style={{
                  left: `${place.left}%`,
                  top: `${place.top}%`,
                  rotate: still ? place.rotate : undefined,
                }}
                className="absolute -mt-[14cqw] -ml-[11cqw] w-[22cqw] sm:-mt-[10cqw] sm:-ml-[8cqw] sm:w-[16cqw]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  draggable={false}
                  className="aspect-4/5 w-full rounded-xl border-4 border-card object-cover shadow-foreground/15 shadow-lg"
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center px-[14cqw]">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.p
              key={current?.id}
              initial={{ opacity: 0, y: still ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: still ? 0 : -12 }}
              transition={{ duration: still ? 0 : 0.35 }}
              className="text-balance text-center font-semibold text-3xl tracking-tight sm:text-5xl"
            >
              {current?.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-1 rounded-3xl border bg-card p-1">
        {sets.map((set) => (
          <button
            key={set.id}
            type="button"
            aria-pressed={set.id === current?.id}
            onClick={() => pick(set.id)}
            className="min-h-9 rounded-full px-4 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-muted aria-pressed:text-foreground"
          >
            {set.title}
          </button>
        ))}
      </div>
    </section>
  );
}
