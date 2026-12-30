'use client';

import { Check, LoaderCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ComponentProps, MouseEvent } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3.5 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

const icons = {
  idle: null,
  loading: <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />,
  success: <Check className="size-4" />,
  error: <X className="size-4" />,
};

export type StatefulButtonProps = Omit<ComponentProps<'button'>, 'children'> & {
  size?: keyof typeof sizes;
  state?: keyof typeof icons;
  children: string;
  loadingText?: string;
  successText?: string;
  errorText?: string;
};

export function StatefulButton({
  size = 'md',
  state = 'idle',
  children,
  loadingText = 'Saving',
  successText = 'Saved',
  errorText = 'Try again',
  className,
  onClick,
  ...props
}: StatefulButtonProps) {
  const still = useReducedMotion();
  const labels = { idle: children, loading: loadingText, success: successText, error: errorText };
  const busy = state === 'loading';

  function click(event: MouseEvent<HTMLButtonElement>) {
    if (busy) return event.preventDefault();
    onClick?.(event);
  }

  return (
    <button
      type="button"
      data-slot="stateful-button"
      data-state={state}
      aria-busy={busy || undefined}
      aria-disabled={busy || undefined}
      className={cn(
        'inline-grid items-center overflow-hidden rounded-full bg-primary py-1 font-semibold text-primary-foreground transition-[scale] focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 active:not-disabled:scale-[0.97] aria-busy:cursor-progress disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground',
        sizes[size],
        className,
      )}
      onClick={click}
      {...props}
    >
      {Object.values(labels).map((label, index) => (
        <span
          key={index === 0 ? 'idle' : label}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap px-3"
        >
          {label}
        </span>
      ))}
      <span aria-live="polite" className="sr-only">
        {labels[state]}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          aria-hidden="true"
          className="col-start-1 row-start-1 flex items-center justify-center gap-2 whitespace-nowrap"
          exit={{ opacity: 0, y: still ? 0 : '-100%' }}
          transition={{ duration: still ? 0 : 0.14 }}
        >
          {icons[state]}
          <span className="inline-flex">
            {[...labels[state]].map((letter, index) => (
              <motion.span
                // biome-ignore lint/suspicious/noArrayIndexKey: letters are identified by position
                key={index}
                className="inline-block whitespace-pre"
                initial={still ? false : { opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', bounce: 0.3, duration: 0.45, delay: index * 0.025 }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
