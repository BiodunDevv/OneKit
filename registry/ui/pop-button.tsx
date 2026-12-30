'use client';

import type React from 'react';
import { cn } from '@/lib/utils';

export interface PopButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function PopButton({ className, children = 'Learn More', ...props }: PopButtonProps) {
  return (
    <button
      className={cn(
        'group relative inline-flex items-center justify-center font-semibold uppercase text-[color-mix(in_oklab,_var(--ember-via)_42%,_black)] dark:text-[color-mix(in_oklab,_var(--ember-via)_42%,_black)]',
        'px-8 py-5 rounded-xl bg-[color-mix(in_oklab,_white_100%,_transparent)] border-2 border-[var(--destructive)]',
        'transition-all duration-150 ease-[cubic-bezier(0,0,0.58,1)]',
        'shadow-[0_12px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_12px_0_0_var(--destructive),0_22px_0_0_color-mix(in_oklab,_var(--destructive)_15%,_white)]',
        'dark:shadow-[0_12px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_12px_0_0_var(--destructive),0_22px_15px_-5px_rgba(0,0,0,0.3)]',
        'hover:bg-[color-mix(in_oklab,_var(--destructive)_15%,_white)] hover:translate-y-1 hover:shadow-[0_8px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_8px_0_0_var(--destructive),0_16px_0_0_color-mix(in_oklab,_var(--destructive)_15%,_white)]',
        'dark:hover:shadow-[0_8px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_8px_0_0_var(--destructive),0_16px_10px_-5px_rgba(0,0,0,0.3)]',
        'active:bg-[color-mix(in_oklab,_var(--destructive)_15%,_white)] active:translate-y-3 active:shadow-[0_0px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_0px_0_0_var(--destructive),0_0px_0_0_color-mix(in_oklab,_var(--destructive)_15%,_white)]',
        'dark:active:shadow-[0_0px_0_-2px_color-mix(in_oklab,_var(--destructive)_34%,_white),0_0px_0_0_var(--destructive),0_0px_0_0_rgba(0,0,0,0)]',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default PopButton;
