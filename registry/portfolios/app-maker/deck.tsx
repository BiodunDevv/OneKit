'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { type ScreensProps, screenWord } from '../shared/screen-row';

export function Deck({ views, label, words, className }: ScreensProps) {
  const [at, setAt] = useState(0);
  const [away, setAway] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const count = views.length;
  useEffect(() => () => clearTimeout(timer.current), []);

  const next = () => {
    clearTimeout(timer.current);
    setAway(at);
    setAt((at + 1) % count);
    timer.current = setTimeout(() => setAway(null), 320);
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset is for form controls
    <div
      role="group"
      aria-label={label}
      className={cn('overflow-hidden [--w:clamp(13.5rem,23vw,19rem)]', className)}
    >
      <div className="relative mx-auto h-[calc(var(--w)*2.3)] w-(--w)">
        {views.map((view, index) => {
          const deep = (index - at + count) % count;
          const leaves = index === away;
          const side = deep % 2 ? 1 : -1;
          return (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: the screens never change places
              key={index}
              aria-hidden={deep !== 0}
              style={{
                zIndex: leaves ? count + 1 : count - deep,
                transform: leaves
                  ? 'translate3d(135%, -4%, 0) rotate(16deg)'
                  : deep
                    ? `translate3d(${side * (14 + deep * 15)}%, ${2 + deep * 1.2}%, 0) rotate(${side * (2 + deep * 2.2)}deg) scale(${1 - deep * 0.045})`
                    : 'none',
              }}
              className="absolute inset-x-0 top-[calc(var(--w)*0.06)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none [&>*]:w-full!"
            >
              {view}
            </div>
          );
        })}
      </div>
      <div className="relative z-10 mt-6 flex flex-col items-center gap-3 pb-2">
        <Button size="lg" onClick={next}>
          {words.afterScreen}
          <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
        </Button>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {screenWord(words.screen, at, count)}
        </p>
      </div>
    </div>
  );
}
