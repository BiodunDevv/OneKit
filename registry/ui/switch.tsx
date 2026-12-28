'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type ComponentProps, useId } from 'react';
import { cn } from '@/lib/utils';

export type SwitchProps = Omit<ComponentProps<'button'>, 'onChange'> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
};

export function Switch({ checked, onCheckedChange, label, className, ...props }: SwitchProps) {
  const id = useId();
  const still = useReducedMotion();

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <button
        {...props}
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        data-slot="switch"
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          'inline-flex h-7 w-12 shrink-0 items-center rounded-full px-1 transition-colors focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none',
          checked ? 'justify-end bg-primary' : 'justify-start bg-input',
        )}
      >
        <motion.span
          layout
          transition={still ? { duration: 0 } : { type: 'spring', stiffness: 700, damping: 40 }}
          className="block size-5 rounded-full bg-background shadow-md"
        />
      </button>
      {label ? (
        <label htmlFor={id} className="text-foreground text-sm">
          {label}
        </label>
      ) : null}
    </span>
  );
}
