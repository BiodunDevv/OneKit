'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface OrbitItem {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface OrbitProps extends ComponentProps<'div'> {
  items: readonly OrbitItem[];
  duration?: number;
}

/** Items circling a centre on two rings. */
export function Orbit({ items, duration = 28, children, className, ...props }: OrbitProps) {
  const still = useReducedMotion() ?? false;
  const half = Math.ceil(items.length / 2);
  const rings = [
    { list: items.slice(0, half), inset: '22%', turn: 360, time: duration * 0.7 },
    { list: items.slice(half), inset: '2%', turn: -360, time: duration },
  ];

  return (
    <div
      className={cn('relative mx-auto aspect-square w-full max-w-72 overflow-x-clip', className)}
      {...props}
    >
      {rings.map((ring) => (
        <motion.ul
          key={ring.inset}
          className="absolute rounded-full border border-dashed"
          style={{ inset: ring.inset }}
          animate={still ? undefined : { rotate: ring.turn }}
          transition={{ duration: ring.time, ease: 'linear', repeat: Number.POSITIVE_INFINITY }}
        >
          {ring.list.map((item, index) => {
            const angle = (index / ring.list.length) * Math.PI * 2;
            return (
              <li
                key={item.id}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${50 + 50 * Math.cos(angle)}%`,
                  top: `${50 + 50 * Math.sin(angle)}%`,
                }}
              >
                <motion.span
                  className="grid size-10 place-items-center rounded-full border bg-card shadow-sm [&_svg]:size-4"
                  animate={still ? undefined : { rotate: -ring.turn }}
                  transition={{
                    duration: ring.time,
                    ease: 'linear',
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="sr-only">{item.label}</span>
                </motion.span>
              </li>
            );
          })}
        </motion.ul>
      ))}
      <div className="absolute inset-0 m-auto grid size-fit place-items-center">{children}</div>
    </div>
  );
}
