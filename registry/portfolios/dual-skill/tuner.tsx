'use client';

import { RotateCcw } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Big } from './big';
import { page } from './header';
import type { DualContent, Side } from './types';

const first = { corner: 20, space: 24, size: 30 };
const limits = { corner: [0, 44], space: [12, 40], size: [20, 44] } as const;
type Dial = keyof typeof first;

export function Tuner({ side, words }: { side: Side; words: DualContent['words'] }) {
  const id = useId();
  const [now, setNow] = useState(first);
  const say = words.tune;
  const { corner, space, size } = now;
  return (
    <section aria-labelledby={`${id}t`} className="bg-(--glaze) text-(--on-glaze)">
      <div
        className={cn(
          page,
          'grid items-center gap-x-16 gap-y-12 py-20 lg:grid-cols-[5fr_6fr] lg:py-28',
        )}
      >
        <div>
          <Big id={`${id}t`} lines={side.playTitle} className="text-[clamp(3rem,7.4vw,7rem)]" />
          <p className="mt-5 max-w-md text-pretty text-lg">{side.playText}</p>
          <div className="mt-9 grid max-w-md gap-5">
            {(Object.keys(first) as Dial[]).map((name) => (
              <label key={name} className="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-4">
                <span className="font-medium">{say[name]}</span>
                <input
                  type="range"
                  min={limits[name][0]}
                  max={limits[name][1]}
                  value={now[name]}
                  onChange={(event) => setNow({ ...now, [name]: Number(event.target.value) })}
                  className="h-11 w-full cursor-pointer accent-(--on-glaze) focus-visible:outline-2 focus-visible:outline-current"
                />
                <span aria-hidden="true" className="text-end font-medium tabular-nums">
                  {now[name]}
                </span>
              </label>
            ))}
            <button
              type="button"
              onClick={() => setNow(first)}
              className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-sm font-medium underline decoration-current/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {say.back}
            </button>
          </div>
        </div>
        <div className="grid min-h-[27rem] place-items-center bg-[radial-gradient(currentColor_1.5px,transparent_1.5px)] bg-size-[24px_24px] bg-center">
          <div
            style={{ borderRadius: corner, padding: space, gap: space * 0.66 }}
            className="flex w-[min(100%,22rem)] flex-col bg-background text-foreground shadow-2xl shadow-foreground/25"
          >
            <div
              aria-hidden="true"
              style={{ borderRadius: Math.max(0, corner - space * 0.5) }}
              className="relative h-36 overflow-hidden bg-muted"
            >
              <span className="absolute -bottom-16 left-1/2 size-44 -translate-x-1/2 rounded-full bg-(--glaze)" />
              <span className="absolute inset-x-0 bottom-0 h-8 bg-foreground" />
            </div>
            <div>
              <p
                style={{ fontSize: size }}
                className="text-balance font-semibold leading-[1.08] tracking-tight"
              >
                {say.title}
              </p>
              <p style={{ marginTop: space * 0.33 }} className="text-muted-foreground">
                {say.text}
              </p>
            </div>
            <span
              style={{ borderRadius: corner * 0.7 }}
              className="grid h-12 place-items-center bg-foreground font-medium text-background"
            >
              {say.action}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
