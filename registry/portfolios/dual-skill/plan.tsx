'use client';

import { Minus, Plus, RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Big } from './big';
import { page } from './header';
import { poster } from './style';
import type { DualContent, Side } from './types';

const button =
  'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-[background-color,scale] duration-150 hover:bg-current/15 active:scale-95 focus-visible:outline-2 focus-visible:outline-current disabled:cursor-default disabled:opacity-30 motion-reduce:transition-none';

export const schedule = (tasks: { from: number; weeks: number }[], extra: number[]) => {
  const ends: number[] = [];
  return tasks.map(({ from, weeks }, index) => {
    const before = tasks.findLastIndex(
      (other, at) => at < index && other.from + other.weeks <= from,
    );
    const was = before < 0 ? 0 : (tasks[before]?.from ?? 0) + (tasks[before]?.weeks ?? 0);
    const start = before < 0 ? from : (ends[before] ?? 0) + (from - was);
    const length = weeks + (extra[index] ?? 0);
    ends.push(start + length);
    return { start, length };
  });
};

export function Plan({ side, words }: { side: Side; words: DualContent['words'] }) {
  const id = useId();
  const tasks = side.tasks ?? [];
  const [extra, setExtra] = useState<number[]>(tasks.map(() => 0));
  const say = words.plan;
  const bars = schedule(tasks, extra);
  const end = Math.max(...bars.map(({ start, length }) => start + length));
  const goal = Math.max(...tasks.map(({ from, weeks }) => from + weeks));
  const wide = goal + 5;
  const late = end - goal;
  const part = (weeks: number) => `${(weeks / wide) * 100}%`;
  const change = (index: number, by: number) =>
    setExtra(extra.map((value, at) => (at === index ? value + by : value)));
  return (
    <section aria-labelledby={`${id}t`} className="bg-(--glaze) text-(--on-glaze)">
      <div className={cn(page, 'py-20 lg:py-28')}>
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[7fr_5fr]">
          <Big id={`${id}t`} lines={side.playTitle} className="text-[clamp(3rem,7.4vw,7rem)]" />
          <p className="max-w-md text-pretty text-lg">{side.playText}</p>
        </div>
        <ul className="relative mt-12 border-current/25 border-y">
          <li
            aria-hidden="true"
            style={{ left: `calc((100% - var(--side)) * ${goal / wide})` }}
            className="pointer-events-none absolute inset-y-0 z-10 border-current border-l-2 border-dashed [--side:6rem]"
          />
          {tasks.map((task, index) => {
            const { start, length } = bars[index] ?? { start: 0, length: 1 };
            const more = extra[index] ?? 0;
            return (
              <li
                key={task.name}
                className="grid grid-cols-[1fr_6rem] items-center border-current/25 border-b py-1.5 last:border-0"
              >
                <span className="relative block h-13">
                  <span
                    style={{ left: part(start), width: part(length) }}
                    className={cn(
                      'absolute inset-y-0 flex items-center rounded-md px-3.5 font-medium text-sm transition-[left,width,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:text-base',
                      more ? 'bg-(--on-glaze) text-(--glaze)' : 'bg-foreground text-background',
                    )}
                  >
                    <span className="whitespace-nowrap">{task.name}</span>
                  </span>
                </span>
                <span className="relative z-20 flex justify-end">
                  <button
                    type="button"
                    disabled={!more}
                    aria-label={say.less.replace('{task}', task.name)}
                    onClick={() => change(index, -1)}
                    className={button}
                  >
                    <Minus aria-hidden="true" className="size-5" />
                  </button>
                  <button
                    type="button"
                    disabled={late >= 4 || more >= 3}
                    aria-label={say.more.replace('{task}', task.name)}
                    onClick={() => change(index, 1)}
                    className={button}
                  >
                    <Plus aria-hidden="true" className="size-5" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <p aria-live="polite">
            <span className="block font-medium">{say.launch}</span>
            <span className={cn(poster, 'block text-5xl sm:text-7xl')}>
              {say.week.replace('{at}', `${end}`)}
            </span>
            <span className="mt-1 block text-lg">
              {late ? say.late.replace('{weeks}', `${late}`) : say.onTime}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setExtra(tasks.map(() => 0))}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline decoration-current/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {say.back}
          </button>
        </div>
      </div>
    </section>
  );
}
