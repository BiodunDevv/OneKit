'use client';

import { useEffect, useState } from 'react';
import { Foot } from '../shared/foot';
import { page, Two } from './header';
import type { FullStackContent } from './types';

export function spell(seconds: number, language = 'en') {
  const minutes = Math.floor(seconds / 60);
  const say = (value: number, unit: 'second' | 'minute') =>
    new Intl.NumberFormat(language, { style: 'unit', unit, unitDisplay: 'long' }).format(value);
  return minutes ? say(minutes, 'minute') : say(Math.max(1, Math.floor(seconds)), 'second');
}

export function End({ content }: { content: FullStackContent }) {
  const { words } = content;
  const [seen, setSeen] = useState<{ ms: number; time: string }>();

  useEffect(() => {
    const look = () => {
      const [load] = performance.getEntriesByType?.('navigation') ?? [];
      const ms = Math.round((load as PerformanceNavigationTiming)?.responseEnd ?? 0);
      setSeen({ ms, time: spell(performance.now() / 1000) });
    };
    look();
    const timer = setInterval(look, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="border-border border-t">
      <section aria-label={words.end.join(' ')} className={`${page} py-24 lg:py-36`}>
        <p className="font-medium text-[clamp(3.25rem,12vw,11rem)] leading-[0.9] tracking-[-0.065em]">
          <Two text={words.end} />
        </p>
        <p className="mt-10 min-h-14 max-w-xl text-pretty text-lg tabular-nums sm:text-xl">
          {seen ? (
            <>
              {seen.ms ? `${words.came.replace('{ms}', String(seen.ms))} ` : null}
              <span className="text-muted-foreground">
                {words.stayed.replace('{time}', seen.time)}
              </span>
            </>
          ) : null}
        </p>
      </section>
      <Foot {...content} words={words} className={page} />
    </div>
  );
}
