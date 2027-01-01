'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export const enter =
  'transition-[opacity,translate] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:starting:translate-y-6 motion-safe:starting:opacity-0';

export interface RiseProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Rise({ children, delay, className }: RiseProps) {
  const box = useRef<HTMLDivElement>(null);
  const [waits, setWaits] = useState(false);

  useEffect(() => {
    const node = box.current;
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < innerHeight) return;
    setWaits(true);
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setWaits(false);
        watch.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    const show = () => setWaits(false);
    watch.observe(node);
    node.addEventListener('focusin', show);
    return () => {
      watch.disconnect();
      node.removeEventListener('focusin', show);
    };
  }, []);

  return (
    <div
      ref={box}
      style={waits || !delay ? undefined : { transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-[opacity,translate] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
        waits && 'translate-y-10 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
