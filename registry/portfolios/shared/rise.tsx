'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface RiseProps {
  children: ReactNode;
  className?: string;
}

export function Rise({ children, className }: RiseProps) {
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
      className={cn(
        'transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
        waits && 'translate-y-8 opacity-0',
        className,
      )}
    >
      {children}
    </div>
  );
}
