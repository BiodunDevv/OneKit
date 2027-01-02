'use client';

import { DoorClosed, DoorOpen, LoaderCircle, WifiOff } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/ui/button';
import { contrast, press, settle, type Tick, verdict } from './logic-front-end';

const label = 'text-muted-foreground text-sm';
const slider = 'h-8 w-full cursor-pointer accent-primary';

export function StretchDemo() {
  const id = useId();
  const [wide, setWide] = useState(100);
  const card = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState('Side by side');
  useEffect(() => {
    if (!card.current) return;
    const watch = new ResizeObserver(([entry]) => {
      const room = entry?.contentRect.width ?? 0;
      setShape(room >= 672 ? 'Side by side' : room >= 448 ? 'In a row' : 'In a stack');
    });
    watch.observe(card.current);
    return () => watch.disconnect();
  }, []);
  return (
    <div className="grid w-full gap-6">
      <div className="min-h-72">
        <div
          ref={card}
          style={{ width: `max(15rem, ${wide}%)` }}
          className="@container mx-auto max-w-full rounded-3xl border border-border bg-background p-3 text-foreground"
        >
          <div className="grid gap-4 @2xl:grid-cols-[1.1fr_1fr] @2xl:gap-8">
            <div className="grid min-h-28 grid-cols-3 gap-2 @2xl:min-h-60">
              <span className="col-span-2 rounded-2xl bg-primary" />
              <span className="grid gap-2">
                <span className="rounded-2xl bg-primary/45" />
                <span className="rounded-2xl bg-foreground/15" />
              </span>
            </div>
            <div className="flex flex-col justify-center gap-3 p-2 @md:flex-row @md:items-end @md:justify-between @2xl:flex-col @2xl:items-start @2xl:justify-center">
              <div>
                <p className={label}>Walnut, made to order</p>
                <p className="font-semibold text-2xl tracking-tight @2xl:text-4xl">A low table</p>
              </div>
              <span className="grid h-11 place-items-center rounded-full bg-foreground px-6 font-medium text-background">
                Add to basket
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
        <label htmlFor={id}>Space it is given</label>
        <input
          id={id}
          type="range"
          min={20}
          max={100}
          value={wide}
          onChange={(event) => setWide(Number(event.target.value))}
          className={slider}
        />
        <output htmlFor={id} className="w-32 font-medium sm:text-end">
          {shape}
        </output>
      </div>
    </div>
  );
}

