'use client';

import { type MotionValue, motion, useMotionValue, useTransform } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Apple } from './apple';

export const closed = -95.5;

const keys = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6],
  [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1.9, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.9],
  [2.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.4],
  [1, 1, 1, 1.3, 5.4, 1.3, 1, 1, 1, 1],
];

function Deck({ glow }: { glow: MotionValue<number> }) {
  return (
    <div className="absolute inset-x-0 top-full h-[61.5cqw] origin-top rounded-b-[2.6cqw] bg-[linear-gradient(var(--shell),var(--lit))] [transform-style:preserve-3d] [transform:rotateX(84deg)]">
      <div className="mx-auto mt-[3.4cqw] grid h-[30cqw] w-[80%] gap-[0.55cqw] rounded-[0.8cqw] bg-(--well) p-[0.55cqw]">
        {keys.map((row, line) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the keys never change places
          <div key={line} className="flex gap-[0.55cqw]">
            {row.map((size, place) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: the keys never change places
                key={place}
                style={{ flexGrow: size }}
                className="basis-0 rounded-[0.5cqw] bg-(--key)"
              />
            ))}
          </div>
        ))}
      </div>
      <span className="mx-auto mt-[2cqw] block h-[22cqw] w-[38%] rounded-[1cqw] bg-(--pad)" />
      <motion.span
        style={{ opacity: glow }}
        className="absolute inset-x-0 top-0 h-[46cqw] bg-[linear-gradient(var(--primary),transparent)]"
      />
      <span className="absolute inset-0 rounded-b-[2.6cqw] bg-[linear-gradient(transparent_35%,black)] opacity-45" />
      {[0.35, 0.7, 1.05, 1.4].map((down) => (
        <span
          key={down}
          style={{ transform: `translateZ(-${down}cqw)` }}
          className="absolute inset-0 rounded-b-[2.6cqw] bg-(--side)"
        />
      ))}
      <span className="absolute inset-x-[2.5cqw] top-full grid h-[1.5cqw] origin-top justify-center bg-[linear-gradient(var(--edge),var(--side))] [transform:rotateX(-90deg)]">
        <span className="h-[0.6cqw] w-[13cqw] rounded-b-[0.6cqw] bg-(--well)" />
      </span>
    </div>
  );
}

export interface NotebookProps {
  lid?: MotionValue<number>;
  children: ReactNode;
  className?: string;
}

export function Notebook({ lid, children, className }: NotebookProps) {
  const open = useMotionValue(0);
  const turn = lid ?? open;
  const transform = useTransform(turn, (value) => `rotateX(${value}deg)`);
  const lit = useTransform(turn, [-46, -14], [0, 1]);
  const glow = useTransform(lit, [0, 1], [0, 0.5]);
  const tilt = useTransform(turn, [closed, -50, 0], [-17, -6, 0]);
  const rig = useTransform(tilt, (value) => `rotateX(${value}deg)`);
  const unlit = useTransform(lit, [0, 1], [1, 0]);
  return (
    <div
      className={cn(
        'dark @container relative w-full [--edge:color-mix(in_oklab,var(--foreground)_62%,var(--background))] [--lit:color-mix(in_oklab,var(--foreground)_48%,var(--background))] [--side:color-mix(in_oklab,var(--foreground)_30%,var(--background))] [--key:color-mix(in_oklab,var(--foreground)_5%,var(--background))] [--pad:color-mix(in_oklab,var(--foreground)_30%,var(--background))] [--shell:color-mix(in_oklab,var(--foreground)_36%,var(--background))] [--well:color-mix(in_oklab,var(--foreground)_15%,var(--background))]',
        className,
      )}
    >
      <div className="pb-[15cqw] [perspective-origin:50%_58%] [perspective:270cqw]">
        <motion.div
          style={{ transform: rig }}
          className="relative h-[61cqw] origin-bottom [transform-style:preserve-3d]"
        >
          <div aria-hidden="true" className="contents">
            <Deck glow={glow} />
          </div>
          <motion.div
            style={{ transform }}
            className="absolute inset-x-0 bottom-[0.5cqw] h-[61cqw] origin-bottom [transform-style:preserve-3d]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center rounded-t-[0.6cqw] rounded-b-[2.6cqw] bg-[linear-gradient(100deg,var(--side),var(--shell)_22%,var(--lit)_46%,var(--shell)_68%,var(--side))] [backface-visibility:hidden] [transform:translateZ(-1.05cqw)_rotateX(180deg)]"
            >
              <span className="absolute inset-0 rounded-[inherit] border-(--edge) border-[0.12cqw] opacity-60" />
              <Apple turn={turn} className="size-[11cqw]" />
            </div>
            {[0.35, 0.7, 1].map((back) => (
              <span
                key={back}
                aria-hidden="true"
                style={{ transform: `translateZ(-${back}cqw)` }}
                className="absolute inset-0 rounded-t-[2.6cqw] rounded-b-[0.6cqw] bg-(--edge)"
              />
            ))}
            <div className="absolute inset-0 rounded-t-[2.6cqw] rounded-b-[0.6cqw] bg-(--edge) p-[0.25cqw] [backface-visibility:hidden]">
              <div className="size-full rounded-t-[2.4cqw] rounded-b-[0.5cqw] bg-background p-[1.2cqw] pb-[1.7cqw]">
                <div className="relative size-full overflow-hidden rounded-t-[1.3cqw] rounded-b-[0.3cqw] bg-background">
                  {children}
                  <motion.span
                    aria-hidden="true"
                    style={{ opacity: unlit }}
                    className="pointer-events-none absolute inset-0 bg-background"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 flex h-[1.7cqw] w-[10cqw] -translate-x-1/2 items-center justify-center rounded-b-[0.8cqw] bg-background"
                  >
                    <span className="size-[0.55cqw] rounded-full bg-muted" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
