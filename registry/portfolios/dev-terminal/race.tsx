'use client';

import { Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/ui/button';
import { measure, type Way } from './bench';
import type { DevTerminalContent } from './types';

const shown = (time: number) => (time < 0.1 ? time.toFixed(3) : time.toFixed(time < 10 ? 2 : 0));

export function Race({ content, className }: { content: DevTerminalContent; className?: string }) {
  const { race, words } = content;
  const ways = race.map(({ id }) => id);
  const time = (way?: Way) => (way && times[way]) ?? 0;
  const [times, setTimes] = useState<Partial<Record<Way, number>>>({});
  const [running, setRunning] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const run = () => {
    setTimes({});
    setRunning(true);
    const step = (index: number) => {
      const way = ways[index];
      if (!way) return setRunning(false);
      const { time } = measure(way);
      setTimes((now) => ({ ...now, [way]: time }));
      timer.current = window.setTimeout(step, 420, index + 1);
    };
    timer.current = window.setTimeout(step, 120, 0);
  };

  const done = ways.every((way) => times[way] !== undefined) && !running;
  const slowest = Math.max(...ways.map((way) => times[way] ?? 0));
  const gain = Math.round(time(ways[0]) / Math.max(time(ways.at(-1)), 0.0001));
  return (
    <section aria-labelledby="race-title" className={className}>
      <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2
            id="race-title"
            className="text-balance font-semibold text-4xl leading-[1.05] tracking-tight sm:text-5xl"
          >
            {words.race}
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lg text-muted-foreground">
            {words.raceAbout}
          </p>
          <Button size="lg" className="mt-8" onClick={run} disabled={running}>
            {done ? <RotateCcw aria-hidden="true" /> : <Play aria-hidden="true" />}
            {running ? words.racing : done ? words.raceAgain : words.raceStart}
          </Button>
        </div>
        <div data-part="card" className="rounded-3xl border border-border bg-card p-5 sm:p-8">
          <ol className="grid gap-7">
            {race.map((item) => {
              const took = times[item.id];
              return (
                <li key={item.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-mono text-base sm:text-lg">{item.name}</h3>
                    <p className="shrink-0 font-mono text-muted-foreground tabular-nums">
                      {took === undefined ? '…' : `${shown(took)} ms`}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-3 overflow-hidden rounded-full bg-muted"
                  >
                    <span
                      style={{
                        transform: `scaleX(${took === undefined ? 0 : Math.max(0.006, took / slowest)})`,
                      }}
                      className="block size-full origin-left rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none rtl:origin-right"
                    />
                  </span>
                  <p className="mt-2.5 text-pretty text-muted-foreground">{item.text}</p>
                </li>
              );
            })}
          </ol>
          <p role="status" className="mt-7 min-h-13 border-border border-t pt-5 font-medium">
            {done && gain > 1
              ? words.raceEnd.replace('{times}', gain.toLocaleString('en'))
              : words.raceWait}
          </p>
        </div>
      </div>
    </section>
  );
}
