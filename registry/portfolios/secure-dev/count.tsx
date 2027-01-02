'use client';

import { animate, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useStill } from '../shared/still';

export function Count({ to }: { to: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const still = useStill();
  const seen = useInView(box, { once: true, amount: 0.8 });
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const run = animate(0, to, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setNow(Math.round(value)),
    });
    return () => run.stop();
  }, [seen, still, to]);
  return (
    <span ref={box} className="tabular-nums">
      <span aria-hidden="true">{still ? to : now}</span>
      <span className="sr-only">{to}</span>
    </span>
  );
}
