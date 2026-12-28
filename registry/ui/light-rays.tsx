'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const layers = [
  'repeating-linear-gradient(100deg, var(--background) 0%, var(--background) 7%, transparent 10%, transparent 12%, var(--background) 16%)',
  'repeating-linear-gradient(100deg, var(--ember-from) 10%, var(--ember-via) 15%, var(--ember-to) 20%, var(--primary) 25%, var(--ember-from) 30%)',
].join(', ');

/** Soft bands of the theme's colours drifting down from one corner. */
export function LightRays({
  className,
  children,
  seconds = 60,
}: {
  className?: string;
  children?: React.ReactNode;
  /** How long one full drift takes. */
  seconds?: number;
}) {
  const rays = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const drift = rays.current?.animate(
      [{ backgroundPosition: '50% 50%, 50% 50%' }, { backgroundPosition: '350% 50%, 350% 50%' }],
      { duration: seconds * 1000, iterations: Number.POSITIVE_INFINITY },
    );
    return () => drift?.cancel();
  }, [seconds]);

  return (
    <div className={cn('relative size-full overflow-hidden bg-background', className)}>
      <div
        ref={rays}
        aria-hidden="true"
        className="absolute -inset-5 opacity-70 blur-[10px]"
        style={{
          backgroundImage: layers,
          backgroundSize: '300%, 200%',
          maskImage: 'radial-gradient(ellipse at 100% 0%, black 40%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 100% 0%, black 40%, transparent 75%)',
        }}
      />
      {children ? <div className="relative size-full">{children}</div> : null}
    </div>
  );
}