export function DraftDemo() {
  const id = useId();
  const [text, setText] = useState('Dear neighbour, about the music on Sunday');
  const [kept, setKept] = useState(text);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setKept(text), 400);
    return () => clearTimeout(timer);
  }, [text]);
  const close = () => {
    setKept(text);
    setOpen(!open);
  };
  return (
    <div className="grid w-full gap-6">
      <div className="grid min-h-52 rounded-2xl border border-border bg-background p-5 text-foreground sm:p-7">
        {open ? (
          <div className="flex flex-col">
            <label htmlFor={id} className={label}>
              Your letter
            </label>
            <textarea
              id={id}
              value={text}
              onChange={(event) => setText(event.target.value)}
              className="mt-2 w-full flex-1 resize-none rounded-lg bg-transparent text-xl leading-relaxed tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-2xl"
            />
          </div>
        ) : (
          <p className="place-self-center text-center text-lg text-muted-foreground">
            The page is gone. {kept.length} letters are safe.
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button size="lg" onClick={close}>
          {open ? <DoorClosed aria-hidden="true" /> : <DoorOpen aria-hidden="true" />}
          {open ? 'Close the page' : 'Open it again'}
        </Button>
        <p aria-live="polite">
          {!open
            ? 'You closed it without saving.'
            : kept === text
              ? 'Kept on this device.'
              : 'Writing it down.'}
        </p>
      </div>
    </div>
  );
}

const jobs: Tick[] = ['Water the plants', 'Call the plumber', 'Post the parcel'].map((id) => ({
  id,
  on: false,
  saved: false,
  waiting: false,
}));

export function RightawayDemo() {
  const [items, setItems] = useState(jobs);
  const [early, setEarly] = useState(true);
  const [offline, setOffline] = useState(false);
  const [says, setSays] = useState('Tick something. The server takes a second and a half.');
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  useEffect(() => {
    const all = timers.current;
    return () => all.forEach(clearTimeout);
  }, []);

  const change = (id: string, next: (item: Tick) => Tick) =>
    setItems((all) => all.map((item) => (item.id === id ? next(item) : item)));

  function tick(item: Tick) {
    if (item.waiting) return;
    change(item.id, press);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      change(item.id, (now) => settle(now, !offline));
      setSays(offline ? `“${item.id}” went back. There was no answer.` : `“${item.id}” is saved.`);
    }, 1500);
    timers.current.add(timer);
  }

  return (
    <div className="grid w-full gap-6">
      <ul className="grid gap-2 sm:gap-3">
        {items.map((item) => {
          const shown = early || !item.waiting ? item.on : item.saved;
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={shown}
                onClick={() => tick(item)}
                className="flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-2xl border border-border bg-background px-4 text-start text-foreground text-lg focus-visible:outline-2 focus-visible:outline-ring sm:min-h-16 sm:px-6 sm:text-xl"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full border-2 transition-colors duration-150',
                    shown ? 'border-primary bg-primary' : 'border-muted-foreground/50',
                  )}
                >
                  <span
                    className={cn(
                      'size-2.5 rounded-full bg-primary-foreground transition-[scale,opacity] duration-200',
                      !shown && 'scale-50 opacity-0',
                    )}
                  />
                </span>
                <span className="flex-1">{item.id}</span>
                {item.waiting ? (
                  <LoaderCircle
                    aria-label="Waiting for the server"
                    className="size-5 animate-spin text-muted-foreground motion-reduce:animate-none"
                  />
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Button aria-pressed={early} onClick={() => setEarly(!early)}>
          {early ? 'Shown right away' : 'Shown when the server agrees'}
        </Button>
        <Button variant="outline" aria-pressed={offline} onClick={() => setOffline(!offline)}>
          <WifiOff aria-hidden="true" />
          {offline ? 'The network is off' : 'Turn the network off'}
        </Button>
        <p aria-live="polite">{says}</p>
      </div>
    </div>
  );
}

const verdicts = {
  great: 'Easy to read, even in the sun.',
  good: 'Fine for most text.',
  large: 'Only for large titles.',
  bad: 'Too close. Many people will miss it.',
};

const grey = (level: number) => `color-mix(in srgb, white ${level}%, black)`;

export function SwatchDemo() {
  const id = useId();
  const [words, setWords] = useState(38);
  const [page, setPage] = useState(92);
  const ratio = contrast(words, page);
  const says = verdict(ratio);
  return (
    <div className="grid w-full items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
      <div
        style={{ color: grey(words), background: grey(page) }}
        className="grid min-h-56 content-center gap-3 rounded-2xl p-6 sm:min-h-72 sm:p-10"
      >
        <p className="font-semibold text-4xl tracking-tight sm:text-5xl">Platform nine</p>
        <p className="text-base">The 16:40 leaves from the other side today.</p>
      </div>
      <div className="grid gap-5">
        <p aria-live="polite">
          <span className="block font-semibold text-5xl tabular-nums tracking-tight sm:text-6xl">
            {ratio.toFixed(1)}
          </span>
          <span className="mt-2 block text-lg">{verdicts[says]}</span>
        </p>
        {(
          [
            ['Words', words, setWords],
            ['Page', page, setPage],
          ] as const
        ).map(([name, value, set]) => (
          <div key={name}>
            <label htmlFor={`${id}-${name}`} className={label}>
              {name}
            </label>
            <input
              id={`${id}-${name}`}
              type="range"
              min={0}
              max={100}
              value={value}
              onChange={(event) => set(Number(event.target.value))}
              className={slider}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
