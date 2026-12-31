import type { ReactNode } from 'react';
import { cn } from '@/registry/lib/utils';

export interface HeroCopyProps {
  title?: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  centred?: boolean;
  className?: string;
}

export function HeroCopy({ title, text, children, centred, className }: HeroCopyProps) {
  return (
    <div className={cn('flex flex-col gap-4', centred && 'items-center text-center', className)}>
      {title ? (
        <h1 className="max-w-[16ch] text-balance font-semibold text-[length:clamp(2.25rem,1rem+5.2cqw,4.75rem)] leading-[1.02] tracking-[-0.035em]">
          {title}
        </h1>
      ) : null}
      {text ? (
        <p className="max-w-[44ch] text-pretty text-base text-muted-foreground leading-relaxed @3xl:text-lg">
          {text}
        </p>
      ) : null}
      {children ? (
        <div className={cn('mt-2 flex flex-wrap items-center gap-3', centred && 'justify-center')}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export interface HeroProps {
  title?: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export const heroFrame =
  '@container relative isolate w-full overflow-hidden bg-background text-foreground';
