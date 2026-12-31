'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';

export interface MorphingTextProps {
  /** Words that flow into one another. */
  words: string[];
  /** Seconds each word stays. */
  hold?: number;
  className?: string;
}

export function MorphingText({ words, hold = 2, className }: MorphingTextProps) {
  const [at, setAt] = useState(0);
  const still = useReducedMotion();
  const id = `melt${useId().replaceAll(':', '')}`;

  useEffect(() => {
    if (words.length < 2) return;
    const timer = setInterval(() => setAt((value) => (value + 1) % words.length), hold * 1000);
    return () => clearInterval(timer);
  }, [words.length, hold]);

  return (
    <span className={cn('relative grid place-items-center font-bold', className)}>
      <svg aria-hidden="true" className="absolute size-0">
        <filter id={id}>
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
          />
        </filter>
      </svg>
      <span className="sr-only">{words.join(', ')}</span>
      <span
        aria-hidden="true"
        className="grid place-items-center"
        style={{ filter: still ? undefined : `url(#${id})` }}
      >
        {words.map((word, index) => (
          <span
            key={word}
            className="col-start-1 row-start-1 whitespace-nowrap transition-[opacity,filter] duration-1000 ease-in-out motion-reduce:transition-none"
            style={{
              opacity: index === at ? 1 : 0,
              filter: index === at || still ? 'blur(0px)' : 'blur(12px)',
            }}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
