'use client';

import {
  type ComponentProps,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

const sizes = {
  sm: 'min-h-8 px-3 text-[13px]',
  md: 'min-h-10 px-5 text-sm',
  lg: 'min-h-12 px-6 text-base',
};

export type HoldButtonProps = Omit<ComponentProps<'button'>, 'onClick'> & {
  size?: keyof typeof sizes;
  onConfirm: () => void;
  duration?: number;
};

export function HoldButton({
  size = 'md',
  onConfirm,
  duration = 1200,
  className,
  children,
  ...props
}: HoldButtonProps) {
  const [holding, setHolding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pressed = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  function start() {
    pressed.current = true;
    setHolding(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setHolding(false);
      onConfirm();
    }, duration);
  }

  function cancel() {
    clearTimeout(timer.current);
    setHolding(false);
  }

  const isPressKey = (event: KeyboardEvent) => event.key === 'Enter' || event.key === ' ';

  function click(event: MouseEvent) {
    if (event.detail === 0 && !pressed.current) onConfirm();
    pressed.current = false;
  }

  return (
    <button
      type="button"
      data-slot="hold-button"
      data-holding={holding || undefined}
      aria-description="Press and hold to confirm"
      className={cn(
        'relative isolate inline-flex touch-none select-none items-center justify-center gap-2 overflow-hidden rounded-full border border-destructive bg-card py-1 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:border-border disabled:text-muted-foreground',
        sizes[size],
        className,
      )}
      {...props}
      onPointerDown={(event) => event.button === 0 && start()}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onBlur={cancel}
      onKeyDown={(event) => {
        if (!isPressKey(event)) return;
        event.preventDefault();
        if (!event.repeat) start();
      }}
      onKeyUp={(event) => {
        if (!isPressKey(event)) return;
        event.preventDefault();
        cancel();
        pressed.current = false;
      }}
      onClick={click}
    >
      <span
        aria-hidden="true"
        className="-z-10 absolute inset-0 origin-left bg-destructive/30 transition-transform ease-linear"
        style={{
          transform: holding ? 'scaleX(1)' : 'scaleX(0)',
          transitionDuration: holding ? `${duration}ms` : '150ms',
        }}
      />
      {children}
    </button>
  );
}
