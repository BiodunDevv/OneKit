'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface SmoothCursorProps {
  /** The area the cursor lives in. */
  children: ReactNode;
  /** Draw your own cursor. */
  cursor?: ReactNode;
  className?: string;
}

export function SmoothCursor({ children, cursor, className }: SmoothCursorProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const angle = useMotionValue(-35);
  const spring = { stiffness: 380, damping: 34, mass: 0.8 };
  const softX = useSpring(x, spring);
  const softY = useSpring(y, spring);
  const turn = useSpring(angle, { stiffness: 220, damping: 30 });
  const last = useRef({ x: 0, y: 0, angle: -35 });
  const [allowed, setAllowed] = useState(false);
  const [inside, setInside] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    const read = () => setAllowed(fine.matches);
    read();
    fine.addEventListener('change', read);
    return () => fine.removeEventListener('change', read);
  }, []);

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        allowed && inside && 'cursor-none *:cursor-none',
        className,
      )}
      onPointerMove={(event) => {
        if (!allowed || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const next = { x: event.clientX - box.left, y: event.clientY - box.top };
        const dx = next.x - last.current.x;
        const dy = next.y - last.current.y;
        x.set(next.x);
        y.set(next.y);
        if (!inside) {
          softX.jump(next.x);
          softY.jump(next.y);
          setInside(true);
        } else if (Math.hypot(dx, dy) > 3) {
          const heading = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
          const change = ((((heading - last.current.angle) % 360) + 540) % 360) - 180;
          last.current.angle += change;
          angle.set(last.current.angle);
        }
        last.current.x = next.x;
        last.current.y = next.y;
      }}
      onPointerLeave={() => setInside(false)}
    >
      {children}
      {allowed ? (
        <motion.span
          aria-hidden="true"
          style={{ x: softX, y: softY, rotate: turn }}
          animate={{ opacity: inside ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none absolute -top-3 -left-3 z-50 grid size-6 place-items-center opacity-0"
        >
          {cursor ?? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 drop-shadow-lg">
              <path
                d="M12 2 L21 21 L12 16.5 L3 21 Z"
                className="fill-ember-via stroke-background"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </motion.span>
      ) : null}
    </div>
  );
}
