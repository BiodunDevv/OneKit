'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

const tones = {
  ember: 'bg-ember-via text-ember-foreground',
  primary: 'bg-primary text-primary-foreground',
  success: 'bg-success text-success-foreground',
};

export interface MultiplayerCursorProps {
  children: ReactNode;
  /** A name tag beside the pointer. */
  name?: string;
  tone?: keyof typeof tones;
  className?: string;
}

export function MultiplayerCursor({
  children,
  name = 'You',
  tone = 'ember',
  className,
}: MultiplayerCursorProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const still = useReducedMotion();
  const spring = { stiffness: 700, damping: 45, mass: 0.6 };
  const softX = useSpring(x, spring);
  const softY = useSpring(y, spring);
  const [inside, setInside] = useState(false);

  return (
    <div
      className={cn('relative overflow-hidden', inside && 'cursor-none *:cursor-none', className)}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const left = event.clientX - box.left;
        const top = event.clientY - box.top;
        x.set(left);
        y.set(top);
        if (!inside) {
          softX.jump(left);
          softY.jump(top);
          setInside(true);
        }
      }}
      onPointerLeave={() => setInside(false)}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{ x: still ? x : softX, y: still ? y : softY }}
        animate={{ opacity: inside ? 1 : 0, scale: inside ? 1 : 0.8 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none absolute top-0 left-0 z-50 origin-top-left opacity-0"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 22"
          className="-translate-x-0.5 -translate-y-0.5 h-5 w-4.5 drop-shadow-md"
        >
          <path
            d="M2 2 L18 9.5 L10.5 11.5 L7.5 19 Z"
            className="fill-foreground stroke-background"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={cn(
            'ml-3.5 inline-block whitespace-nowrap rounded-full rounded-tl-sm px-2.5 py-1 font-medium text-xs shadow-lg',
            tones[tone],
          )}
        >
          {name}
        </span>
      </motion.div>
    </div>
  );
}
