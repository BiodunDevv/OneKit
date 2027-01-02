'use client';

import { Check, DoorClosed, DoorOpen, RotateCcw, TriangleAlert } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import {
  broken,
  chain,
  inWords,
  type Job,
  opens,
  secondsFor,
  signs,
  siteOf,
} from './logic-security';

const label = 'text-muted-foreground text-sm';
const field =
  'mt-2 h-14 w-full rounded-xl border border-input bg-background px-4 font-mono text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-5 sm:text-xl';

const samples = [
  'https://harbourbank.example.sign-in-now.top/login',
  'http://parce1.example/track',
  'https://library.example/books',
];

export function SpotDemo() {
  const id = useId();
  const [address, setAddress] = useState(samples[0] ?? '');
  const found = signs(address);
  return (
    <div className="grid w-full gap-6">
      <div>
        <label htmlFor={id} className={label}>
          A web address. Nothing is opened.
        </label>
        <input
          id={id}
          value={address}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          onChange={(event) => setAddress(event.target.value)}
          className={field}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {['A bank', 'A parcel', 'A library'].map((name, index) => (
            <Button
              key={name}
              size="sm"
              variant="outline"
              onClick={() => setAddress(samples[index] ?? '')}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="grid min-h-44 content-start gap-5">
        <p className="text-pretty text-xl tracking-tight sm:text-3xl">
          You would be visiting{' '}
          <b className="wrap-anywhere font-semibold text-primary">{siteOf(address) || 'nobody'}</b>.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {found.map((sign) => (
            <li
              key={sign.title}
              className="flex gap-3 rounded-2xl border border-border bg-background p-4 text-foreground"
            >
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <span>
                <b className="block font-semibold">{sign.title}</b>
                {sign.text}
              </span>
            </li>
          ))}
          {found.length ? null : (
            <li className="text-muted-foreground">Nothing odd in the address. Still look twice.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

const first = [
  '08:02  Ama opened the safe',
  '08:10  Ama counted 400',
  '12:31  Kofi took 50',
  '17:45  Ama counted 350',
];

export function TrailDemo() {
  const id = useId();
  const [lines, setLines] = useState(first);
  const [marks] = useState(() => chain(first));
  const at = broken(lines, marks);
  return (
    <div className="grid w-full gap-6">
      <ol className="grid gap-2">
        {lines.map((line, index) => {
          const bad = at >= 0 && index >= at;
          return (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: the lines keep their places
              key={index}
              className={cn(
                'grid items-center gap-x-5 gap-y-1 rounded-2xl border bg-background px-4 py-2 text-foreground transition-colors duration-200 sm:grid-cols-[minmax(0,1fr)_auto]',
                bad ? 'border-destructive' : 'border-border',
              )}
            >
              <label htmlFor={`${id}-${index}`} className="sr-only">
                Line {index + 1}
              </label>
              <input
                id={`${id}-${index}`}
                value={line}
                spellCheck={false}
                autoComplete="off"
                onChange={(event) =>
                  setLines(lines.map((old, place) => (place === index ? event.target.value : old)))
                }
                className="h-11 min-w-0 rounded-lg bg-transparent font-mono text-base outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
              />
              <span
                className={cn(
                  'font-mono text-sm',
                  bad ? 'text-destructive line-through' : 'text-muted-foreground',
                )}
              >
                {marks[index]}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" variant="outline" onClick={() => setLines(first)}>
          <RotateCcw aria-hidden="true" />
          Put it back
        </Button>
        <p aria-live="polite">
          {at < 0
            ? 'Every mark fits. Change one letter in any line.'
            : `Line ${at + 1} was changed, and nothing after it fits.`}
        </p>
      </div>
    </div>
  );
}

const people: [name: string, jobs: Job[]][] = [
  ['Ama', ['books']],
  ['Kofi', ['till']],
  ['Esi', ['baker']],
];
const jobs: [Job, string][] = [
  ['baker', 'Bakes'],
  ['till', 'Sells'],
  ['books', 'Keeps the books'],
];
const rooms = ['Shop', 'Till', 'Kitchen', 'Cold store', 'Office', 'Wages'];

export function DoorlistDemo() {
  const [who, setWho] = useState(1);
  const [all, setAll] = useState(people);
  const [name, mine] = all[who] ?? ['', []];
  const open = opens(mine);
  const flip = (job: Job) =>
    setAll(
      all.map(([other, has], index) =>
        index === who
          ? [other, has.includes(job) ? has.filter((one) => one !== job) : [...has, job]]
          : [other, has],
      ),
    );
  return (
    <div className="grid w-full gap-7">
      <div className="flex flex-wrap gap-x-10 gap-y-5">
        <fieldset>
          <legend className={label}>Who</legend>
          <div className="mt-2 flex gap-2">
            {all.map(([one], index) => (
              <Button
                key={one}
                variant={index === who ? 'primary' : 'outline'}
                aria-pressed={index === who}
                onClick={() => setWho(index)}
              >
                {one}
              </Button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={label}>What {name} does today</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {jobs.map(([job, text]) => (
              <Button
                key={job}
                variant="outline"
                aria-pressed={mine.includes(job)}
                onClick={() => flip(job)}
              >
                <Check
                  aria-hidden="true"
                  className={cn('transition-opacity', !mine.includes(job) && 'opacity-20')}
                />
                {text}
              </Button>
            ))}
          </div>
        </fieldset>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {rooms.map((room) => {
          const on = open.has(room);
          const Icon = on ? DoorOpen : DoorClosed;
          return (
            <li
              key={room}
              className={cn(
                'flex min-h-24 flex-col justify-between rounded-2xl border p-4 transition-colors duration-200 sm:min-h-28',
                on
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background text-foreground',
              )}
            >
              <Icon aria-hidden="true" className="size-6" />
              <span>
                <b className="font-semibold">{room}</b>
                <span className="sr-only">{on ? ', open' : ', shut'}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <p aria-live="polite">
        {open.size
          ? `${name} can open ${open.size} of ${rooms.length}. Take the job away and the doors shut.`
          : `${name} has the day off. Every door is shut.`}
      </p>
    </div>
  );
}

const ideas = ['Summer26!', 'correct boat seven lamp', 'kx9Q'];

export function LongwayDemo() {
  const id = useId();
  const [text, setText] = useState(ideas[0] ?? '');
  const seconds = text ? secondsFor(text) : 0;
  const part = Math.min(1, Math.max(0.01, Math.log10(seconds + 1) / 24));
  return (
    <div className="grid w-full gap-6">
      <div>
        <label htmlFor={id} className={label}>
          Make one up. Do not type a real one.
        </label>
        <input
          id={id}
          value={text}
          maxLength={40}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          onChange={(event) => setText(event.target.value)}
          className={field}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <Button key={idea} size="sm" variant="outline" onClick={() => setText(idea)}>
              {idea}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <p className={label}>A fast computer trying them all would need</p>
        <p
          aria-live="polite"
          className="mt-1 text-balance font-semibold text-4xl leading-tight tracking-tight sm:text-6xl"
        >
          {inWords(seconds)}
        </p>
        <span aria-hidden="true" className="mt-5 block h-3 overflow-hidden rounded-full bg-muted">
          <span
            style={{ transform: `scaleX(${part})` }}
            className="block size-full origin-left rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none rtl:origin-right"
          />
        </span>
        <p className="mt-4 text-pretty text-muted-foreground">
          A common word or a name falls much sooner. People try those first.
        </p>
      </div>
    </div>
  );
}
