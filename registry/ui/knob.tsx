'use client';

import { type ComponentProps, useState } from 'react';
import { cn } from '@/registry/lib/utils';

const ticks = Array.from({ length: 31 }, (_, index) => index);

export interface KnobProps
  extends Omit<
    ComponentProps<'input'>,
    'type' | 'min' | 'max' | 'value' | 'defaultValue' | 'size'
  > {
  label: string;
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  unit?: string;
  onValueChange?: (value: number) => void;
}

export function Knob({
  label,
  min = 0,
  max = 100,
  value,
  defaultValue = (min + max) / 2,
  unit = '',
  onChange,
  onValueChange,
  className,
  ...props
}: KnobProps) {
  const [own, setOwn] = useState(defaultValue);
  const current = Math.max(min, Math.min(max, value ?? own));
  const part = max > min ? (current - min) / (max - min) : 0;
  return (
    <div
      data-slot="knob"
      className={cn('relative size-56 max-w-full select-none has-disabled:opacity-50', className)}
    >
      <input
        {...props}
        type="range"
        min={min}
        max={max}
        value={current}
        aria-label={label}
        aria-valuetext={`${current}${unit}`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-none appearance-none opacity-0 disabled:cursor-not-allowed"
        onChange={(event) => {
          const next = event.currentTarget.valueAsNumber;
          setOwn(next);
          onValueChange?.(next);
          onChange?.(event);
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 size-full rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-ring"
      >
        {ticks.map((tick) => (
          <span
            key={tick}
            className="absolute inset-0 flex justify-center"
            style={{ transform: `rotate(${tick * 9 - 135}deg)` }}
          >
            <span
              className={cn(
                'h-2 w-0.5 rounded-full',
                tick <= part * 30 ? 'bg-primary' : 'bg-muted-foreground/35',
              )}
            />
          </span>
        ))}
        <span className="absolute inset-5 rounded-full border bg-linear-to-b from-card to-muted shadow-xl" />
        <span
          className="absolute inset-8 rounded-full border border-border/60 bg-card shadow-inner"
          style={{ transform: `rotate(${part * 270 - 135}deg)` }}
        >
          <span className="absolute top-2 left-1/2 h-6 w-1 -translate-x-1/2 rounded-full bg-primary" />
        </span>
        <span className="absolute inset-0 grid place-items-center font-medium text-3xl text-foreground tabular-nums">
          {current}
          {unit}
        </span>
      </div>
    </div>
  );
}
