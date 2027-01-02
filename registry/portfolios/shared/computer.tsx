import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { IMac } from '@/registry/ui/imac';

export function Computer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <IMac adjustable={false} defaultHeight={45} className={cn('max-w-none', className)}>
      <div className="relative size-full overflow-hidden [&_[data-part=screen]]:aspect-[16/9]!">
        {children}
      </div>
    </IMac>
  );
}
