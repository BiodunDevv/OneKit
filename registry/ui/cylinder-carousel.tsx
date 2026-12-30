'use client';

import { Pause, Play } from 'lucide-react';
import { animate, useReducedMotion } from 'motion/react';
import {
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export interface CylinderImage {
  src: string;
  alt: string;
}

export interface CylinderCarouselProps extends Omit<ComponentProps<'section'>, 'children'> {
  images: readonly CylinderImage[];
  cardWidth?: number;
  animationDuration?: number;
  cardClassName?: string;
}

const edge = 'linear-gradient(90deg, transparent, black 20% 80%, transparent)';

export function CylinderCarousel({
  images,
  cardWidth = 250,
  animationDuration = 32,
  cardClassName,
  className,
  onKeyDown,
  ...props
}: CylinderCarouselProps) {
  const drum = useRef<HTMLDivElement>(null);
  const turn = useRef<Animation | null>(null);
  const still = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const going = playing && !still;
  const state = useRef(going);
  const lap = animationDuration * 1000;

  useEffect(() => {
    const spin = drum.current?.animate?.(
      [{ transform: 'rotateY(0turn)' }, { transform: 'rotateY(1turn)' }],
      { duration: lap, iterations: Number.POSITIVE_INFINITY },
    );
    if (!spin) return;
    if (!state.current) spin.pause();
    turn.current = spin;
    return () => spin.cancel();
  }, [lap]);

  useEffect(() => {
    state.current = going;
    if (going) turn.current?.play();
    else turn.current?.pause();
  }, [going]);

  const keys = (event: KeyboardEvent<HTMLElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const by = { ArrowLeft: 1, ArrowRight: -1 }[event.key];
    const spin = turn.current;
    if (!by || !spin) return;
    event.preventDefault();
    setPlaying(false);
    spin.pause();
    const card = lap / images.length;
    const now = Number(spin.currentTime ?? 0) + lap;
    animate(now, (Math.round(now / card) + by) * card, {
      duration: still ? 0 : 0.5,
      ease: 'easeOut',
      onUpdate: (at) => {
        spin.currentTime = at;
      },
    });
  };

  return (
    <section
      aria-label="Pictures"
      aria-roledescription="carousel"
      data-slot="cylinder-carousel"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: The arrow keys turn the pictures, so it takes focus.
      tabIndex={0}
      onKeyDown={keys}
      className={cn(
        'group/drum relative size-full min-h-[31rem] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset',
        className,
      )}
      {...props}
    >
      <div
        className="absolute inset-0 grid place-items-center overflow-hidden"
        style={{ perspective: '35em', maskImage: edge, WebkitMaskImage: edge }}
      >
        <div
          ref={drum}
          className="grid place-items-center transform-3d"
          style={
            {
              '--slice': `calc(1turn / ${images.length})`,
              '--away': `calc(-1 * (${cardWidth / 2}px + 0.5em) / tan(0.5turn / ${images.length}))`,
            } as CSSProperties
          }
        >
          {images.map((image, at) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              data-part="picture"
              className={cn(
                'aspect-7/10 max-w-none rounded-2xl object-cover [backface-visibility:hidden] [grid-area:1/1]',
                cardClassName,
              )}
              style={{
                width: cardWidth,
                transform: `rotateY(calc(${at} * var(--slice))) translateZ(var(--away))`,
              }}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={() => setPlaying((on) => !on)}
        className="absolute right-3 bottom-3 grid motion-reduce:hidden size-9 place-items-center rounded-full bg-card text-card-foreground opacity-0 shadow-sm outline-none transition-opacity focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover/drum:opacity-100 pointer-coarse:opacity-100"
      >
        {playing ? (
          <Pause aria-hidden="true" className="size-4" />
        ) : (
          <Play aria-hidden="true" className="size-4" />
        )}
      </button>
    </section>
  );
}
