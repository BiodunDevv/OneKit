'use client';

import { type MotionValue, motion, useTransform } from 'motion/react';
import { Computer } from '../shared/computer';
import type { Detail } from '../shared/detail';
import { between, ease, useStage } from '../shared/stage';

type Note = Detail['desk']['notes'][number];

const stops = 4;

const stopOf = (value: number) => {
  const along = between(0.08, 0.94)(value) * (stops - 1);
  const at = Math.min(stops - 2, Math.floor(along));
  return at + ease(between(0.15, 0.85)(along - at));
};

function Line({ note, place, stop }: { note: Note; place: number; stop: MotionValue<number> }) {
  const near = useTransform(stop, (value) => Math.max(0, 1 - Math.abs(value - place - 1) * 1.6));
  return (
    <li className="relative ps-5 max-lg:[grid-area:1/1]">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 start-0 w-1 overflow-hidden rounded-full bg-foreground/10"
      >
        <motion.span className="block size-full origin-top bg-primary" style={{ scaleY: near }} />
      </span>
      <motion.div
        style={{ '--near': near } as never}
        className="max-lg:opacity-(--near) motion-reduce:opacity-100!"
      >
        <h3 className="font-semibold text-xl tracking-tight">{note.title}</h3>
        <p className="mt-1.5 text-pretty text-muted-foreground leading-relaxed">{note.text}</p>
      </motion.div>
    </li>
  );
}

export function Tour({ desk }: { desk: Detail['desk'] }) {
  const { box, still, now } = useStage('start 0');
  const stop = useTransform(now, stopOf);
  const transform = useTransform(stop, (value) => {
    const deep = (box.current?.offsetWidth ?? 1000) < 640 ? 2.3 : 1.75;
    const places = [{ x: 0, y: 0, scale: 1 }].concat(
      desk.notes.map(({ at: [x, y] }) => {
        const pull = (point: number) => Math.min(0, Math.max(1 - deep, 0.5 - point * deep));
        return { x: pull(x), y: pull(y), scale: deep };
      }),
    );
    const from = places[Math.floor(value)] ?? places[0];
    const to = places[Math.ceil(value)] ?? from;
    const part = value % 1;
    const mix = (key: 'x' | 'y' | 'scale') =>
      (from?.[key] ?? 0) + ((to?.[key] ?? 0) - (from?.[key] ?? 0)) * part;
    const share = 100 / deep;
    return `translate3d(${mix('x') * share}%, ${mix('y') * share}%, 0) scale(${mix('scale') / deep})`;
  });
  return (
    <div ref={box} className="motion-safe:h-[420svh]">
      <div className="grid content-center items-center gap-x-10 gap-y-8 py-10 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:pt-20 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <ol className="grid gap-9 max-lg:order-2 motion-reduce:max-lg:[&>li]:[grid-area:auto]">
          {desk.notes.map((note, place) => (
            <Line key={note.title} note={note} place={place} stop={stop} />
          ))}
        </ol>
        <div className="mx-auto w-full max-w-[calc((100svh-9rem)*1.24)] max-lg:max-w-[calc((100svh-22rem)*1.24)]">
          <Computer>
            <motion.div
              style={still ? undefined : { transform }}
              className="w-full origin-top-left will-change-transform motion-safe:w-[230%] motion-safe:sm:w-[175%]"
            >
              {desk.view}
            </motion.div>
          </Computer>
        </div>
      </div>
    </div>
  );
}
