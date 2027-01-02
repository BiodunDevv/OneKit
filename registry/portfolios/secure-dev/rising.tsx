'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { title } from './header';
import type { Two } from './types';

export function Rising({ text, id, className }: { text: Two; id: string; className?: string }) {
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

  const words = (part: string, from: number) =>
    part.split(' ').map((word, index) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: the words never change places
      <Fragment key={index}>
        <span className="-my-[0.15em] inline-block overflow-hidden py-[0.15em]">
          <span
            style={waits ? undefined : { transitionDelay: `${(from + index) * 45}ms` }}
            className={cn(
              'inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
              waits && 'translate-y-[130%] duration-0',
            )}
          >
            {word}
          </span>
        </span>{' '}
      </Fragment>
    ));

  return (
    <h2 ref={box} id={id} className={cn(title, className)}>
      {words(text[0], 0)}
      <span className="font-bold font-sans tracking-[-0.04em]">
        {words(text[1], text[0].split(' ').length)}
      </span>
    </h2>
  );
}
