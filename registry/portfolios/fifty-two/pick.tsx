'use client';

import { useId } from 'react';
import { cn } from '@/lib/utils';

export interface PickProps<Value extends string | number> {
  label: string;
  value: Value;
  options: { value: Value; name: string }[];
  onPick: (value: Value) => void;
  className?: string;
}

export function Pick<Value extends string | number>({
  label,
  value,
  options,
  onPick,
  className,
}: PickProps<Value>) {
  const name = useId();
  return (
    <fieldset className={cn('flex flex-wrap gap-2', className)}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="relative grid h-11 cursor-pointer place-items-center rounded-full border border-border px-5 font-medium text-sm tabular-nums transition-colors duration-300 hover:border-foreground/40 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-ring has-focus-visible:outline-offset-2"
        >
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onPick(option.value)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {option.name}
        </label>
      ))}
    </fieldset>
  );
}
