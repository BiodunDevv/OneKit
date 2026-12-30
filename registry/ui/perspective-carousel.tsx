'use client';

import { motion, type Transition, useReducedMotion } from 'motion/react';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { CarouselBar, type SlidesOptions, useSlides } from '@/registry/lib/carousel-bar';

export interface PerspectiveCarouselItem {
  src: string;
  title: string;
  alt?: string;
}

export interface PerspectiveCarouselProps
  extends Omit<ComponentProps<'section'>, 'children'>,
    Omit<SlidesOptions, 'count'> {
  items: readonly PerspectiveCarouselItem[];
  slideWidth?: number;
  rotationStep?: number;
  inactiveScale?: number;
  transition?: Transition;
  showControls?: boolean;
}

export function PerspectiveCarousel({
  items,
  index: held,
  defaultIndex,
  loop,
  onIndexChange,
  slideWidth = 200,
  rotationStep = 60,
  inactiveScale = 0.85,
  transition = { type: 'spring', bounce: 0.14, duration: 0.9 },
  showControls = true,
  className,
  onKeyDown,
  ...props
}: PerspectiveCarouselProps) {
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
      data-slot="perspective-carousel"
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
        className="absolute top-1/2 left-1/2 flex w-fit items-center"
        initial={false}
        style={{ y: '-50%' }}
        animate={{ x: -(index * slideWidth + slideWidth / 2) }}
        transition={move}
      >
        {items.map((item, at) => {
          const on = at === index;
          return (
            <div
              key={item.src}
              className="shrink-0"
              style={{ width: slideWidth, perspective: '1200px' }}
            >
              <motion.div
                className="flex w-full flex-col items-center gap-3 will-change-transform"
                initial={false}
                animate={{
                  rotateY: (index - at) * rotationStep,
                  scale: on ? 1 : inactiveScale,
                }}
                transition={move}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`Show ${item.title}`}
                  aria-current={on || undefined}
                  onClick={() => go(at)}
                  className="aspect-3/4 w-full"
                >
                  <img
                    src={item.src}
                    alt={item.alt ?? item.title}
                    draggable={false}
                    data-part="picture"
                    className="size-full select-none rounded-lg object-cover shadow-xl"
                  />
                </button>
                <motion.p
                  aria-hidden="true"
                  className="whitespace-nowrap text-sm"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, filter: on ? 'blur(0px)' : 'blur(2px)' }}
                  transition={move}
                >
                  {item.title}
                </motion.p>
              </motion.div>
            </div>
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
