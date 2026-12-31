'use client';

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronUp,
  Command,
  FastForward,
  Globe,
  Grid2x2,
  Mic,
  Moon,
  Option,
  Play,
  Power,
  Rewind,
  Search,
  Sun,
  SunDim,
  Volume,
  Volume1,
  Volume2,
} from 'lucide-react';
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { cn } from '@/lib/utils';

export interface MacBookKeyboardProps extends Omit<ComponentPropsWithRef<'div'>, 'onKeyPress'> {
  highlight?: readonly string[];
  listen?: boolean;
  onKey?: (code: string) => void;
  label?: string;
}

type Key = {
  code: string;
  face: ReactNode;
  over?: string;
  under?: string;
  wide?: number;
  at?: 'start' | 'end';
};

const plain = (code: string, face: ReactNode, over?: string): Key => ({ code, face, over });
const wide = (
  code: string,
  face: ReactNode,
  size: number,
  at?: Key['at'],
  under?: string,
): Key => ({ code, face, wide: size, at, under });
const top = (number: number, face: ReactNode): Key => ({
  code: `F${number}`,
  face,
  under: `F${number}`,
});
const letters = (line: string) => [...line].map((one) => plain(`Key${one}`, one));

const rows: Key[][] = [
  [
    wide('Escape', 'esc', 1.5, 'start'),
    top(1, <SunDim />),
    top(2, <Sun />),
    top(3, <Grid2x2 />),
    top(4, <Search />),
    top(5, <Mic />),
    top(6, <Moon />),
    top(7, <Rewind />),
    top(8, <Play />),
    top(9, <FastForward />),
    top(10, <Volume />),
    top(11, <Volume1 />),
    top(12, <Volume2 />),
    plain('Power', <Power />),
  ],
  [
    plain('Backquote', '`', '~'),
    ...[...'1234567890'].map((one, at) => plain(`Digit${one}`, one, '!@#$%^&*()'[at])),
    plain('Minus', '-', '_'),
    plain('Equal', '=', '+'),
    wide('Backspace', 'delete', 1.5, 'end'),
  ],
  [
    wide('Tab', 'tab', 1.5, 'start'),
    ...letters('QWERTYUIOP'),
    plain('BracketLeft', '[', '{'),
    plain('BracketRight', ']', '}'),
    plain('Backslash', '\\', '|'),
  ],
  [
    wide('CapsLock', 'caps lock', 1.8, 'start'),
    ...letters('ASDFGHJKL'),
    plain('Semicolon', ';', ':'),
    plain('Quote', "'", '"'),
    wide('Enter', 'return', 1.8, 'end'),
  ],
  [
    wide('ShiftLeft', 'shift', 2.35, 'start'),
    ...letters('ZXCVBNM'),
    plain('Comma', ',', '<'),
    plain('Period', '.', '>'),
    plain('Slash', '/', '?'),
    wide('ShiftRight', 'shift', 2.35, 'end'),
  ],
  [
    { code: 'Fn', face: <Globe />, over: 'fn' },
    { code: 'ControlLeft', face: 'control', over: '^' },
    wide('AltLeft', 'option', 1, undefined),
    wide('MetaLeft', 'command', 1.25, undefined),
    wide('Space', '', 5.2),
    wide('MetaRight', 'command', 1.25, undefined),
    wide('AltRight', 'option', 1, undefined),
  ],
];

const marks: Record<string, ReactNode> = {
  ControlLeft: <ChevronUp />,
  AltLeft: <Option />,
  AltRight: <Option />,
  MetaLeft: <Command />,
  MetaRight: <Command />,
};

const either: Record<string, string[]> = {
  command: ['MetaLeft', 'MetaRight'],
  shift: ['ShiftLeft', 'ShiftRight'],
  option: ['AltLeft', 'AltRight'],
  control: ['ControlLeft'],
  space: ['Space'],
  enter: ['Enter'],
  return: ['Enter'],
  escape: ['Escape'],
  esc: ['Escape'],
  tab: ['Tab'],
  delete: ['Backspace'],
  up: ['ArrowUp'],
  down: ['ArrowDown'],
  left: ['ArrowLeft'],
  right: ['ArrowRight'],
};

