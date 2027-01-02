'use client';

import { motion, useInView } from 'motion/react';
import { useMemo, useRef } from 'react';
import { cn } from '@/lib/utils';
import { useStill } from '../shared/still';

const wide = 30;
const tall = 24;

const shapes = {
  eye: (x: number, y: number) => {
    const lid = 1 - (x / 13.5) ** 2;
    const inside = Math.abs(y) < 8 * lid;
    const edge = Math.abs(y) > 8 * lid - 2;
    const far = Math.hypot(x, y);
    return inside && (edge || (far < 5 && far > 1.6));
  },
  key: (x: number, y: number) => {
    const far = Math.hypot(x + 7.5, y);
    if (far < 6.5) return far > 2.6;
    return (
      (x > -2 && x < 13 && Math.abs(y) < 1.6) ||
      (y >= 0 && y < 5.6 && (Math.abs(x - 7) < 1.6 || Math.abs(x - 11.6) < 1.6))
    );
  },
  shield: (x: number, y: number) => {
    const half = y < 1 ? 8.6 : 8.6 * Math.sqrt(Math.max(0, 1 - ((y - 1) / 10) ** 2));
    const inside = y > -10 && Math.abs(x) < half;
    const tick = Math.abs(y - (x < -1 ? x + 3.4 : 1.4 - x)) < 1.5 && x > -5 && x < 5.6;
    return inside && !tick;
  },
};

export type GlyphName = keyof typeof shapes;

export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  const box = useRef<SVGSVGElement>(null);
  const still = useStill();
  const seen = useInView(box, { once: true, amount: 0.6 });
  const columns = useMemo(
    () =>
      Array.from({ length: wide }, (_, col) => {
        let d = '';
        for (let row = 0; row < tall; row++)
          if (shapes[name](col - wide / 2 + 0.5, row - tall / 2 + 0.5))
            d += `M${col + 0.18} ${row + 0.18}h.64v.64h-.64z`;
        return d;
      }),
    [name],
  );
  return (
    <svg
      ref={box}
      viewBox={`0 0 ${wide} ${tall}`}
      aria-hidden="true"
      className={cn('fill-primary', className)}
    >
      {columns.map((d, col) =>
        d ? (
          <motion.path
            // biome-ignore lint/suspicious/noArrayIndexKey: the columns never change places
            key={col}
            d={d}
            initial={false}
            animate={seen || still ? { opacity: 1, y: 0 } : { opacity: 0, y: col % 2 ? 5 : -5 }}
            transition={{
              duration: still ? 0 : 0.6,
              delay: still ? 0 : col * 0.022,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ) : null,
      )}
    </svg>
  );
}
