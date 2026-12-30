'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, type PointerEvent, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface ImageTrailProps extends ComponentProps<'div'> {
  images: readonly string[];
  effect?: 'pop' | 'slices';
  spacing?: number;
  life?: number;
  most?: number;
}

type Print = { id: number; x: number; y: number; src: string; tilt: number };

const slices = [0, 1, 2, 3, 4];
const shut = (slice: number) => `inset(${slice * 20}% 50% ${(4 - slice) * 20}% 50%)`;
const open = (slice: number) => `inset(${slice * 20}% 0% ${(4 - slice) * 20}% 0%)`;
const picture = 'aspect-3/4 w-28 rounded-xl object-cover sm:w-32';

export function ImageTrail({
  images,
  effect = 'pop',
  spacing = 72,
  life = 900,
  most = 8,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: ImageTrailProps) {
  const [prints, setPrints] = useState<Print[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const count = useRef(0);
  const timers = useRef(new Set<number>());
  const still = useReducedMotion();

  useEffect(() => {
    const waiting = timers.current;
    return () => {
      for (const timer of waiting) window.clearTimeout(timer);
    };
  }, []);

  const drop = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (still || images.length === 0) return;
    const box = event.currentTarget.getBoundingClientRect();
    const at = { x: event.clientX - box.left, y: event.clientY - box.top };
    if (last.current && Math.hypot(at.x - last.current.x, at.y - last.current.y) < spacing) return;
    last.current = at;
    const id = count.current++;
    const src = images[id % images.length] ?? '';
    const tilt = ((id * 37) % 28) - 14;
    setPrints((now) => [...now, { ...at, id, src, tilt }].slice(-most));
    const timer = window.setTimeout(() => {
      timers.current.delete(timer);
      setPrints((now) => now.filter((print) => print.id !== id));
    }, life);
    timers.current.add(timer);
  };

  return (
    <div
      data-slot="image-trail"
      className={cn('relative isolate overflow-hidden', className)}
      onPointerMove={drop}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        last.current = null;
      }}
      {...props}
    >
      {children}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <AnimatePresence>
          {prints.map((print) =>
            effect === 'pop' ? (
              <motion.img
                key={print.id}
                src={print.src}
                alt=""
                style={{ left: print.x, top: print.y, x: '-50%', y: '-50%', rotate: print.tilt }}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ type: 'spring', bounce: 0.25, duration: 0.45 }}
                className={cn(picture, 'absolute max-w-none shadow-foreground/20 shadow-xl')}
              />
            ) : (
              <motion.div
                key={print.id}
                style={{ left: print.x, top: print.y, x: '-50%', y: '-50%' }}
                initial="shut"
                animate="open"
                exit="shut"
                className="absolute"
              >
                {slices.map((slice) => (
                  <motion.img
                    key={slice}
                    src={print.src}
                    alt=""
                    variants={{ shut: { clipPath: shut(slice) }, open: { clipPath: open(slice) } }}
                    transition={{
                      duration: 0.4,
                      delay: Math.abs(slice - 2) * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(picture, 'max-w-none', slice > 0 && 'absolute inset-0')}
                  />
                ))}
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