const codesOf = (name: string) => {
  const low = name.toLowerCase();
  if (either[low]) return either[low];
  if (/^[a-z]$/.test(low)) return [`Key${low.toUpperCase()}`];
  if (/^\d$/.test(low)) return [`Digit${low}`];
  return [name];
};

export function MacBookKeyboard({
  highlight = [],
  listen = true,
  onKey,
  label,
  className,
  ...props
}: MacBookKeyboardProps) {
  const root = useRef<HTMLDivElement>(null);
  const tell = useRef(onKey);
  tell.current = onKey;
  const [down, setDown] = useState<ReadonlySet<string>>(new Set());
  const [caps, setCaps] = useState(false);
  const wanted = highlight.flatMap(codesOf);

  const set = useCallback((code: string, on: boolean) => {
    setDown((now) => {
      if (now.has(code) === on) return now;
      const next = new Set(now);
      if (on) next.add(code);
      else next.delete(code);
      return next;
    });
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!listen || !element || typeof IntersectionObserver === 'undefined') return;
    let seen = false;
    const watch = new IntersectionObserver(
      (entries) => {
        seen = Boolean(entries.at(-1)?.isIntersecting);
        if (!seen) setDown(new Set());
      },
      { threshold: 0.5 },
    );
    watch.observe(element);
    const press = (event: KeyboardEvent) => {
      if (!seen) return;
      setCaps(event.getModifierState?.('CapsLock') ?? false);
      set(event.code, true);
      if (!event.repeat) tell.current?.(event.code);
    };
    const release = (event: KeyboardEvent) => {
      setCaps(event.getModifierState?.('CapsLock') ?? false);
      if (event.key === 'Meta') setDown(new Set());
      else set(event.code, false);
    };
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', press);
    window.addEventListener('keyup', release);
    window.addEventListener('blur', clear);
    return () => {
      watch.disconnect();
      window.removeEventListener('keydown', press);
      window.removeEventListener('keyup', release);
      window.removeEventListener('blur', clear);
    };
  }, [listen, set]);

  const cap = (key: Key, extra?: string) => {
    const lit = wanted.includes(key.code);
    const word = typeof key.face === 'string' && key.face.length > 1;
    const mark = marks[key.code];
    return (
      <span
        key={key.code}
        data-key={key.code}
        data-down={down.has(key.code) || undefined}
        data-lit={lit || undefined}
        onPointerDown={() => {
          set(key.code, true);
          onKey?.(key.code);
        }}
        onPointerUp={() => set(key.code, false)}
        onPointerLeave={() => set(key.code, false)}
        className={cn(
          'relative flex min-w-0 cursor-default flex-col items-center justify-center rounded-[0.95cqw] leading-none',
          'bg-[linear-gradient(var(--key-high),var(--key-low))] text-[color:var(--key-ink)]',
          'shadow-[0_0_0_0.06cqw_var(--key-edge),0_0.28cqw_0.1cqw_-0.05cqw_var(--key-side),0_0.45cqw_0.5cqw_var(--key-drop),inset_0_0.1cqw_0_var(--key-shine)]',
          'transition-[translate,box-shadow,filter] duration-100 ease-out data-down:translate-y-[0.2cqw] data-down:duration-0',
          'data-down:shadow-[0_0_0_0.06cqw_var(--key-edge),0_0.05cqw_0.1cqw_var(--key-drop),inset_0_0.15cqw_0.35cqw_var(--key-drop)] data-down:brightness-95',
          'data-lit:bg-none data-lit:bg-primary data-lit:text-primary-foreground',
          '[&_svg]:size-[1.55cqw] [&_svg]:stroke-[1.75]',
          extra,
        )}
        style={{ flex: `${key.wide ?? 1} 1 0` }}
      >
        {mark ? (
          <>
            <span className="absolute top-[0.75cqw] right-[0.75cqw] [&_svg]:size-[1.3cqw]">
              {mark}
            </span>
            <span className="absolute bottom-[0.85cqw] text-[1.02cqw]">{key.face}</span>
          </>
        ) : word ? (
          <span
            className={cn(
              'absolute bottom-[0.95cqw] text-[1.15cqw]',
              key.at === 'end' ? 'right-[1cqw]' : 'left-[1cqw]',
            )}
          >
            {key.face}
          </span>
        ) : key.over ? (
          <>
            <span className="text-[1.35cqw]">{key.over}</span>
            <span className="mt-[0.75cqw] text-[1.5cqw] [&_svg]:size-[1.4cqw]">{key.face}</span>
          </>
        ) : (
          <span className={key.under ? undefined : 'text-[1.85cqw]'}>{key.face}</span>
        )}
        {key.under ? (
          <span className="mt-[0.6cqw] text-[0.82cqw] opacity-80">{key.under}</span>
        ) : null}
        {key.code === 'CapsLock' ? (
          <span
            className={cn(
              'absolute top-[0.9cqw] left-[1cqw] size-[0.6cqw] rounded-full transition-colors',
              caps ? 'bg-success' : 'bg-[var(--key-edge)]',
            )}
          />
        ) : null}
        {key.code === 'KeyF' || key.code === 'KeyJ' ? (
          <span className="absolute bottom-[0.6cqw] h-[0.14cqw] w-[1cqw] rounded-full bg-current opacity-45" />
        ) : null}
      </span>
    );
  };

  const name =
    label ??
    (highlight.length ? `A keyboard with ${highlight.join(' and ')} marked` : 'A slim keyboard');

  return (
    <div {...props} ref={root} className={cn('@container w-full max-w-4xl select-none', className)}>
      <div
        role="img"
        aria-label={name}
        data-slot="macbook-keyboard"
        data-part="panel"
        className={cn(
          'flex flex-col gap-[0.62cqw] rounded-[2.1cqw] border p-[1.15cqw] shadow-xl',
          'bg-[linear-gradient(color-mix(in_oklab,var(--muted)_92%,white),color-mix(in_oklab,var(--input)_82%,var(--muted)))]!',
          '[--key-drop:color-mix(in_oklab,var(--foreground)_18%,transparent)] [--key-edge:color-mix(in_oklab,var(--foreground)_14%,transparent)] [--key-high:color-mix(in_oklab,var(--card)_60%,white)] [--key-ink:color-mix(in_oklab,var(--foreground)_82%,var(--card))] [--key-low:color-mix(in_oklab,var(--card)_92%,white)] [--key-shine:white] [--key-side:color-mix(in_oklab,var(--foreground)_26%,var(--input))]',
          'dark:bg-[linear-gradient(color-mix(in_oklab,var(--input)_82%,white),var(--input))]! dark:[--key-drop:color-mix(in_oklab,black_55%,transparent)] dark:[--key-edge:color-mix(in_oklab,black_55%,transparent)] dark:[--key-high:color-mix(in_oklab,var(--card)_90%,white)] dark:[--key-low:var(--card)] dark:[--key-shine:color-mix(in_oklab,white_10%,transparent)] dark:[--key-side:black]',
        )}
      >
        {rows.map((row, index) => (
          <div
            key={row[0]?.code}
            className={cn(
              'flex gap-[0.62cqw]',
              index === 0 ? 'h-[4.7cqw]' : index === 5 ? 'h-[6.3cqw]' : 'h-[6.1cqw]',
            )}
          >
            {row.map((key) => cap(key))}
            {index === 5 ? (
              <span
                className="grid grid-cols-3 grid-rows-2 gap-[0.4cqw]"
                style={{ flex: '3.2 1 0' }}
              >
                {cap({ code: 'ArrowUp', face: <ArrowUp /> }, 'col-start-2')}
                {cap({ code: 'ArrowLeft', face: <ArrowLeft /> }, 'col-start-1 row-start-2')}
                {cap({ code: 'ArrowDown', face: <ArrowDown /> }, 'row-start-2')}
                {cap({ code: 'ArrowRight', face: <ArrowRight /> }, 'row-start-2')}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
