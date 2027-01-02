'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { focus } from './paths';

export interface ContentsProps {
  label: string;
  parts: { id: string; name: string }[];
}

export function Contents({ label, parts }: ContentsProps) {
  const [now, setNow] = useState(parts[0]?.id);

  useEffect(() => {
    const seen = new Set<string>();
    const watch = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) seen.add(target.id);
          else seen.delete(target.id);
        }
        const first = parts.find((part) => seen.has(part.id));
        if (first) setNow(first.id);
      },
      { rootMargin: '-80px 0px -60% 0px' },
    );
    for (const part of parts) {
      const target = document.getElementById(part.id);
      if (target) watch.observe(target);
    }
    return () => watch.disconnect();
  }, [parts]);

  return (
    <nav aria-label={label} className="sticky top-24 hidden self-start lg:block">
      <ul className="border-border border-s">
        {parts.map((part) => (
          <li key={part.id}>
            <a
              href={`#${part.id}`}
              aria-current={now === part.id ? 'location' : undefined}
              className={cn(
                focus,
                '-ms-px flex rounded-none min-h-9 items-center border-s-2 ps-4 text-sm transition-colors',
                now === part.id
                  ? 'border-primary font-medium text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {part.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
