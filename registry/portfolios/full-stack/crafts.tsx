'use client';

import { Check, RotateCcw } from 'lucide-react';
import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Rise } from '../shared/rise';
import { page, Two, title } from './header';
import type { FullStackContent, Layer } from './types';

type Words = FullStackContent['words'];

function Slide({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-4 text-sm">
      <label htmlFor={id} className="shrink-0 text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={100}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-11 min-w-0 flex-1 cursor-pointer accent-primary"
      />
    </div>
  );
}

function Front({ words }: { words: Words }) {
  const [width, setWidth] = useState(100);
  return (
    <>
      <div className="flex flex-1 items-center">
        <div
          className="@container h-60 overflow-hidden rounded-xl border border-border bg-background"
          style={{ width: `${width}%` }}
        >
          <div className="grid h-full grid-cols-1 content-start gap-2.5 p-3 @[13rem]:grid-cols-[3.5rem_1fr]">
            <div className="flex gap-1.5 @[13rem]:flex-col">
              {['a', 'b', 'c', 'd'].map((key, index) => (
                <span
                  key={key}
                  className={cn(
                    'h-2 flex-1 rounded-full @[13rem]:flex-none',
                    index ? 'bg-muted' : 'bg-primary',
                  )}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5 @[11rem]:grid-cols-3">
              <span className="col-span-full h-14 rounded-lg bg-muted" />
              {['a', 'b', 'c', 'd', 'e', 'f'].map((key) => (
                <span key={key} className="grid h-16 content-end gap-1 rounded-lg bg-muted p-2">
                  <span className="h-1.5 w-full rounded-full bg-foreground/25" />
                  <span className="h-1.5 w-2/3 rounded-full bg-foreground/15" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Slide label={words.width} min={38} value={width} onChange={setWidth} />
    </>
  );
}

const plan = [[1], [1, 2], [1, 2], [1, 2, 4], [1, 2, 4, 5], [1, 2, 4, 5, 3]];

function Back({ words }: { words: Words }) {
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const done = step < 0 ? [] : (plan[Math.min(step, plan.length - 1)] ?? []);

  useEffect(() => () => clearInterval(timer.current), []);

  const send = () => {
    clearInterval(timer.current);
    setStep(-1);
    timer.current = setInterval(
      () =>
        setStep((was) => {
          if (was + 1 >= plan.length - 1) clearInterval(timer.current);
          return was + 1;
        }),
      620,
    );
  };

  return (
    <>
      <ul className="flex flex-1 flex-col justify-center gap-1.5 font-mono text-[13px]">
        {[1, 2, 3, 4, 5].map((order) => {
          const sent = done.includes(order);
          const again = order === 3 && step >= 2 && !sent;
          return (
            <li
              key={order}
              className="flex h-10 items-center justify-between rounded-lg border border-border bg-background px-3"
            >
              <span>
                {words.order} {200 + order}
              </span>
              {sent ? (
                <Check
                  aria-hidden="true"
                  className="size-4 transition-[scale,opacity] duration-300 starting:scale-50 starting:opacity-0"
                  strokeWidth={3}
                />
              ) : again ? (
                <span className="flex items-center gap-2 text-muted-foreground">
                  {words.retry}
                  <RotateCcw
                    aria-hidden="true"
                    className="size-3.5 animate-spin [animation-direction:reverse] motion-reduce:animate-none"
                  />
                </span>
              ) : (
                <span aria-hidden="true" className="size-1.5 rounded-full bg-foreground/25" />
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-x-3 text-sm">
        <Button variant="outline" onClick={send}>
          {words.send}
        </Button>
        <p aria-live="polite" className="text-muted-foreground tabular-nums">
          {words.sent.replace('{count}', String(done.length))}
        </p>
      </div>
    </>
  );
}

function Mobile({ words }: { words: Words }) {
  const [size, setSize] = useState(45);
  return (
    <>
      <div className="flex flex-1 items-end justify-center overflow-hidden">
        <div className="h-60 w-56 max-w-full overflow-hidden rounded-t-[2rem] border-[6px] border-foreground border-b-0 bg-background px-4 pt-5">
          <p
            className="text-pretty font-semibold leading-[1.15] tracking-tight"
            style={{ fontSize: `${0.9 + size / 90}rem` }}
          >
            {words.notice[0]}
          </p>
          <p
            className="mt-1.5 text-pretty text-muted-foreground leading-snug"
            style={{ fontSize: `${0.7 + size / 190}rem` }}
          >
            {words.notice[1]}
          </p>
          <p
            className="mt-4 rounded-2xl bg-primary px-3 py-3 text-center font-semibold text-primary-foreground"
            style={{ fontSize: `${0.75 + size / 170}rem` }}
          >
            {words.notice[2]}
          </p>
        </div>
      </div>
      <Slide label={words.bigger} min={0} value={size} onChange={setSize} />
    </>
  );
}

const demos: Record<Layer, (props: { words: Words }) => ReactNode> = {
  front: Front,
  back: Back,
  mobile: Mobile,
};

export function Crafts({ content }: { content: FullStackContent }) {
  const { crafts, words } = content;
  return (
    <section aria-labelledby="crafts-title" className="border-border border-t">
      <div className={`${page} py-24 lg:py-36`}>
        <Rise>
          <h2 id="crafts-title" className={title}>
            <Two text={words.crafts} />
          </h2>
        </Rise>
        <ul className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          {crafts.map((craft, place) => {
            const Demo = demos[craft.layer];
            return (
              <li key={craft.layer} className="grid min-w-0 grid-cols-1">
                <Rise delay={place * 90} className="grid min-w-0 grid-cols-1">
                  <div
                    data-part="panel"
                    className="flex min-w-0 flex-col rounded-3xl border border-border bg-card p-4 sm:p-6 text-card-foreground"
                  >
                    <p className="font-medium text-muted-foreground">{words.layers[craft.layer]}</p>
                    <div className="my-6 flex h-80 flex-col gap-4 rounded-2xl bg-muted/60 p-4">
                      <Demo words={words} />
                    </div>
                    <h3 className="text-balance font-semibold text-2xl leading-tight tracking-[-0.025em]">
                      {craft.title}
                    </h3>
                    <p className="mt-3 text-pretty text-muted-foreground">{craft.text}</p>
                  </div>
                </Rise>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
