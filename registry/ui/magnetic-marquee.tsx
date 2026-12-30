'use client';

import { Pause, Play } from 'lucide-react';
import {
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';
import { Marquee } from '@/registry/ui/marquee';

export interface MagneticMarqueeProps extends Omit<ComponentProps<'section'>, 'children'> {
  images: readonly { src: string; alt: string }[];
  lines: readonly ReactNode[];
  speed?: number;
  push?: number;
}

const rest = 0.2;

function Line({
  children,
  strip,
  push,
}: {
  children: ReactNode;
  strip: MotionValue<number>;
  push: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const aside = useTransform(strip, (value) => {
    const line = ref.current;
    const first = line?.parentElement?.firstElementChild as HTMLElement | null | undefined;
    const last = line?.parentElement?.lastElementChild as HTMLElement | null | undefined;
    if (!line || !first || !last) return 0;
    const outside = Math.max(
      0,
      first.offsetTop - value,
      value - last.offsetTop - last.offsetHeight,
    );
    const near = Math.max(0, 1 - outside / 64);
    return (line.offsetTop + line.offsetHeight / 2 < value ? -push : push) * near;
  });
  const y = useSpring(aside, { stiffness: 210, damping: 24, mass: 0.5 });
  return (
    <motion.div ref={ref} style={{ y }}>
      {children}
    </motion.div>
  );
}

export function MagneticMarquee({
  images,
  lines,
  speed = 26,
  push = 72,
  className,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticMarqueeProps) {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const target = useMotionValue(0);
  const strip = useSpring(target, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const settle = () => strip.jump(box.clientHeight * rest);
    settle();
    const sized = new ResizeObserver(settle);
    sized.observe(box);
    return () => sized.disconnect();
  }, [strip]);

  const follow = (event: PointerEvent<HTMLElement>) => {
    onPointerMove?.(event);
    if (still) return;
    const box = event.currentTarget.getBoundingClientRect();
    target.set(Math.min(box.height - 48, Math.max(48, event.clientY - box.top)));
  };

  return (
    <section
      ref={ref}
      aria-label="Pictures and words"
      data-slot="magnetic-marquee"
      onPointerMove={follow}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        if (!still) target.set(event.currentTarget.clientHeight * rest);
      }}
      className={cn('relative isolate min-h-96 w-full overflow-hidden', className)}
      {...props}
    >
      <motion.div style={{ y: strip }} className="pointer-events-none absolute inset-x-0 top-0">
        <Marquee
          paused={paused}
          speed={speed}
          gap="0.75rem"
          label="Moving pictures"
          className="-translate-y-1/2"
        >
          {images.map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              draggable={false}
              className="size-24 rounded-2xl border object-cover sm:size-28"
            />
          ))}
        </Marquee>
      </motion.div>
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-1 px-4 pt-20 text-center">
        {lines.map((line, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: Lines never change order.
          <Line key={index} strip={strip} push={still ? 0 : push}>
            {line}
          </Line>
        ))}
      </div>
      <button
        type="button"
        aria-label={paused ? 'Play' : 'Pause'}
        onClick={() => setPaused(!paused)}
        className="absolute bottom-3 left-3 z-20 grid size-9 place-items-center rounded-full border border-input bg-card transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring motion-reduce:hidden"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-4" />
        ) : (
          <Pause aria-hidden="true" className="size-4" />
        )}
      </button>
    </section>
  );
}
