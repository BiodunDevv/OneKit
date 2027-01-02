import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const cut =
  '[--cut:0.625rem] [clip-path:polygon(0_0,calc(100%-var(--cut))_0,100%_var(--cut),100%_100%,var(--cut)_100%,0_calc(100%-var(--cut)))]';

export const cutButton = `${cut} rounded-none shadow-none focus-visible:-outline-offset-4`;

export const bigCut = `${cut} [--cut:clamp(1.25rem,3vw,2.25rem)]`;

export function CutCard({
  children,
  strong,
  className,
}: {
  children: ReactNode;
  strong?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(cut, '[--cut:1.5rem] h-full p-px', strong ? 'bg-primary p-0.5' : 'bg-input')}
    >
      <div className={cn(cut, '[--cut:1.5rem] h-full bg-card text-card-foreground', className)}>
        {children}
      </div>
    </div>
  );
}

export function Ruled({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative border border-border', className)}>
      {[
        '-top-[3px] -left-[3px]',
        '-top-[3px] -right-[3px]',
        '-bottom-[3px] -left-[3px]',
        '-right-[3px] -bottom-[3px]',
      ].map((place) => (
        <span
          key={place}
          aria-hidden="true"
          className={cn('absolute size-[5px] bg-primary', place)}
        />
      ))}
      {children}
    </div>
  );
}
