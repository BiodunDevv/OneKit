'use client';

import type React from 'react';
import { cn } from '@/lib/utils';

export interface CandyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function CandyButton({ className, children = 'Candy Button', ...props }: CandyButtonProps) {
  return (
    <button
      className={cn(
        'relative text-[color-mix(in_oklab,white_100%,transparent)] font-semibold text-base leading-[22px] tracking-[0.02em]',
        'px-9 py-3 rounded-xl cursor-pointer transition-all duration-200 ease-out',
        'border border-[color-mix(in_oklab,_var(--info)_89%,_white)] bg-[radial-gradient(95%_60%_at_50%_75%,#005FD6_0%,#209BFF_100%)]',
        'shadow-[0px_4px_48px_-12px_var(--info),inset_0px_1px_8px_-4px_color-mix(in_oklab,_white_100%,_transparent)]',
        'active:scale-95 active:rotate-1',
        'after:absolute after:top-[1px] after:right-[10%] after:w-[60%] after:h-[1px]',
        'after:bg-gradient-to-r after:from-transparent after:via-[color-mix(in_oklab,white_50%,transparent)] after:to-transparent',
        'hover:brightness-110',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default CandyButton;
