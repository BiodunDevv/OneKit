'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, useId } from 'react';
import { cn } from '@/lib/utils';

export type CheckboxProps = Omit<ComponentProps<'button'>, 'onChange'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  indeterminate?: boolean;
  label?: string;
  description?: string;
};

export function Checkbox({
  checked,
  onCheckedChange,
  indeterminate = false,
  label,
  description,
  className,
  ...props
}: CheckboxProps) {
  const id = useId();
  const still = useReducedMotion();
  const marked = checked || indeterminate;

  return (
    <span className={cn('inline-flex items-start gap-3', className)}>
      {/* biome-ignore lint/a11y/useSemanticElements: ARIA checkbox */}
      <button
        {...props}
        id={id}
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? 'mixed' : checked}
        aria-describedby={description ? `${id}-about` : undefined}
        data-slot="checkbox"
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          'grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none',
          marked
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-input bg-background',
        )}
      >
        <AnimatePresence initial={false}>
          {marked ? (
            <svg
              key={indeterminate ? 'dash' : 'tick'}
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="col-start-1 row-start-1 size-3.5 fill-none stroke-current"
            >
              <motion.path
                d={indeterminate ? 'M6 12h12' : 'M5 13l4 4L19 7'}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: still ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: still ? 0 : 0.25 }}
              />
            </svg>
          ) : null}
        </AnimatePresence>
      </button>
      {label ? (
        <span className="flex flex-col">
          <label htmlFor={id} className="text-foreground text-sm leading-5">
            {label}
          </label>
          {description ? (
            <span id={`${id}-about`} className="text-muted-foreground text-xs">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
