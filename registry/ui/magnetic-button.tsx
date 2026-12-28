'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import type { ComponentProps, PointerEvent } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3.5 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

const spring = { stiffness: 220, damping: 16, mass: 0.4 };

export type MagneticButtonProps = ComponentProps<'button'> & {
  size?: keyof typeof sizes;
  strength?: number;
};

export function MagneticButton({
  size = 'md',
  strength = 0.3,
  className,
  children,
  ...props
}: MagneticButtonProps) {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  function follow(event: PointerEvent<HTMLSpanElement>) {
    if (still || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  }

  return (
    <span
      className="-m-3 inline-flex p-3"
      onPointerMove={follow}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.span className="inline-flex" style={{ x, y }}>
        <button
          type="button"
          data-slot="magnetic-button"
          className={cn(
            'inline-flex items-center justify-center gap-2 rounded-full bg-primary py-1 font-semibold text-primary-foreground transition-[scale] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:not-disabled:scale-[0.97] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground [&_svg]:size-4',
            sizes[size],
            className,
          )}
          {...props}
        >
          {children}
        </button>
      </motion.span>
    </span>
  );
}
