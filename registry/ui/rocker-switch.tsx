'use client';

import { motion, useReducedMotion } from 'motion/react';
import { type ComponentPropsWithRef, useState } from 'react';
import { DURATION, DURATION_INSTANT, EASE_IN_OUT } from '@/registry/lib/motion-presets';
import { cn } from '@/registry/lib/utils';

export type RockerSwitchProps = Omit<
  ComponentPropsWithRef<'button'>,
  'aria-pressed' | 'children'
> & {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};
export function RockerSwitch({
  className,
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  type = 'button',
  ...props
}: RockerSwitchProps) {
  const reduced = useReducedMotion();
  const [local, setLocal] = useState(defaultPressed);
  const active = pressed ?? local;
  const transition = reduced ? DURATION_INSTANT : { duration: DURATION.default, ease: EASE_IN_OUT };
  return (
    <button
      {...props}
      type={type}
      aria-pressed={active}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) {
          return;
        }
        setLocal(!active);
        onPressedChange?.(!active);
      }}
      className={cn(
        'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background perspective-midrange relative isolate shrink-0 cursor-pointer select-none outline-none disabled:cursor-not-allowed disabled:opacity-50',
        'h-52 w-32 rounded-3xl bg-linear-to-b from-[color-mix(in_oklab,var(--foreground)_50%,var(--background))] to-[color-mix(in_oklab,var(--foreground)_84%,var(--background))] p-3 shadow-xl',
        className,
      )}
    >
      <span className="perspective-midrange grid size-full rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_100%,var(--background))] p-1.5 dark:bg-[color-mix(in_oklab,var(--foreground)_4%,var(--background))]">
        <motion.span
          animate={{ rotateX: active ? 21 : -21, y: active ? 5 : -5 }}
          transition={transition}
          className={cn(
            'flex size-full flex-col items-center justify-between rounded-xl border border-background/30 py-7 shadow-lg',
            active
              ? 'bg-linear-to-b from-ember-via to-destructive'
              : 'bg-linear-to-t from-[color-mix(in_oklab,var(--foreground)_62%,var(--background))] to-[color-mix(in_oklab,var(--foreground)_84%,var(--background))]',
          )}
        >
          <span className="h-7 w-1.5 rounded-full bg-background" />
          <span className="size-7 rounded-full border-4 border-background" />
        </motion.span>
      </span>
    </button>
  );
}

export default RockerSwitch;
