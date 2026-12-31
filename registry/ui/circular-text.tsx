'use client';

import { type ReactNode, useId } from 'react';
import { cn } from '@/lib/utils';

export interface CircularTextProps {
  /** Words set around the circle. */
  text: string;
  /** Sits in the middle, such as your logo. */
  children?: ReactNode;
  /** Seconds for one turn. */
  duration?: number;
  reverse?: boolean;
  className?: string;
}

export function CircularText({
  text,
  children,
  duration = 18,
  reverse,
  className,
}: CircularTextProps) {
  const id = `seal${useId().replaceAll(':', '')}`;

  return (
    <div className={cn('relative grid size-56 place-items-center', className)}>
      <span className="sr-only">{text}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="absolute inset-0 size-full animate-spin fill-foreground motion-reduce:animate-none"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <path id={id} fill="none" d="M100 100 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0" />
        <text className="font-semibold text-[15px] uppercase">
          <textPath href={`#${id}`} textLength="512" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span
        aria-hidden="true"
        className="absolute inset-7 rounded-full border border-border border-dashed"
      />
      <div className="grid size-24 place-items-center rounded-full border border-border bg-card shadow-xl">
        {children}
      </div>
    </div>
  );
}
