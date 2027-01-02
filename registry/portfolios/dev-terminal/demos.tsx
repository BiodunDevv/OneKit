'use client';

import { Play, Plug } from 'lucide-react';
import { LayoutGroup, motion } from 'motion/react';
import { useEffect, useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { useStill } from '../shared/still';
import {
  type Bucket,
  type Change,
  compare,
  enter,
  finish,
  giveBack,
  nextTimes,
  type Queue,
  refill,
  take,
} from './logic';

const label = 'text-muted-foreground text-sm';
const field =
  'w-full rounded-xl border border-input bg-background text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring';

const full: Queue = { waiting: [1, 2, 3, 4, 5, 6], held: null, done: [] };

function Job({ id, look }: { id: number; look: 'waiting' | 'held' | 'done' }) {
  const still = useStill();
  return (
    <motion.li
      layoutId={`job-${id}`}
      transition={still ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 36 }}
      className={cn(
        'grid shrink-0 place-items-center font-mono font-semibold tabular-nums',
        look === 'held'
          ? 'size-full text-5xl sm:text-7xl'
          : 'size-11 text-base sm:size-14 sm:text-lg',
        look === 'waiting' && 'border border-border bg-background text-foreground',
        look === 'held' && 'bg-primary text-primary-foreground',
        look === 'done' && 'bg-foreground text-background',
      )}
      style={{ borderRadius: look === 'held' ? 'var(--radius-2xl)' : 'var(--radius-lg)' }}
    >
      {id}
    </motion.li>
  );
}

export function RelayDemo() {
  const [queue, setQueue] = useState(full);
  const [on, setOn] = useState(true);
  const [pulled, setPulled] = useState<number | null>(null);
  const over = !queue.waiting.length && queue.held === null;

  useEffect(() => {
    if (!on || over) return;
    const timer = setTimeout(
      () => setQueue((now) => (now.held === null ? take(now) : finish(now))),
      queue.held === null ? 450 : 1500,
    );
    return () => clearTimeout(timer);
  }, [on, over, queue]);

  function flip() {
    if (over) {
      setQueue(full);
      setPulled(null);
      setOn(true);
      return;
    }
    if (on) {
      setPulled(queue.held);
      setQueue(giveBack);
    }
    setOn(!on);
  }

  const says = over
    ? 'All six jobs ran, once each.'
    : on
      ? 'Jobs are running. Pull the plug in the middle of one.'
      : pulled === null
        ? 'The power is off. No job was running.'
        : `The power is off. Job ${pulled} went back to the front of the line.`;

  return (
    <div className="grid w-full gap-6">
      <LayoutGroup id={useId()}>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-10">
          <div className="max-md:col-span-2">
            <p className={label}>Waiting</p>
            <ul aria-label="Waiting" className="mt-2 flex min-h-11 flex-wrap gap-2 sm:min-h-14">
              {queue.waiting.map((id) => (
                <Job key={id} id={id} look="waiting" />
              ))}
            </ul>
          </div>
          <div>
            <p className={label}>{on ? 'Running' : 'Power off'}</p>
            <ul
              aria-label="Running"
              className={cn(
                'mt-2 size-28 rounded-2xl border-2 border-dashed transition-colors sm:size-40',
                on ? 'border-muted-foreground/40' : 'border-foreground',
              )}
            >
              {queue.held === null ? null : <Job id={queue.held} look="held" />}
            </ul>
          </div>
          <div>
            <p className={label}>Done</p>
            <ul aria-label="Done" className="mt-2 flex min-h-11 flex-wrap gap-2 sm:min-h-14">
              {queue.done.map((id) => (
                <Job key={id} id={id} look="done" />
              ))}
            </ul>
          </div>
        </div>
      </LayoutGroup>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" onClick={flip}>
          {over || !on ? <Play aria-hidden="true" /> : <Plug aria-hidden="true" />}
          {over ? 'Run them again' : on ? 'Pull the plug' : 'Turn it back on'}
        </Button>
        <p aria-live="polite">{says}</p>
      </div>
    </div>
  );
}

const before = 'port: 3000\nretries: 2\ndebug: true';
const after = 'port: 8080\nretries: 5\nregion: lisbon';

const sentence = (change: Change) =>
  change.kind === 'added'
    ? ['Added', change.name, `set to ${change.to || 'nothing'}.`]
    : change.kind === 'removed'
      ? ['Removed', change.name, `which was ${change.from || 'nothing'}.`]
      : ['Changed', change.name, `from ${change.from || 'nothing'} to ${change.to || 'nothing'}.`];

