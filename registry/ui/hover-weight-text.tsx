'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface HoverWeightTextProps {
  text: string;
  className?: string;
}

const weights = [900, 650, 420];

export function HoverWeightText({ text, className }: HoverWeightTextProps) {
  const [over, setOver] = useState<number | null>(null);

  return (
    <span className={cn('inline-flex flex-wrap font-light', className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex" onPointerLeave={() => setOver(null)}>
        {[...text].map((letter, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: letters of a fixed string
            key={index}
            onPointerEnter={() => setOver(index)}
            className="whitespace-pre transition-[font-weight] duration-300 ease-out motion-reduce:transition-none"
            style={{
              fontWeight: over === null ? undefined : (weights[Math.abs(over - index)] ?? 300),
            }}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}
