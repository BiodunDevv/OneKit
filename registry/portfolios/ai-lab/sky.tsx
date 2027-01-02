'use client';

import { type MotionValue, motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const veils = [
  'left-[-12%] top-[-38%] h-[92%] w-[74%] [--turn:-14deg] [--tone:var(--primary)] [--time:19s]',
  'left-[34%] top-[-30%] h-[104%] w-[38%] [--turn:16deg] [--tone:color-mix(in_oklab,var(--primary)_72%,var(--foreground))] [--time:23s]',
  'left-[56%] top-[-46%] h-[96%] w-[66%] [--turn:22deg] [--tone:color-mix(in_oklab,var(--primary)_78%,var(--ember-to))] [--time:27s]',
];

const stars = Array.from({ length: 26 }, (_, index) => ({
  turn: (index * 137.5) % 360,
  from: 20 + ((index * 29) % 20),
  size: 2.4 + ((index * 17) % 40) / 10,
  time: 2.6 + ((index * 13) % 22) / 10,
  wait: -((index * 31) % 47) / 10,
}));

export function Sky({
  fast,
  children,
  className,
}: {
  fast?: MotionValue<number>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'dark relative isolate overflow-hidden bg-(--night) text-foreground',
        className,
      )}
      style={{ '--night': 'color-mix(in oklab, var(--background) 55%, black)' } as CSSProperties}
    >
      <style>{`@keyframes night-veil{from{transform:rotate(var(--turn)) translate3d(-6%,0,0) scaleX(.86)}to{transform:rotate(var(--turn)) translate3d(8%,4%,0) scaleX(1.18)}}@keyframes night-star{0%{transform:translate3d(0,0,0) scaleX(.1);opacity:0}18%{opacity:1}70%{opacity:1}100%{transform:translate3d(64vmax,0,0) scaleX(1.5);opacity:0}}`}</style>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {veils.map((veil) => (
          <span
            key={veil}
            className={cn(
              'absolute bg-[radial-gradient(closest-side,var(--tone),transparent)] opacity-75 [transform:rotate(var(--turn))] motion-safe:animate-[night-veil_var(--time)_ease-in-out_infinite_alternate]',
              veil,
            )}
          />
        ))}
        {fast ? (
          <motion.div style={{ opacity: fast }} className="absolute top-[46%] left-1/2">
            {stars.map((star) => (
              <span
                key={star.turn}
                style={{ transform: `rotate(${star.turn}deg) translateX(${star.from}vmax)` }}
                className="absolute block"
              >
                <span
                  style={{
                    width: `${star.size}rem`,
                    animation: `night-star ${star.time}s ${star.wait}s cubic-bezier(.5,0,.9,.6) infinite`,
                  }}
                  className="block h-[3px] origin-left rounded-full bg-[linear-gradient(90deg,transparent,var(--tone))] [--tone:color-mix(in_oklab,var(--primary)_35%,var(--foreground))]"
                />
              </span>
            ))}
          </motion.div>
        ) : null}
      </div>
      {children}
    </div>
  );
}