export function PlainlyDemo() {
  const id = useId();
  const [old, setOld] = useState(before);
  const [now, setNow] = useState(after);
  const changes = compare(old, now);
  return (
    <div className="grid w-full items-start gap-x-10 gap-y-6 lg:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ['Before', old, setOld],
            ['After', now, setNow],
          ] as const
        ).map(([name, value, set]) => (
          <div key={name}>
            <label htmlFor={`${id}-${name}`} className={label}>
              {name}
            </label>
            <textarea
              id={`${id}-${name}`}
              rows={5}
              spellCheck={false}
              value={value}
              onChange={(event) => set(event.target.value)}
              className={cn(
                field,
                'mt-2 block resize-none p-3 font-mono text-base leading-relaxed sm:p-4',
              )}
            />
          </div>
        ))}
      </div>
      <div>
        <p className={label}>In words</p>
        <ul
          aria-live="polite"
          aria-label="In words"
          className="mt-2 grid gap-2 text-xl tracking-tight sm:text-2xl"
        >
          {changes.map((change) => {
            const [verb, name, rest] = sentence(change);
            return (
              <li key={`${change.kind}${change.name}`} className="wrap-anywhere text-pretty">
                {verb} <b className="font-semibold">{name}</b>
                {change.kind === 'changed' ? ' ' : ', '}
                {rest}
              </li>
            );
          })}
          {changes.length ? null : <li>Nothing changed.</li>}
        </ul>
      </div>
    </div>
  );
}

const size = 5;
const every = 1200;

export function TurnstileDemo() {
  const [bucket, setBucket] = useState<Bucket>({ tokens: size, at: 0 });
  const [tries, setTries] = useState<{ id: number; ok: boolean }[]>([]);
  const waiting = bucket.tokens < size;

  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setBucket((now) => refill(now, Date.now(), size, every)), 100);
    return () => clearInterval(timer);
  }, [waiting]);

  function send() {
    const result = enter(bucket, Date.now(), size, every);
    setBucket(result.bucket);
    setTries((all) => [...all, { id: (all.at(-1)?.id ?? 0) + 1, ok: result.allowed }].slice(-12));
  }

  const last = tries.at(-1);
  return (
    <div className="grid w-full gap-6">
      <div>
        <p className={label}>Passes left</p>
        <div
          role="img"
          aria-label={`${Math.floor(bucket.tokens)} of ${size} passes left`}
          className="mt-2 grid h-28 grid-cols-5 gap-2 sm:h-40 sm:gap-3"
        >
          {Array.from({ length: size }, (_, index) => {
            const part = Math.min(1, Math.max(0, bucket.tokens - index));
            return (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: the passes never move
                key={index}
                className="relative overflow-hidden rounded-xl border border-border bg-background"
              >
                <span
                  className={cn(
                    'absolute inset-0 origin-bottom',
                    part === 1 ? 'bg-primary' : 'bg-muted-foreground/35',
                  )}
                  style={{ transform: `scaleY(${part})` }}
                />
              </span>
            );
          })}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" onClick={send}>
          Send a request
        </Button>
        <p aria-live="polite">
          {last
            ? last.ok
              ? `Request ${last.id} went through.`
              : `Request ${last.id} has to wait for a pass.`
            : 'Press it fast, more than five times.'}
        </p>
        <span aria-hidden="true" className="flex gap-1.5">
          {tries.map((item) => (
            <span
              key={item.id}
              className={cn(
                'size-3 rounded-full border-2',
                item.ok ? 'border-foreground bg-foreground' : 'border-muted-foreground',
              )}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

const ideas = ['weekdays at 9', 'every friday at 4:30 pm', 'weekends at 11'];

export function NextupDemo() {
  const id = useId();
  const [text, setText] = useState('every monday and thursday at 9:30');
  const [from, setFrom] = useState<Date | null>(null);
  useEffect(() => setFrom(new Date()), []);
  const times = from ? nextTimes(text, from, 14) : [];
  const days = Array.from({ length: 14 }, (_, index) => {
    if (!from) return null;
    const date = new Date(from);
    date.setDate(from.getDate() + index);
    return date;
  });
  const hits = new Set(times.map((time) => time.toDateString()));
  return (
    <div className="grid w-full gap-4">
      <div>
        <label htmlFor={id} className={label}>
          When should it run?
        </label>
        <input
          id={id}
          value={text}
          autoComplete="off"
          onChange={(event) => setText(event.target.value)}
          className={cn(field, 'mt-2 h-12 px-4 text-lg tracking-tight sm:text-2xl')}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <Button key={idea} size="sm" variant="outline" onClick={() => setText(idea)}>
              {idea}
            </Button>
          ))}
        </div>
      </div>
      <ol aria-label="The next two weeks" className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day, index) => {
          const hit = day ? hits.has(day.toDateString()) : false;
          return (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: the days keep their order
              key={index}
              aria-current={hit ? 'date' : undefined}
              className={cn(
                'flex h-13 flex-col items-center justify-center rounded-lg border transition-colors sm:h-14 sm:rounded-xl',
                hit
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground',
              )}
            >
              <span className={cn('text-xs', hit ? '' : 'text-muted-foreground')}>
                {day?.toLocaleDateString('en-GB', { weekday: 'short' })}
              </span>
              <span className="font-semibold text-lg tabular-nums">{day?.getDate()}</span>
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="min-h-6">
        {from
          ? times[0]
            ? `Next: ${times[0].toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.`
            : 'Name a day and a time, such as “every friday at 4”.'
          : null}
      </p>
    </div>
  );
}
