'use client';

import { type MotionValue, motion, useTransform } from 'motion/react';
import { useId } from 'react';

const shape =
  'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701';

const steel = (light: number) =>
  `color-mix(in oklab, var(--foreground) ${light}%, var(--background))`;

export function Apple({ turn, className }: { turn: MotionValue<number>; className?: string }) {
  const id = useId();
  const shine = useTransform(turn, [-96, -60], [-9, 16]);
  return (
    <svg viewBox="-1 -1 26 27" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}steel`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" style={{ stopColor: steel(96) }} />
          <stop offset="0.42" style={{ stopColor: steel(66) }} />
          <stop offset="0.52" style={{ stopColor: steel(82) }} />
          <stop offset="1" style={{ stopColor: steel(50) }} />
        </linearGradient>
        <linearGradient id={`${id}shine`}>
          <stop offset="0" stopOpacity="0" style={{ stopColor: steel(100) }} />
          <stop offset="0.5" stopOpacity="0.9" style={{ stopColor: steel(100) }} />
          <stop offset="1" stopOpacity="0" style={{ stopColor: steel(100) }} />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} transform="translate(0 0.22)" style={{ fill: steel(78) }} />
      <path d={shape} transform="translate(0 -0.2)" style={{ fill: steel(8) }} />
      <path d={shape} fill={`url(#${id}steel)`} />
      <g clipPath={`url(#${id}clip)`}>
        <motion.g style={{ x: shine }}>
          <path d="M6 -2h7l-6 30h-7z" fill={`url(#${id}shine)`} />
        </motion.g>
      </g>
    </svg>
  );
}
