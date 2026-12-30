'use client';

import {
  type MotionValue,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type ComponentProps, type RefObject, useRef } from 'react';
import { cn } from '@/lib/utils';

export interface RisingImage {
  src: string;
  alt: string;
}

export interface RisingGridProps extends Omit<ComponentProps<'div'>, 'children'> {
  images: readonly RisingImage[];
  columns?: number;
  container?: RefObject<HTMLElement | null>;
}

function Column({
  images,
  progress,
  wait,
}: {
  images: readonly RisingImage[];
  progress: MotionValue<number>;
  wait: number;
}) {
  const still = useReducedMotion();
  const y = useTransform(progress, [wait, wait + 0.6], ['70%', '0%']);
  const opacity = useTransform(progress, [wait, wait + 0.35], [0, 1]);
  return (
    <motion.ul
      style={still ? undefined : { y, opacity }}
      className="flex min-w-0 flex-1 flex-col gap-2 sm:gap-3"
    >
      {images.map((image) => (
        <li key={image.src} className="overflow-hidden rounded-xl border bg-card">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            draggable={false}
            className="aspect-4/5 w-full object-cover transition-transform duration-500 ease-out hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
          />
        </li>
      ))}
    </motion.ul>
  );
}

export function RisingGrid({
  images,
  columns = 3,
  container,
  className,
  ...props
}: RisingGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    container,
    offset: ['start end', 'end end'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });
  const count = Math.max(1, Math.min(columns, images.length));
  const middle = (count - 1) / 2;

  return (
    <div
      ref={ref}
      data-slot="rising-grid"
      className={cn('relative flex w-full gap-2 overflow-clip sm:gap-3', className)}
      {...props}
    >
      {Array.from({ length: count }, (_, column) => (
        <Column
          // biome-ignore lint/suspicious/noArrayIndexKey: Columns never change order.
          key={column}
          images={images.filter((_, index) => index % count === column)}
          progress={progress}
          wait={middle ? (Math.abs(column - middle) / middle) * 0.35 : 0}
        />
      ))}
    </div>
  );
}
