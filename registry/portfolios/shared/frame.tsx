import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { BasicWords } from './words';

export interface FrameProps {
  slot: string;
  words: BasicWords;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Frame({ slot, words, header, footer, children, className }: FrameProps) {
  return (
    <div
      id="top"
      data-slot={slot}
      className={cn(
        'flex min-h-dvh flex-col text-foreground [--ink:var(--foreground)] [--paper:var(--card)] dark:[--ink:var(--background)] dark:[--paper:var(--foreground)]',
        className,
      )}
    >
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-foreground px-4 py-2 font-medium text-background text-sm focus-visible:translate-y-0"
      >
        {words.skip}
      </a>
      {header}
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      {footer}
    </div>
  );
}
