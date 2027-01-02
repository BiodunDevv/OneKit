'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Photo, type PhotoProps } from '../shared/photo';

export function Print({ className, ...props }: PhotoProps) {
  const box = useRef<HTMLImageElement>(null);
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
      { rootMargin: '0px 0px -20% 0px' },
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  return (
    <Photo
      {...props}
      ref={box}
      waiting="opacity-0 invert"
      className={cn(
        'transition-[opacity,filter,scale] [transition-duration:600ms,1600ms,1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
        waits && 'scale-[1.06] invert',
        className,
      )}
    />
  );
}
