'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { poster } from './style';

const glide = 'ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none';

export interface BigProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  soft?: number;
}

export function Big({ lines, as: Tag = 'h2', id, className, soft }: BigProps) {
  const box = useRef<HTMLHeadingElement>(null);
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
      { rootMargin: '0px 0px -12% 0px' },
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  return (
    <Tag ref={box} id={id} className={cn(poster, className, 'leading-[1.08]')}>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pt-[0.06em]">
          <span
            style={waits ? undefined : { transitionDelay: `${index * 90}ms` }}
            className={cn(
              'block origin-top-left transition-transform duration-[900ms] motion-safe:starting:translate-y-[110%] motion-safe:starting:rotate-3',
              glide,
              waits && 'translate-y-[110%] rotate-3 duration-0',
              index === soft && 'text-muted-foreground',
            )}
          >
            {line}{' '}
          </span>
        </span>
      ))}
    </Tag>
  );
}
