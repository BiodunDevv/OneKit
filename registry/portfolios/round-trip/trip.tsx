'use client';

import { Bike, Check, CloudOff, LoaderCircle, RotateCcw, Signal } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { Iphone17Pro } from '@/registry/ui/iphone-17-pro';
import { Switch } from '@/registry/ui/switch';
import { useStill } from '../shared/still';
import { Code } from './code';
import type { RoundTripContent } from './types';

const pause = 750;

export function Trip({ content }: { content: RoundTripContent }) {
  const { trip, words } = content;
  const last = trip.steps.length;
  const box = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [stage, setStage] = useState(0);
  const [signal, setSignal] = useState(true);
  const [waits, setWaits] = useState(false);
  const still = useStill();

  const stop = useCallback(() => {
    for (const timer of timers.current) clearTimeout(timer);
    timers.current = [];
  }, []);

  const go = useCallback(() => {
    stop();
    setWaits(false);
    if (still) return setStage(last);
    for (let step = 1; step <= last; step++)
      timers.current.push(setTimeout(() => setStage(step), (step - 1) * pause));
  }, [last, still, stop]);

  const press = () => {
    if (signal) return go();
    setStage(1);
    setWaits(true);
  };

  useEffect(() => stop, [stop]);

  useEffect(() => {
    const node = box.current;
    if (!node || still) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        watch.disconnect();
        timers.current.push(setTimeout(go, 1400));
      },
      { threshold: 0.3 },
    );
    watch.observe(node);
    return () => watch.disconnect();
  }, [go, still]);

  const rows = [
    ['1040', 'Brakes, blue tourer', stage >= 3 ? 'ready' : 'fixing'],
    ['1041', 'New chain', 'waiting'],
    ['1042', 'Puncture', 'waiting'],
  ];
  const done = stage >= last;
  const pressed = stage > 0;

  return (
    <div
      ref={box}
      data-part="panel"
      className="overflow-hidden rounded-3xl border border-border bg-card text-card-foreground"
    >
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-1 border-border border-b px-5 py-2 text-sm">
        <p className="text-muted-foreground">{words.slow}</p>
        <div className="flex min-h-10 items-center gap-2.5 font-medium">
          {signal ? (
            <Signal aria-hidden="true" className="size-4" />
          ) : (
            <CloudOff aria-hidden="true" className="size-4" />
          )}
          <Switch
            label={words.signal}
            checked={signal}
            className="flex-row-reverse"
            onCheckedChange={(next) => {
              setSignal(next);
              if (next && waits) go();
            }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-[19rem_minmax(0,1fr)_20rem]">
        <section
          aria-label={words.layers.mobile}
          className="relative border-border max-lg:border-b lg:border-e"
        >
          <h3 className="px-5 pt-5 font-medium">{words.layers.mobile}</h3>
          <div className="mx-auto h-[24rem] w-[15.5rem] overflow-hidden pt-5 lg:h-auto lg:w-[14.75rem] lg:py-6">
            <Iphone17Pro statusBar className="rounded-[17%/8.2%]">
              <div className="flex size-full flex-col bg-background px-6 pt-[68px] text-[18px] text-foreground leading-snug">
                <span className="grid size-16 place-items-center rounded-[20px] bg-muted">
                  <Bike aria-hidden="true" className="size-8" />
                </span>
                <span className="mt-5 text-muted-foreground">1040</span>
                <span className="font-bold text-[32px] leading-tight tracking-tight">
                  Brakes, blue tourer
                </span>
                <span className="mt-6 grid gap-4 border-border border-y py-5">
                  {['New pads, front and back', 'Cable, front', 'Ride it round the block'].map(
                    (text) => (
                      <span key={text} className="flex items-center gap-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-foreground text-background">
                          <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                        </span>
                        {text}
                      </span>
                    ),
                  )}
                </span>
                <button
                  type="button"
                  aria-disabled={pressed}
                  onClick={() => {
                    if (!pressed) press();
                  }}
                  className={cn(
                    'mt-6 flex min-h-[68px] items-center justify-center gap-3 rounded-[22px] px-5 font-semibold text-[20px] transition-[background-color,color,scale] duration-200 active:scale-[0.97] focus-visible:outline-4 focus-visible:outline-ring focus-visible:outline-offset-4 motion-reduce:transition-none',
                    pressed
                      ? 'bg-foreground text-background'
                      : 'bg-primary text-primary-foreground',
                  )}
                >
                  {pressed ? <Check aria-hidden="true" className="size-6" strokeWidth={3} /> : null}
                  {pressed ? words.ready : words.press}
                </button>
                <span
                  aria-live="polite"
                  className="mt-4 flex min-h-14 items-start justify-center gap-2 text-center text-[16px] text-muted-foreground"
                >
                  {waits ? words.queued : done ? words.saved : null}
                </span>
              </div>
            </Iphone17Pro>
          </div>
        </section>

        <section
          aria-label={words.layers.back}
          className="flex min-w-0 flex-col border-border max-lg:order-3 max-lg:border-t"
        >
          <h3 className="px-5 pt-5 pb-3 font-medium">{words.layers.back}</h3>
          <Code
            file={trip.file}
            lines={trip.lines}
            lit={waits ? [] : trip.lit[Math.max(0, stage - 1)]}
            className="flex-1 border-border border-t"
          />
          <table className="w-full border-border border-t text-start font-mono text-[13px]">
            <caption className="px-5 py-3 text-start text-muted-foreground">{words.table}</caption>
            <tbody>
              {rows.map(([id, text, state], index) => (
                <tr
                  key={id}
                  className={cn(
                    'border-border border-t transition-colors duration-300 motion-reduce:transition-none',
                    index === 0 && stage === 3 && !waits && 'bg-primary/10',
                  )}
                >
                  <td className="py-2.5 ps-5 pe-3 text-muted-foreground">{id}</td>
                  <td className="py-2.5 pe-3">{text}</td>
                  <td className="py-2.5 pe-5 text-end">{waits && !index ? 'fixing' : state}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section
          aria-label={words.layers.front}
          className="flex flex-col border-border max-lg:order-4 max-lg:border-t lg:border-s"
        >
          <h3 className="px-5 pt-5 font-medium">{words.layers.front}</h3>
          <p className="px-5 text-muted-foreground text-sm">{words.customer}</p>
          <div
            className={cn(
              'm-5 flex min-h-72 flex-1 flex-col rounded-2xl p-6 transition-colors duration-500 motion-reduce:transition-none',
              stage >= 4 && !waits ? 'bg-primary text-primary-foreground' : 'bg-muted',
            )}
          >
            {stage >= 4 && !waits ? (
              <Check aria-hidden="true" className="size-9" strokeWidth={2.5} />
            ) : (
              <LoaderCircle
                aria-hidden="true"
                className="size-9 animate-spin [animation-duration:3s] motion-reduce:animate-none"
              />
            )}
            <p className="mt-auto pt-12 text-balance font-semibold text-3xl leading-tight tracking-[-0.03em]">
              {stage >= 4 && !waits ? words.ready : words.fixing}
            </p>
            <p className="mt-2 text-pretty">
              {stage >= 4 && !waits ? words.readyAbout : words.fixingAbout}
            </p>
          </div>
        </section>
      </div>

      <div className="flex flex-col border-border border-t max-lg:hidden">
        <ol className="grid grid-cols-5">
          {trip.steps.map((step, index) => {
            const on = waits ? index === 0 : stage > index;
            return (
              <li key={step.at} className="relative border-border px-5 py-4 not-first:border-s">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-0 -top-px h-0.5 origin-left bg-primary transition-[scale] duration-700 ease-out motion-reduce:transition-none rtl:origin-right',
                    on ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
                <p className="font-mono text-muted-foreground text-xs">{step.at} ms</p>
                <p
                  className={cn(
                    'mt-1 text-pretty text-sm transition-colors duration-300',
                    on ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex justify-center border-border border-t p-3">
        <Button
          variant="ghost"
          disabled={!pressed || waits}
          onClick={() => {
            stop();
            setStage(0);
            if (!still) timers.current.push(setTimeout(press, 500));
          }}
        >
          <RotateCcw aria-hidden="true" />
          {words.redo}
        </Button>
      </div>
    </div>
  );
}
