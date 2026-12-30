'use client';

import { motion, type Transition, useReducedMotion } from 'motion/react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { CarouselBar, type SlidesOptions, useSlides } from '@/registry/lib/carousel-bar';

export interface DiagonalCarouselItem {
  src: string;
  title: string;
  alt?: string;
}

export interface DiagonalCarouselProps
  extends Omit<ComponentProps<'section'>, 'children'>,
    Omit<SlidesOptions, 'count'> {
  items: readonly DiagonalCarouselItem[];
  slideSize?: number;
  rotationStep?: number;
  verticalStep?: number;
  inactiveScale?: number;
  transition?: Transition;
  showControls?: boolean;
}

export function DiagonalCarousel({
  items,
  index: held,
  defaultIndex,
  loop,
  onIndexChange,
  slideSize = 260,
  rotationStep = 30,
  verticalStep = 120,
  inactiveScale = 0.6,
  transition = { type: 'spring', bounce: 0.16, duration: 0.85 },
  showControls = true,
  className,
  onKeyDown,
  ...props
}: DiagonalCarouselProps) {
  const slides = useSlides({
    count: items.length,
    index: held,
    defaultIndex,
    loop,
    onIndexChange,
  });
  const { index, go } = slides;
  const move: Transition = useReducedMotion() ? { duration: 0 } : transition;

  return (
    <section
      aria-label="Pictures"
      aria-roledescription="carousel"
      data-slot="diagonal-carousel"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The arrow keys move the pictures, so it takes focus.
      tabIndex={0}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        slides.onKeys(event);
      }}
      className={cn(
        'relative isolate size-full min-h-[27rem] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
        className,
      )}
      {...props}
    >
      <motion.div
        className="absolute top-[30%] left-1/2 flex w-fit"
        initial={false}
        animate={{ x: -(index * slideSize + slideSize / 2) }}
        transition={move}
      >
        {items.map((item, at) => {
          const on = at === index;
          return (
            <motion.div
              key={item.src}
              className="flex shrink-0 flex-col items-center gap-2 will-change-transform"
              style={{ width: slideSize }}
              initial={false}
              animate={{
                rotate: (at - index) * rotationStep,
                y: (at - index) * verticalStep,
                scale: on ? 1 : inactiveScale,
              }}
              transition={move}
            >
              <motion.p
                aria-hidden="true"
                className="whitespace-nowrap text-sm"
                initial={false}
                animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.7 }}
                transition={{ duration: 0.3 }}
              >
                {item.title}
              </motion.p>
              <button
                type="button"
                tabIndex={-1}
                aria-label={`Show ${item.title}`}
                aria-current={on || undefined}
                onClick={() => go(at)}
                className="aspect-square w-full"
              >
                <img
                  src={item.src}
                  alt={item.alt ?? item.title}
                  draggable={false}
                  data-part="picture"
                  className="size-full select-none rounded-2xl object-cover shadow-xl"
                />
              </button>
            </motion.div>
          );
        })}
      </motion.div>
      <p aria-live="polite" className="sr-only">
        {items[index]?.title}
      </p>
      {showControls ? (
        <CarouselBar titles={items.map((item) => item.title)} slides={slides} />
      ) : null}
    </section>
  );
}
